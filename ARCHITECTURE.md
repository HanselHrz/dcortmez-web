# Arquitectura
Next.js genera out/ para Cloudflare Static Assets. El navegador prepara un enlace wa.me si NEXT_PUBLIC_WHATSAPP es válido. El usuario decide si envía el mensaje.
El Worker recibe POST /api/solicitudes y valida JSON. Mientras falte correo devuelve 503 a solicitudes válidas. El formulario aún no llama al Worker. No hay persistencia.
La siguiente integración debe validar en servidor fecha de Honduras, teléfono, tamaño de carga y Turnstile antes de enviar correo. Nunca exponer credenciales en NEXT_PUBLIC_*.
