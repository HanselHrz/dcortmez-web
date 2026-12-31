"use client"
import {medir} from "./analitica"
import {mensajeWhatsApp} from "../shared/whatsapp"
import {numero} from "./canales"

import {enlaceTelefono,telefono} from "../shared/empresa"
import {asesoria,type TipoUnidad} from "../shared/flota"
import {filasCompletas,filasViaje} from "../shared/resumen"
import {servicios,type Servicio} from "../shared/servicios"
import {useEffect,useRef,useState} from "react"
import {ArrowLeft, ArrowRight, Calculator, CalendarDays, Check, ChevronDown, ReceiptText} from "lucide-react"

import {coberturas,hoy,maxUnidades,requiereDetalle,viaje,type Cobertura,type Viaje} from "../shared/viaje"
import type {Eleccion} from "./accion"
import Envio from "./envio"
import Unidades from "./unidades"

type Paso="Recorrido"|"Unidades"|"Contacto"
const inicio:Record<Paso,string>={
  Recorrido:"[name=Servicio]",
  Unidades:"[name=Unidad]:checked,[name=Unidad]",
  Contacto:"[name=Nombre]"
}
const errores:Record<string,string>={
  Correo:"Escribe un correo electrónico válido.",
  Telefono:"Escribe un teléfono de 8 a 15 dígitos.",
  Fecha:"Selecciona hoy o una fecha futura en Honduras.",
  Regreso:"El regreso no puede ser anterior a la salida.",
  Unidad:"Elige un tipo de unidad o pide asesoría.",
  Unidades:"Indica cuántas unidades necesitas, de 1 a "+maxUnidades+".",
  Observaciones:"Describe la unidad o el requerimiento que necesitas."
}
function leer(form:HTMLFormElement){
  const campos=new FormData(form)
  const raw:Record<string,unknown>={}
  for(const [campo,valor] of campos)if(String(valor).trim())raw[campo]=valor
  const equipo=campos.getAll("Equipamiento")
  if(equipo.length)raw.Equipamiento=equipo
  for(const campo of ["Pasajeros","Unidades"])if(raw[campo])raw[campo]=Number(raw[campo])
  if(raw.Observaciones)raw.Observaciones=String(raw.Observaciones).replace(/\s+/g," ")
  // La cotización conserva las preferencias en pantalla pero no las envía.
  if(raw.Solicitud!=="Reserva")for(const campo of ["Unidad","Unidades","Equipamiento"])delete raw[campo]
  return raw
}

