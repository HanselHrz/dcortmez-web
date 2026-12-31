import {ArrowUpRight,Headset,IdCard,LifeBuoy,Phone,RefreshCw,Route,ShieldCheck,Sparkles,UsersRound,Wrench,Zap,ClipboardCheck,MapPinned} from "lucide-react"
import {enlaceTelefono,fotoMantenimiento,type Foto} from "../shared/empresa"
import Accion from "./accion"
import Silueta from "./silueta"

const foto=fotoMantenimiento as Foto|undefined
const cuidados=[
  [Wrench,"Mantenimiento de las unidades"],
  [ClipboardCheck,"Revisión mecánica"],
  [UsersRound,"Personal mecánico"],
  [ShieldCheck,"Seguridad de los pasajeros"]
] as const

export function Calidad(){
  return <section id="seguridad">
    <div className="wrap calidad">
      <figure className="taller">
        {foto?<img src={foto.src} alt={foto.alt} width={foto.width} height={foto.height} loading="lazy"/>:<>
          <div className="foso" aria-hidden="true">
            <span><Wrench size={24}/></span><span><ShieldCheck size={24}/></span><span><Sparkles size={24}/></span>
            <Silueta tipo="Bus grande"/>
          </div>
          <figcaption>Ilustración</figcaption>
        </>}
      </figure>
      <div>
        <small>Mantenimiento y seguridad</small>
        <h2>Tu seguridad comienza antes de cada viaje</h2>
        <p>En D’Cortmez trabajamos junto a nuestro personal mecánico para mantener nuestras unidades en óptimas condiciones y ofrecer traslados seguros, cómodos y confiables.</p>
        <ul className="cuidados">
          {cuidados.map(([Icono,titulo])=><li key={titulo}><Icono size={22}/>{titulo}</li>)}
        </ul>
      </div>
      <div className="limpieza">
        <Sparkles size={30}/>
        <div><h3>Un viaje cómodo comienza con una unidad limpia</h3>
          <p>Estamos comprometidos con la limpieza y el cuidado de nuestras unidades para brindar a nuestros pasajeros una experiencia agradable y confortable durante cada recorrido.</p></div>
      </div>
    </div>
  </section>
}

const garantias=[
  [Zap,"Capacidad de respuesta"],
  [LifeBuoy,"Atención ante imprevistos"],
  [Route,"Coordinación logística"],
  [RefreshCw,"Continuidad del servicio"]
] as const

export function Respaldo(){
  return <section id="respaldo">
    <div className="wrap">
      <div>
        <small>Unidades de respaldo</small>
        <h2>Tu traslado cuenta con respaldo</h2>
        <p>Contamos con unidades de respaldo y un equipo logístico preparado para atender imprevistos y dar continuidad a tus traslados.</p>
        <Accion servicio="Corporativo" className="cta">Cotizar para mi empresa <ArrowUpRight size={18}/></Accion>
      </div>
      <div className="relevo" aria-hidden="true">
        <div><Silueta tipo="Bus grande"/><b>Unidad en ruta</b></div>
        <div><Silueta tipo="Bus grande"/><b>Unidad de respaldo</b></div>
      </div>
      <ul className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {garantias.map(([Icono,titulo])=><li key={titulo}><Icono size={22}/>{titulo}</li>)}
      </ul>
    </div>
  </section>
}

const equipo=[
  [IdCard,"Conductores"],
  [Wrench,"Personal mecánico"],
  [ClipboardCheck,"Equipo logístico"],
  [Headset,"Atención al cliente"],
  [MapPinned,"Coordinación de traslados"]
] as const

export function Nosotros(){
  return <section id="empresa" className="wrap nosotros">
    <img src="/equipo.webp" loading="lazy" width="1078" height="723" alt="Logotipo de D’Cortmez bordado en dorado sobre el uniforme negro"/>
    <div>
      <small>Nuestro equipo · Desde 2019</small>
      <h2>Movilizamos a tu equipo con confianza</h2>
      <p>En D’Cortmez contamos con un equipo logístico comprometido con cumplir tus expectativas. Coordinamos cada traslado con responsabilidad, puntualidad y honradez para que puedas confiar en nosotros en cada recorrido.</p>
      <p>Nuestro equipo está conformado por personal altamente cualificado y comprometido con brindar un servicio responsable, puntual y confiable.</p>
      <ul className="roles">
        {equipo.map(([Icono,rol])=><li key={rol}><Icono size={18}/>{rol}</li>)}
      </ul>
      <p className="cierre"><UsersRound size={24}/>Permítenos ser parte de la movilización de tu personal.</p>
      <div className="acciones">
        <Accion className="cta">Solicitar cotización</Accion>
        <a className="linea" href={enlaceTelefono}><Phone size={17}/>Hablar con un asesor</a>
      </div>
      <p className="historia">Inversiones D’Cortmez S. de R. L. nació en Tegucigalpa el 24 de abril de 2019.</p>
    </div>
  </section>
}
