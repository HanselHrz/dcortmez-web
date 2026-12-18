import {test} from "node:test"
import assert from "node:assert/strict"
import worker from "../worker/index.ts"
const data={Solicitud:"Reserva",Nombre:"Prueba",Origen:"A",Destino:"B",Fecha:"2030-02-01",Pasajeros:2}
for(const [name,changes,status] of [
 ["reserva sin servicio de correo",{},503],
 ["cotización sin servicio de correo",{Solicitud:"Cotización"},503],
 ["fecha inexistente",{Fecha:"2030-02-30"},400],
 ["origen vacío",{Origen:" "},400],
 ["pasajeros negativos",{Pasajeros:-1},400],
 ["tipo inválido",{Solicitud:"Pago"},400]
] as const)test(name,async()=>{
 const response=await worker.fetch(new Request("https://example.org/api/solicitudes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,...changes})}))
 assert.equal(response.status,status)
})
