# Historial de desarrollo

## 2026-12-21 — Fase 0: inicialización

- Objetivo: preparar la base técnica y documental de Creaciones Maye.
- Tareas: inspección del repositorio; Angular SSR; SCSS, tokens, rutas y layouts mínimos; Angular ESLint; documentación persistente.
- Archivos: configuración Angular, `package.json`, `src/`, `AGENTS.md`, `README.md`, `docs/`.
- Decisiones: conservar Angular 21, usar standalone y SSR oficial, diferir administración y mantener Supabase fuera de esta fase.
- Pruebas: `npm run build` aprobado; `npm run lint` aprobado; `npm test -- --watch=false` aprobado (1 archivo, 1 prueba).
- Bloqueos: el instalador de ESLint intentó resolver v22; se corrigió fijando paquetes v21.
- Estado: Fase 0 completada técnicamente y detenida para revisión del propietario.
- Siguiente tarea: revisar resultados y comenzar Fase 1 si se aprueba.

## 2026-12-21 — Fase 1: landing page

- Objetivo: implementar la primera landing page visual de Creaciones Maye.
- Tareas: secciones hero, productos destacados, categorías, cotización personalizada y proceso; decoración artesanal CSS; modelo local tipado y componente reutilizable de producto; ruta dinámica de producto preparada para SSR.
- Archivos: `src/app/features/storefront/home/`, `src/app/shared/components/product-card/`, `src/app/shared/models/product.model.ts`, `src/app/app.routes.server.ts` y documentación de estado.
- Decisiones: usar placeholders locales sin fotografías externas ni datos ficticios de producción; reservar Supabase para Fase 2.
- Pruebas: build SSR aprobado con 5 rutas prerenderizadas; lint aprobado; 1 prueba unitaria aprobada. `ng serve --host 0.0.0.0` informa `http://localhost:4200/`.
- Bloqueos: la verificación HTTP con `curl` desde otra sesión recibió `connection refused` por el aislamiento del entorno; el proceso de Angular permanece activo e informa el endpoint local.
- Estado: Fase 1 inicial completada; pendiente revisión visual.
- Siguiente tarea: validar visualmente y luego iniciar Fase 2 con configuración segura de Supabase.

## 2026-12-21 — Configuración del host ngrok

- Objetivo: permitir acceso al servidor Angular mediante el túnel ngrok del propietario.
- Tareas: se autorizó `tavern-bright-stopping.ngrok-free.dev`, además de `localhost` y `127.0.0.1`, en `angular.json`; se reinició `ng serve` con `--host 0.0.0.0`.
- Pruebas: Angular recompiló correctamente y reportó `http://localhost:4200/` activo.
- Estado: el servidor está ejecutándose con el host remoto permitido.

## 2026-12-24 — Fase 2: base local y catálogo

- Objetivo: iniciar la base de datos local y conectar las primeras funcionalidades reales del storefront.
- Tareas: instalación de `@supabase/supabase-js`, Supabase CLI y Playwright; inicialización de `supabase/config.jsonc`; creación de servicios locales para catálogo y cotización; implementación de catálogo con búsqueda, detalle y formulario validado; creación de `.env.example` y migración inicial con RLS.
- Pruebas: `npm run lint` aprobado. El build no completó por falta de espacio; la descarga de Supabase Docker devolvió errores de I/O en el almacenamiento de Docker.
- Bloqueos: el disco quedó con menos de 400 MB libres y Docker no puede completar sus capas. No se ejecutó limpieza automática.
- Estado final: cambios de Fase 2 preparados, persistencia remota y pruebas Docker pendientes.
- Siguiente tarea: liberar almacenamiento, repetir build, levantar Supabase local y ejecutar migraciones/RLS.

## 2026-12-28 — Fase 2: validación local

