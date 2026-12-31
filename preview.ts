import {readFileSync,writeFileSync} from "node:fs"
import {build} from "esbuild"
const read=(path:string)=>readFileSync(path,"utf8")
const data=(file:string,mime:string)=>"data:"+mime+";base64,"+readFileSync("out/"+file).toString("base64")
const logo=data("marca.webp","image/webp")

const css=[...read("out/index.html").matchAll(/<link[^>]+>/g)]
  .filter(([tag])=>tag.includes('rel="stylesheet"'))
  .map(([tag])=>read("out"+tag.match(/href="([^"]+)"/)![1]))
  .join("\n")
const bundle=await build({
  stdin:{loader:"tsx",resolveDir:process.cwd(),contents:`
    import {createRoot} from "react-dom/client"
    import Home from "./app/page"
    createRoot(document.getElementById("root")).render(<Home/>)
  `},
  plugins:[{name:"offline",setup(api){
    api.onResolve({filter:/^next\/script$/},()=>({path:"script",namespace:"offline"}))
    api.onLoad({filter:/.*/,namespace:"offline"},()=>({contents:"export default function Script(){return null}"}))
  }}],
  define:{"process.env":'{"NODE_ENV":"production"}',"process.env.NODE_ENV":'"production"'},
  bundle:true,write:false,minify:true,jsx:"automatic",platform:"browser"
})
const js=bundle.outputFiles[0].text.replaceAll("/marca.webp",logo).replaceAll("/flota-movil.webp",data("flota-movil.webp","image/webp")).replaceAll("/flota.webp",data("flota.webp","image/webp")).replaceAll("/equipo.webp",data("equipo.webp","image/webp")).replaceAll("</script","<\\/script")
const html=`<!doctype html><html lang="es-HN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="connect-src 'none'; form-action 'none'; img-src data:; object-src 'none'; base-uri 'none'"><title>D’Cortmez · Demostración</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`
writeFileSync("vista-local.html",html)
writeFileSync("vista-movil.html",'<body style="background:#ddd"><iframe title="D’Cortmez" width="390" height="844" style="display:block;margin:auto;border:0;background:white" src="vista-local.html"></iframe>')
