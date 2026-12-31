import type {Unidad} from "../shared/flota"

// Ilustraciones genéricas a la misma escala. No representan un modelo de la flota.
const formas:Record<Unidad["tipo"],{largo:number,ventanas:number,ancho:number}>={
  "Microbús":{largo:116,ventanas:3,ancho:22},
  "Bus mediano":{largo:148,ventanas:5,ancho:19},
  "Bus grande":{largo:192,ventanas:7,ancho:19.5},
  "Transporte ejecutivo":{largo:170,ventanas:1,ancho:124}
}
export default function Silueta({tipo,className}:{tipo:Unidad["tipo"],className?:string}){
  const {largo,ventanas,ancho}=formas[tipo]
  const micro=tipo==="Microbús"
  const techo=micro?26:14
  const cuerpo=micro
    ?`M4 62V${techo+7}q0-7 7-7H${largo-36}q9 0 14 6l13 16 7 4q4 2 4 6v4z`
    :`M4 62V${techo+7}q0-7 7-7H${largo-14}q8 0 9 8l5 27v13z`
  return <svg className={"silueta "+(className??"")} viewBox="0 0 200 76" aria-hidden="true" focusable="false">
    <path d="M0 71h200" stroke="currentColor" strokeOpacity=".25" strokeWidth="2"/>
    <path d={cuerpo} fill="currentColor"/>
    <path d={micro?`M4 55H${largo+1}`:`M4 50H${largo-1}`} stroke="var(--lime)" strokeWidth="4"/>
    {Array.from({length:ventanas},(_,i)=>
      <rect key={i} x={10+i*(ancho+3)} y={techo+6} width={ancho} height={micro?13:17} rx="3" className="vidrio"/>)}
    <path className="vidrio" d={micro?"M85 32h3q3 0 5 2.5l8 10.5H85z":`M${largo-21} 20h7q3 0 4 3l3 18h-14z`}/>
    {[micro?26:36,largo-(micro?22:32)].map(x=><g key={x}>
      <circle cx={x} cy="62" r="9" className="llanta"/><circle cx={x} cy="62" r="3.5" fill="white"/>
    </g>)}
  </svg>
}
