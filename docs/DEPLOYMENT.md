# Despliegue

## Cloudflare Workers

El destino configurado es `https://creacionesmaye.baramado.com.co`. La app usa un Worker con `AngularAppEngine` para SSR por solicitud y el binding `ASSETS` para servir archivos estáticos. La lista `run_worker_first` de `wrangler.jsonc` envía rutas de páginas al Worker y deja los bundles e imágenes al servicio de assets.

### Requisitos

- Node.js 24 y npm compatibles con el lockfile.
- Cuenta Cloudflare con la zona `baramado.com.co` activa y permisos para crear Workers y asociar un dominio personalizado.
- Variables `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` configuradas como secrets del Worker. No agregar la service role key.

### Desarrollo y publicación

```bash
npm ci
npm start
npm run build:cloudflare
npm run preview:cloudflare
```

`wrangler.jsonc` configura `build.command` como `npm run build:cloudflare`. Así `npx wrangler deploy` reconstruye el bundle neutral requerido por Workers, aunque el build anterior del CI haya generado la salida SSR de Node. En Cloudflare Workers Builds se puede usar `npm run build:cloudflare` como Build command y `npx wrangler deploy` como Deploy command; evitar ejecutar dos builds redundantes si se cambia esa configuración.

Configurar los dos secrets del Worker desde Cloudflare y luego ejecutar `npm run deploy:cloudflare` o permitir el deploy del CI. El despliegue real no se ha ejecutado en esta sesión. Confirmar en Cloudflare que el dominio personalizado esté asociado al Worker `creaciones-maye`, probar `/`, `/catalogo`, una URL de producto y archivos estáticos, y revisar logs de Worker.

Para preview local se puede usar `.dev.vars` (ignorado por Git), siguiendo `.dev.vars.example`. `.env.local` se carga durante `wrangler dev` por la configuración local. No copiar credenciales al repositorio ni a logs.

La aplicación toma la configuración del binding `env` por request, compatible con SSR en Workers. La comprobación local aprobó HTML SSR en `/` y JavaScript estático con MIME correcto. Esto no valida credenciales remotas, dominio, caché ni despliegue productivo.

## Supabase Auth y base de datos

El dominio de producción también debe quedar en Supabase Auth como `site_url`, con las redirecciones `/admin/activar` y `/admin/cambiar-contrasena`. `supabase/config.jsonc` contiene el destino esperado, pero cambiar el archivo no actualiza el proyecto remoto. El cambio remoto requiere autorización y comprobación posterior.

La migración `20261229143000_catalog_search_and_query_indexes.sql` pasó localmente en Docker, pero aún está pendiente en la base remota porque Supabase CLI pidió confirmación hosted. Aplicarla antes de publicar el frontend que llama `search_published_products`; de lo contrario, la búsqueda remota no estará disponible. No publicar seeds de demostración.

## Verificación

Antes de publicar:

```bash
npm run build
npm run lint
npm test -- --watch=false
npm run e2e
npm run build:cloudflare
```

Comprobar el dominio y rutas públicas, canonical/Open Graph, acceso administrativo, recuperación de contraseña, respuestas de Supabase y errores de Worker. Las rutas privadas de administración y cotización deben conservar `noindex`.
