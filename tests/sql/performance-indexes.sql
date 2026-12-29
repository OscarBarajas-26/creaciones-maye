-- Run against the local Supabase database only. All sample rows are rolled back.
begin;
set local statement_timeout = '10s';

insert into public.categories (name, slug, status)
values ('Muñecos zafiro', 'index-test-zafiro', 'published');
insert into public.products (name, slug, description, status, category_id)
select 'Conejita nube', 'index-test-conejita', 'Muñeco tejido en zafiro', 'published', id
from public.categories where slug = 'index-test-zafiro';
insert into public.products (name, slug, description, status)
values ('Conejita privada', 'index-test-privada', 'No debe aparecer en búsqueda pública', 'draft');
insert into public.products (name, slug, description, status)
select 'Tejido de muestra ' || sample_number, 'index-test-bulk-' || sample_number,
       'Descripción de producto sintético ' || sample_number, 'published'
from generate_series(1, 1000) as samples(sample_number);
analyze public.products;

set local role anon;
do $$
declare
  found_slug text;
begin
  select slug into found_slug
    from public.search_published_products('zafiro');
  if found_slug <> 'index-test-conejita' then
    raise exception 'Search by published category failed';
  end if;
  if exists (select 1 from public.search_published_products('privada')) then
    raise exception 'Search exposed a draft product';
  end if;
  if exists (select 1 from public.search_published_products('%%')) then
    raise exception 'Search accepted a term shorter than three characters after normalization';
  end if;
  if not has_function_privilege('anon', 'public.search_published_products(text)', 'execute') then
    raise exception 'Anonymous search permission is missing';
  end if;

end $$;

reset role;
do $$
begin
  if not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'quotes_created_at_idx')
    or not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'media_assets_bucket_created_at_idx')
    or not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'quote_attachments_quote_id_idx')
    or not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'quote_status_history_quote_created_at_idx')
    or not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'products_published_name_trgm_idx')
    or not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = 'categories_published_name_trgm_idx')
  then raise exception 'A required search, query, or foreign-key index is missing'; end if;
end $$;

rollback;
analyze public.products;
