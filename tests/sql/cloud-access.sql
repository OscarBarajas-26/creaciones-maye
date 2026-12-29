-- Run in the project Docker database only. Every test record is rolled back.
begin;
set local statement_timeout = '10s';

insert into public.products (slug, name, status)
values ('e2e-cloud-visible','Visible','published'), ('e2e-cloud-invisible','Oculto','draft');

insert into auth.users (id) values ('00000000-0000-4000-8000-000000000091');
insert into public.profiles (id, role) values ('00000000-0000-4000-8000-000000000091','owner');

set local role anon;
do $$
declare
  payload jsonb := '{"customer_name":"Demo","customer_phone":"00000000000000","city":"Pruebas","consent":true,"items":[{"product_name":"Muestra","quantity":1}]}';
  receipt jsonb;
begin
  if (select count(*) from public.products where slug like 'e2e-cloud-%') <> 1
    or exists (select 1 from public.products where status <> 'published')
    or has_table_privilege('public.quotes', 'select')
    or has_table_privilege('public.quotes', 'insert')
    or has_table_privilege('public.profiles', 'select')
    or has_table_privilege('public.products', 'update')
    or has_schema_privilege('maye_private', 'usage')
  then raise exception 'Unexpected anonymous permissions'; end if;

  begin
    perform public.create_quote_request(payload - 'consent');
    raise exception 'Missing consent accepted';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.create_quote_request(payload - 'items');
    raise exception 'Missing items accepted';
  exception when invalid_parameter_value then null;
  end;
  for i in 1..5 loop
    receipt := public.create_quote_request(payload);
    if coalesce(receipt->>'reference_code','') !~ '^CM-[A-Z0-9]{8}$' then
      raise exception 'Invalid reference';
    end if;
  end loop;
  begin
    perform public.create_quote_request(jsonb_set(payload, '{customer_phone}', '"+00 000000000000"'));
    raise exception 'Phone limit missing' using errcode='22023';
  exception when raise_exception then
    if sqlerrm not like 'Demasiadas solicitudes%' then raise; end if;
  end;
end $$;

set local role authenticated;
do $$
begin
  if public.is_admin_or_owner()
    or exists (select 1 from public.quotes)
    or has_table_privilege('public.profiles','update')
    or exists (select 1 from public.products where slug='e2e-cloud-invisible')
  then raise exception 'Unexpected non-admin permissions'; end if;
end $$;

set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000091';
do $$
begin
  if not public.is_admin_or_owner()
    or (select count(*) from public.products where slug like 'e2e-cloud-%') <> 2
    or (select count(*) from public.quotes where customer_phone='00000000000000') <> 5
  then raise exception 'Owner cannot manage records'; end if;
  update public.quotes set status='in_review' where customer_phone='00000000000000';
  if not found then raise exception 'Owner cannot update status'; end if;
end $$;

reset role;
do $$
begin
  if not exists (select 1 from storage.buckets where id='quote-attachments' and not public)
    or (select count(*) from storage.buckets where id in ('site-assets','product-images') and public) <> 2
  then raise exception 'Bucket visibility mismatch'; end if;
end $$;
rollback;
