import "./style.css"
import type { ReactNode } from "react"
export const metadata = {
 title:"D’Cortmez | Inversiones y Transporte · Cotizaciones y reservas",
 description:"Solicita una cotización de transporte o consulta disponibilidad para tu próximo viaje.",
 robots:{index:false,follow:false}
}
export default function Layout({children}:{children:ReactNode}){
 return <html lang="es-HN"><body>{children}</body></html>
}

