# Arquitectura

La aplicación es un único proyecto Angular 21 standalone con SSR mediante `@angular/ssr`. El sitio público y el administrador usan layouts independientes; las rutas administrativas se cargan de forma diferida.

Capas previstas: `core` para infraestructura y seguridad; `shared` para modelos, utilidades y componentes con responsabilidad clara; `layouts` para composición; `features` para casos de uso; y `supabase` para migraciones, funciones y seed.

El servidor de Angular lee la configuración en el arranque. TransferState entrega la configuración pública durante el renderizado sin depender de un segundo script local. El servidor produce HTML por petición. El panel y la cotización llevan cabeceras para evitar indexación y almacenamiento en caché. Las pruebas E2E arrancan una instancia separada sin configuración de nube.

El dashboard administrativo consulta conteos y las cinco cotizaciones más recientes directamente desde Supabase con la sesión autorizada. Los errores y estados vacíos se muestran como tales; el panel no completa métricas con datos de demostración.
