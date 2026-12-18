export default {
 async fetch(request:Request){
   const error=(status:number,message:string)=>Response.json({error:message},{status})
   if(new URL(request.url).pathname!=="/api/solicitudes")return error(404,"Ruta desconocida")
   if(request.method!=="POST")return error(405,"Usa POST")
   if(request.headers.get("content-type")?.split(";")[0]!=="application/json")return error(415,"Se requiere JSON")
   const data=await request.json().catch(()=>null) as Record<string,unknown>|null
   if(!data || !["Cotización","Reserva"].includes(String(data.Solicitud)) ||
     !["Nombre","Origen","Destino"].every(key=>{
        const v=data[key]
        return typeof v==="string" && v.trim().length>0 && v.length<=100
     }) || typeof data.Pasajeros!=="number" || !Number.isSafeInteger(data.Pasajeros) || data.Pasajeros<1 ||
     typeof data.Fecha!=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.Fecha) ||
     !Number.isFinite(Date.parse(data.Fecha)) || new Date(data.Fecha).toISOString().slice(0,10)!==data.Fecha)
     return error(400,"Revisa los datos del viaje")
   // Activar solo después de integrar protección antispam y entrega de correo.
   return error(503,"Envío de correo pendiente de configuración")
 }
}
