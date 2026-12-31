# D’CORTMEZ

Base de desarrollo en Node 24, Next.js y TypeScript. Diseño provisional sin indexación. Sin base de datos.

Ejecuta npm install y conserva el package-lock.json generado. Usa npm run dev para la interfaz, npm test para el Worker, npm run check para tipos y npm run preview para compilar y probar con Wrangler.

Para habilitar el enlace de WhatsApp define NEXT_PUBLIC_WHATSAPP en .env.local con código de país y solo dígitos. Reinicia o recompila. El visitante debe enviar el mensaje.

## Envío del formulario
POST /api/solicitudes recibe JSON con Solicitud, Nombre, Telefono, Correo, Origen, Destino, Fecha y Pasajeros. Son opcionales Servicio, Cobertura (Nacional o Internacional), Hora, Regreso y Observaciones. Una reserva admite además Unidad, Unidades (de 1 a 99) y Equipamiento (lista). El token viaja en X-Turnstile-Token. Máximo 8192 bytes para el cuerpo.
1. Configura TURNSTILE_SECRET como secreto del Worker. Nunca lo incluyas en el cliente.
2. Conecta CORREO como servicio privado del Worker. Debe aceptar POST /solicitudes con el viaje validado y responder 202 solo tras aceptar la entrega. La implementación está en correo/index.ts.
3. Configura NEXT_PUBLIC_TURNSTILE_SITE_KEY al compilar. Sin ella se permite revisar la solicitud sin envío web.
4. Prueba por HTTP en el dominio autorizado con el Worker y el sitio juntos. Verifica recepción real y rechazos antes de publicar. La vista de archivo local es una simulación independiente.


Faltan contenidos oficiales, secciones corporativas, Meta, plantilla de cotización, configuración de dominio y buzón, analítica, sitemap, pruebas móviles y publicación. Retirar noindex solo al publicar.
Con el archivo de bloqueo usa npm ci en instalaciones nuevas. La vista local se inicia con npm run dev -- --hostname 127.0.0.1. La vista del Worker usa npx wrangler@4 y requiere acceso al registro si no está en caché. Consulta PROGRESS.md y BACKLOG.md para el seguimiento.
Después de npm run build ejecuta node preview.ts para generar las dos vistas locales. vista-local.html es autónomo. Para usar vista-movil.html conserva ambos HTML en la misma carpeta. Para validar interacciones usa el servidor HTTP.

## Contacto público
El teléfono de llamadas es un dato único en shared/empresa.ts y lo usan el sitio y los correos. Copia .env.example a .env.local y completa únicamente los demás canales aprobados por la empresa. Todos los valores se publican en el HTML generado. Usa prefijo internacional en los teléfonos y una URL HTTPS de la página de Facebook. La ubicación de la oficina está en shared/empresa.ts. Su mapa es un dibujo propio con datos de OpenStreetMap en app/mapa-datos.ts, que exige conservar la atribución. Si la oficina se muda hay que cambiar el punto y volver a trazarlo. CONTACTO_DIRECCION es opcional y sustituye el nombre de la carretera, sin repetir Tegucigalpa, Honduras. Los campos vacíos quedan ocultos. Vuelve a compilar con npm run build y regenera las vistas con node preview.ts. La vista sin servidor solo prepara el resumen del formulario.

## Contenido comercial
shared/servicios.ts define los servicios, shared/flota.ts las unidades y el equipamiento, y shared/empresa.ts el teléfono, los bancos y los respaldos institucionales. No cambies el campo valor de un servicio porque viaja en las solicitudes. Completa capacidad, equipamiento, fotos y respaldos solo con datos confirmados. Consulta TRAZABILIDAD.md.

## Microsoft 365
El Worker privado usa Microsoft Graph con credenciales de aplicación. Configura una identidad de Microsoft Entra autorizada para enviar correo (Mail.Send) y limita su alcance al buzón remitente en Exchange. Verifica que no pueda enviar desde otros buzones.
Configura únicamente en dcortmez-correo los secretos MS_TENANT_ID y MS_CLIENT_ID (GUID), MS_CLIENT_SECRET (valor de la credencial), MS_REMITENTE (dirección principal del buzón) y MS_DESTINO (buzón del equipo). Para desarrollo local utiliza correo/.dev.vars con credenciales de prueba. Nunca incluyas estos valores en NEXT_PUBLIC_*.
Despliega primero el Worker privado con correo/wrangler.jsonc, sin rutas públicas. Después configura el Worker principal y su vínculo CORREO. Prueba en un entorno autorizado con buzones controlados. Verifica ambos mensajes y su referencia común.
Un 202 de Graph indica aceptación para procesamiento. No acredita entrega final. Si falla el segundo mensaje, el Worker registra solo el folio y devuelve acuse falso. No hay reintentos automáticos ni almacenamiento local. Si se corta la conexión durante el envío, comprueba el buzón antes de repetirlo.

## Seguridad y privacidad
Se configuró SOLICITUDES en wrangler.jsonc con 10 intentos por 60 segundos por IP en cada ubicación de Cloudflare. Valida que el identificador 618201 no se comparta con otra regla de la cuenta. Ajusta el límite si afecta a redes compartidas. La API devuelve 429 y Retry-After de 60 segundos al superar el límite, o 503 si no dispone de la IP de Cloudflare o del servicio. No se confía en X-Forwarded-For.
Antes de publicar, prueba el Worker en un entorno controlado, comprueba las cabeceras de la portada y de /api/solicitudes y verifica Turnstile. Los archivos HTML locales no aplican las cabeceras HTTP. Revisa con la empresa los plazos de conservación y el canal de privacidad antes de activar los envíos.

## Publicación y medición
Deja INDEX_SITE=false en pruebas. En producción, define SITE_URL con el dominio HTTPS definitivo sin ruta e INDEX_SITE=true antes de compilar. Configura GOOGLE_SITE_VERIFICATION con el valor de la etiqueta de verificación de Search Console, sin HTML. Verifica la propiedad y registra /sitemap.xml después del despliegue. Las secciones con anclas pertenecen a la misma URL.
GA4_ID admite un identificador G- de flujo web. La medición se activa solo en el origen publicado y con aceptación del visitante. El control al final de la página permite rechazar o revocar la elección. Se guarda la preferencia en el navegador. Desactiva la medición mejorada de formularios y enlaces salientes en el flujo de GA4 para evitar eventos automáticos adicionales.
Comprueba en el entorno autorizado los eventos page_view, generate_lead (API 202 con recibida verdadera) y whatsapp_click (intención de abrir el chat). Marca generate_lead como evento clave. Ninguno equivale a una reserva confirmada. Antes de publicar revisa el aviso de privacidad y verifica que el navegador no envíe datos de la solicitud a la analítica.
Consulta ENTREGA.md para ejecutar npm run calidad, preparar GitHub Actions y verificar o revertir una publicación.

Usa npm run demo para crear vista-local.html con el formulario React y los recursos integrados. No envía solicitudes. Antes de desplegar, el flujo comprueba el dominio, la presencia de la clave pública y los formatos de contacto con node preflight.ts --validar-publicacion. Esto no comprueba credenciales reales.
