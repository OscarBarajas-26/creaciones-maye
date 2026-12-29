-- Only expose the operations used by the app, independently of project defaults.
revoke all privileges on table
  public.profiles, public.site_settings, public.theme_settings, public.pages,
  public.page_sections, public.page_revisions, public.navigation_items, public.media_assets,
  public.categories, public.products, public.product_images, public.product_options,
  public.product_option_values, public.quotes, public.quote_items, public.quote_attachments,
  public.quote_status_history, public.testimonials, public.faq_items, public.audit_logs
from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_images, public.product_options,
  public.product_option_values, public.pages, public.page_sections, public.navigation_items,
  public.testimonials, public.faq_items to anon, authenticated;
grant select on public.profiles, public.quotes, public.quote_items, public.quote_attachments,
  public.quote_status_history, public.audit_logs to authenticated;
grant update (status) on public.quotes to authenticated;
grant select, insert, update, delete on public.site_settings, public.theme_settings,
  public.pages, public.page_sections, public.navigation_items, public.media_assets, public.categories,
  public.products, public.product_images, public.product_options, public.product_option_values,
  public.testimonials, public.faq_items to authenticated;
grant select, insert on public.page_revisions to authenticated;

-- Profiles and roles are provisioned through trusted administration only.
drop policy admins_manage_profiles on public.profiles;
alter policy published_sections_read on public.page_sections using (
  is_enabled and exists (
    select 1 from public.pages p where p.id = page_id and p.status = 'published'
  )
);

-- Admins of this site must have no rights over unrelated buckets.
alter policy admins_delete_assets on storage.objects using (
  bucket_id in ('site-assets','product-images') and public.is_admin_or_owner()
);
update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg','image/png','image/webp']
where id in ('site-assets','product-images','quote-attachments');

-- Preserve the existing transaction for items and history behind a stricter entry point.
create schema if not exists maye_private;
revoke all on schema maye_private from public, anon, authenticated;
alter function public.create_quote_request(jsonb) set schema maye_private;
revoke all on function maye_private.create_quote_request(jsonb) from public, anon, authenticated;

create index quotes_phone_time_idx
  on public.quotes ((regexp_replace(customer_phone, '[^0-9]', '', 'g')), created_at desc);

create function public.create_quote_request(payload jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  phone text := regexp_replace(payload->>'customer_phone', '[^0-9]', '', 'g');
  item jsonb;
begin
  if jsonb_typeof(payload) is distinct from 'object'
    or payload->'consent' is distinct from 'true'::jsonb
    or jsonb_typeof(payload->'items') is distinct from 'array'
    or jsonb_typeof(payload->'customer_name') is distinct from 'string'
    or jsonb_typeof(payload->'city') is distinct from 'string'
    or jsonb_typeof(payload->'customer_phone') is distinct from 'string'
    or length(phone) not between 7 and 15 then
    raise exception 'Solicitud incompleta o sin consentimiento' using errcode = '22023';
  end if;
  if jsonb_array_length(payload->'items') not between 1 and 30
    or octet_length(payload::text) > 100000 then
    raise exception 'Tamaño de solicitud inválido' using errcode = '22023';
  end if;

  for item in select value from jsonb_array_elements(payload->'items') loop
    if jsonb_typeof(item->'product_name') is distinct from 'string' then
      raise exception 'Falta el nombre de la creación' using errcode = '22023';
    end if;
    if nullif(item->>'product_id', '') is not null and not exists (
      select 1 from public.products p
      where p.id = (item->>'product_id')::uuid and p.status = 'published'
        and p.availability <> 'unavailable' and p.name = item->>'product_name'
    ) then
      raise exception 'El producto ya no está disponible' using errcode = '22023';
    end if;
  end loop;

  -- Serialize requests for the same phone so concurrent submissions share one limit.
  perform pg_advisory_xact_lock(7249, hashtext(phone));
  if (select count(*) from public.quotes
      where regexp_replace(customer_phone, '[^0-9]', '', 'g') = phone
        and created_at >= now() - interval '10 minutes') >= 5 then
    raise exception 'Demasiadas solicitudes. Intenta más tarde.' using errcode = 'P0001';
  end if;
  return maye_private.create_quote_request(payload);
end;
$$;
revoke all on function public.create_quote_request(jsonb) from public;
grant execute on function public.create_quote_request(jsonb) to anon, authenticated;
