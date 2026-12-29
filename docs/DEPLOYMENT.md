# Despliegue

El servidor de Angular genera las páginas por petición. Ejecutar `npm run build` y `npm run serve:ssr:creaciones-maye` desde la raíz. Configurar en el proceso del servidor SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, nunca una clave privilegiada. El desarrollo también admite .env.local excluido de Git. Las dos variables del proceso tienen prioridad como par. Reiniciar el proceso tras cambiarlas.

La configuración del proyecto remoto se realizó sin desplegar el sitio. Se permitió exclusivamente como retorno adicional la ruta de activación `http://localhost:4200/admin/activar`. Para publicar hay que configurar la URL HTTPS propia en Auth y comprobar los enlaces desde el dominio final. No subir el archivo completo de configuración local a la nube. Validar siempre el diff.

La compatibilidad del servidor Node con el adaptador y runtime de Cloudflare sigue pendiente.
