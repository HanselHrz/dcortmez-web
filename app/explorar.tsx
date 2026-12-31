import {ArrowUpRight,BriefcaseBusiness,Building2,GraduationCap,Headset,Heart,Landmark,Mountain,UsersRound,type LucideIcon} from "lucide-react"
import {asesoria,flota,type Unidad} from "../shared/flota"
import {servicios,tituloServicio,type Servicio} from "../shared/servicios"
import Accion from "./accion"
import Silueta from "./silueta"

const iconos:Record<Servicio,LucideIcon>={
  Corporativo:BriefcaseBusiness,Institucional:Building2,Educativo:GraduationCap,Bancario:Landmark,
  Traslados:UsersRound,"Bodas y eventos":Heart,Excursiones:Mountain
}
const grupos=[
  ["organizaciones","Empresas e instituciones","sm:grid-cols-2 lg:grid-cols-4"],
  ["particulares","Grupos y particulares","md:grid-cols-3"]
] as const

function Ficha({unidad:u}:{unidad:Unidad}){
  const datos=([
    ["Capacidad",u.capacidad],
    ["Características",u.caracteristicas?.join(", ")],
    ["Equipamiento",u.equipamiento?.join(", ")],
    ["Recomendada para",u.servicios?.map(tituloServicio).join(", ")]
  ] as const).filter(([,valor])=>valor)
  return <article>
    {u.foto?<img src={u.foto.src} alt={u.foto.alt} width={u.foto.width} height={u.foto.height} loading="lazy"/>:<Silueta tipo={u.tipo}/>}
    <h3>{u.tipo}</h3>
    <p>{u.descripcion}</p>
    {datos.length>0 && <dl>{datos.map(([campo,valor])=><div key={campo}><dt>{campo}</dt><dd>{valor}</dd></div>)}</dl>}
    <Accion reserva unidad={u.tipo}>Solicitar reserva<span className="sr-only"> con {u.tipo}</span> <ArrowUpRight size={17}/></Accion>
  </article>
}
export default function Explorar(){
  return <div className="wrap explorar">
    <section id="servicios">
      <small>Servicios</small><h2>¿A quién vamos a movilizar?</h2>
      {grupos.map(([grupo,titulo,columnas])=><div key={grupo} className={"grupo "+grupo}>
        <h3>{titulo}</h3>
        <div className={"grid gap-3 sm:gap-4 "+columnas}>
          {servicios.filter(s=>s.grupo===grupo).map(s=>{
            const Icono=iconos[s.valor]
            return <article key={s.valor}>
              <Icono size={28}/>
              <h4>{s.titulo}</h4><p>{s.descripcion}</p>
              <Accion servicio={s.valor}>Cotizar <span className="sr-only">{s.titulo}</span><ArrowUpRight size={17}/></Accion>
            </article>
          })}
        </div>
      </div>)}
    </section>
    <section id="flota">
      <div className="encabezado">
        <div><small>Flota</small><h2>Una flota preparada para cada necesidad</h2></div>
        <p>Contamos con una amplia flota de transporte para atender las necesidades de empresas, instituciones, centros educativos y grupos particulares, adaptándonos a las características de cada traslado.</p>
      </div>
      <div className="fichas grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        {flota.map(u=><Ficha key={u.tipo} unidad={u}/>)}
      </div>
      <div className="asesor">
        <Headset size={26}/>
        <p><strong>¿Buscas alquiler de buses en Honduras y no sabes qué unidad elegir?</strong> Cuéntanos cuántas personas viajan y te orientamos. La unidad y su equipamiento se confirman según disponibilidad.</p>
        <Accion reserva unidad={asesoria} className="linea">Pedir asesoría</Accion>
      </div>
    </section>
  </div>
}
