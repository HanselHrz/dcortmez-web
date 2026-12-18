import {viaje} from "../shared/viaje.ts"

type Entorno={
  SOLICITUDES?:{limit:(input:{key:string})=>Promise<{success:boolean}>}
  TURNSTILE_SECRET?:string
  CORREO?:{fetch:(request:Request)=>Promise<Response>}
}
const limite=8192
const error=(status:number,message:string)=>Response.json({error:message},{status})

async function leer(request:Request){
  const reader=request.body?.getReader()
  if(!reader)return null
  const bytes=new Uint8Array(limite)
  let size=0
  while(true){
    const {done,value}=await reader.read()
    if(done)break
    if(size+value.length>limite){
      void reader.cancel().catch(()=>{})
      return error(413,"Solicitud demasiado grande")
    }
    bytes.set(value,size)
    size+=value.length
  }
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes.subarray(0,size)))
}

export default {
  async fetch(request:Request,env:Entorno={}){
    const response=await procesar(request,env)
    response.headers.set("Cache-Control","no-store")
    response.headers.set("X-Content-Type-Options","nosniff")
    response.headers.set("Content-Security-Policy","default-src 'none'; frame-ancestors 'none'")
    response.headers.set("Referrer-Policy","no-referrer")
    if(response.status===429)response.headers.set("Retry-After","60")
    if(response.status===405)response.headers.set("Allow","POST")
    return response
  }
}

async function procesar(request:Request,env:Entorno){
    const url=new URL(request.url)
    if(url.pathname!=="/api/solicitudes")return error(404,"Ruta desconocida")
    if(request.method!=="POST")return error(405,"Usa POST")
    if(request.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json")
      return error(415,"Se requiere JSON")
    const origin=request.headers.get("Origin")
    if(origin!==null && origin!==url.origin)return error(403,"Origen no permitido")
    const ip=request.headers.get("CF-Connecting-IP")
    if(!ip || !env.SOLICITUDES)return error(503,"Control de solicitudes no disponible")
    try{
      const resultado=await env.SOLICITUDES.limit({key:"viajes:"+ip})
      if(!resultado.success)return error(429,"Espera un minuto antes de volver a intentar")
    }catch{return error(503,"Control de solicitudes no disponible")}
    const body=await leer(request).catch(()=>null)
    if(body instanceof Response)return body
    const parsed=viaje.safeParse(body)
    if(!parsed.success)return error(400,"Revisa los datos del viaje")
    if(!env.TURNSTILE_SECRET || !env.CORREO)return error(503,"Envío no disponible")
    const token=request.headers.get("X-Turnstile-Token")
    if(!token || token.length>2048)return error(403,"Verificación requerida")
    try{
      const response=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{
        method:"POST",signal:AbortSignal.timeout(6000),
        body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token})
      })
      if(!response.ok)return error(503,"Verificación no disponible")
      const check=await response.json()
      if(check.success!==true || check.hostname!==url.hostname || check.action!=="solicitud")
        return error(403,"Verificación inválida")
    }catch{return error(503,"Verificación no disponible")}
    try{
      const result=await env.CORREO.fetch(new Request("https://correo/solicitudes",{
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(parsed.data)
      }))
      if(result.status===503)return error(503,"Correo no disponible")
      if(result.status===202){
        const {folio,acuse}=await result.json()
        if(typeof folio==="string" && /^[A-F0-9]{8}-[A-F0-9]{4}$/.test(folio))
          return Response.json({recibida:true,folio,acuse:acuse===true},{status:202})
      }
    }catch{}
    return error(502,"No se pudo verificar la recepción")
}
