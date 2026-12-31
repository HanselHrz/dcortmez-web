import {Armchair,CirclePlus,Headset,Luggage,MessageCircleQuestion,Snowflake,Tv,Usb,Volume2,Wifi,type LucideIcon} from "lucide-react"
import {asesoria,equipamientos,flota,otraUnidad,tiposUnidad,type Equipamiento,type TipoUnidad} from "../shared/flota"
import Silueta from "./silueta"

const iconos:Record<Equipamiento,LucideIcon>={
  "Aire acondicionado":Snowflake,"Asientos reclinables":Armchair,"Conexión WiFi":Wifi,"Puertos USB":Usb,
  "Sistema de sonido":Volume2,"Televisor":Tv,"Espacio para equipaje":Luggage,"Otros requerimientos":CirclePlus
}
function Imagen({tipo}:{tipo:TipoUnidad}){
  if(tipo===asesoria)return <Headset size={30}/>
  if(tipo===otraUnidad)return <MessageCircleQuestion size={30}/>
  const foto=flota.find(u=>u.tipo===tipo)?.foto
  return foto?<img src={foto.src} alt="" width={foto.width} height={foto.height}/>:<Silueta tipo={tipo}/>
}
export default function Unidades({unidad,elegir}:{unidad?:TipoUnidad,elegir:(tipo:TipoUnidad)=>void}){
  return <>
    <fieldset className="tarjetas">
      <legend>¿Qué tipo de unidad prefieres?</legend>
      <div className="grid gap-2 sm:gap-3 grid-cols-2 md:grid-cols-3">
        {tiposUnidad.map(tipo=><label key={tipo}>
          <input type="radio" className="sr-only" name="Unidad" value={tipo} checked={tipo===unidad} onChange={()=>elegir(tipo)}/>
          <span><i><Imagen tipo={tipo}/></i>{tipo}</span>
        </label>)}
      </div>
    </fieldset>
    <fieldset className="equipo">
      <legend>¿Qué equipamiento te gustaría? <span>Opcional, puedes elegir varios</span></legend>
      <div className="flex flex-wrap gap-2">
        {equipamientos.map(nombre=>{
          const Icono=iconos[nombre]
          return <label key={nombre}>
            <input type="checkbox" className="sr-only" name="Equipamiento" value={nombre}/>
            <span><Icono size={18}/>{nombre}</span>
          </label>
        })}
      </div>
    </fieldset>
    <p>Son preferencias. D’Cortmez confirmará la unidad y el equipamiento disponibles para tu fecha.</p>
  </>
}
