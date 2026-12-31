import Navegacion from "./navegacion"
import Privacidad from "./privacidad"
import Contacto from "./contacto"
import Explorar from "./explorar"
import Accion from "./accion"
import {Calidad,Nosotros,Respaldo} from "./compromiso"
import {Cobertura,Institucional} from "./confianza"
import { ArrowUpRight, CalendarDays, Globe, LifeBuoy, Phone, Plus, Route, UsersRound } from "lucide-react"
import Solicitud from "./solicitud"
import {enlaceTelefono,telefono} from "../shared/empresa"

const beneficios=[
  [Globe,"Cobertura nacional e internacional"],
  [LifeBuoy,"Unidades de respaldo"],
  [UsersRound,"Personal cualificado"],
  [Route,"Coordinación logística"]
] as const
const preguntas = [
  ["¿Qué datos necesito para cotizar?", "Indica tu nombre, teléfono, correo electrónico, punto de salida, destino, fecha y número de pasajeros. Con esos datos podemos revisar el recorrido y calcular el precio."],
  ["¿Cómo sé si mi reserva está confirmada?", "La solicitud inicia la consulta. Espera a que D’Cortmez confirme directamente la disponibilidad, el precio y los detalles de salida."],
  ["¿Puedo elegir el tipo de unidad y el equipamiento?", "Sí. Al solicitar una reserva puedes indicar la unidad, la cantidad y el equipamiento que prefieres, o pedir asesoría. El equipo te confirmará lo que está disponible para tu fecha."],
  ["¿Ofrecen transporte de personal para empresas e instituciones?", "Sí. Coordinamos la movilización de colaboradores y personal institucional. Elige el servicio que corresponde a tu organización y describe el recorrido para recibir una propuesta."],
  ["¿Puedo consultar una ruta internacional?", "Sí. Elige viaje internacional en el formulario y escribe la ciudad y el país de origen y destino. El equipo revisará si puede cubrir esa ruta en la fecha indicada."],
  ["¿Qué ocurre si surge un imprevisto con la unidad?", "Contamos con unidades de respaldo y un equipo logístico que coordina la continuidad del traslado."]
]
function Marca(){
  return <a href="#inicio" className="marca flex items-center gap-2">
    <img src="/marca.webp" width="62" height="56" alt=""/>
    <span>D’Cortmez<small>Inversiones y Transporte</small></span>
  </a>
}
export default function Home(){
  return <>
    <a className="saltar" href="#principal">Saltar al contenido</a>
    <div id="inicio"/>
    <header>
      <div className="wrap flex items-center justify-between">
        <Marca/>
        <Navegacion/>
      </div>
    </header>
    <main id="principal" tabIndex={-1}>
      <section className="hero">
        <div className="intro">
          <small>Tu destino, nuestro compromiso</small>
          <h1>Transporte de pasajeros <em>en Honduras</em></h1>
          <p>Movilizamos empresas, instituciones y grupos con una amplia flota, personal cualificado y respaldo logístico para viajes nacionales e internacionales.</p>
          <div className="acciones">
            <Accion className="cta">Solicitar cotización <ArrowUpRight size={19}/></Accion>
            <Accion reserva className="linea"><CalendarDays size={18}/>Solicitar reserva</Accion>
          </div>
        </div>
        <figure><img src="/flota.webp" srcSet="/flota-movil.webp 900w, /flota.webp 1672w" sizes="(max-width: 1100px) 100vw, 57vw" width="1672" height="941" fetchPriority="high" alt="Ilustración de un autobús, un microbús y una van en una carretera de montaña"/><figcaption>Imagen ilustrativa</figcaption></figure>
      </section>
      <ul className="wrap beneficios" aria-label="Beneficios">
        {beneficios.map(([Icono,texto])=><li key={texto}><Icono size={24}/>{texto}</li>)}
      </ul>
      <Explorar/>
      <Calidad/>
      <Respaldo/>
      <Nosotros/>
      <Cobertura/>
      <Institucional/>
      <div className="cotizador"><div className="wrap"><Solicitud/></div></div>
      <section id="preguntas" className="wrap preguntas">
        <div><small>Preguntas frecuentes</small><h2>Antes de viajar</h2>
          <p>¿Tienes otra duda? Llámanos al <a href={enlaceTelefono}>{telefono}</a>.</p></div>
        <div>{preguntas.map(([q,a])=><details key={q}><summary className="flex items-center justify-between gap-3">{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>
      <Contacto/>
      <Privacidad/>
    </main>
    <footer className="wrap flex flex-wrap items-center justify-between gap-4"><Marca/><a href={enlaceTelefono}><Phone size={15}/>{telefono}</a><span>© {new Date().getFullYear()} Inversiones D’Cortmez S. de R. L.</span><a href="#privacidad">Privacidad</a><a href="#inicio">Volver arriba ↑</a></footer>
  </>
}
