-- Índices para las consultas reales del catálogo y la administración.
-- La búsqueda pública se ejecuta con parámetros y mantiene RLS del llamador.

create extension if not exists pg_trgm with schema extensions;

create index if not exists products_updated_at_idx
  on public.products (updated_at desc);
create index if not exists products_category_id_idx
  on public.products (category_id)
  where category_id is not null;
create index if not exists products_published_updated_at_idx
  on public.products (updated_at desc)
  where status = 'published';
create index if not exists products_published_name_trgm_idx
  on public.products using gin (name extensions.gin_trgm_ops)
  where status = 'published';
create index if not exists products_published_description_trgm_idx
  on public.products using gin (description extensions.gin_trgm_ops)
  where status = 'published';

create index if not exists categories_name_idx
  on public.categories (name);
create index if not exists categories_published_name_trgm_idx
  on public.categories using gin (name extensions.gin_trgm_ops)
  where status = 'published';

create index if not exists pages_updated_at_idx
  on public.pages (updated_at desc);
create index if not exists quotes_created_at_idx
  on public.quotes (created_at desc);
create index if not exists media_assets_bucket_created_at_idx
  on public.media_assets (storage_bucket, created_at desc);

-- PostgreSQL no crea automáticamente índices para columnas que referencian FKs.
create index if not exists site_settings_updated_by_idx
  on public.site_settings (updated_by) where updated_by is not null;
create index if not exists theme_settings_updated_by_idx
  on public.theme_settings (updated_by) where updated_by is not null;
create index if not exists page_revisions_created_by_idx
  on public.page_revisions (created_by) where created_by is not null;
create index if not exists media_assets_created_by_idx
  on public.media_assets (created_by) where created_by is not null;
create index if not exists quote_items_product_id_idx
  on public.quote_items (product_id) where product_id is not null;
create index if not exists quote_attachments_quote_id_idx
  on public.quote_attachments (quote_id);
create index if not exists quote_status_history_quote_created_at_idx
  on public.quote_status_history (quote_id, created_at desc);
create index if not exists quote_status_history_changed_by_idx
  on public.quote_status_history (changed_by) where changed_by is not null;
create index if not exists audit_logs_actor_created_at_idx
  on public.audit_logs (actor_id, created_at desc) where actor_id is not null;

create or replace function public.search_published_products(search_term text)
returns table (slug text, name text, description text, category_name text)
language sql
stable
security invoker
set search_path = ''
as $$
  with normalized as (
    select left(regexp_replace(btrim(coalesce(search_term, '')), '[%_\\]', '', 'g'), 80) as term
  )
  select p.slug, p.name, p.description, c.name as category_name
  from public.products as p
  cross join normalized as n
  left join public.categories as c
    on c.id = p.category_id and c.status = 'published'
  where p.status = 'published'
    and length(n.term) >= 3
    and (
      p.name ilike '%' || n.term || '%'
      or p.description ilike '%' || n.term || '%'
      or c.name ilike '%' || n.term || '%'
    )
  order by p.updated_at desc
  limit 60;
$$;

revoke all on function public.search_published_products(text) from public;
grant execute on function public.search_published_products(text) to anon, authenticated;
