import {ArrowUpRight, CalendarDays, Mail, MapPin, MessageCircle, Phone, ExternalLink} from "lucide-react"
import {enlaceTelefono,telefono} from "../shared/empresa"
import Accion from "./accion"
import {numero,correo,facebook} from "./canales"

export default function Contacto(){
  const whatsapp=numero(process.env.NEXT_PUBLIC_WHATSAPP)
  const email=correo(process.env.CONTACTO_CORREO)
  const pagina=facebook(process.env.CONTACTO_FACEBOOK)
  const direccion=process.env.CONTACTO_DIRECCION?.trim()
  const horario=process.env.CONTACTO_HORARIO?.trim()
  const ciudad="Tegucigalpa, Honduras"
  const mapa="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(direccion ? direccion+", "+ciudad : ciudad)
  return <section id="contacto" aria-labelledby="contact-title">
    <div className="wrap grid gap-8 md:grid-cols-2">
      <div>
        <small>Contacto</small>
        <h2 id="contact-title">Hablemos de tu viaje</h2>
        <p>Cotiza tu recorrido, solicita una reserva o llámanos para hablar con un asesor.</p>
        <div className="acciones">
          <Accion className="cta">Solicitar cotización <ArrowUpRight size={18}/></Accion>
          <Accion reserva className="linea"><CalendarDays size={18}/>Solicitar reserva</Accion>
        </div>
      </div>
      <address>
        <a className="telefono" href={enlaceTelefono}><Phone size={24}/><span><span>Llámanos</span>{telefono}</span></a>
        <h3 className="flex items-center gap-2"><MapPin size={21}/>{ciudad}</h3>
        {direccion && <p>{direccion}</p>}
        {horario && <p>Horario de atención · {horario}</p>}
        <a href={mapa} target="_blank" rel="noopener noreferrer">{direccion?"Ver dirección en Google Maps":"Ver la ciudad en Google Maps"}<ExternalLink size={16}/></a>
        {whatsapp && <a href={"https://wa.me/"+whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp</a>}
        {email && <a href={"mailto:"+email}><Mail size={18}/>{email}</a>}
        {pagina && <a href={pagina} target="_blank" rel="noopener noreferrer">Facebook <ExternalLink size={16}/></a>}
      </address>
    </div>
  </section>
}
