# Base de datos

La migración inicial está en `supabase/migrations/20261221000000_initial_schema.sql`. Define las entidades `profiles`, `site_settings`, `theme_settings`, `pages`, `page_sections`, `page_revisions`, `navigation_items`, `media_assets`, `categories`, `products`, `product_images`, `product_options`, `product_option_values`, `quotes`, `quote_items`, `quote_attachments`, `quote_status_history`, `testimonials`, `faq_items` y `audit_logs`, además de índices y políticas RLS.

Desde el 29 de diciembre de 2026 hay cuatro migraciones aplicadas tanto en PostgreSQL local como en el proyecto de la nube. La segunda crea la operación de cotización, la tercera configura Storage y la cuarta establece los permisos explícitos y protege la operación pública. El esquema maye_private guarda la implementación interna. Solo la función pública con validación puede invocarla como visitante.

La migración `20261229143000_catalog_search_and_query_indexes.sql` ya se aplicó y probó en Docker local. La aplicación remota requiere confirmación explícita del propietario y permanece pendiente. Añade índices para búsquedas trigram de productos y categorías publicadas, orden cronológico de productos, páginas, cotizaciones y multimedia, y claves foráneas que PostgreSQL no indexa automáticamente. La búsqueda `search_published_products(text)` usa parámetros, requiere tres caracteres útiles, devuelve como máximo 60 coincidencias publicadas y se ejecuta con los permisos/RLS de quien llama. El detalle consulta por `slug`, que ya es único e indexado.

La búsqueda del catálogo se envía al servidor después de una pausa breve mientras se escribe. La lista inicial obtiene 24 productos por página y ofrece cargar más. No se declara una mejora de latencia cuantificada: el proyecto todavía no tiene volumen de catálogo de producción para medir planes o tiempos representativos.

La verificación remota contó 20 tablas con RLS y 31 políticas en public. El archivo `supabase/seed.sql` es exclusivo de desarrollo. La carga de la nube excluyó semillas y Vault.

Con la CLI 3.8 usada en esta sesión, `npx supabase db push --dry-run --skip-vault` apunta por defecto a Docker. Para comprobar el proyecto vinculado usar `npx supabase db push --remote --dry-run --skip-vault`. Revisar el destino, los archivos y la autorización antes de aplicar cambios.
