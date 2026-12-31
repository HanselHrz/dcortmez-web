import {ExternalLink,Fuel,Navigation} from "lucide-react"
import type {CSSProperties} from "react"
import {oficina} from "../shared/empresa"
import {trazos} from "./mapa-datos"

// Posición en metros desde la oficina, hacia el este y el sur.
const en=(x:number,y:number)=>({"--x":x,"--y":y}) as CSSProperties

// Mapa propio, sin llamadas a terceros ni cookies.
function Mapa(){
  return <div className="mapa">
    <svg viewBox="-300 -190 600 380" role="img" aria-label="Mapa de la oficina de D’Cortmez, al oeste de la carretera Tegucigalpa–Danlí y junto a la Gasolinera American">
      <path className="bosque" d={trazos.bosque}/>
      <g className="borde"><path strokeWidth="8" d={trazos.calles}/><path strokeWidth="5" d={trazos.accesos}/></g>
      <g className="via"><path strokeWidth="6" d={trazos.calles}/><path strokeWidth="3.5" d={trazos.accesos}/></g>
      <path className="filo" strokeWidth="14" d={trazos.carretera}/>
      <path className="carretera" strokeWidth="11" d={trazos.carretera}/>
      <path className="edificios" d={trazos.edificios}/>
      <path className="sede" d={trazos.oficina}/>
    </svg>
    <span className="ruta" aria-hidden="true" style={en(76,-92)}>↑ Tegucigalpa</span>
    <span className="ruta" aria-hidden="true" style={en(44,88)}>CA-6 · Danlí ↓</span>
    <span className="lugar" aria-hidden="true" style={en(34,-2)}><Fuel size={15}/>Gasolinera American</span>
    <i aria-hidden="true"/>
    <strong aria-hidden="true" style={en(0,-9)}><span>D’Cortmez</span></strong>
    <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a>
  </div>
}

export default function Oficina({direccion,horario}:{direccion?:string,horario?:string}){
  return <div className="oficina" id="oficina">
    <Mapa/>
    <div>
      <small>Ubicación</small>
      <h3>Nuestra oficina</h3>
      <b>{direccion||oficina.via}</b>
      <p>{oficina.referencia}. Tegucigalpa, Honduras.</p>
      <dl>
        <div><dt>Código en Google Maps</dt><dd><a href={oficina.mapa} target="_blank" rel="noopener noreferrer">{oficina.codigo}</a></dd></div>
        {horario && <div><dt>Horario de atención</dt><dd>{horario}</dd></div>}
      </dl>
      <div className="acciones">
        <a className="cta" href={oficina.ruta} target="_blank" rel="noopener noreferrer"><Navigation size={18}/>Cómo llegar</a>
        <a className="linea" href={oficina.waze} target="_blank" rel="noopener noreferrer">Abrir en Waze<ExternalLink size={16}/></a>
      </div>
    </div>
  </div>
}
