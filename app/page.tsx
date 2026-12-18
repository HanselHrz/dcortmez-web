import { ArrowDownRight } from "lucide-react"
import Solicitud from "./solicitud"
export default function Home(){
 return <><header><div className="brand"><img src="/logo.jpeg" alt="" width="78" height="70"/><strong>D&rsquo;Cortmez</strong><span>Inversiones y Transporte</span></div><a href="#viaje">Cotizar <ArrowDownRight size={16} aria-hidden="true" /></a></header>
 <main className="flex flex-col items-center justify-between gap-5 min-[801px]:flex-row min-[801px]:gap-[6%]"><section><small>TRANSPORTE  /  DESDE 2019</small>
 <h1>¿A dónde<br/>viajamos<span>?</span></h1>
 <p>Cuéntanos de dónde sales, cuál es tu destino y cuántas personas viajan. Nuestro equipo revisará el precio y la disponibilidad.</p>
 <svg viewBox="0 0 440 115" aria-hidden="true"><path d="M12 94 H95 C180 94 140 20 230 20 S280 94 352 94 Q401 94 426 12" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 6"/><circle cx="12" cy="94" r="8"/><circle cx="426" cy="12" r="10"/></svg>
 </section><Solicitud/></main><footer><h2>Quiénes somos</h2><p>Inversiones D&rsquo;Cortmez S. de R. L. se constituyó el 24 de abril de 2019 en Tegucigalpa, Honduras. Para cotizar tu viaje, revisamos el recorrido, la fecha y el número de pasajeros antes de confirmar la disponibilidad.</p></footer></>
}



