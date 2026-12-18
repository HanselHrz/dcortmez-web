"use client"
import {useEffect,useState} from "react"

const key="dcortmez-analitica"
type Preferencia="aceptar"|"rechazar"
type Evento="generate_lead"|"whatsapp_click"
let enviar:((evento:Evento)=>void)|undefined
export function medir(evento:Evento){
  try{enviar?.(evento)}catch{/* La medición nunca interrumpe el formulario. */}
}

function iniciar(id:string,origen:string){
  if(enviar || window.location.origin!==origen)return
  const w=window as Window & {dataLayer?:unknown[]}
  const cola=w.dataLayer??=[]
  function gtag(..._args:unknown[]){cola.push(arguments)}
  gtag("js",new Date())
  gtag("config",id,{send_page_view:false,page_location:origen+"/",page_referrer:"",
    allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:"none"})
  gtag("event","page_view",{page_location:origen+"/"})
  enviar=evento=>gtag("event",evento,{page_location:origen+"/"})
  const tag=document.createElement("script")
  tag.src="https://www.googletagmanager.com/gtag/js?id="+id
  tag.async=true
  document.head.appendChild(tag)
}

export default function Analitica({id,origen}:{id:string,origen:string}){
  const [estado,setEstado]=useState<Preferencia|"elegir">("elegir")
  useEffect(()=>{
    try{
      const valor=localStorage.getItem(key)
      if(valor==="aceptar" || valor==="rechazar")setEstado(valor)
      if(valor==="aceptar")iniciar(id,origen)
    }catch{}
  },[id,origen])
  function elegir(valor:Preferencia){
    try{localStorage.setItem(key,valor)}catch{}
    setEstado(valor)
    if(valor==="aceptar")iniciar(id,origen)
    else if(enviar){
      enviar=undefined
      Reflect.set(window,"ga-disable-"+id,true)
      for(const cookie of document.cookie.split(";")){
        const nombre=cookie.trim().split("=")[0]
        if(nombre==="_ga" || nombre==="_ga_"+id.slice(2))
          document.cookie=nombre+"=; Max-Age=0; Path=/"
      }
      window.location.reload()
    }
  }
  return <aside className="wrap py-6" aria-label="Preferencias de analítica">
    <p>Google Analytics usa cookies para medir visitas, solicitudes recibidas y clics en WhatsApp. Puedes usar el sitio sin aceptar y cambiar tu elección aquí.</p>
    <div className="flex flex-wrap gap-3 mt-3" aria-live="polite">
      {estado!=="aceptar" && <button type="button" className="cta" onClick={()=>elegir("aceptar")}>Aceptar analítica</button>}
      {estado!=="rechazar" && <button type="button" className="cta" onClick={()=>elegir("rechazar")}>{estado==="aceptar"?"Desactivar analítica":"Rechazar analítica"}</button>}
      {estado!=="elegir" && <span className="self-center">Analítica {estado==="aceptar"?"activada":"desactivada"}</span>}
    </div>
  </aside>
}
