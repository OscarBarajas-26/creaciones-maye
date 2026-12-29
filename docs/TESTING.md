# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y plantillas. Playwright arranca Angular en 127.0.0.1, puerto 4321, con ambas variables de conexión vacías para aislar las pruebas de la nube.

## 2026-12-29 — Conexión a Supabase

- Compilación SSR por solicitud, lint, 4 pruebas unitarias y 4 E2E aprobadas.
- En Docker, ejecutar `docker exec -i supabase_db_creaciones-maye psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 < tests/sql/cloud-access.sql`. Se verificaron el rol sin privilegios y el de propietario, visibilidad de productos, consentimiento, límite de solicitudes y buckets en una transacción revertida.
- Una prueba adicional en Docker verificó una invitación de Auth, carga en ambos buckets públicos y acceso denegado al archivo privado sin autorización. Se comprobó una URL firmada y se retiraron el usuario y archivos temporales.
- En la nube Auth, catálogo y contenido devolvieron 200. Los visitantes recibieron 401 al consultar perfiles y cotizaciones. El servidor en localhost entregó la configuración del proyecto sin incluir el script de desarrollo anterior.

## 2026-12-29 — Acceso y cambio de contraseña

- Compilación SSR, lint, 4 unitarias y 5 E2E aprobadas. Chromium verificó el login en 390×844, 768×1024 y 1440×900. En los tres casos el catálogo consultó el proyecto correcto sin errores de consola.
- Con Docker y los servicios de Auth y REST locales encendidos, ejecutar `npm run build` y luego `node tests/integration/admin-local.mjs`. La prueba usa el servidor compilado y fuerza el destino a la API local. Crea una cuenta de prueba efímera y la retira al finalizar.
- La prueba comprueba una invitación válida y otra inválida, nueva contraseña, recarga de una ruta privada, salida, solicitud de recuperación, cambio de contraseña con sesión de recuperación, rechazo de la clave anterior, acceso con la nueva y denegación al retirar el rol.
- En la nube se comprobó la aceptación de la invitación, la asociación del rol y el diff de Auth posterior. La recepción en el buzón y el establecimiento de la contraseña personal corresponden a su titular.

## 2026-12-29 — Dashboard y búsquedas/indexación

- Build SSR aprobado. Quedó una advertencia del presupuesto inicial de JavaScript: 507.61 kB frente a 500 kB; el administrador continúa en chunks diferidos. Los estilos de componentes no exceden el presupuesto ajustado a 8 kB.
- Lint aprobado, 4 pruebas unitarias aprobadas y 5 E2E aprobadas.
- En Docker se aplicó la migración `20261229143000_catalog_search_and_query_indexes.sql`. `docker exec -i supabase_db_creaciones-maye psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 < tests/sql/performance-indexes.sql` aprobó búsqueda por categoría publicada, ocultamiento de borradores y verificación de índices; las 1,002 filas temporales se revirtieron y se recalcularon estadísticas.
- `node tests/integration/admin-local.mjs` aprobó búsqueda de categoría, apertura del producto por slug, limpieza de registros temporales y el flujo de acceso. El dashboard no presentó desborde horizontal a 390×844, 768×1024 ni 1440×900.
- Se revisó el dry-run remoto y listó únicamente esta migración. Supabase CLI no aplicó cambios porque el entorno agente no puede responder la confirmación de cambios hosted. No se midió latencia de producción: el catálogo no contiene volumen representativo.

## Historial anterior

## 2026-12-29 — Preparación Cloudflare Workers

- `npm run build:cloudflare`: aprobado. El servidor se generó con plataforma neutral y entrypoint de `AngularAppEngine`; el bundle inicial del navegador fue 507.61 kB, 7.61 kB por encima del presupuesto general de 500 kB.
- Preview local de Wrangler: `GET /` devolvió `200 text/html` con contenido SSR; `HEAD /main-CK2Y7PY7.js` devolvió `200 text/javascript; charset=utf-8`. El enrutamiento selectivo mantiene los bundles fuera de SSR.
- `npx wrangler deploy --dry-run --outdir=/private/tmp/creaciones-maye-worker-dry-run`: aprobado después de añadir `build.command`; Wrangler ejecutó el build Cloudflare configurado y empaquetó 32 assets sin intentar publicarlos.
- No se desplegó ni se verificó el dominio público, los secrets en Cloudflare o la configuración de Auth remota.
- `npm audit --omit=dev` no pudo consultar el endpoint de auditoría por fallo DNS (`ENOTFOUND registry.npmjs.org`); el estado de vulnerabilidades de dependencias de producción no quedó verificado.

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
