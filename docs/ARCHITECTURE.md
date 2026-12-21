# Arquitectura

La aplicación es un único proyecto Angular 21 standalone con SSR mediante `@angular/ssr`. El sitio público y el administrador usan layouts independientes; las rutas administrativas se cargarán de forma diferida cuando se implemente el módulo.

Capas previstas: `core` para infraestructura y seguridad; `shared` para modelos, utilidades y componentes con responsabilidad clara; `layouts` para composición; `features` para casos de uso; y `supabase` para migraciones, funciones y seed.

En Fase 0 sólo existe el shell de rutas y layouts. Los datos son locales únicamente para el estado inicial.
