import {test} from "node:test"
import assert from "node:assert/strict"
import worker from "../worker/index.ts"
const permitido={SOLICITUDES:{limit:async()=>({success:true})}}
const data={Solicitud:"Reserva",Nombre:"Prueba",Correo:"prueba@example.org",Telefono:"9999-0000",Origen:"A",Destino:"B",Fecha:"2099-02-01",Pasajeros:2}
for(const [name,changes,status] of [
 ["reserva sin servicio de correo",{},503],
 ["cotización sin servicio de correo",{Solicitud:"Cotización"},503],
 ["fecha inexistente",{Fecha:"2030-02-30"},400],
 ["origen vacío",{Origen:" "},400],
 ["pasajeros negativos",{Pasajeros:-1},400],
 ["tipo inválido",{Solicitud:"Pago"},400]
] as const)test(name,async()=>{
 const response=await worker.fetch(new Request("https://example.org/api/solicitudes",{method:"POST",headers:{"CF-Connecting-IP":"192.0.2.1","Content-Type":"application/json"},body:JSON.stringify({...data,...changes})}),permitido)
 assert.equal(response.status,status)
})
import {hoy} from "../shared/viaje.ts"
test("medianoche en Honduras",()=>{
  assert.equal(hoy(new Date("2027-01-01T05:59:59Z")),"2026-12-31")
  assert.equal(hoy(new Date("2027-01-01T06:00:00Z")),"2027-01-01")
})
function req(body:string,token="test"){
  return new Request("https://example.org/api/solicitudes",{method:"POST",headers:{"CF-Connecting-IP":"192.0.2.1","Content-Type":"application/json","X-Turnstile-Token":token},body})
}
for(const [nombre,body,status] of [
  ["cuerpo excesivo","x".repeat(8193),413],["JSON incompleto","{",400],
  ["fecha pasada",JSON.stringify({...data,Fecha:"2000-01-01"}),400],
  ["teléfono incompleto",JSON.stringify({...data,Telefono:"12"}),400],
  ["campo inesperado",JSON.stringify({...data,admin:true}),400],
  ["pasajeros decimales",JSON.stringify({...data,Pasajeros:1.2}),400]
] as const)test(nombre,async()=>assert.equal((await worker.fetch(req(body),permitido)).status,status))

for(const [nombre,token,ok,host,action,delivery,status] of [
  ["sin token","",true,"example.org","solicitud",202,403],
  ["token rechazado","t",false,"example.org","solicitud",202,403],
  ["dominio incorrecto","t",true,"otro.org","solicitud",202,403],
  ["acción incorrecta","t",true,"example.org","otra",202,403],
  ["fallo de correo","t",true,"example.org","solicitud",500,502],
  ["recepción sin confirmar reserva","t",true,"example.org","solicitud",202,202]
] as const)test(nombre,async t=>{
  t.mock.method(globalThis,"fetch",async()=>Response.json({success:ok,hostname:host,action}))
  const llamadas:unknown[]=[]
  const response=await worker.fetch(req(JSON.stringify(data),token),{...permitido,TURNSTILE_SECRET:"test",CORREO:{async fetch(r){
    llamadas.push(await r.json())
    return Response.json({folio:"ABCDEF12-1234",acuse:true},{status:delivery})
  }}})
  assert.equal(response.headers.get("Cache-Control"),"no-store")
  assert.equal(response.status,status)
  assert.deepEqual(llamadas,status===403?[]:[{...data,Telefono:"99990000"}])
  if(status===202)assert.deepEqual(await response.json(),{recibida:true,folio:"ABCDEF12-1234",acuse:true})
})

test("el límite se aplica antes de leer JSON y no usa X-Forwarded-For",async()=>{
  const request=req("{")
  request.headers.set("X-Forwarded-For","192.0.2.99")
  const keys:string[]=[]
  const r=await worker.fetch(request,{SOLICITUDES:{async limit({key}){keys.push(key);return {success:false}}}})
  assert.equal(r.status,429)
  assert.equal(request.bodyUsed,false)
  assert.deepEqual(keys,["viajes:192.0.2.1"])
  assert.equal(r.headers.get("Retry-After"),"60")
  assert.equal(r.headers.get("Cache-Control"),"no-store")
})
test("si falta el control o falla se suspende el envío",async()=>{
  assert.equal((await worker.fetch(req("{}"))).status,503)
  assert.equal((await worker.fetch(req("{}"),{SOLICITUDES:{limit:async()=>{throw Error()}}})).status,503)
  const r=req("{}")
  r.headers.delete("CF-Connecting-IP")
  assert.equal((await worker.fetch(r,permitido)).status,503)
})
test("rechaza origen ajeno y permite el sitio propio",async()=>{
  for(const [origen,status] of [["https://otro.example",403],["null",403],["https://example.org",400]] as const){
    const r=req("{}")
    r.headers.set("Origin",origen)
    assert.equal((await worker.fetch(r,permitido)).status,status)
  }
})
test("métodos no permitidos reciben cabeceras defensivas",async()=>{
  const r=await worker.fetch(new Request("https://example.org/api/solicitudes"))
  assert.equal(r.status,405)
  assert.equal(r.headers.get("Allow"),"POST")
  assert.equal(r.headers.get("X-Content-Type-Options"),"nosniff")
  assert.equal(r.headers.get("Referrer-Policy"),"no-referrer")
  assert.match(r.headers.get("Content-Security-Policy")??"",/frame-ancestors 'none'/)
})
