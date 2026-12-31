import {test} from "node:test"
import assert from "node:assert/strict"
import correo from "../correo/index.ts"
import worker from "../worker/index.ts"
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

test("una reserva con unidades recorre el Worker público y llega a ambos correos",async t=>{
  const enviados:string[]=[]
  t.mock.method(globalThis,"fetch",async(url:string,init:RequestInit)=>{
    if(url.includes("siteverify"))return Response.json({success:true,hostname:"example.org",action:"solicitud"})
    if(url.includes("sendMail")){enviados.push(JSON.parse(String(init.body)).message.body.content);return new Response(null,{status:202})}
    return Response.json({access_token:"fake"})
  })
  const pedir=(cambios:object)=>worker.fetch(new Request("https://example.org/api/solicitudes",{method:"POST",
    headers:{"CF-Connecting-IP":"192.0.2.1","Content-Type":"application/json","X-Turnstile-Token":"t"},
    body:JSON.stringify({...datos,Cobertura:"Internacional",Unidad:"Bus grande",Unidades:2,Equipamiento:["Televisor"],...cambios})}),
    {SOLICITUDES:{limit:async()=>({success:true})},TURNSTILE_SECRET:"fake",CORREO:{fetch:r=>correo.fetch(r,env)}})
  assert.equal((await pedir({Unidades:0})).status,400)
  assert.equal(enviados.length,0)
  const r=await pedir({})
  assert.equal(r.status,202)
  assert.deepEqual(Object.keys(await r.json()),["recibida","folio","acuse"])
  assert.equal(enviados.length,2)
  assert.match(enviados[0],/Internacional.*Bus grande.*Televisor/s)
  assert.match(enviados[1],/Preferencias registradas: Bus grande, Televisor/)
  assert.match(enviados[1],/no está confirmada/)
})
