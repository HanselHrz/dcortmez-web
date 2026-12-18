# Arquitectura
Next.js genera out/ para Cloudflare Static Assets. El navegador prepara un enlace wa.me si NEXT_PUBLIC_WHATSAPP es válido. El usuario decide si envía el mensaje.
El cliente y el Worker validan con shared/viaje.ts. El formulario muestra Turnstile tras revisar la solicitud si hay clave pública. El Worker verifica el token, dominio y acción antes de pasar el viaje al servicio privado CORREO. Sin configuración responde 503. Una respuesta 202 solo indica recepción de la solicitud. El proveedor de correo aún no está conectado.
