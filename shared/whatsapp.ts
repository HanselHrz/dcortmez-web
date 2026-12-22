import type {Viaje} from "./viaje.ts"

export function mensajeWhatsApp(v:Viaje){
  return [
    "Solicitud: "+v.Solicitud,
    ...(v.Servicio?["Servicio: "+v.Servicio]:[]),
    ...(v.Hora?["Hora: "+v.Hora]:[]),
    ...(v.Regreso?["Regreso: "+v.Regreso]:[]),
    "Origen: "+v.Origen,
    "Destino: "+v.Destino,
    "Fecha: "+v.Fecha,
    "Pasajeros: "+v.Pasajeros
  ].join("\n")
}
