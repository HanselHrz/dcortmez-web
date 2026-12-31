import {ArrowUpRight,FileCheck2,Globe,MapPinned,Wallet} from "lucide-react"
import {bancos,respaldosVisibles} from "../shared/empresa"
import {origen} from "../shared/seo"
import Accion from "./accion"

export function Cobertura(){
  return <section id="destinos" className="wrap">
    <div className="encabezado">
      <div><small>Cobertura</small><h2>Te llevamos dentro y fuera de Honduras</h2></div>
      <p>Ofrecemos servicios de transporte nacional e internacional para empresas, instituciones, grupos y particulares. Nuestro equipo coordina cada traslado de acuerdo con las necesidades de tu viaje.</p>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      <article className="nacional">
        <MapPinned size={30}/><h3>Viajes nacionales</h3>
        <p>Traslados empresariales, excursiones y viajes particulares entre ciudades de Honduras.</p>
        <Accion cobertura="Nacional">Cotizar viaje nacional <ArrowUpRight size={17}/></Accion>
      </article>
      <article className="internacional">
        <Globe size={30}/><h3>Viajes internacionales</h3>
        <p>Traslados turísticos, institucionales y de grupos. Indica la ciudad y el país, y revisamos la ruta para tu fecha.</p>
        <Accion cobertura="Internacional">Cotizar viaje internacional <ArrowUpRight size={17}/></Accion>
      </article>
    </div>
  </section>
}

export function Institucional(){
  const visibles=respaldosVisibles(!!origen)
  return <section id="institucional" className="wrap institucional">
    <div>
      <small>Respaldo institucional</small>
      <h2>Confianza y respaldo institucional</h2>
      <p>Si tu empresa o institución necesita revisar permisos, documentación legal o acreditaciones para contratar, solicítalos a nuestro equipo.</p>
      {visibles.length>0 && <ul className="grid gap-3 sm:grid-cols-2">
        {visibles.map(r=><li key={r.sigla}>
          {r.logo?<img src={r.logo.src} alt={r.logo.alt} width={r.logo.width} height={r.logo.height} loading="lazy"/>:<FileCheck2 size={26}/>}
          <div><h3>{r.sigla}</h3><p>{r.institucion}</p>
            <span className={r.tipo?"verificado":"pendiente"}>{r.tipo?[r.tipo,r.detalle].filter(Boolean).join(" · "):"Documentación por verificar"}</span></div>
        </li>)}
      </ul>}
    </div>
    <aside aria-labelledby="pagos">
      <Wallet size={26}/>
      <h3 id="pagos">Pagos empresariales</h3>
      <p>Facilitamos tus pagos mediante nuestras cuentas empresariales en {bancos.join(" y ")}.</p>
      <p>Nuestro equipo comercial te dará los datos para realizar el pago.</p>
    </aside>
  </section>
}
