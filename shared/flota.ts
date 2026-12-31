import type {Foto} from "./empresa.ts"
import type {Servicio} from "./servicios.ts"

export const asesoria="Necesito asesoría"
export const otraUnidad="Otra unidad"
export const otroEquipo="Otros requerimientos"

// Opciones propuestas, pendientes de validar con la empresa. Son preferencias y no garantizan disponibilidad.
export const tiposUnidad=["Microbús","Bus mediano","Bus grande","Transporte ejecutivo",otraUnidad,asesoria] as const
export type TipoUnidad=(typeof tiposUnidad)[number]

export const equipamientos=["Aire acondicionado","Asientos reclinables","Conexión WiFi","Puertos USB",
  "Sistema de sonido","Televisor","Espacio para equipaje",otroEquipo] as const
export type Equipamiento=(typeof equipamientos)[number]

export type Unidad={
  tipo:Exclude<TipoUnidad,typeof otraUnidad|typeof asesoria>
  descripcion:string
  // Completar solo con datos confirmados. Cada campo aparece en la tarjeta cuando existe.
  foto?:Foto
  capacidad?:string
  caracteristicas?:string[]
  equipamiento?:Equipamiento[]
  servicios?:Servicio[]
}
export const flota:Unidad[]=[
  {tipo:"Microbús",descripcion:"Una opción práctica para grupos pequeños.",
    foto:{src:"/microbus.webp",alt:"Microbuses blancos de D’Cortmez en fila",width:365,height:292}},
  {tipo:"Bus mediano",descripcion:"Un punto intermedio para equipos de trabajo y grupos.",
    foto:{src:"/bus-mediano.webp",alt:"Dos buses blancos de D’Cortmez",width:745,height:596}},
  {tipo:"Bus grande",descripcion:"Para que un grupo numeroso viaje junto.",
    foto:{src:"/bus-grande.webp",alt:"Bus amarillo de D’Cortmez",width:535,height:428}},
  {tipo:"Transporte ejecutivo",descripcion:"Para traslados corporativos y visitas de trabajo."}
]
