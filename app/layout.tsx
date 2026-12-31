import Analitica from "./analitica"
import "./style.css"
import type {Metadata} from "next"
import type {ReactNode} from "react"
import {origen} from "../shared/seo"
import {enlaceTelefono,oficina} from "../shared/empresa"
import {servicios} from "../shared/servicios"

const ga=process.env.GA4_ID?.trim()
const title="Transporte de pasajeros en Honduras | D’Cortmez"
const description="Transporte empresarial, institucional, universitario y turístico en Honduras. Cotiza buses para tu personal, evento o grupo, con viajes nacionales e internacionales."
const verificacion=process.env.GOOGLE_SITE_VERIFICATION?.trim()
export const metadata:Metadata={
  title,description,
  robots:{index:!!origen,follow:!!origen},
  ...(origen?{
    metadataBase:new URL(origen),
    alternates:{canonical:origen+"/"},
    verification:verificacion?{google:verificacion}:undefined,
    openGraph:{type:"website",locale:"es_HN",siteName:"D’Cortmez",title,description,url:origen+"/",
      images:[{url:origen+"/og.jpg",width:1200,height:630,alt:"Buses de D’Cortmez"}]},
    twitter:{card:"summary_large_image",title,description,images:[origen+"/og.jpg"]}
  }:{})
}
const schema=origen && {"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":origen+"/#empresa",name:"D’Cortmez",legalName:"Inversiones D’Cortmez S. de R. L.",
    url:origen+"/",logo:origen+"/logo.jpeg",foundingDate:"2019-04-24",telephone:enlaceTelefono.slice(4),
    contactPoint:{"@type":"ContactPoint",telephone:enlaceTelefono.slice(4),contactType:"sales",availableLanguage:"es"},
    address:{"@type":"PostalAddress",streetAddress:oficina.via,addressLocality:"Tegucigalpa",addressCountry:"HN"},
    location:{"@type":"Place",name:"Oficina de D’Cortmez",hasMap:oficina.mapa,
      geo:{"@type":"GeoCoordinates",latitude:oficina.latitud,longitude:oficina.longitud}}},
  {"@type":"WebSite",name:"D’Cortmez",url:origen+"/",inLanguage:"es-HN",publisher:{"@id":origen+"/#empresa"}},
  ...servicios.map(s=>({"@type":"Service",name:s.titulo,description:s.descripcion,serviceType:"Transporte de pasajeros",
    areaServed:{"@type":"Country",name:"Honduras"},provider:{"@id":origen+"/#empresa"}}))
]}
export default function Layout({children}:{children:ReactNode}){
  return <html lang="es-HN"><body>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>}
    {children}
    {origen && ga && /^G-[A-Z0-9]{6,20}$/.test(ga) && <Analitica id={ga} origen={origen}/>}
  </body></html>
}