- Objetivo: validar la base de datos y dejar operativos los primeros flujos del storefront.
- Tareas: se recuperó espacio de Docker; se levantó Supabase local; se aplicó la migración inicial; se verificaron tablas, políticas RLS y REST público; se completó el catálogo, detalle y formulario local de cotización.
- Pruebas: build SSR aprobado; lint aprobado; prueba unitaria aprobada; 20 tablas y 32 políticas RLS verificadas; productos publicados accesibles públicamente; cotizaciones públicas rechazadas por RLS.
- Bloqueos: persistencia desde Angular, endpoint seguro de creación de cotizaciones, autenticación y administración aún pendientes.
- Estado final: primera entrega de Fase 2 validada y lista para commit.
- Siguiente tarea: integrar servicios Angular con Supabase y construir autenticación administrativa.

## 2026-12-28 — Fase 2: persistencia de cotizaciones

- Objetivo: conectar el storefront con Supabase y proteger la creación pública de cotizaciones.
- Tareas: se agregó RPC `create_quote_request` con validación y `SECURITY DEFINER`; se creó configuración runtime SSR-safe; se conectaron servicios de catálogo y cotización; se agregaron estados de envío, confirmación y error en el formulario.
- Pruebas: reset de Supabase local y aplicación de dos migraciones; RPC creó `CM-00373474` con un ítem; se comprobó en PostgreSQL y se eliminó el registro temporal; build, lint y pruebas unitarias aprobados.
- Estado final: persistencia local preparada y validada; autenticación y administración pendientes.
- Siguiente tarea: implementar login Supabase Auth, guard administrativo y layout funcional.

## 2026-12-28 — Fase 2: autenticación y administración inicial

- Objetivo: proteger la administración y exponer las primeras vistas operativas.
- Tareas: se agregó `AuthService`, guard asíncrono, login Supabase Auth, logout, navegación administrativa, consulta de productos y consulta de cotizaciones para usuarios autorizados.
- Pruebas: build SSR aprobado con 8 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada.
- Limitaciones: no se creó usuario administrativo ficticio; falta probar el login con un usuario real del Supabase local y completar operaciones de escritura.
- Estado final: autenticación y shell administrativo inicial preparados para commit.
- Siguiente tarea: CRUD de productos/categorías, estados de cotización, multimedia y pruebas E2E.

## 2026-12-28 — Fase 2: autorización y operaciones administrativas

- Objetivo: asegurar el panel por rol y agregar las primeras operaciones de escritura.
- Tareas: se restringió el guard a perfiles `owner`/`admin`; se agregó formulario para crear productos; se agregó actualización de estado de cotizaciones; se mantuvo RLS como barrera de datos.
- Pruebas: build SSR aprobado con 8 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada.
- Limitaciones: falta probar sesión con usuario administrativo local real y completar edición, archivo, categorías y multimedia.
- Estado final: operaciones administrativas iniciales listas para commit.
- Siguiente tarea: crear usuario de prueba local, probar login E2E y terminar gestión de catálogo/cotizaciones.

## 2026-12-28 — Fase 2: E2E y datos locales

- Objetivo: validar flujos críticos en navegador y hacer reproducible el catálogo local.
- Tareas: se agregó seed local explícito; se configuró Playwright/Chromium; se autorizó `allowedHosts` en el target `serve`; se agregaron pruebas E2E de catálogo/cotización y redirección administrativa.
- Pruebas: 2 E2E aprobadas; build SSR, lint y prueba unitaria aprobados.
- Limitaciones: el login con usuario administrativo real todavía no está automatizado; el seed sólo representa datos de desarrollo local.
- Estado final: etapa E2E inicial lista para commit.
- Siguiente tarea: completar CRUD de categorías, edición/archivo, multimedia y CMS.

## 2026-12-28 — Fase 2: categorías y archivado

- Objetivo: ampliar las operaciones de catálogo protegidas.
- Tareas: se agregó vista y creación de categorías; se agregó archivado de productos; se actualizó navegación administrativa.
- Pruebas: build SSR aprobado con 9 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 pruebas E2E aprobadas.
- Limitaciones: edición de productos, multimedia, CMS y login E2E con usuario real pendientes.
- Estado final: operaciones iniciales de organización del catálogo listas para commit.
- Siguiente tarea: crear usuario administrativo local y completar edición/multimedia.

