# Estado actual

Fecha: 2026-12-28

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y Fase 1 están completadas. La séptima entrega de Fase 2 está parcialmente completada: existe una biblioteca multimedia Angular con subida preparada para Supabase Storage y políticas SQL separadas, pero la migración de Storage aún no fue validada localmente porque el stack Docker no respondió.

Todavía no existe conexión con el proyecto remoto, CMS, biblioteca multimedia ni CRUD administrativo completo. El catálogo consulta productos publicados con runtime Supabase y conserva fallback local sin configuración. El formulario usa el RPC seguro. La administración exige sesión y perfil `owner` o `admin`; RLS sigue siendo la protección definitiva. Las credenciales proporcionadas por el propietario no se guardaron en el repositorio.

Verificación de esta sesión: `npm run build` aprobado con 10 rutas prerenderizadas; `npm run lint` aprobado; `npm test -- --watch=false` aprobado; `npm run e2e` aprobó 2 pruebas. La validación de la migración Storage queda pendiente por stack Docker detenido.

Siguiente tarea recomendada: levantar Supabase local, aplicar/verificar `20261228010000_storage_policies.sql`, probar subida real y después completar edición de productos y CMS.
