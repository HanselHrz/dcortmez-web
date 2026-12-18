import {sitio} from "./shared/seo.ts"
import {numero,correo,facebook} from "./app/canales.ts"

export function revisar(env:Record<string,string|undefined>){
  const errores:string[]=[]
  try{
    const dominio=sitio(env.SITE_URL,"true")
    if(!dominio || /(^|\.)example\.(com|net|org)$|\.(invalid|test|localhost)$/.test(new URL(dominio).hostname))
      errores.push("SITE_URL")
  }catch{errores.push("SITE_URL")}
  if(!env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim())errores.push("NEXT_PUBLIC_TURNSTILE_SITE_KEY")
  if(env.CONTACTO_TELEFONO && !numero(env.CONTACTO_TELEFONO))errores.push("CONTACTO_TELEFONO")
  if(env.NEXT_PUBLIC_WHATSAPP && !numero(env.NEXT_PUBLIC_WHATSAPP))errores.push("NEXT_PUBLIC_WHATSAPP")
  if(env.CONTACTO_CORREO && !correo(env.CONTACTO_CORREO))errores.push("CONTACTO_CORREO")
  if(env.CONTACTO_FACEBOOK && !facebook(env.CONTACTO_FACEBOOK))errores.push("CONTACTO_FACEBOOK")
  if(env.GA4_ID && !/^G-[A-Z0-9]{6,20}$/.test(env.GA4_ID))errores.push("GA4_ID")
  return errores
}

if(process.argv.includes("--validar-publicacion")){
  const errores=revisar(process.env)
  if(errores.length){
    console.error("Revisa la configuración pública de "+errores.join(", "))
    process.exitCode=1
  }
}