## 2026-12-28 — Fase 2: biblioteca multimedia

- Objetivo: preparar la gestión de imágenes y buckets separados.
- Tareas: se creó la migración de buckets/políticas Storage; se implementó vista administrativa de subida con validación de tipo, tamaño y texto alternativo; se agregó la ruta administrativa diferida.
- Pruebas: build SSR con 10 rutas aprobado; lint aprobado; unitarias aprobadas; 2 E2E existentes aprobadas.
- Bloqueos: Supabase local dejó de responder durante el reset y no permitió validar la migración Storage ni una subida real.
- Estado final: interfaz preparada, SQL pendiente de validación local; no se declara la etapa completa.
- Siguiente tarea: estabilizar Docker/Supabase, aplicar políticas Storage y probar upload/lectura privada.

## 2026-12-28 — Fase 2: identidad y apariencia administrativa

- Objetivo: permitir configurar la identidad comercial y colores sin editar código.
- Tareas: se agregó vista de configuración con datos comerciales y paleta validada por hex; se guardan cambios como borrador; se agregó ruta administrativa diferida.
- Pruebas: build SSR aprobado con 11 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 E2E aprobadas.
- Limitaciones: persistencia real no probada mientras Supabase local permanece detenido; publicación de CMS y preview pendientes.
- Estado final: configuración administrativa preparada para commit.
- Siguiente tarea: estabilizar Storage, probar login real y completar CMS/publicación.

## 2026-12-28 — Fase 2: páginas públicas informativas

- Objetivo: completar las rutas públicas básicas de contenido y una experiencia clara para URLs inexistentes.
- Tareas realizadas: se agregaron las páginas de nosotros, contacto, preguntas frecuentes y políticas mediante un componente reutilizable basado en datos de ruta; se agregó una página 404 personalizada; se enlazó Contacto desde la navegación pública.
- Archivos modificados: `src/app/app.routes.ts`, `src/app/layouts/storefront-layout/storefront-layout.html`, `src/app/features/storefront/content/`, `src/app/features/storefront/not-found/`, documentación de estado y pruebas.
- Decisiones: el contenido es local y tipado en esta etapa; no se inventan datos dinámicos ni se incorpora todavía el CMS.
- Pruebas ejecutadas: build SSR aprobado con 14 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 pruebas E2E aprobadas.
- Errores o bloqueos: Storage y persistencia administrativa real siguen pendientes porque Supabase local no está disponible.
- Estado final: páginas públicas informativas y 404 listas para commit.
- Siguiente tarea recomendada: agregar cobertura E2E de estas rutas y luego reintentar la validación de Storage cuando Docker esté estable.

## 2026-12-28 — Fase 2: edición de productos

- Objetivo: completar la edición de los campos operativos principales del catálogo administrativo.
- Tareas realizadas: se amplió la consulta administrativa de productos; se agregó edición de nombre, descripción, estado, disponibilidad, precio orientativo y días estimados; se protegió el slug durante la edición para conservar las URLs públicas; se agregó cancelar edición y acciones separadas de editar/archivar.
- Archivos modificados: `src/app/features/admin/products/products.ts`, `products.html`, `products.scss`, documentación de estado y pruebas.
- Decisiones: la edición usa el mismo formulario tipado y las políticas RLS existentes; no se agregan servicios ni dependencias nuevas.
- Pruebas ejecutadas: build SSR aprobado con 14 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 pruebas E2E aprobadas.
- Errores o bloqueos: la persistencia real requiere un usuario administrativo y Supabase local disponible; no se simuló una sesión para declarar esa integración.
- Estado final: edición administrativa básica lista para commit.
- Siguiente tarea recomendada: implementar bloques CMS publicados y luego validar persistencia administrativa con Supabase local.

## 2026-12-28 — Fase 2: constructor CMS inicial

