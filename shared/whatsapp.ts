import type {Viaje} from "./viaje.ts"

export function mensajeWhatsApp(v:Viaje){
  return [
    "Solicitud: "+v.Solicitud,
    "Origen: "+v.Origen,
    "Destino: "+v.Destino,
    "Fecha: "+v.Fecha,
    "Pasajeros: "+v.Pasajeros
  ].join("\n")
}
