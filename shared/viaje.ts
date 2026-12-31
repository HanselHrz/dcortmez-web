import {opciones} from "./servicios.ts"
import {asesoria,equipamientos,otraUnidad,otroEquipo,tiposUnidad} from "./flota.ts"
import {z} from "zod"
export function hoy(fecha=new Date()){
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Tegucigalpa"}).format(fecha)
}
export const maxUnidades=99
export const coberturas=["Nacional","Internacional"] as const
export type Cobertura=(typeof coberturas)[number]
export function requiereDetalle(unidad?:string,equipo:readonly string[]=[]){
  return unidad===otraUnidad || equipo.includes(otroEquipo)
}
const texto=(max:number)=>z.string().trim().min(1).max(max).regex(/^[^\p{Cc}]+$/u)
export const viaje=z.strictObject({
  Solicitud:z.enum(["Reserva","Cotización"]),
  Servicio:z.enum(opciones).optional(),
  Cobertura:z.enum(coberturas).optional(),
  Hora:z.iso.time({precision:-1}).optional(),
  Regreso:z.iso.date().optional(),
  Unidad:z.enum(tiposUnidad).optional(),
  Unidades:z.int().min(1).max(maxUnidades).optional(),
  Equipamiento:z.array(z.enum(equipamientos)).min(1).max(equipamientos.length)
    .refine(v=>new Set(v).size===v.length).optional(),
  Observaciones:texto(300).optional(),
  Nombre:texto(80),
  Correo:z.string().trim().max(254).pipe(z.email()),
  Telefono:z.string().trim().max(24).regex(/^\+?[0-9 ()-]+$/)
    .transform(t=>t.replace(/[ ()-]/g,"")).pipe(z.string().regex(/^\+?[1-9]\d{7,14}$/)),
  Origen:texto(100),Destino:texto(100),
  Fecha:z.iso.date().refine(v=>v>=hoy()),
  Pasajeros:z.int().positive()
}).refine(v=>!v.Regreso || v.Regreso>=v.Fecha,{path:["Regreso"],message:"El regreso no puede ser anterior a la salida."})
  // Las solicitudes anteriores, sin unidad ni equipamiento, siguen siendo válidas.
  .refine(v=>v.Solicitud==="Reserva" || !(v.Unidad || v.Unidades || v.Equipamiento),{path:["Unidad"],message:"Las unidades se eligen en la reserva."})
  .refine(v=>!v.Unidad || v.Unidad===asesoria || !!v.Unidades,{path:["Unidades"],message:"Indica cuántas unidades necesitas."})
  .refine(v=>!requiereDetalle(v.Unidad,v.Equipamiento) || !!v.Observaciones,{path:["Observaciones"],message:"Describe la unidad o el requerimiento que necesitas."})
export type Viaje=z.infer<typeof viaje>
