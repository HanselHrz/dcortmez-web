import {createServer} from "node:http"
import {readFile} from "node:fs/promises"
import {extname,resolve,sep} from "node:path"
const root=resolve("out")
const types={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".svg":"image/svg+xml",".jpeg":"image/jpeg",".txt":"text/plain"}
export const server=createServer(async(req,res)=>{
  const path=new URL(req.url,"http://localhost").pathname
  const file=resolve(root,path==="/"?"index.html":path.slice(1))
  try{
    if(!file.startsWith(root+sep)||req.method!=="GET")throw Error()
    const data=await readFile(file)
    res.writeHead(200,{"Content-Type":types[extname(file)]??"application/octet-stream"}).end(data)
  }catch{res.writeHead(404).end()}
})
