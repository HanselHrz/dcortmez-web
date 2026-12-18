"use client"
import {medir} from "./analitica"
import {mensajeWhatsApp} from "../shared/whatsapp"
import {numero} from "./canales"

import {useState} from "react"
import {ArrowRight, Route} from "lucide-react"

import {viaje,hoy,type Viaje} from "../shared/viaje"
import Envio from "./envio"

export default function Solicitud(){
  const [datos,setDatos]=useState<Viaje>()
  const [error,setError]=useState("")
  const mensaje=datos?Object.entries(datos).map(([k,v])=>(k==="Telefono"?"Teléfono":k)+": "+v).join("\n"):""
  const phone=numero(process.env.NEXT_PUBLIC_WHATSAPP)
  const clave=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
  function guardar(){
    if(!datos)return
    const texto="D’Cortmez · Resumen de viaje\n\n"+mensajeWhatsApp(datos)+"\n\nEste resumen no confirma una reserva ni un precio."
    const link=document.createElement("a")
    link.href=URL.createObjectURL(new Blob(["\uFEFF",texto],{type:"text/plain;charset=utf-8"}))
    link.download="viaje-"+datos.Fecha+".txt"
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  return <form id="viaje" method="post" aria-labelledby="titulo" onChange={()=>{setDatos(undefined);setError("")}} onSubmit={e=>{
    e.preventDefault()
    const raw=Object.fromEntries(new FormData(e.currentTarget))
    const resultado=viaje.safeParse({...raw,Pasajeros:Number(raw.Pasajeros)})
    if(!resultado.success){
      setDatos(undefined)
      const campo=resultado.error.issues[0].path[0]
      setError(campo==="Correo"?"Escribe un correo electrónico válido.":campo==="Telefono"?"Escribe un teléfono de 8 a 15 dígitos.":campo==="Fecha"?"Selecciona hoy o una fecha futura en Honduras.":"Revisa el campo "+String(campo)+".")
      const input=e.currentTarget.elements.namedItem(String(campo))
      if(input instanceof HTMLInputElement)input.focus()
      return
    }
    setError("")
    setDatos(resultado.data)
  }}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="titulo" className="flex items-center gap-3"><Route size={26}/>Planifica tu viaje</h2>
      <fieldset className="flex"><legend className="sr-only">Tipo de solicitud</legend>
        {["Cotización","Reserva"].map((tipo,i)=><label key={tipo}><input type="radio" name="Solicitud" value={tipo} defaultChecked={!i} className="sr-only"/><span>{tipo}</span></label>)}
      </fieldset>
    </div>
    <p>Usa localidades para indicar tu ruta. Evita datos sensibles. <a className="underline" href="#privacidad">Consulta el aviso de privacidad</a>.</p>
    <div className="campos grid grid-cols-2 gap-4 md:grid-cols-3">
      <label className="col-span-2 md:col-span-1">Nombre<input name="Nombre" placeholder="Tu nombre" autoComplete="name" required maxLength={80} pattern=".*\S.*"/></label>
      <label className="col-span-2 md:col-span-1">Teléfono<input name="Telefono" type="tel" autoComplete="tel" placeholder="+504 0000 0000" required minLength={8} maxLength={24}/></label>
      <label className="col-span-2 md:col-span-1">Correo electrónico<input name="Correo" type="email" autoComplete="email" maxLength={254} required placeholder="tu@correo.com"/></label>
      <label>Origen<input name="Origen" placeholder="¿Desde dónde?" required maxLength={100} pattern=".*\S.*"/></label>
      <label>Destino<input name="Destino" placeholder="¿Hacia dónde?" required maxLength={100} pattern=".*\S.*"/></label>
      <label>Fecha de salida<input name="Fecha" type="date" onFocus={e=>e.target.min=hoy()} required/></label>
      <label>Pasajeros<input name="Pasajeros" type="number" min="1" defaultValue="1" required/></label>
      <button className="cta col-span-2 md:col-span-2">Revisar solicitud <ArrowRight size={18}/></button>
    </div>
    {error && <p role="alert">{error}</p>}
    <div aria-live="polite">{mensaje && <div className="resumen"><strong>Resumen del viaje</strong><p>{mensaje}</p>
      <button type="button" className="guardar" onClick={guardar}>Guardar resumen del viaje</button>
      {clave && datos && <Envio key={mensaje} datos={datos} clave={clave}/>}
      {phone && datos && <button type="button" className="cta" onClick={()=>{
        medir("whatsapp_click")
        window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(mensajeWhatsApp(datos)),"_blank","noopener,noreferrer")
      }}>Continuar a WhatsApp</button>}
    </div>}</div>
    <p>{clave?"Revisa los datos antes de enviar. La solicitud no confirma una reserva.":phone?"Envía tu solicitud en WhatsApp y espera la confirmación de la empresa.":"Demostración sin envío. Usa datos de prueba y guarda el recorrido en tu dispositivo."}</p>
  </form>
}