export default function Solicitud(){
  const [modo,setModo]=useState<Viaje["Solicitud"]>("Cotización")
  const reserva=modo==="Reserva"
  const pasos:Paso[]=reserva?["Recorrido","Unidades","Contacto"]:["Recorrido","Contacto"]
  const [paso,setPaso]=useState<Paso>("Recorrido")
  const [fecha,setFecha]=useState("")
  const dia=fecha?new Date(fecha+"T12:00:00Z"):null
  const [servicio,setServicio]=useState<Servicio>("Corporativo")
  const [cobertura,setCobertura]=useState<Cobertura>("Nacional")
  const [retorno,setRetorno]=useState(false)
  const [unidad,setUnidad]=useState<TipoUnidad>()
  const [detalle,setDetalle]=useState(false)
  const [observaciones,setObservaciones]=useState("")
  const [avance,setAvance]=useState<Partial<Viaje>>({})
  const [datos,setDatos]=useState<Viaje>()
  const [error,setError]=useState("")
  const ref=useRef<HTMLFormElement>(null)

  function actualizar(){
    if(!ref.current)return
    const raw=leer(ref.current) as Partial<Viaje>
    setAvance(raw)
    setDetalle(requiereDetalle(raw.Unidad,raw.Equipamiento))
  }
  useEffect(()=>{
    function elegir(event:Event){
      const {reserva,...eleccion}=(event as CustomEvent<Eleccion>).detail
      setModo(reserva?"Reserva":"Cotización")
      setPaso("Recorrido")
      setDatos(undefined)
      setError("")
      if(eleccion.servicio)setServicio(eleccion.servicio)
      if(eleccion.cobertura)setCobertura(eleccion.cobertura)
      if(eleccion.unidad)setUnidad(eleccion.unidad)
    }
    window.addEventListener("viaje",elegir)
    return ()=>window.removeEventListener("viaje",elegir)
  },[])
  useEffect(actualizar,[modo,paso,servicio,cobertura,unidad,retorno])

  function cambiar(tipo:Viaje["Solicitud"]){
    setModo(tipo)
    if(tipo==="Cotización" && paso==="Unidades")setPaso("Recorrido")
    if(tipo==="Reserva" && paso==="Contacto" && !unidad)setPaso("Unidades")
  }
  function enfocar(selector:string){
    requestAnimationFrame(()=>ref.current?.querySelector<HTMLElement>(selector)?.focus())
  }
  function ir(destino:Paso){
    setPaso(destino)
    setDatos(undefined)
    setError("")
    enfocar(inicio[destino])
  }
  function rechazar(campo:string){
    setDatos(undefined)
    setError(errores[campo]??"Revisa el campo "+campo+".")
    setPaso(["Nombre","Telefono","Correo"].includes(campo)?"Contacto":
      ["Unidad","Unidades","Equipamiento"].includes(campo) || (campo==="Observaciones" && reserva)?"Unidades":"Recorrido")
    enfocar(campo==="Unidad"?inicio.Unidades:"[name="+campo+"]")
  }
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
  const etapas=[...pasos,"Resumen"]
  const etapa=datos?etapas.length-1:pasos.indexOf(paso)
  const parcial=filasViaje(avance).filter(([campo])=>campo!=="Solicitud")
  const breve=[
    avance.Origen && avance.Destino && avance.Origen+" → "+avance.Destino,
    avance.Fecha,
    avance.Pasajeros && avance.Pasajeros+(avance.Pasajeros===1?" pasajero":" pasajeros"),
    avance.Unidad && avance.Unidad+(avance.Unidades?" × "+avance.Unidades:"")
  ].filter(Boolean).join(" · ")
  const lugar=cobertura==="Internacional"?"Ciudad y país":undefined
  // Un solo campo cambia de paso según la modalidad para conservar lo escrito.
  const notas=<label className="ancho">{!reserva?"Observaciones (opcional)":detalle?"Describe lo que necesitas":"Requerimientos especiales (opcional)"}
    <textarea name="Observaciones" rows={2} maxLength={300} required={reserva && detalle} value={observaciones} onChange={e=>setObservaciones(e.target.value)}
      placeholder={reserva?"Ej. accesibilidad, equipaje voluminoso o paradas":"Ej. equipaje adicional"}/></label>

  return <form data-modo={reserva?"reserva":"cotizacion"} ref={ref} noValidate id="viaje" method="post" aria-labelledby="titulo" onChange={()=>{setDatos(undefined);setError("");actualizar()}} onSubmit={e=>{
    e.preventDefault()
    const form=e.currentTarget
    if(paso==="Unidades" && !unidad){rechazar("Unidad");return}
    for(const input of form.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>("div[data-activo=true] :is(input,textarea)")){
      if(!input.reportValidity())return
    }
    const raw=leer(form)
    if(raw.Regreso && String(raw.Regreso)<String(raw.Fecha)){rechazar("Regreso");return}
    if(paso!=="Contacto"){ir(pasos[pasos.indexOf(paso)+1]);return}
    if(reserva && !unidad){rechazar("Unidad");return}
    const resultado=viaje.safeParse(raw)
    if(!resultado.success){rechazar(String(resultado.error.issues[0].path[0]));return}
    setError("")
    setDatos(resultado.data)
    enfocar(".resumen")
  }}>
    <fieldset className="modos">
      <legend className="sr-only">Tipo de solicitud</legend>
      {(["Cotización","Reserva"] as const).map(tipo=>
        <label key={tipo}>
          <input type="radio" name="Solicitud" value={tipo} checked={tipo===modo} onChange={()=>cambiar(tipo)} className="sr-only"/>
          <span>{tipo==="Reserva"?<CalendarDays size={21}/>:<Calculator size={21}/>}{tipo}
            {tipo===modo && <Check className="marca-activa" size={17}/>}
          </span>
        </label>
      )}
    </fieldset>
    <div className="presentacion" aria-live="polite">
      {reserva?<div className="calendario" aria-hidden="true">
        <b>{dia?dia.toLocaleDateString("es-HN",{month:"short",timeZone:"UTC"}):"Salida"}</b>
        {dia?dia.getUTCDate():<CalendarDays size={27}/>}
      </div>:<div className="recibo"><ReceiptText size={32}/></div>}
      <div>
        <h2 id="titulo">{reserva?"Solicita tu reserva":"Cotiza tu viaje"}</h2>
        <p>{reserva?"Elige la fecha, la unidad y el equipamiento que prefieres. Tu reserva quedará pendiente hasta que D’Cortmez confirme la disponibilidad.":"Cuéntanos el recorrido y cuántos viajan. Te enviaremos una propuesta de precio sin compromiso."}</p>
      </div>
    </div>
    <p>Usa localidades para indicar tu ruta. Evita datos sensibles. <a className="underline" href="#privacidad">Consulta el aviso de privacidad</a>.</p>
    <p className="sr-only" aria-live="polite">Paso {etapa+1} de {etapas.length}: {etapas[etapa]}</p>
    <ol className="pasos" aria-hidden="true">
      {etapas.map((nombre,i)=><li key={nombre} data-estado={i<etapa?"hecho":i===etapa?"actual":"pendiente"}><b>{i<etapa?<Check size={15}/>:i+1}</b>{nombre}</li>)}
    </ol>
    {!datos && (paso!=="Recorrido" || (reserva && unidad)) && <details className="avance">
      <summary><span><b>Tu solicitud</b> {breve}</span><ChevronDown size={18}/></summary>
      <dl>{parcial.map(([campo,valor])=><div key={campo}><dt>{campo}: </dt><dd>{valor}</dd></div>)}</dl>
    </details>}
    <div data-activo={paso==="Recorrido"} className={paso==="Recorrido"?"campos grid grid-cols-2 gap-4 md:grid-cols-3":"hidden"}>
      <label>Servicio<select name="Servicio" value={servicio} onChange={e=>setServicio(e.target.value as Servicio)}>{servicios.map(s=><option key={s.valor} value={s.valor}>{s.titulo}</option>)}</select></label>
      <label>Tipo de viaje<select name="Cobertura" value={cobertura} onChange={e=>setCobertura(e.target.value as Cobertura)}>{coberturas.map(c=><option key={c} value={c}>{c==="Nacional"?"Dentro de Honduras":"Internacional"}</option>)}</select></label>
      <label>Trayecto<select value={retorno?"ambos":"ida"} onChange={e=>setRetorno(e.target.value==="ambos")}><option value="ida">Solo ida</option><option value="ambos">Ida y regreso</option></select></label>
      <label>Origen<input name="Origen" placeholder={lugar??"¿Desde dónde?"} required maxLength={100} pattern=".*\S.*"/></label>
      <label>Destino<input name="Destino" placeholder={lugar??"¿Hacia dónde?"} required maxLength={100} pattern=".*\S.*"/></label>
      <label>Pasajeros<input name="Pasajeros" type="number" inputMode="numeric" min="1" defaultValue="1" required/></label>
      <label>Fecha de salida<input name="Fecha" type="date" onChange={e=>setFecha(e.currentTarget.value)} onFocus={e=>{e.target.min=hoy()}} required/></label>
      <label>Hora de salida (opcional)<input type="time" name="Hora"/></label>
      {retorno && <label>Fecha de regreso<input type="date" required name="Regreso"/></label>}
      {!reserva && notas}
      <button className="cta">Continuar <ArrowRight size={18}/></button>
    </div>
    <div data-activo={paso==="Unidades"} className={paso==="Unidades"?"":"hidden"}>
      <Unidades unidad={unidad} elegir={setUnidad}/>
      <div className="campos grid grid-cols-2 gap-4 md:grid-cols-3">
        <label>Cantidad de unidades{unidad===asesoria?" (opcional)":""}<input name="Unidades" type="number" inputMode="numeric" min="1" max={maxUnidades} required={reserva && unidad!==asesoria} placeholder="Ej. 1"/></label>
        {reserva && notas}
        <button type="button" className="cta volver" onClick={()=>ir("Recorrido")}><ArrowLeft size={18}/> Volver</button>
        <button className="cta">Continuar <ArrowRight size={18}/></button>
      </div>
    </div>
    <div data-activo={paso==="Contacto"} className={paso==="Contacto"?"campos grid grid-cols-2 gap-4 md:grid-cols-3":"hidden"}>
      <label>Nombre<input name="Nombre" placeholder="Tu nombre" autoComplete="name" required maxLength={80} pattern=".*\S.*"/></label>
      <label>Teléfono<input name="Telefono" type="tel" autoComplete="tel" placeholder="+504 0000 0000" required minLength={8} maxLength={24}/></label>
      <label>Correo electrónico<input name="Correo" type="email" autoComplete="email" maxLength={254} required placeholder="tu@correo.com"/></label>

      <button type="button" className="cta volver" onClick={()=>ir(reserva?"Unidades":"Recorrido")}><ArrowLeft size={18}/> Volver</button>
      <button className="cta">{reserva?"Revisar reserva":"Revisar cotización"} <ArrowRight size={18}/></button>
    </div>
    {error && <p role="alert">{error}</p>}
    <div aria-live="polite">{datos && <div className="resumen" tabIndex={-1}><strong>{reserva?"Solicitud de reserva · Sin confirmar":"Solicitud de cotización · Precio por consultar"}</strong>
      <dl>{filasCompletas(datos).map(([campo,valor])=><div key={campo}><dt>{campo}: </dt><dd>{valor}</dd></div>)}</dl>
      {reserva && <p>La unidad, el equipamiento y la fecha están sujetos a disponibilidad y a la confirmación de D’Cortmez.</p>}
      <button type="button" className="guardar" onClick={guardar}>Guardar resumen del viaje</button>
      {clave && <Envio key={JSON.stringify(datos)} datos={datos} clave={clave}/>}
      {phone && <button type="button" className="cta" onClick={()=>{
        medir("whatsapp_click")
        window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(mensajeWhatsApp(datos)),"_blank","noopener,noreferrer")
      }}>Continuar a WhatsApp</button>}
    </div>}</div>
    <p>{clave?"Revisa los datos antes de enviar. La solicitud no confirma una reserva.":phone?"Envía tu solicitud en WhatsApp y espera la confirmación de la empresa.":"Demostración sin envío. Usa datos de prueba y guarda el recorrido en tu dispositivo."} ¿Prefieres hablar con un asesor? <a className="underline" href={enlaceTelefono}>Llama al {telefono}</a>.</p>
  </form>
}
