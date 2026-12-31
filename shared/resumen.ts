import {tituloServicio} from "./servicios.ts"
import type {Viaje} from "./viaje.ts"

type Fila=[campo:string,valor:string]
function presentes(filas:[string,string|number|undefined][]){
  return filas.flatMap(([campo,valor]):Fila[]=>valor===undefined || valor===""?[]:[[campo,String(valor)]])
}
// Datos del recorrido sin contacto ni observaciones. También describe solicitudes a medio completar.
export function filasViaje(v:Partial<Viaje>){
  return presentes([
    ["Solicitud",v.Solicitud],
    ["Servicio",v.Servicio && tituloServicio(v.Servicio)],
    ["Tipo de viaje",v.Cobertura],
    ["Origen",v.Origen],
    ["Destino",v.Destino],
    ["Fecha",v.Fecha],
    ["Hora",v.Hora],
    ["Regreso",v.Regreso],
    ["Pasajeros",v.Pasajeros],
    ["Tipo de unidad",v.Unidad],
    ["Cantidad de unidades",v.Unidades],
    ["Equipamiento",v.Equipamiento?.join(", ")]
  ])
}
export function filasCompletas(v:Viaje){
  return [...filasViaje(v),...presentes([
    [v.Solicitud==="Reserva"?"Requerimientos":"Observaciones",v.Observaciones],
    ["Nombre",v.Nombre],
    ["Teléfono",v.Telefono],
    ["Correo",v.Correo]
  ])]
}
