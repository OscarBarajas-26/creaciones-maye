# Estado actual

Fecha: 2026-12-28

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y Fase 1 están completadas. La entrega actual mantiene Fase 2 parcialmente completada: existe configuración administrativa de identidad/apariencia, edición y archivado inicial de productos, un constructor CMS de bloques permitidos conectado al consumo público de páginas publicadas, una biblioteca multimedia Angular con subida preparada para Supabase Storage y páginas públicas informativas con 404 personalizada; la migración de Storage aún no fue validada localmente porque el stack Docker no respondió.

Todavía no existe conexión con el proyecto remoto, CMS, biblioteca multimedia ni CRUD administrativo completo. El catálogo consulta productos publicados con runtime Supabase y conserva fallback local sin configuración. El formulario usa el RPC seguro. La administración exige sesión y perfil `owner` o `admin`; RLS sigue siendo la protección definitiva. Las credenciales proporcionadas por el propietario no se guardaron en el repositorio.

Verificación de esta sesión: `npm run build` aprobado con 15 rutas prerenderizadas; `npm run lint` aprobado; `npm test -- --watch=false` aprobado; `npm run e2e` aprobó 4 pruebas. La validación de la migración Storage y persistencia de identidad quedan pendientes por stack Docker detenido.

Siguiente tarea recomendada: levantar Supabase local, aplicar/verificar Storage, probar subida real y generar sitemap con el dominio definitivo.
