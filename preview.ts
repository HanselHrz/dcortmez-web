import {readFileSync,writeFileSync} from "node:fs"
const read=(file:string)=>readFileSync(file,"utf8")
const html=read("out/index.html").replaceAll('"/_next/','"out/_next/').replaceAll('/marca.webp','public/marca.webp')
.replace(/<link[^>]*>/g,tag=>tag.includes('rel="stylesheet"')?'<style>'+read(tag.match(/href="([^"]+)/)![1]).replaceAll('/ruta.svg','public/ruta.svg')+'</style>':'')
.replaceAll(' crossorigin=""','')
writeFileSync('vista-local.html',html)
writeFileSync('vista-movil.html','<body style="background:#ddd"><iframe width="390" height="844" style="display:block;margin:auto;border:0;background:white" src="vista-local.html"></iframe>')
import ts from "typescript"
function offline(){
  const form=document.querySelector("form")!
  const summary=form.querySelector("[aria-live]")!
  const date=form.querySelector<HTMLInputElement>('[name="Fecha"]')!
  const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Tegucigalpa"}).format(new Date())
  date.min=today()
  document.querySelectorAll<HTMLAnchorElement>("[data-tipo]").forEach(a=>a.onclick=()=>{
    form.querySelector<HTMLInputElement>('input[value="'+a.dataset.tipo+'"]')?.click()
  })
  document.querySelector<HTMLAnchorElement>("#destinos a")!.onclick=()=>form.querySelector<HTMLInputElement>('[name="Origen"]')!.focus({preventScroll:true})
  form.oninput=()=>summary.replaceChildren()
  form.onsubmit=e=>{
    e.preventDefault()
    date.min=today()
    if(!form.reportValidity())return
    summary.className="resumen"
    summary.textContent="Resumen del viaje\n"+Array.from(new FormData(form),([k,v])=>k+": "+String(v).trim()).join("\n")
  }
}
const script=ts.transpileModule("("+offline.toString()+")()",{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText
writeFileSync("vista-local.html",html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,"").replace("</body>",()=>"<script>"+script+"</script></body>"))
