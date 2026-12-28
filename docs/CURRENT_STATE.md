# Estado actual

Fecha: 2026-12-28

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y Fase 1 están completadas. La tercera entrega de Fase 2 está completada: existe autenticación Supabase Auth, guard administrativo, login, layout protegido y vistas iniciales de productos y cotizaciones.

Todavía no existe conexión con el proyecto remoto, CMS ni CRUD administrativo completo. El catálogo usa datos locales como fallback y consulta productos publicados cuando runtime Supabase está configurado. El formulario usa el RPC seguro cuando existe configuración y muestra error explícito si no está configurada. Las credenciales proporcionadas por el propietario no se guardaron en el repositorio.

Verificación de esta sesión: migraciones aplicadas en Supabase local; RPC de cotización probado; `npm run build` aprobado con 8 rutas prerenderizadas; `npm run lint` y `npm test -- --watch=false` aprobados.

Siguiente tarea recomendada: probar login local con un usuario real, completar CRUD de productos/categorías, gestión de estados de cotización y biblioteca multimedia.
