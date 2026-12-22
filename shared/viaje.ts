import {opciones} from "./servicios.ts"
import {z} from "zod"
export function hoy(fecha=new Date()){
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Tegucigalpa"}).format(fecha)
}
const texto=(max:number)=>z.string().trim().min(1).max(max).regex(/^[^\p{Cc}]+$/u)
export const viaje=z.strictObject({
  Solicitud:z.enum(["Reserva","Cotización"]),
  Servicio:z.enum(opciones).optional(),
  Hora:z.iso.time({precision:-1}).optional(),
  Regreso:z.iso.date().optional(),
  Observaciones:texto(300).optional(),
  Nombre:texto(80),
  Correo:z.string().trim().max(254).pipe(z.email()),
  Telefono:z.string().trim().max(24).regex(/^\+?[0-9 ()-]+$/)
    .transform(t=>t.replace(/[ ()-]/g,"")).pipe(z.string().regex(/^\+?[1-9]\d{7,14}$/)),
  Origen:texto(100),Destino:texto(100),
  Fecha:z.iso.date().refine(v=>v>=hoy()),
  Pasajeros:z.int().positive()
}).refine(v=>!v.Regreso || v.Regreso>=v.Fecha,{path:["Regreso"],message:"El regreso no puede ser anterior a la salida."})
export type Viaje=z.infer<typeof viaje>
