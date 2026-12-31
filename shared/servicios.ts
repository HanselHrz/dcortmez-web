// "valor" viaja en las solicitudes y no debe cambiar. "titulo" es el texto visible.
export const servicios=[
  {valor:"Corporativo",titulo:"Transporte empresarial",grupo:"organizaciones",
    descripcion:"Movilizamos a tus colaboradores en traslados de personal, reuniones y actividades corporativas."},
  {valor:"Institucional",titulo:"Transporte institucional",grupo:"organizaciones",
    descripcion:"Trasladamos al personal de instituciones públicas y privadas para sus actividades oficiales."},
  {valor:"Educativo",titulo:"Transporte educativo y universitario",grupo:"organizaciones",
    descripcion:"Llevamos a colegios, universidades y centros educativos a sus giras y actividades académicas."},
  {valor:"Bancario",titulo:"Transporte para el sector bancario",grupo:"organizaciones",
    descripcion:"Coordinamos la movilización de colaboradores, actividades corporativas y traslados institucionales."},
  {valor:"Traslados",titulo:"Transporte personal y privado",grupo:"particulares",
    descripcion:"Viajes familiares, traslados particulares y recorridos en grupo con un servicio personalizado."},
  {valor:"Bodas y eventos",titulo:"Bodas y eventos",grupo:"particulares",
    descripcion:"Coordinamos la llegada de tus invitados y su regreso en bodas, celebraciones y eventos empresariales."},
  {valor:"Excursiones",titulo:"Turismo y excursiones",grupo:"particulares",
    descripcion:"Excursiones nacionales, viajes internacionales y actividades recreativas para todo tu grupo."}
] as const
export type Servicio=(typeof servicios)[number]["valor"]
export const opciones=servicios.map(s=>s.valor)
export function tituloServicio(valor:Servicio){
  return servicios.find(s=>s.valor===valor)?.titulo??valor
}
