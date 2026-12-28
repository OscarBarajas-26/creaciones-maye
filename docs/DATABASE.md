# Base de datos

La migración inicial está en `supabase/migrations/20261221000000_initial_schema.sql`. Define las entidades `profiles`, `site_settings`, `theme_settings`, `pages`, `page_sections`, `page_revisions`, `navigation_items`, `media_assets`, `categories`, `products`, `product_images`, `product_options`, `product_option_values`, `quotes`, `quote_items`, `quote_attachments`, `quote_status_history`, `testimonials`, `faq_items` y `audit_logs`, además de índices y políticas RLS.

La migración aún no se ha aplicado al proyecto remoto. La publishable key no permite ejecutar DDL; se probará primero con Supabase local y después se aplicará mediante Supabase CLI o SQL Editor cuando el propietario lo autorice.
