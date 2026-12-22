"use client"
import {medir} from "./analitica"
import Script from "next/script"
import {useEffect,useRef,useState} from "react"
import type {Viaje} from "../shared/viaje"

declare global {
  interface Window {
    turnstile?:{
      render:(node:HTMLElement,options:Record<string,unknown>)=>string
      remove:(id:string)=>void
    }
  }
}

export default function Envio({datos,clave}:{datos:Viaje,clave:string}){
  const nodo=useRef<HTMLDivElement>(null)
  const [listo,setListo]=useState(false)
  const [token,setToken]=useState("")
  const [aviso,setAviso]=useState("")
  const [estado,setEstado]=useState<"inicio"|"enviando"|"recibida"|"error">("inicio")
  useEffect(()=>{
    const api=window.turnstile
    if(!listo || !api || !nodo.current || estado!=="inicio")return
    const id=api.render(nodo.current,{
      sitekey:clave,action:"solicitud",language:"es",size:"compact","response-field":false,
      callback:(valor:string)=>{setToken(valor);setAviso("")},
      "expired-callback":()=>setToken(""),
      "error-callback":()=>{setToken("");setAviso("La verificación falló. Espera un momento o recarga la página.")}
    })
    return ()=>api.remove(id)
  },[listo,clave,estado])
  async function enviar(){
    if(!token || estado!=="inicio")return
    setEstado("enviando")
    setToken("")
    try{
      const r=await fetch("/api/solicitudes",{
        method:"POST",headers:{"Content-Type":"application/json","X-Turnstile-Token":token},
        body:JSON.stringify(datos),signal:AbortSignal.timeout(26000)
      })
      const info=r.status===202?await r.json():null
      if(info?.recibida===true){
        setAviso("Referencia "+info.folio+". "+(info.acuse?"Solicitamos el envío del acuse a tu correo.":"No pudimos verificar el envío del acuse. Guarda la referencia y evita repetir la solicitud."))
        setEstado("recibida")
        medir("generate_lead")
        return
      }
      setAviso(r.status===429?"Has alcanzado el límite de solicitudes. Espera un minuto antes de volver a intentar.":r.status===403?"Repite la verificación.":r.status===400?"Revisa los datos y la fecha de salida.":r.status===503?"El envío está temporalmente deshabilitado.":"No pudimos confirmar la recepción. Consulta con la empresa antes de repetir el envío.")
    }catch{
      setAviso("No pudimos confirmar la recepción. Consulta con la empresa antes de repetir el envío.")
    }
    setEstado("error")
  }
  if(estado==="recibida")return <p role="status">Solicitud recibida. {aviso} La disponibilidad y el precio quedan pendientes de confirmación.</p>
  return <div className="my-4 grid justify-items-start gap-3">
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={()=>setListo(true)} onError={()=>setAviso("No se pudo cargar la verificación. Recarga la página.")}/>
    <p>Al enviar, compartes estos datos con D’Cortmez para atender tu solicitud.</p>
    <div ref={nodo}/>
    {aviso && <p role="alert">{aviso}</p>}
    {estado==="error"?<button type="button" className="cta" onClick={()=>{setAviso("");setEstado("inicio")}}>Repetir verificación</button>:
      <button type="button" className="cta" onClick={enviar} disabled={!token || estado==="enviando"}>{estado==="enviando"?"Enviando…":datos.Solicitud==="Reserva"?"Enviar solicitud de reserva":"Pedir precio"}</button>}
  </div>
}
