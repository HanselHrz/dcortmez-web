import {z} from "zod"
import {viaje} from "../shared/viaje.ts"
import {mensajes} from "./plantillas.ts"

const config=z.object({
  MS_TENANT_ID:z.guid(),MS_CLIENT_ID:z.guid(),MS_CLIENT_SECRET:z.string().min(1),
  MS_REMITENTE:z.email(),MS_DESTINO:z.email()
})
const recipient=(address:string)=>({emailAddress:{address}})
const fallo=(status:number)=>new Response(null,{status})

export default {
  async fetch(request:Request,env:unknown){
    if(new URL(request.url).pathname!=="/solicitudes")return fallo(404)
    if(request.method!=="POST")return fallo(405)
    const settings=config.safeParse(env)
    if(!settings.success)return fallo(503)
    const parsed=viaje.safeParse(await request.json().catch(()=>null))
    if(!parsed.success)return fallo(400)
    const v=parsed.data
    const c=settings.data
    const folio=crypto.randomUUID().slice(0,13).toUpperCase()
    const html=mensajes(v,folio)
    const send=async(token:string,to:string,subject:string,content:string,reply:string)=>{
      const result=await fetch("https://graph.microsoft.com/v1.0/users/"+encodeURIComponent(c.MS_REMITENTE)+"/sendMail",{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(4000),
        headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
        body:JSON.stringify({message:{subject:subject+" · "+folio,body:{contentType:"HTML",content},
          toRecipients:[recipient(to)],replyTo:[recipient(reply)]}})
      })
      return result.status===202
    }
    let token:string
    try{
      const auth=await fetch("https://login.microsoftonline.com/"+c.MS_TENANT_ID+"/oauth2/v2.0/token",{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(3500),
        body:new URLSearchParams({client_id:c.MS_CLIENT_ID,client_secret:c.MS_CLIENT_SECRET,
          grant_type:"client_credentials",scope:"https://graph.microsoft.com/.default"})
      })
      if(!auth.ok)return fallo(503)
      token=(await auth.json()).access_token
      if(typeof token!=="string" || !token)return fallo(503)
      if(!await send(token,c.MS_DESTINO,"D’Cortmez · "+v.Solicitud,html.interno,v.Correo))return fallo(502)
    }catch{return fallo(502)}
    // Una falla del acuse no debe provocar otra notificación al equipo.
    let acuse=false
    try{
      acuse=await send(token,v.Correo,"D’Cortmez · Solicitud recibida",html.cliente,c.MS_DESTINO)
    }catch{acuse=false}
    if(!acuse)console.warn("Acuse pendiente",folio)
    return Response.json({folio,acuse},{status:202})
  }
}
