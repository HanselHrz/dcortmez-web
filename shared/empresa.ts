// Datos comerciales públicos. Única fuente para el sitio, el Worker de correo y los datos estructurados.
export const telefono="+504 9597-2405"
export const enlaceTelefono="tel:"+telefono.replace(/[ -]/g,"")

export const bancos=["BAC","Banco Atlántida"] as const

export type Foto={src:string,alt:string,width:number,height:number}
// Fotografía real del mantenimiento. Al definirla sustituye la ilustración de la sección.
export const fotoMantenimiento:Foto|undefined=undefined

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