- Objetivo: permitir administrar páginas con bloques controlados sin inyección de código.
- Tareas realizadas: se agregó la ruta administrativa diferida de páginas; se implementó creación/edición de páginas, estados de borrador/publicada/archivada, bloques `hero`, `text` y `quote_cta`, activación/desactivación y navegación administrativa.
- Archivos modificados: `src/app/features/admin/page-builder/`, `src/app/app.routes.ts`, `src/app/layouts/admin-layout/admin-layout.html`, documentación de estado y pruebas.
- Decisiones: el contenido de los bloques se guarda en JSONB con una forma tipada desde Angular; no se permite HTML, CSS ni JavaScript arbitrario.
- Pruebas ejecutadas: build SSR aprobado con 15 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 pruebas E2E aprobadas.
- Errores o bloqueos: el storefront todavía usa su contenido local para la portada; falta conectar lectura de páginas publicadas y validar escritura con sesión administrativa real.
- Estado final: constructor CMS inicial listo para commit.
- Siguiente tarea recomendada: consumir secciones publicadas desde el storefront y reintentar Supabase Storage cuando Docker esté estable.

## 2026-12-28 — Fase 2: consumo público del CMS

- Objetivo: conectar el storefront con páginas CMS publicadas manteniendo funcionamiento local sin Supabase.
- Tareas realizadas: se creó `PageService`; las rutas públicas informativas consultan páginas publicadas y sus bloques activos; se mantuvo el contenido local como fallback cuando no hay configuración, datos o respuesta válida.
- Archivos modificados: `src/app/core/services/page.service.ts`, `src/app/features/storefront/content/`, `src/app/app.routes.ts`, documentación de estado y pruebas.
- Decisiones: solo se renderizan texto y enlaces procedentes de bloques tipados; no se interpreta HTML ni código recibido desde la base de datos.
- Pruebas ejecutadas: build SSR aprobado con 15 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 2 pruebas E2E aprobadas.
- Errores o bloqueos: no se pudo probar una página publicada real contra Supabase porque el stack local sigue detenido; el fallback fue comprobado por compilación y E2E.
- Estado final: lectura pública del CMS preparada para integración real.
- Siguiente tarea recomendada: validar Storage, metadatos SEO dinámicos y prueba de persistencia con usuario administrativo local.

## 2026-12-28 — Fase 2: cobertura E2E pública

- Objetivo: verificar en navegador las rutas informativas y la experiencia de URL inexistente.
- Tareas realizadas: se agregó `tests/e2e/public-pages.spec.ts` para nosotros/contacto y la página 404; se actualizaron los resultados de pruebas y el estado persistente.
- Pruebas ejecutadas: `npm run e2e` aprobó 4 pruebas con un worker; build SSR con 15 rutas, lint y prueba unitaria también aprobados.
- Errores o bloqueos: la primera ejecución paralela presentó un fallo intermitente en el flujo del catálogo; el caso aislado pasó y Playwright quedó configurado con un worker. No se ejecutó una prueba visual en tres viewport ni una sesión administrativa real.
- Estado final: rutas públicas principales cubiertas por E2E.
- Siguiente tarea recomendada: validar Storage y completar SEO dinámico con datos publicados.

## 2026-12-28 — Fase 2: SEO base

- Objetivo: mejorar indexación y metadatos públicos sin inventar un dominio de producción.
- Tareas realizadas: se agregó `SeoService` SSR-safe para título, descripción, Open Graph, robots y canonical relativo; se configuraron metadatos iniciales en `index.html`; se agregaron títulos para inicio, catálogo, contenido y detalle de producto; se añadió `robots.txt` con exclusión de administración y cotizaciones.
- Decisiones: no se creó sitemap con URLs ficticias; se generará cuando exista el dominio definitivo del despliegue.
- Pruebas ejecutadas: build SSR aprobado con 15 rutas prerenderizadas; lint aprobado; prueba unitaria aprobada; 4 pruebas E2E aprobadas.
- Errores o bloqueos: canonical absoluto y sitemap requieren el dominio final; no se ejecutó validación visual en tres viewport.
- Estado final: SEO base implementado y validado.
- Siguiente tarea recomendada: estabilizar Supabase Storage y completar configuración del dominio/Cloudflare.

