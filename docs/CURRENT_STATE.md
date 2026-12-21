# Estado actual

Fecha: 2026-12-21

El repositorio parte de un esqueleto Angular 21 existente. Fase 0 y la implementación inicial de Fase 1 están completadas: Angular SSR, standalone, TypeScript estricto, SCSS, tokens iniciales, layouts, landing page artesanal, datos locales tipados y componente reutilizable de producto.

No existe conexión con Supabase, autenticación, CMS, catálogo real, cotizaciones ni panel administrativo funcional. Los productos de la landing son placeholders locales, no datos de producción. Las credenciales de Supabase proporcionadas por el propietario quedan reservadas para Fase 2 y no se guardaron en el repositorio.

Verificación ejecutada el 2026-12-21: `npm run build` aprobó el build SSR y prerenderizó 5 rutas; `npm run lint` aprobó todos los archivos; `npm test -- --watch=false` aprobó 1 archivo y 1 prueba. El servidor de desarrollo está activo en `http://localhost:4200/` mediante `ng serve --host 0.0.0.0`.

Siguiente tarea recomendada: validación visual y después Fase 2, comenzando por variables de entorno, cliente Supabase y migraciones SQL con RLS.
