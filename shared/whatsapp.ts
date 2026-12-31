import type {Viaje} from "./viaje.ts"
import {filasViaje} from "./resumen.ts"

export function mensajeWhatsApp(v:Viaje){
  return filasViaje(v).map(([campo,valor])=>campo+": "+valor).join("\n")
}