## 2026-12-29 — Conexión a Supabase y permisos

- Se vinculó la CLI con autorización del propietario y se verificó que el proyecto estaba vacío. Se inició Auth y Storage en Docker, se probaron cuatro migraciones allí y se aplicaron en la nube sin semillas. Solo se añadió a Auth la URL local de activación tras aislar su diferencia con la configuración remota.
- Cambiaron la configuración de Angular SSR y Playwright, el servicio Supabase, la migración cloud_access, tests/sql, las pruebas unitarias y la documentación. Se preservó el archivo local previo fuera del paquete de Angular.
- Las primeras consultas a npm fallaron por DNS del entorno aislado. La CLI instalada funcionó con acceso autorizado. La primera simulación de configuración incluía cambios ajenos a la invitación y se descartó. La consulta inicial del catálogo remoto dio 404 antes de las migraciones y 200 después.
- Pasaron compilación SSR, lint, 4 unitarias, 4 E2E, validación SQL transaccional y pruebas de Auth y archivos en Docker. Se verificaron permisos públicos en la nube.
- El siguiente paso es probar la activación, completar la autorización del panel y enviar la invitación solicitada.

## 2026-12-29 — Activación y recuperación de la cuenta propietaria

- Se modificaron las rutas, AuthService, el guard, el login, el layout del panel, supabase/config.jsonc y las pruebas de acceso. Se validó el rol también con sesión preexistente. Tras autorización se envió una invitación y se verificó un único perfil propietario en la nube.
- El primer intento local no recargó el documento al cambiar únicamente el fragmento. Se corrigió el escenario abriendo el enlace desde un documento independiente. El flujo completo de Auth pasó en Chromium con un usuario desechable de Docker.
- El propietario informó que el reset iniciado fuera de la app regresaba al puerto 3000. La lista de redirecciones ya admitía la activación, pero no se había corregido la URL predeterminada. Se cambió en la nube y en la configuración local. La simulación se limitó a dos propiedades de Auth y la comparación posterior quedó sin diferencias.
- Se probaron el cambio real de contraseña de la cuenta temporal, el rechazo de la anterior, inicio de sesión, cierre y revocación de rol. SSR y lint pasaron junto a 4 unitarias y 5 E2E. Se retiraron las cuentas de prueba y la configuración temporal de comparación. No se enviaron correos adicionales de recuperación desde las pruebas.
- Siguiente tarea recomendada, verificar que los datos publicados de Supabase se respeten en el HTML inicial y al abrir enlaces directos.

## 2026-12-29 — Dashboard administrativo y rendimiento del catálogo

- Objetivo: retirar el mensaje heredado de Fase 0, mejorar el panel para uso diario y revisar índices/consultas de catálogo.
- Tareas realizadas: se rediseñó dashboard y navegación; se conectaron conteos y cotizaciones recientes a datos reales; se añadieron estados diferenciados de carga, vacío y error; se hizo búsqueda remota indexada por nombre, descripción y categoría; la vista de producto ahora consulta el slug y el catálogo inicial se pagina.
- Archivos modificados: `src/app/features/admin/dashboard/`, `src/app/layouts/admin-layout/`, `src/app/core/services/catalog.service.ts`, `src/app/features/storefront/catalog/`, `src/app/features/storefront/product-detail/`, `supabase/migrations/20261229143000_catalog_search_and_query_indexes.sql`, pruebas SQL/de integración y documentación.
- Decisiones: se usó `pg_trgm` con índices parciales para texto de contenido publicado, una función `SECURITY INVOKER` con RLS para combinar coincidencias, y consultas limitadas para la carga inicial. No se afirmó un tiempo de respuesta de producción sin datos representativos.
- Pruebas ejecutadas: build SSR aprobado con advertencia del bundle inicial 7.61 kB sobre el presupuesto 500 kB; lint aprobado; 4 unitarias y 5 E2E aprobadas; prueba SQL de búsqueda, RLS e índices aprobada en Docker; integración Auth, búsqueda y detalle por slug aprobada; revisión visual del dashboard en 390×844, 768×1024 y 1440×900.
- Errores o bloqueos: Supabase CLI exigió confirmación para modificar producción y no aplicó la migración remota. La prueba inicial de plan buscaba forzar el índice trigram con un conjunto pequeño; el optimizador eligió el índice de fecha. Se cambió la verificación para comprobar comportamiento, RLS e índice sin afirmar un plan artificial.
- Estado final: cambios probados localmente; migración remota de búsqueda/índices pendiente de confirmación.
- Siguiente tarea recomendada: confirmar y aplicar la migración remota, luego verificar búsqueda y producto publicado contra Supabase cloud.

