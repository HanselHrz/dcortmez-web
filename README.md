# D’CORTMEZ

Base de desarrollo en Node 24, Next.js y TypeScript. Diseño provisional sin indexación. Sin base de datos.

Ejecuta npm install y conserva el package-lock.json generado. Usa npm run dev para la interfaz, npm test para el Worker, npm run check para tipos y npm run preview para compilar y probar con Wrangler.

Para habilitar el enlace de WhatsApp define NEXT_PUBLIC_WHATSAPP en .env.local con código de país y solo dígitos. Reinicia o recompila. El visitante debe enviar el mensaje.

## Envío del formulario
POST /api/solicitudes recibe JSON con Solicitud, Nombre, Telefono, Origen, Destino, Fecha y Pasajeros. El token viaja en X-Turnstile-Token. Máximo 8192 bytes para el cuerpo.
1. Configura TURNSTILE_SECRET como secreto del Worker. Nunca lo incluyas en el cliente.
2. Conecta CORREO como servicio privado del Worker. Debe aceptar POST /solicitudes con el viaje validado y responder 202 solo tras aceptar la entrega. Este servicio queda pendiente de implementación.
3. Configura NEXT_PUBLIC_TURNSTILE_SITE_KEY al compilar. Sin ella se permite revisar la solicitud sin envío web.
4. Prueba por HTTP en el dominio autorizado con el Worker y el sitio juntos. Verifica recepción real y rechazos antes de publicar. La vista de archivo local es una simulación independiente.


Faltan contenidos oficiales, secciones corporativas, Meta, plantilla de cotización, configuración de dominio y buzón, analítica, sitemap, pruebas móviles y publicación. Retirar noindex solo al publicar.
Con el archivo de bloqueo usa npm ci en instalaciones nuevas. La vista local se inicia con npm run dev -- --hostname 127.0.0.1. La vista del Worker usa npx wrangler@4 y requiere acceso al registro si no está en caché. Consulta PROGRESS.md y BACKLOG.md para el seguimiento.
Después de npm run build ejecuta node preview.ts para generar las dos vistas locales. Mantén out y public junto a los HTML. Para validar interacciones usa el servidor HTTP.

## Contacto público
Copia .env.example a .env.local y completa únicamente canales aprobados por la empresa. Todos los valores se publican en el HTML generado. Usa prefijo internacional en los teléfonos y una URL HTTPS de la página de Facebook. Indica la calle y colonia en CONTACTO_DIRECCION, sin repetir Tegucigalpa, Honduras. Si falta la dirección, el enlace muestra la ciudad. Los campos vacíos quedan ocultos. Vuelve a compilar con npm run build y regenera las vistas con node preview.ts. La vista sin servidor solo prepara el resumen del formulario.
