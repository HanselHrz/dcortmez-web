import Analitica from "./analitica"
import "./style.css"
import type {Metadata} from "next"
import type {ReactNode} from "react"
import {origen} from "../shared/seo"

const ga=process.env.GA4_ID?.trim()
const title="Transporte para grupos en Tegucigalpa | D’Cortmez"
const description="Cotiza el transporte de tu grupo con D’Cortmez. Indica origen, destino, fecha y pasajeros para consultar precio y disponibilidad en Tegucigalpa, Honduras."
const verificacion=process.env.GOOGLE_SITE_VERIFICATION?.trim()
export const metadata:Metadata={
  title,description,
  robots:{index:!!origen,follow:!!origen},
  ...(origen?{
    metadataBase:new URL(origen),
    alternates:{canonical:origen+"/"},
    verification:verificacion?{google:verificacion}:undefined,
    openGraph:{type:"website",locale:"es_HN",siteName:"D’Cortmez",title,description,url:origen+"/",
      images:[{url:origen+"/logo.jpeg",alt:"D’Cortmez · Inversiones y Transporte"}]},
    twitter:{card:"summary",title,description,images:[origen+"/logo.jpeg"]}
  }:{})
}
const schema=origen && {"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":origen+"/#empresa",name:"D’Cortmez",legalName:"Inversiones D’Cortmez S. de R. L.",
    url:origen+"/",logo:origen+"/logo.jpeg",foundingDate:"2019-04-24",
    address:{"@type":"PostalAddress",addressLocality:"Tegucigalpa",addressCountry:"HN"}},
  {"@type":"WebSite",name:"D’Cortmez",url:origen+"/",inLanguage:"es-HN",publisher:{"@id":origen+"/#empresa"}},
  {"@type":"Service",serviceType:"Transporte para grupos",provider:{"@id":origen+"/#empresa"}}
]}
export default function Layout({children}:{children:ReactNode}){
  return <html lang="es-HN"><body>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>}
    {children}
    {origen && ga && /^G-[A-Z0-9]{6,20}$/.test(ga) && <Analitica id={ga} origen={origen}/>}
  </body></html>
}
