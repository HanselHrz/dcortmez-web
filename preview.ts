import {readFileSync,writeFileSync} from "node:fs"
const read=(file:string)=>readFileSync(file,"utf8")
const html=read("out/index.html").replaceAll('"/_next/','"out/_next/').replaceAll('/logo.jpeg','public/logo.jpeg')
.replace(/<link[^>]*>/g,tag=>tag.includes('rel="stylesheet"')?'<style>'+read(tag.match(/href="([^"]+)/)![1]).replaceAll('/ruta.svg','public/ruta.svg')+'</style>':'')
.replaceAll(' crossorigin=""','')
writeFileSync('vista-local.html',html)
writeFileSync('vista-movil.html','<body style="background:#ddd"><iframe width="390" height="844" style="display:block;margin:auto;border:0;background:white" src="vista-local.html"></iframe>')
