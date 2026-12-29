# Estado actual

29 de diciembre de 2026

Creaciones Maye utiliza Angular standalone con SSR por petición. La CLI de este entorno está vinculada al proyecto de Supabase de Creaciones Maye. El navegador recibe solo la URL y la clave publicable desde el servidor. Las cuatro migraciones se probaron en Docker y se aplicaron en la nube sin datos de ejemplo.

En la verificación inicial del proyecto remoto no había usuarios, productos ni cotizaciones. Hay 20 tablas con RLS, 31 políticas en public, tres buckets y cinco políticas de Storage. Auth respondió correctamente. La API permite leer el catálogo publicado y rechaza a visitantes que consulten perfiles o cotizaciones.

El sitio tiene navegación, catálogo, páginas informativas y solicitudes básicas. El panel permite gestionar parte del catálogo y del contenido. Se creó un perfil propietario en la nube y Supabase aceptó su invitación. La persona invitada define su contraseña. Se comprobó el ciclo de acceso con una cuenta temporal en Docker sin usar credenciales de la persona invitada. Queda por evitar que los productos de demostración oculten fallos de conexión. El CMS, personalización, cotizaciones con adjuntos y la preparación para producción siguen pendientes. Consultar TASKS.md y TESTING.md.

El cambio de contraseña usa `http://localhost:4200/admin/cambiar-contrasena` como destino predeterminado en Supabase Auth y como redirección explícita de la aplicación. Las invitaciones usan `/admin/activar`. Ambos destinos requieren que el servidor local esté activo en el equipo que abre el correo.
