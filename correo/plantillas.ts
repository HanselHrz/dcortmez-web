import {enlaceTelefono,telefono} from "../shared/empresa.ts"
import {filasCompletas} from "../shared/resumen.ts"
import type {Viaje} from "../shared/viaje.ts"

function escapeHtml(value:string){
  return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
}
function plantilla(titulo:string,contenido:string,folio:string){
  return `<!doctype html><html lang="es"><body style="background:#f1f5ed;padding:20px;font:16px/1.6 Arial,sans-serif;color:#123b31">
  <div style="max-width:580px;margin:auto;background:white;border-radius:16px">
  <div style="background:#123b31;color:#bbdb36;padding:20px 24px;font:bold italic 26px Georgia">D’Cortmez</div>
  <div style="padding:24px"><h1 style="font-size:23px;margin:0">${titulo}</h1>
  ${contenido}<p style="color:#416821;font-size:14px">Referencia · ${folio}</p>
  <hr style="border:0;border-top:1px solid #dde6df"><small>Inversiones D’Cortmez S. de R. L. · Tegucigalpa, Honduras<br>Teléfono <a href="${enlaceTelefono}" style="color:#123b31">${telefono}</a></small></div></div></body></html>`
}
export function mensajes(v:Viaje,folio:string){
  const filas=filasCompletas(v).map(([campo,valor])=>
    `<tr><th align="left" valign="top" style="padding:6px">${campo}</th><td style="padding:6px;overflow-wrap:anywhere">${escapeHtml(valor)}</td></tr>`).join("")
  const tipo=v.Solicitud.toLowerCase()
  // Solo valores de listas cerradas. El acuse no reenvía texto libre a terceros.
  const preferencias=[v.Unidad,...(v.Equipamiento??[])].filter(Boolean).join(", ")
  return {
    interno:plantilla("Nueva solicitud de "+tipo,`<table style="width:100%;font-size:15px">${filas}</table><p>Revisa el recorrido y la disponibilidad${preferencias?" de unidades y equipamiento":""} antes de confirmar.</p>`,folio),
    cliente:plantilla("Recibimos tu solicitud de "+tipo,`<p>Gracias por contactar a D’Cortmez. Nuestro equipo revisará la ruta, la fecha y el número de pasajeros antes de comunicarte el precio y la disponibilidad.</p>${preferencias?`<p>Preferencias registradas: ${preferencias}. Están sujetas a disponibilidad.</p>`:""}<p><strong>La reserva aún no está confirmada.</strong></p><p>Si no hiciste esta solicitud, puedes ignorar este mensaje.</p>`,folio)
  }
}
