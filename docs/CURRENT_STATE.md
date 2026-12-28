# Estado actual

Fecha: 2026-12-28

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y la implementación inicial de Fase 1 están completadas. La segunda entrega de Fase 2 está completada: existe una migración PostgreSQL/RLS aplicada en Supabase local, RPC segura para crear cotizaciones, configuración runtime, cliente `@supabase/supabase-js` y servicios Angular conectados al catálogo y cotizaciones.

Todavía no existe conexión con el proyecto remoto, autenticación, CMS ni panel administrativo. El catálogo usa datos locales como fallback y consulta productos publicados cuando runtime Supabase está configurado. El formulario usa el RPC seguro cuando existe configuración y muestra error explícito si no está configurada. Las credenciales proporcionadas por el propietario no se guardaron en el repositorio.

Verificación de esta sesión: migraciones aplicadas en Supabase local; 20 tablas y 32 políticas RLS verificadas; lectura pública de productos publicados aprobada; inserción y lectura pública directa de cotizaciones bloqueadas por RLS; RPC de cotización probado con referencia `CM-00373474` y registro temporal eliminado; `npm run build`, `npm run lint` y `npm test -- --watch=false` aprobados.

Siguiente tarea recomendada: configurar runtime local, agregar autenticación administrativa y comenzar el panel de productos/cotizaciones.
