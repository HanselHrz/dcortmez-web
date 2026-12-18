import Privacidad from "./privacidad"
import Contacto from "./contacto"
import Explorar from "./explorar"
import { ArrowUpRight, MapPin, Plus } from "lucide-react"
import Solicitud from "./solicitud"

const preguntas = [
  ["¿Qué datos necesito para cotizar?", "Indica tu nombre, teléfono, correo electrónico, punto de salida, destino, fecha y número de pasajeros. Con esos datos podemos revisar el recorrido y calcular el precio."],
  ["¿Cómo sé si mi reserva está confirmada?", "La solicitud inicia la consulta. Espera a que D’Cortmez confirme directamente la disponibilidad, el precio y los detalles de salida."],
  ["¿Cómo consulto si cubren mi destino?", "Escribe la localidad de origen y la de destino en el formulario. El equipo revisará si puede cubrir esa ruta en la fecha indicada."]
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
    <header id="inicio" className="wrap flex flex-wrap items-center justify-between">
      <Marca/>
      <nav aria-label="Principal" className="flex justify-between gap-6 lg:gap-10">
        <a href="#servicios">Servicios</a><a href="#destinos">Destinos</a><a href="#galeria">Galería</a><a href="#empresa">Nosotros</a><a href="#preguntas">Preguntas</a><a href="#contacto">Contacto</a>
      </nav>
      <a className="cta" href="#viaje">Cotizar <ArrowUpRight size={18}/></a>
    </header>
    <main id="principal" tabIndex={-1}>
      <section className="hero">
        <div className="wrap">
          <div className="intro">
            <small className="flex items-center gap-2"><MapPin size={16}/> Tegucigalpa, Honduras</small>
            <h1>¿A dónde<br/><em>viajamos?</em></h1>
            <p>Cuéntanos tu ruta y cuántos viajan. Te ayudamos a consultar el precio y la disponibilidad del transporte para tu grupo.</p>
          </div>
        </div>
      </section>
      <div className="wrap"><Solicitud/></div>
      <Explorar/>
      <div className="wrap lower grid gap-10 md:grid-cols-2">
        <section id="empresa"><small>Desde 2019</small><h2>Somos D’Cortmez</h2>
          <p>Inversiones D’Cortmez S. de R. L. nació en Tegucigalpa el 24 de abril de 2019. Para organizar el transporte de tu grupo, revisamos contigo el recorrido, la fecha y la cantidad de pasajeros.</p>
        </section>
        <section id="preguntas"><h2>Preguntas frecuentes</h2>
          {preguntas.map(([q,a])=><details key={q}><summary className="flex items-center justify-between gap-3">{q}<Plus size={18}/></summary><p>{a}</p></details>)}
        </section>
      </div>
      <Contacto/>
      <Privacidad/>
    </main>
    <footer className="wrap flex flex-wrap items-center justify-between gap-4"><Marca/><span>© {new Date().getFullYear()} Inversiones D’Cortmez S. de R. L.</span><a href="#privacidad">Privacidad</a><a href="#inicio">Volver arriba ↑</a></footer>
  </>
}
