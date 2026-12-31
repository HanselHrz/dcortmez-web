// Datos comerciales públicos. Única fuente para el sitio, el Worker de correo y los datos estructurados.
export const telefono="+504 9597-2405"
export const enlaceTelefono="tel:"+telefono.replace(/[ -]/g,"")

// Punto indicado por la empresa en Google Maps.
const punto={latitud:14.0342333,longitud:-87.1436532}
const coordenadas=punto.latitud+","+punto.longitud
export const oficina={
  ...punto,
  via:"Carretera Tegucigalpa–Danlí (CA-6)",
  referencia:"Junto a la Gasolinera American",
  codigo:"2VM4+PGG",
  mapa:"https://maps.app.goo.gl/A7LCNCHbvjHcnBJK7",
  ruta:"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(coordenadas),
  waze:"https://waze.com/ul?navigate=yes&ll="+encodeURIComponent(coordenadas)
}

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
