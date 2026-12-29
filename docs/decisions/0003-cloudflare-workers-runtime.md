# ADR 0003: Angular SSR en Cloudflare Workers

- Estado: aceptada; build y preview local validados, despliegue pendiente.
- Fecha: 2026-12-29.

## Contexto

El dominio objetivo `creacionesmaye.baramado.com.co` está conectado al repositorio en Cloudflare. El SSR existente leía configuración con APIs específicas de Node y no podía ejecutarse tal cual en Workers.

## Decisión

Usar Cloudflare Workers con `AngularAppEngine`, bundle SSR neutral, `wrangler.jsonc` y binding `ASSETS`. Angular obtiene variables de servidor desde el contexto de request de Cloudflare. Las páginas públicas y administrativas pasan por SSR; los assets estáticos se resuelven desde el binding. Se conserva el adaptador oficial `@angular/ssr` y Wrangler ya adoptado en el ecosistema.

## Consecuencias

- Se compila con `npm run build:cloudflare` y se ejecuta preview con `npm run preview:cloudflare`.
- `wrangler.jsonc` registra el dominio personalizado objetivo; el recurso y sus secrets solo quedan activos al desplegar en una cuenta con la zona correspondiente.
- El Worker requiere `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`; la service role key nunca se expone al frontend.
- El preview local confirmó HTML SSR y MIME correcto para un bundle JavaScript estático. Aún no valida DNS/certificado, credenciales desplegadas, Auth remoto ni cargas reales desde Cloudflare.
- La migración de búsqueda de catálogo y las URLs de Supabase Auth deben configurarse en el proyecto remoto antes de usar todas las funciones en producción.
