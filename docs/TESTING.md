# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y plantillas. Playwright arranca Angular en 127.0.0.1, puerto 4321, con ambas variables de conexión vacías para aislar las pruebas de la nube.

## 2026-12-29 — Conexión a Supabase

- Compilación SSR por solicitud, lint, 4 pruebas unitarias y 4 E2E aprobadas.
- En Docker, ejecutar `docker exec -i supabase_db_creaciones-maye psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 < tests/sql/cloud-access.sql`. Se verificaron el rol sin privilegios y el de propietario, visibilidad de productos, consentimiento, límite de solicitudes y buckets en una transacción revertida.
- Una prueba adicional en Docker verificó una invitación de Auth, carga en ambos buckets públicos y acceso denegado al archivo privado sin autorización. Se comprobó una URL firmada y se retiraron el usuario y archivos temporales.
- En la nube Auth, catálogo y contenido devolvieron 200. Los visitantes recibieron 401 al consultar perfiles y cotizaciones. El servidor en localhost entregó la configuración del proyecto sin incluir el script de desarrollo anterior.

## Historial anterior

Fase 0, Fase 1 y las entregas verificables de Fase 2 se validaron el 2026-12-28. La interfaz multimedia, identidad y páginas públicas pasan build SSR con 14 rutas, lint, unitarias y las 2 E2E existentes. La migración de Storage no fue aplicada/verificada porque el stack local dejó de responder después del reset; no se declara completa.

La edición de productos, el CMS inicial y el consumo público de páginas publicadas también fueron validados con build SSR, lint, 1 prueba unitaria y 4 pruebas E2E aprobadas. El CMS añadió una ruta administrativa diferida y el build prerenderizó 15 rutas.

La etapa SEO fue validada dentro del mismo build SSR, lint, prueba unitaria y 4 E2E. `robots.txt` excluye `/admin` y `/cotizacion`; el sitemap queda pendiente hasta definir el dominio público definitivo, para no publicar URLs ficticias.

Durante la primera ejecución paralela de las 4 E2E, el flujo del catálogo falló de forma intermitente al cargar el producto; aislado pasó. La configuración de Playwright usa un worker para mantener el servidor SSR de desarrollo y los datos locales deterministas.

## 2026-12-28 — Páginas públicas informativas

- `npm run build`: aprobado; SSR generó 14 rutas prerenderizadas.
- `npm run lint`: aprobado.
- `npm test -- --watch=false`: aprobado, 1 prueba unitaria.
- `npm run e2e`: aprobado, 2 pruebas existentes.
- Limitación: todavía no hay una prueba E2E específica para las páginas informativas ni para la 404.
