import {test} from "node:test"
import assert from "node:assert/strict"
import {viaje} from "../shared/viaje.ts"
import {mensajeWhatsApp} from "../shared/whatsapp.ts"
const datos={Solicitud:"Reserva",Servicio:"Bodas y eventos",Origen:"A",Destino:"B",Fecha:"2099-01-02",Hora:"15:30",Regreso:"2099-01-03",Observaciones:"Prueba privada",Nombre:"Nombre",Correo:"cliente@example.org",Telefono:"99999999",Pasajeros:8}
test("el servidor valida el regreso, la hora y el servicio",()=>{
  for(const cambio of [{Regreso:"2099-01-01"},{Hora:"25:61"},{Servicio:"desconocido"}])
    assert.equal(viaje.safeParse({...datos,...cambio}).success,false)
})
test("el resumen de ruta omite observaciones y contacto",()=>{
  const resumen=mensajeWhatsApp(viaje.parse(datos))
  assert.match(resumen,/Bodas y eventos/)
  assert.match(resumen,/2099-01-03/)
  assert.doesNotMatch(resumen,/Prueba privada|Nombre|99999999|@/)
})
