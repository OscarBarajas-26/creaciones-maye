# Estado actual

Fecha: 2026-12-28

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y Fase 1 están completadas. La quinta entrega de Fase 2 está completada: existe autenticación Supabase Auth con autorización por rol, guard administrativo, login, layout protegido, operaciones administrativas iniciales y suite E2E funcional.

Todavía no existe conexión con el proyecto remoto, CMS ni CRUD administrativo completo. El catálogo usa datos locales sin configuración y consulta productos publicados con runtime Supabase. El formulario usa el RPC seguro cuando existe configuración y muestra error explícito si no está configurada. La administración exige sesión y perfil `owner` o `admin`; RLS sigue siendo la protección definitiva. Las credenciales proporcionadas por el propietario no se guardaron en el repositorio.

Verificación de esta sesión: `npm run e2e` aprobó 2 pruebas; `npm run build` aprobó 8 rutas prerenderizadas; `npm run lint` y `npm test -- --watch=false` aprobados.

Siguiente tarea recomendada: crear un usuario administrativo local para probar login real, completar categorías, edición/archivo de productos, biblioteca multimedia y CMS.
