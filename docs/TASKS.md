# Tareas

## Completadas

- [x] Inspeccionar repositorio, Git, Node, npm y Angular.
- [x] Crear documentación persistente y ADR inicial.
- [x] Configurar Angular SSR y entrypoint Node.
- [x] Configurar SCSS, tokens, shell público y shell administrativo.
- [x] Configurar Angular ESLint compatible con Angular 21.
- [x] Verificar build SSR, lint y pruebas de Fase 0.

- [x] Revisión del resultado de Fase 0 por el propietario.

- [x] Implementar Fase 1: landing page artesanal y componentes visuales con datos locales.
- [x] Preparar migración inicial, configuración Supabase CLI y cliente Supabase.
- [x] Ejecutar migración y validar RLS en Supabase local.
- [x] Conectar persistencia Supabase al catálogo y cotizaciones mediante RPC segura.
- [x] Implementar autenticación Supabase, guard y layout administrativo inicial.
- [x] Crear vistas administrativas iniciales de productos y cotizaciones.
- [x] Implementar autorización administrativa por rol `owner`/`admin`.
- [x] Implementar creación de productos y actualización de estados de cotización.
- [x] Configurar Playwright y validar navegación pública/redirección administrativa.
- [x] Implementar creación de categorías y archivado de productos.
- [x] Implementar interfaz de biblioteca multimedia y subida preparada.
- [x] Implementar configuración administrativa de identidad y colores como borrador.
- [x] Implementar páginas públicas de nosotros, contacto, preguntas frecuentes y políticas.
- [x] Implementar página 404 personalizada y navegación pública hacia contacto.
- [x] Completar edición administrativa de productos sin cambiar slugs publicados.
- [x] Crear constructor CMS inicial con bloques tipados y activación/desactivación.
- [x] Consumir páginas y bloques publicados en rutas públicas con fallback local.
- [x] Cubrir páginas informativas y 404 con pruebas E2E.
- [x] Añadir títulos, descripciones, Open Graph, canonical relativo y robots para el storefront.
- [x] Aplicar y validar políticas de Storage en Supabase local.
- [x] Verificar las migraciones en Docker y aplicarlas en la nube sin seed.
- [x] Comprobar RLS, cuotas por teléfono, privacidad de archivos y lectura pública remota.
- [x] Conectar Angular y SSR al proyecto indicado mediante configuración local excluida de Git.

- [x] Invitar al propietario en la nube y comprobar su rol sin publicar datos de la cuenta.
- [x] Verificar invitación, login, recuperación, cierre de sesión y revocación de rol en Docker.
- [x] Ajustar las URLs de Auth del entorno local y remoto al puerto 4200.
- [x] Sustituir el mensaje de Fase 0 por un dashboard con métricas reales, actividad reciente y navegación administrativa responsive.
- [x] Implementar búsqueda de catálogo por nombre, descripción y categoría, consulta directa de productos por slug y carga paginada.
- [x] Agregar índices de consulta, búsqueda trigram y claves foráneas; aplicar y validar la migración en Docker local.

## En progreso

- [ ] Aislar las demostraciones del catálogo publicado.

## Pendientes

- [ ] Completar CMS publicado, apariencia validada y biblioteca multimedia real.
- [ ] Completar la gestión de productos con fotografías y la personalización por ítem.
- [ ] Completar el flujo de cotización personalizada, adjuntos privados, precios, historial y enlaces de WhatsApp.
- [x] Preparar Worker SSR, binding de assets y dominio personalizado Cloudflare; validar build y preview local.
- [ ] Publicar Worker en Cloudflare y verificar dominio, secrets y rutas reales.
- [ ] Actualizar y validar `site_url` y redirecciones de Auth del proyecto Supabase al dominio de producción.
- [ ] Aplicar al proyecto Supabase de producción la migración de búsqueda e índices después de confirmación explícita.

## Fase 1 — verificación

- [x] Build SSR, lint y prueba unitaria aprobados después de la implementación.
- [x] Servidor de desarrollo iniciado en `http://localhost:4200/` con host explícito `0.0.0.0`.
- [ ] Validación visual en navegador a 390×844, 768×1024 y 1440×900.
- [ ] Generar sitemap con el dominio definitivo del despliegue.

## Bloqueadas

- Aplicación de `20261229143000_catalog_search_and_query_indexes.sql` a Supabase de producción: CLI requiere confirmación interactiva; el intento no cambió la base remota.
