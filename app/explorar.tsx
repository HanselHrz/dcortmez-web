"use client"
import {ArrowRight, CalendarCheck, Calculator, MapPinned} from "lucide-react"

const servicios = [
  {tipo:"Cotización",titulo:"Cotiza el transporte",texto:"Indica la fecha, la ruta y el tamaño de tu grupo para consultar el precio.",accion:"Pedir cotización",Icono:Calculator},
  {tipo:"Reserva",titulo:"Solicita una reserva",texto:"Si ya tienes fecha de salida, solicita un espacio. Espera la confirmación de D’Cortmez antes de viajar.",accion:"Solicitar reserva",Icono:CalendarCheck}
]
const escenas = [
  ["Montaña","Pinos frente a las montañas al amanecer"],
  ["Ciudad","Casas de colores y una iglesia entre colinas"],
  ["Costa","Una palmera junto al mar al atardecer"]
]
function Paisaje({n}:{n:number}){
  return <svg viewBox="0 0 360 224" role="img" aria-label={escenas[n][1]}>
    <rect width="360" height="224" fill={["#d2e9de","#ffe6bb","#ffc391"][n]}/>
    <circle cx={n===1?76:244} cy="73" r="39" fill={n===0?"#ffc75b":"#fff2b5"}/>
    <path fill="#fff" opacity=".8" d="M19 60q7-10 21-9q13-25 34-5q18-4 26 14ZM251 37q9-10 22-7q14-22 31-2q9-2 18 9Z"/>
    <path fill="#88ae92" d="M0 109L69 71L152 120L205 85L280 121L360 67V224H0Z"/>
    <path fill="#407c62" d="M0 152Q100 80 197 139Q292 81 360 119V224H0Z"/>
    {n===0?<g>
      <path fill="#97be54" d="M0 142Q146 201 360 119V224H0Z"/>
      <path fill="#fce4ac" d="M110 224Q265 191 158 177Q108 168 215 157Q141 169 176 172Q321 192 185 224Z"/>
      {[25,69,96,284,330].map((x,i)=><path key={x} fill={i%2?"#285b42":"#133f35"} transform={"translate("+x+" 214) scale("+[1.3,.9,.65,.78,1.2][i]+")"} d="M-4 10V-10H-32L-14-45H-24L-10-73H-17L0-117L17-73H10L24-45H14L32-10H4V10Z"/>)}
    </g>:n===1?<g>
      <path fill="#fff6db" d="M124 190V96H154V126H206V96H236V190Z"/>
      <path fill="#bb593c" d="M120 96L139 65L158 96ZM202 96L221 65L240 96ZM150 126L180 104L210 126Z"/>
      <path fill="#423f32" d="M133 114v-6a6 6 0 0112 0v6Zm82 0v-6a6 6 0 0112 0v6Zm-48 76v-30a13 13 0 0126 0v30Z"/>
      {[0,60,120,180,240,300].map((x,i)=><g key={x} transform={"translate("+x+" "+[158,144,186,184,155,144][i]+")"}>
        <rect width="60" height="88" fill={["#dc8d62","#edc95d","#86b7a9"][i%3]}/><path fill="#984630" d="M-3 0L10-11H51L63 0Z"/><path fill="#31564c" d="M9 10h11v15H9Zm30 0h11v15H39Z"/>
      </g>)}
    </g>:<g>
      <path fill="#32999b" d="M0 124H360V224H0Z"/>
      <path fill="#ffe4aa" d="M0 160Q84 157 193 194T360 207V224H0Z"/>
      <path stroke="#fff2c8" strokeWidth="3" d="M208 132h70m-57 8h44m-32 8h19m-126 11h50m121 17h39"/>
      <path fill="#634332" d="M37 205Q41 119 102 68Q55 129 54 205Z"/>
      <path fill="#174f40" d="M100 72Q40 35 5 95Q49 71 96 76Q41 81 55 137Q75 95 101 77Q154 86 162 126Q171 77 113 72Q156 55 191 78Q163 32 109 65Q121 25 151 15Q102 11 100 62Q62 12 22 43Q69 43 100 72Z"/>
    </g>}
  </svg>
}
export default function Explorar(){
  return <div className="wrap explorar">
    <section id="servicios">
      <small>Servicios</small><h2>Transporte para grupos</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {servicios.map(({tipo,titulo,texto,accion,Icono})=><article key={tipo}>
          <Icono size={30}/><h3>{titulo}</h3><p>{texto}</p>
          <a href="#viaje" data-tipo={tipo} onClick={()=>document.querySelector<HTMLInputElement>('input[name="Solicitud"][value="'+tipo+'"]')?.click()}>{accion} <ArrowRight size={17}/></a>
        </article>)}
      </div>
    </section>
    <section id="destinos" className="flex flex-wrap items-center justify-between gap-5">
      <div><small>Destinos y rutas</small><h2>¿Cubrimos tu ruta?</h2>
      <p>Escribe el punto de salida y la localidad de destino en tu solicitud. D’Cortmez revisará la cobertura para la fecha que elijas.</p></div>
      <a className="cta" href="#viaje" onClick={()=>document.querySelector<HTMLInputElement>('input[name="Origen"]')?.focus({preventScroll:true})}><MapPinned size={20}/>Consultar ruta</a>
    </section>
    <section id="galeria"><small>Galería ilustrada</small><h2>Paisajes del camino</h2>
      <div className="grid gap-5 sm:grid-cols-3">{escenas.map(([nombre],i)=><figure key={nombre}><Paisaje n={i}/><figcaption>{nombre}</figcaption></figure>)}</div>
      <p>Las ilustraciones son de referencia. Consulta la disponibilidad de tu ruta antes de viajar.</p>
    </section>
  </div>
}
