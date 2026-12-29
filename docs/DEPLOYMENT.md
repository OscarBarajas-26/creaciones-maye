# Despliegue

El servidor de Angular genera las páginas por petición. Ejecutar `npm run build` y `npm run serve:ssr:creaciones-maye` desde la raíz. Configurar en el proceso del servidor SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, nunca una clave privilegiada. El desarrollo también admite .env.local excluido de Git. Las dos variables del proceso tienen prioridad como par. Reiniciar el proceso tras cambiarlas.

La configuración del proyecto remoto se realizó sin desplegar el sitio. El destino por defecto de Auth es `http://localhost:4200/admin/cambiar-contrasena`. Se permiten esa misma ruta y `http://localhost:4200/admin/activar`. Los enlaces emitidos antes del cambio pueden conservar el retorno anterior. Solicitar otro desde el login en la misma máquina. Para publicar hay que configurar la URL HTTPS propia en Auth y comprobar los enlaces desde el dominio final. No subir el archivo completo de configuración local a la nube. Validar siempre el diff.

La compatibilidad del servidor Node con el adaptador y runtime de Cloudflare sigue pendiente.

La migración de índices y búsqueda de catálogo está validada en Docker local. Supabase CLI rechazó su aplicación al proyecto de producción porque requiere confirmación interactiva; la base remota no fue modificada por ese intento. Revisar y confirmar esa migración antes de desplegar el frontend que la invoca.
