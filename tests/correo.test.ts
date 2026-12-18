import {test} from "node:test"
import assert from "node:assert/strict"
import correo from "../correo/index.ts"
const id="12345678-1234-1234-1234-123456789abc"
const env={MS_TENANT_ID:id,MS_CLIENT_ID:id,MS_CLIENT_SECRET:"fake",MS_REMITENTE:"web@example.org",MS_DESTINO:"ventas@example.org"}
const datos={Solicitud:"Reserva",Nombre:"<b>Cliente</b>",Telefono:"99990000",Correo:"persona@example.org",Origen:"A",Destino:"B",Fecha:"2099-01-01",Pasajeros:3}
const req=(body=datos)=>new Request("https://correo/solicitudes",{method:"POST",body:JSON.stringify(body)})
test("correo inválido y configuración incompleta no hacen llamadas",async t=>{
  const mock=t.mock.method(globalThis,"fetch",()=>{throw Error()})
  assert.equal((await correo.fetch(req(),{})).status,503)
  assert.equal((await correo.fetch(req({...datos,Correo:"a@b\r\nBcc:otro"}),env)).status,400)
  assert.equal(mock.mock.callCount(),0)
})
for(const [nombre,codes,status] of [
  ["autorización rechazada",[401],503],
  ["fallo del aviso interno impide el acuse",[200,429],502],
  ["acuse rechazado conserva la recepción",[200,202,500],202],
  ["desconexión durante el acuse",[200,202,0],202],
  ["dos mensajes independientes",[200,202,202],202]
] as const)test(nombre,async t=>{
  const calls:{url:string,body:string}[]=[]
  t.mock.method(globalThis,"fetch",async(url:string,init:RequestInit)=>{
    const code=codes[calls.length]
    calls.push({url,body:String(init.body)})
    if(!code)throw Error()
    return Response.json({access_token:"fake"},{status:code})
  })
  const result=await correo.fetch(req(),env)
  assert.equal(result.status,status)
  assert.equal(calls.length,codes.length)
  if(status!==202)return
  const {folio,acuse}=await result.json()
  assert.equal(acuse,codes[2]===202)
  assert.match(folio,/^[A-F0-9]{8}-[A-F0-9]{4}$/)
  const interno=JSON.parse(calls[1].body).message
  const cliente=JSON.parse(calls[2].body).message
  assert.equal(interno.toRecipients[0].emailAddress.address,env.MS_DESTINO)
  assert.equal(interno.replyTo[0].emailAddress.address,datos.Correo)
  assert.match(interno.body.content,/&lt;b&gt;/)
  assert.equal(cliente.toRecipients[0].emailAddress.address,datos.Correo)
  assert.ok(cliente.body.content.includes(folio))
  assert.ok(!cliente.body.content.includes(datos.Telefono))
  assert.match(cliente.body.content,/no está confirmada/)
})
