"use client"
import type {ReactNode} from "react"
import type {TipoUnidad} from "../shared/flota"
import type {Servicio} from "../shared/servicios"
import type {Cobertura} from "../shared/viaje"

export type Eleccion={reserva?:boolean,servicio?:Servicio,cobertura?:Cobertura,unidad?:TipoUnidad}

// Lleva al formulario con la modalidad y las preferencias ya elegidas.
export default function Accion({children,className,alAbrir,...eleccion}:Eleccion&{children:ReactNode,className?:string,alAbrir?:()=>void}){
  return <a href="#viaje" className={className} onClick={()=>{
    alAbrir?.()
    window.dispatchEvent(new CustomEvent<Eleccion>("viaje",{detail:eleccion}))
  }}>{children}</a>
}
