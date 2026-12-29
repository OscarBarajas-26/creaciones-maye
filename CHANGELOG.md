# Changelog

## [Unreleased]

- Inicialización de Creaciones Maye.
- Incorporación de SSR, documentación persistente, tokens visuales y rutas base.
- Incorporación de Angular ESLint compatible con Angular 21.
- Primera landing page de Creaciones Maye con datos locales tipados y componentes visuales reutilizables.
- Migración inicial PostgreSQL/RLS validada con Supabase local y catálogo/cotización locales.
- Persistencia del catálogo y cotizaciones mediante Supabase runtime y RPC segura validada localmente.
- Autenticación Supabase, guard administrativo y vistas iniciales de productos/cotizaciones.
- Autorización por rol y primeras operaciones administrativas de productos y cotizaciones.
- Seed local reproducible y pruebas E2E iniciales con Playwright.
- Gestión inicial de categorías y archivado de productos en administración.
- Biblioteca multimedia preparada con validación de archivos y políticas Storage pendientes de validación local.
- Configuración administrativa inicial de identidad y apariencia guardada como borrador.
- Páginas públicas de nosotros, contacto, preguntas frecuentes, políticas y página 404 personalizada.
- Edición administrativa de los campos principales de productos, preservando sus slugs públicos.
- Constructor CMS inicial con páginas y bloques tipados, sin HTML/CSS/JavaScript arbitrario.
- Lectura pública de páginas CMS publicadas con fallback local SSR-safe.
- SEO base SSR-safe: títulos, descripciones, Open Graph, canonical relativo y robots.
- Conexión del servidor y el navegador a Supabase, permisos explícitos para la API, validación de cotizaciones y pruebas de aislamiento.
- Invitación de propietario, recuperación de contraseña en el puerto 4200, control del rol en cada sección y prueba de navegador contra Auth local.
- Dashboard administrativo artesanal con métricas reales y actividad reciente; navegación adaptable para móvil.
- Búsqueda de catálogo indexada por producto y categoría, carga en páginas y consulta de detalle por slug.
- Preparación de Cloudflare Workers con Angular SSR, serving de assets estáticos y dominio objetivo de Creaciones Maye.
