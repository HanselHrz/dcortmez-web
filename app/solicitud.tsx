"use client"
import {useState} from "react"
export default function Solicitud(){
 const [link,setLink]=useState("")
 const phone=process.env.NEXT_PUBLIC_WHATSAPP
 const enabled=phone && /^[1-9]\d{7,14}$/.test(phone)
 return <form id="viaje" onChange={()=>setLink("")} onSubmit={e=>{
   e.preventDefault()
   const data=new FormData(e.currentTarget)
   const message=Array.from(data.entries(),([k,v])=>k+": "+String(v).trim()).join("\n")
   if(enabled)setLink("https://wa.me/"+phone+"?text="+encodeURIComponent(message))
 }}>
 <h2>Tu viaje</h2>
 <label>Quiero solicitar<select name="Solicitud"><option>Cotización</option><option>Reserva</option></select></label>
 <label>Nombre<input name="Nombre" required maxLength={80} autoComplete="name" pattern=".*\S.*"/></label>
 <label>Origen<input name="Origen" required maxLength={100} pattern=".*\S.*"/></label>
 <label>Destino<input name="Destino" required maxLength={100} pattern=".*\S.*"/></label>
 <label>Fecha de salida<input name="Fecha" type="date" required/></label>
 <label>Pasajeros<input name="Pasajeros" type="number" min="1" required/></label>
 {link?<a href={link} target="_blank" rel="noopener noreferrer">Abrir WhatsApp y enviar ↗</a>:<button disabled={!enabled}>Preparar mensaje →</button>}
 <p>{enabled?"Envía el mensaje en WhatsApp. La empresa confirmará la disponibilidad.":"Vista previa · Envío desactivado hasta configurar el número de WhatsApp."}</p>
 </form>
}
