import {test} from "node:test"
import assert from "node:assert/strict"
import {mensajeWhatsApp} from "../shared/whatsapp.ts"

test("WhatsApp incluye solo la ruta y los datos del viaje",()=>{
  const v={Solicitud:"Reserva" as const,Nombre:"Persona",Correo:"prueba@example.org",Telefono:"99990000",
    Origen:"Comayagua",Destino:"Tegucigalpa",Fecha:"2099-01-01",Pasajeros:2,interno:"privado"}
  assert.equal(mensajeWhatsApp(v),"Solicitud: Reserva\nOrigen: Comayagua\nDestino: Tegucigalpa\nFecha: 2099-01-01\nPasajeros: 2")
})