## 2026-12-29 — Preparación de Cloudflare Workers

- Objetivo: adaptar SSR al runtime de Workers y preparar el dominio de Creaciones Maye.
- Tareas realizadas: se creó el entrypoint Cloudflare basado en Angular `AngularAppEngine`, se pasó la configuración server-side desde el contexto de request, se configuraron Wrangler y assets con enrutamiento selectivo, se fijó `creacionesmaye.baramado.com.co` y se actualizó SEO canónico. Se documentaron build, preview, secrets y bloqueos remotos.
- Archivos modificados: `angular.json`, `package.json` y lockfile, `.gitignore`, `src/app/app.config.server.ts`, configuración SSR y SEO, pruebas E2E y unitarias, `src/cloudflare.ts`, `worker.mjs`, `wrangler.jsonc`, `.dev.vars.example`, README y documentación de despliegue/decisiones/estado.
- Decisiones: mantener Wrangler y el adapter SSR oficial; usar Worker para páginas y binding de assets para recursos estáticos. No ejecutar despliegue ni modificar configuración remota de Supabase.
- Pruebas ejecutadas: build SSR aprobado con advertencia de 7.61 kB sobre el presupuesto JS de 500 kB; lint aprobado; 6 unitarias y 5 E2E aprobadas; build Cloudflare aprobado; preview Wrangler local respondió 200 para HTML SSR y JavaScript estático con MIME correcto; `git diff --check` limpio.
- Errores o bloqueos: la auditoría npm no pudo consultar el registry por DNS. El dominio todavía no se probó desde Cloudflare; migración de búsqueda y `site_url`/redirects de Auth remotos requieren autorización aparte.
- Estado final: configuración local de Cloudflare preparada y verificada, sin despliegue.
- Siguiente tarea recomendada: autorizar/aplicar migración de catálogo y URLs de Auth; configurar secrets en Cloudflare y desplegar el Worker al dominio.

## 2026-12-29 — Corrección del build de Worker en CI

- Objetivo: resolver el error de Cloudflare `No matching export ... handleCloudflareRequest`.
- Tareas realizadas: se identificó que el build SSR Node no exporta la función del entrypoint Cloudflare. Se añadió `build.command: npm run build:cloudflare` a `wrangler.jsonc`, para que `npx wrangler deploy` cree el bundle neutral correcto antes de empaquetar. Se aclaró en la guía cómo configurar Build/Deploy commands en Workers Builds.
- Archivos modificados: `wrangler.jsonc`, `docs/DEPLOYMENT.md`, `docs/TESTING.md` y este registro.
- Decisión: declarar el build específico en configuración Wrangler como defensa ante un build previo equivocado del CI.
- Pruebas ejecutadas: `npx wrangler deploy --dry-run --outdir=/private/tmp/creaciones-maye-worker-dry-run` ejecutó el custom build Cloudflare, leyó 32 assets y empaquetó 2048.62 kB sin publicar.
- Errores o bloqueos: no se ha hecho deploy real, por lo que no se validaron secrets, dominio ni Auth remoto.
- Estado final: el flujo local de deploy dry-run ya resuelve el export faltante.
- Siguiente tarea recomendada: confirmar el pipeline de Cloudflare con esta versión y revisar el deployment real después de configurar los secrets.
