export function sitio(url?:string,activo?:string){
  if(activo!=="true")return null
  if(!url || !/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}\/?$/i.test(url))
    throw Error("Para indexar configura SITE_URL con el dominio HTTPS sin ruta")
  return new URL(url).origin
}
export const origen=sitio(process.env.SITE_URL,process.env.INDEX_SITE)
