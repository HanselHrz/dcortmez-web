# Entrega técnica de D’Cortmez

## Comprobación local
Usa Node 24 y Chrome instalado. Desde la raíz ejecuta npm ci y npm run calidad. El comando ejecuta pruebas de Node, TypeScript, compilación, Playwright con axe y empaquetado sin publicar. En Windows con permisos restringidos, define $env:XDG_CONFIG_HOME y $env:APPDATA con la ruta absoluta de .wrangler dentro del proyecto solo en la sesión de pruebas. Usa npm run build y node preview.ts para regenerar las vistas locales.

La prueba de navegador trabaja con la exportación estática sin credenciales, rechaza peticiones externas y verifica la revisión de datos. No sustituye pruebas reales con lectores de pantalla, teléfonos físicos, Turnstile, correo ni analítica. Comprueba manualmente el zoom al 200 %, la lectura de errores y el foco tras el envío.

## Preparación del repositorio
1. Conecta el repositorio remoto de GitHub y sube main. El flujo de calidad se ejecuta en pull requests y cambios en main.
2. Crea el entorno production con aprobación de un responsable y restringe los despliegues a main. Define los secretos CLOUDFLARE_ACCOUNT_ID y CLOUDFLARE_API_TOKEN con permisos limitados a los recursos necesarios.
3. Configura las variables públicas de .env.example en el entorno. Mantén INDEX_SITE=false hasta validar el dominio, los textos, fotos, canales, rutas y el aviso de privacidad.
4. Prepara los dos Workers y sus secretos con el procedimiento de README.md. Confirma que el servicio de correo no tenga acceso público. Las credenciales de Microsoft y TURNSTILE_SECRET se mantienen en Cloudflare, fuera del código y del cliente.

## Publicación y reversión
En GitHub Actions selecciona Calidad y publicación sobre main y activa publicar solo para una entrega autorizada. El trabajo de publicación exige que pase calidad y recompila con la configuración de producción. Se publica primero dcortmez-correo y después dcortmez. El despliegue de ambos servicios no es atómico.
Registra los identificadores de las versiones anteriores antes de empezar. Comprueba portada, navegación, robots, sitemap, cabeceras, Turnstile y recepción en dos buzones de prueba controlados. Verifica que la referencia coincida y que el acuse no confirme una reserva. Si falla una entrega, restaura las versiones previas compatibles de los Workers afectados en Cloudflare y repite las comprobaciones.

## Primera subida a GitHub
1. Confirma el propietario y la visibilidad privada del destino. Si ya contiene commits, compara las historias antes de integrarlas. Evita sobrescribir el historial remoto.
2. Comprueba git remote -v y git fsck --full. Revisa el historial en busca de secretos, incluidos los archivos eliminados. Verifica que los registros locales y las credenciales queden fuera del commit.
3. Para un destino vacío, configura origin con la URL verificada y ejecuta git push -u origin main. Compara git rev-parse HEAD con git ls-remote origin refs/heads/main.
4. Comprueba que el flujo del mismo SHA termine con calidad aprobada y publicar omitido. Para repetirlo manualmente deja publicar desactivado.
5. Configura la protección de main para exigir una solicitud de cambios y el control calidad. Bloquea eliminaciones y envíos forzados. Comprueba las opciones disponibles en la cuenta y registra las restricciones pendientes antes de activar production.

Usa npm run demo para crear vista-local.html con el formulario React y los recursos integrados. No envía solicitudes. Antes de desplegar, el flujo comprueba el dominio, la presencia de la clave pública y los formatos de contacto con node preflight.ts --validar-publicacion. Esto no comprueba credenciales reales.

## Entrega comercial del 30 de diciembre de 2026
Revisa TRAZABILIDAD.md antes de publicar. Con INDEX_SITE=true el sitio oculta los respaldos institucionales pendientes.
Los campos Cobertura, Unidad, Unidades y Equipamiento son nuevos. Publica dcortmez-correo antes que dcortmez, como hace el flujo, porque la versión anterior del Worker de correo los rechaza. Si reviertes, restaura ambos.
La variable CONTACTO_TELEFONO ya no se usa. Puedes eliminarla del entorno production.
