"use client"
import {useEffect,useRef,useState} from "react"
import {Menu,X,ChevronRight,Bus,MapPinned,BriefcaseBusiness,Users,MessageCircleQuestion,Phone,ShieldCheck} from "lucide-react"
import {enlaceTelefono,telefono} from "../shared/empresa"
import Accion from "./accion"

const secciones=[
  ["servicios","Servicios",BriefcaseBusiness],
  ["flota","Flota",Bus],
  ["seguridad","Seguridad",ShieldCheck],
  ["empresa","Nosotros",Users],
  ["destinos","Cobertura",MapPinned],
  ["preguntas","Preguntas",MessageCircleQuestion],
  ["contacto","Contacto",Phone]
] as const

export default function Navegacion(){
  const panel=useRef<HTMLDialogElement>(null)
  const [abierto,setAbierto]=useState(false)
  const cerrar=()=>panel.current?.close()
  useEffect(()=>{
    const escritorio=matchMedia("(min-width: 1100px)")
    function ajustar(){if(escritorio.matches)panel.current?.close()}
    escritorio.addEventListener("change",ajustar)
    return ()=>escritorio.removeEventListener("change",ajustar)
  },[])
  return <>
    <nav aria-label="Principal" className="horizontal">
      {secciones.map(([id,texto])=><a key={id} href={"#"+id}>{texto}</a>)}
    </nav>
    <Accion className="cta">Cotizar <ChevronRight size={17}/></Accion>
    <button className="hamburguesa" type="button" aria-label="Abrir menú" aria-controls="menu-movil"
      aria-haspopup="dialog" aria-expanded={abierto} onClick={()=>{
        panel.current?.showModal()
        setAbierto(true)
      }}><Menu size={25}/></button>
    <dialog ref={panel} id="menu-movil" aria-labelledby="titulo-menu" onClose={()=>setAbierto(false)}
      onClick={e=>{if(e.target===e.currentTarget)cerrar()}}>
      <div className="panel-interior">
        <div className="panel-arriba">
          <h2 id="titulo-menu">Menú</h2>
          <button type="button" aria-label="Cerrar menú" onClick={cerrar}><X/></button>
        </div>
        <nav aria-label="Secciones">
          {secciones.map(([id,texto,Icono])=><a key={id} href={"#"+id} onClick={cerrar}>
            <Icono size={21}/>{texto}<ChevronRight size={17}/>
          </a>)}
        </nav>
        <div className="panel-acciones">
          <Accion reserva className="cta" alAbrir={cerrar}>Reservar</Accion>
          <a className="linea" href={enlaceTelefono}><Phone size={17}/>{telefono}</a>
        </div>
      </div>
    </dialog>
  </>
}
