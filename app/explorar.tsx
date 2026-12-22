"use client"
import {ArrowUpRight,BriefcaseBusiness,Heart,Mountain,Plane,BusFront,Van,Bus} from "lucide-react"
import {opciones} from "../shared/servicios"

const iconos=[BriefcaseBusiness,Heart,Mountain,Plane]
const descripciones=[
  "Organiza los traslados de tu equipo para reuniones, eventos y jornadas de trabajo.",
  "Coordina la llegada de tus invitados y su regreso al terminar la celebración.",
  "Planea una salida en grupo con fecha, punto de encuentro y destino.",
  "Consulta el recorrido entre ciudades, hoteles y aeropuertos."
]
export function Accion({opcion,reserva=false,children,className}:{opcion?:string,reserva?:boolean,children:React.ReactNode,className?:string}){
  return <a href="#viaje" className={className} onClick={()=>window.dispatchEvent(new CustomEvent("viaje",{detail:{tipo:reserva?"Reserva":"Cotización",opcion}}))}>{children}</a>
}
export default function Explorar(){
  return <div className="wrap explorar">
    <section id="servicios">
      <small>Servicios</small><h2>¿Qué viaje tienes en mente?</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {opciones.map((tipo,i)=>{
          const Icono=iconos[i]
          return <article key={tipo}>
            <Icono size={30}/><h3>{tipo}</h3><p>{descripciones[i]}</p>
            <Accion opcion={tipo}>Cotizar <span className="sr-only">{tipo}</span><ArrowUpRight size={17}/></Accion>
          </article>
        })}
      </div>
    </section>
    <section id="flota">
      <small>Flota</small><h2>Una unidad para cada grupo</h2>
      <div className="unidades grid gap-4 sm:grid-cols-3">
        <div><BusFront/>Autobús</div><div><Bus/>Microbús</div><div><Van/>Van</div>
      </div>
      <p>Indica cuántas personas viajan y si llevan equipaje adicional. El equipo te confirmará la unidad disponible para tu recorrido.</p>
    </section>
    <section id="destinos" className="flex flex-wrap items-center justify-between gap-5">
      <div><small>Destinos y rutas</small><h2>Honduras y Centroamérica</h2>
      <p>¿Viajas fuera del país? Indica la ciudad de salida y el destino para consultar la cobertura de tu ruta en la fecha elegida.</p></div>
      <Accion className="cta">Pedir cotización</Accion>
    </section>
  </div>
}
