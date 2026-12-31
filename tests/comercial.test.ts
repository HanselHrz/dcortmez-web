import {test} from "node:test"
import assert from "node:assert/strict"
import {enlaceTelefono,respaldosVisibles,telefono} from "../shared/empresa.ts"
import {flota,tiposUnidad} from "../shared/flota.ts"
import {opciones,servicios,tituloServicio} from "../shared/servicios.ts"
import {filasCompletas,filasViaje} from "../shared/resumen.ts"
import {mensajeWhatsApp} from "../shared/whatsapp.ts"
import {viaje} from "../shared/viaje.ts"
import {mensajes} from "../correo/plantillas.ts"

const base={Solicitud:"Reserva",Servicio:"Corporativo",Cobertura:"Internacional",Origen:"Tegucigalpa",Destino:"Ciudad, País",
  Fecha:"2099-01-02",Nombre:"Persona",Correo:"persona@example.org",Telefono:"99990000",Pasajeros:40}
const reserva={...base,Unidad:"Bus grande",Unidades:2,Equipamiento:["Conexión WiFi","Televisor"],Observaciones:"Texto <b>libre</b>"}
const valida=(v:unknown)=>viaje.safeParse(v).success
const campo=(v:unknown)=>viaje.safeParse(v).error?.issues[0].path[0]

test("el teléfono visible y el enlace provienen del mismo dato",()=>{
  assert.equal(telefono,"+504 9597-2405")
  assert.equal(enlaceTelefono,"tel:+50495972405")
})
test("los servicios anteriores siguen siendo válidos y cada valor es único",()=>{
  for(const Servicio of ["Corporativo","Bodas y eventos","Excursiones","Traslados"])
    assert.ok(valida({...base,Servicio}))
  assert.equal(new Set(opciones).size,servicios.length)
  assert.equal(tituloServicio("Corporativo"),"Transporte empresarial")
})
test("las tarjetas de flota usan tipos que el servidor acepta",()=>{
  assert.equal(new Set(flota.map(u=>u.tipo)).size,flota.length)
  for(const u of flota)assert.ok(tiposUnidad.includes(u.tipo))
})
test("los respaldos sin documentación no aparecen en el sitio publicado",()=>{
  assert.deepEqual(respaldosVisibles(true),[])
  assert.equal(respaldosVisibles(false).length,2)
  assert.deepEqual(respaldosVisibles(true,[{sigla:"A",institucion:"B",tipo:"Afiliación"}]).map(r=>r.sigla),["A"])
})
test("una reserva admite unidades, equipamiento y destino internacional",()=>{
  assert.ok(valida(reserva))
  assert.ok(valida({...base,Unidad:"Necesito asesoría"}))
  assert.ok(valida(base),"las reservas anteriores sin unidad siguen siendo válidas")
})
test("el servidor rechaza unidades y equipamiento incoherentes",()=>{
  for(const cambio of [{Unidad:"Avión"},{Unidades:0},{Unidades:100},{Unidades:1.5},{Equipamiento:[]},
    {Equipamiento:["Piscina"]},{Equipamiento:["Televisor","Televisor"]},{Equipamiento:"Televisor"},{Cobertura:"Lunar"}])
    assert.equal(valida({...reserva,...cambio}),false,JSON.stringify(cambio))
  assert.equal(campo({...base,Unidad:"Bus grande"}),"Unidades")
  assert.equal(campo({...base,Unidad:"Otra unidad",Unidades:1}),"Observaciones")
  assert.equal(campo({...base,Unidad:"Bus grande",Unidades:1,Equipamiento:["Otros requerimientos"]}),"Observaciones")
  assert.equal(campo({...reserva,Solicitud:"Cotización"}),"Unidad")
})
test("WhatsApp describe la unidad sin observaciones ni contacto",()=>{
  const texto=mensajeWhatsApp(viaje.parse(reserva))
  assert.match(texto,/Tipo de viaje: Internacional/)
  assert.match(texto,/Tipo de unidad: Bus grande\nCantidad de unidades: 2\nEquipamiento: Conexión WiFi, Televisor$/)
  assert.doesNotMatch(texto,/libre|Persona|99990000|@/)
})
test("el resumen parcial omite lo que falta",()=>{
  assert.deepEqual(filasViaje({Solicitud:"Reserva",Origen:"A"}),[["Solicitud","Reserva"],["Origen","A"]])
  assert.deepEqual(filasCompletas(viaje.parse(reserva)).map(([c])=>c).slice(-5),["Equipamiento","Requerimientos","Nombre","Teléfono","Correo"])
})
test("los correos incluyen preferencias y teléfono sin confirmar la reserva",()=>{
  const {interno,cliente}=mensajes(viaje.parse(reserva),"ABCDEF12-1234")
  for(const html of [interno,cliente])assert.match(html,/href="tel:\+50495972405"[^>]*>\+504 9597-2405</)
  assert.match(interno,/Cantidad de unidades<\/th><td[^>]*>2</)
  assert.match(interno,/Texto &lt;b&gt;libre/)
  assert.match(cliente,/Bus grande, Conexión WiFi, Televisor\. Están sujetas a disponibilidad/)
  assert.match(cliente,/no está confirmada/)
  assert.doesNotMatch(cliente,/libre|Tegucigalpa<\/td>|99990000/)
  assert.doesNotMatch(mensajes(viaje.parse({...base,Solicitud:"Cotización"}),"X").cliente,/Preferencias/)
})
