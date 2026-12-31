// Datos comerciales públicos. Única fuente para el sitio, el Worker de correo y los datos estructurados.
export const telefono="+504 9597-2405"
export const enlaceTelefono="tel:"+telefono.replace(/[ -]/g,"")

export const bancos=["BAC","Banco Atlántida"] as const

export type Foto={src:string,alt:string,width:number,height:number}
// Fotografías de la empresa. No hay todavía imágenes del taller ni del personal mecánico.
export const fotos={
  unidades:{src:"/buses.webp",alt:"Dos buses blancos y un bus amarillo de D’Cortmez estacionados",width:1280,height:720},
  fila:{src:"/flota-fila.webp",alt:"Fila de microbuses blancos de D’Cortmez con sus conductores al volante",width:1010,height:673},
  limpieza:{src:"/limpieza.webp",alt:"Integrante del equipo con mascarilla limpia los asientos de un microbús",width:640,height:427}
} satisfies Record<string,Foto>

export type Respaldo={
  sigla:string
  institucion:string
  // Definir con la documentación a la vista. Sin tipo se considera pendiente y no se publica.
  tipo?:"Permiso de operación"|"Certificación"|"Acreditación"|"Afiliación"
  detalle?:string
  logo?:Foto
}
export const respaldos:Respaldo[]=[
  {sigla:"IHTT",institucion:"Instituto Hondureño del Transporte Terrestre"},
  {sigla:"CANATURH",institucion:"Cámara Nacional de Turismo de Honduras"}
]
// El sitio publicado muestra solo respaldos verificados. La versión de revisión incluye los pendientes.
export function respaldosVisibles(publicado:boolean,lista=respaldos){
  return publicado?lista.filter(r=>r.tipo):lista
}
