# Trazabilidad de los requerimientos del cliente
Entrega del 30 de diciembre de 2026. Los identificadores corresponden a la solicitud comercial de esta etapa. No equivalen a los de BACKLOG.md, que reutiliza la numeración DC-01 a DC-12 para el tablero inicial.

| ID | Observación del cliente | Implementación | Archivos | Estado | Falta del cliente |
|---|---|---|---|---|---|
| DC-01 | Mantenimiento y personal mecánico | Sección Seguridad con ilustración, texto propuesto y cuatro indicadores | app/compromiso.tsx, shared/empresa.ts | Implementado con ilustración | Fotos reales de taller y personal mecánico |
| DC-02 | Flota amplia | Cuatro tarjetas desde datos tipados. Admiten foto, capacidad, características, equipamiento y servicios | shared/flota.ts, app/explorar.tsx, app/silueta.tsx | Parcial | Tipos definitivos, fotos, capacidad y equipamiento |
| DC-03 | Elegir buses y equipamiento | Paso Unidades en la reserva, con cantidad, equipamiento múltiple, requerimientos y asesoría. Validado en el navegador y en ambos Workers | app/unidades.tsx, app/solicitud.tsx, shared/viaje.ts, shared/resumen.ts, shared/whatsapp.ts, correo/plantillas.ts | Implementado | Validar las opciones propuestas |
| DC-04 | Cuentas en BAC y Banco Atlántida | Recuadro Pagos empresariales, sin números, titulares ni logotipos | shared/empresa.ts, app/confianza.tsx | Implementado | Ninguno |
| DC-05 | Permisos, IHTT y CANATURH | Sección preparada. Los respaldos sin tipo definido aparecen como pendientes en revisión y se ocultan al publicar | shared/empresa.ts, app/confianza.tsx | Parcial | Documentos y naturaleza de cada respaldo |
| DC-06 | Viajes dentro y fuera de Honduras | Sección Cobertura y campo Tipo de viaje. Origen y destino aceptan cualquier ciudad y país | app/confianza.tsx, app/solicitud.tsx, shared/viaje.ts | Implementado | Países o rutas que quiera anunciar |
| DC-07 | Limpieza de unidades | Mensaje integrado en Seguridad | app/compromiso.tsx | Implementado | Fotos del interior |
| DC-08 | Personal cualificado | Texto y cinco funciones en Nosotros | app/compromiso.tsx | Implementado | Fotos del equipo |
| DC-09 | Unidades de respaldo | Franja destacada, beneficio en la portada y pregunta frecuente. Sin tiempos de respuesta | app/compromiso.tsx, app/page.tsx | Implementado | Ninguno |
| DC-10 | Más segmentos de servicio | Siete servicios en dos grupos, cada uno preselecciona el formulario. Se conservan los cuatro valores anteriores | shared/servicios.ts, app/explorar.tsx | Implementado | Ninguno |
| DC-11 | Equipo logístico y propuesta de valor | Mensaje, cierre y llamados a la acción en Nosotros | app/compromiso.tsx | Implementado | Ninguno |
| DC-12 | Teléfono +504 9597-2405 | Dato único usado en menú, formulario, preguntas, contacto, pie, datos estructurados y correos | shared/empresa.ts | Implementado para llamadas | Confirmar si el número usa WhatsApp |

## Materiales por solicitar
- Fotos reales de la flota, por fuera y por dentro, con autorización de uso.
- Fotos de mantenimiento, personal mecánico, conductores, equipo logístico e instalaciones.
- Lista de tipos de unidad con capacidad y equipamiento confirmados.
- Permisos de operación, documentos del IHTT y de CANATURH, y logotipos con autorización de uso.
- Confirmación de WhatsApp, dirección, horario, correo público y página de Facebook.
- Aprobación de los textos, las preguntas frecuentes y el aviso de privacidad.

## Cómo incorporar los datos
- Flota y equipamiento: completa los campos opcionales de cada unidad en shared/flota.ts. Coloca las fotos en public/.
- Respaldos: define tipo en shared/empresa.ts solo con el documento a la vista.
- Foto de mantenimiento: define fotoMantenimiento en shared/empresa.ts.
- WhatsApp: define NEXT_PUBLIC_WHATSAPP=50495972405 y vuelve a compilar.
