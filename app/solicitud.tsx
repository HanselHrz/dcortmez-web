"use client"
import {numero} from "./canales"

import {useState} from "react"
import {ArrowRight, Route} from "lucide-react"

function hoy(){
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Tegucigalpa"}).format(new Date())
}
export default function Solicitud(){
  const [mensaje,setMensaje]=useState("")
  const phone=numero(process.env.NEXT_PUBLIC_WHATSAPP)
  const enabled=Boolean(phone)
  return <form id="viaje" aria-labelledby="titulo" onChange={()=>setMensaje("")} onSubmit={e=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const fecha=e.currentTarget.elements.namedItem("Fecha") as HTMLInputElement
    fecha.min=hoy()
    if(!fecha.reportValidity())return
    setMensaje(Array.from(data.entries(),([k,v])=>k+": "+String(v).trim()).join("\n"))
  }}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="titulo" className="flex items-center gap-3"><Route size={26}/>Planifica tu viaje</h2>
      <fieldset className="flex"><legend className="sr-only">Tipo de solicitud</legend>
        {["Cotización","Reserva"].map((tipo,i)=><label key={tipo}><input type="radio" name="Solicitud" value={tipo} defaultChecked={!i} className="sr-only"/><span>{tipo}</span></label>)}
      </fieldset>
    </div>
    <div className="campos grid grid-cols-2 gap-4 md:grid-cols-3">
      <label className="col-span-2 md:col-span-1">Nombre<input name="Nombre" placeholder="Tu nombre" autoComplete="name" required maxLength={80} pattern=".*\S.*"/></label>
      <label>Origen<input name="Origen" placeholder="¿Desde dónde?" required maxLength={100} pattern=".*\S.*"/></label>
      <label>Destino<input name="Destino" placeholder="¿Hacia dónde?" required maxLength={100} pattern=".*\S.*"/></label>
      <label>Fecha de salida<input name="Fecha" type="date" onFocus={e=>e.target.min=hoy()} required/></label>
      <label>Pasajeros<input name="Pasajeros" type="number" min="1" defaultValue="1" required/></label>
      <button className="cta col-span-2 md:col-span-1">Revisar solicitud <ArrowRight size={18}/></button>
    </div>
    <div aria-live="polite">{mensaje && <div className="resumen"><strong>Resumen del viaje</strong><p>{mensaje}</p>
      {enabled && <a className="cta" href={"https://wa.me/"+phone+"?text="+encodeURIComponent(mensaje)} target="_blank" rel="noopener noreferrer">Continuar a WhatsApp</a>}
    </div>}</div>
    <p>{enabled?"Envía tu solicitud en WhatsApp y espera la confirmación de la empresa.":"Vista previa disponible. El envío por WhatsApp aún no está habilitado."}</p>
  </form>
}
