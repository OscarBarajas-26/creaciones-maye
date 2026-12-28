-- Public quote creation is exposed through one validated RPC only.

create or replace function public.create_quote_request(payload jsonb)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare quote_row public.quotes; item jsonb; item_quantity integer; item_name text;
begin
  if jsonb_typeof(payload) <> 'object' then raise exception 'Invalid quote payload'; end if;
  if nullif(trim(payload->>'customer_name'), '') is null or length(trim(payload->>'customer_name')) > 120 then raise exception 'A valid customer name is required'; end if;
  if nullif(trim(payload->>'customer_phone'), '') is null or length(trim(payload->>'customer_phone')) > 40 then raise exception 'A valid customer phone is required'; end if;
  if nullif(trim(payload->>'city'), '') is null or length(trim(payload->>'city')) > 100 then raise exception 'A valid city is required'; end if;
  if payload->>'consent' <> 'true' then raise exception 'Data treatment consent is required'; end if;
  if jsonb_typeof(payload->'items') <> 'array' or jsonb_array_length(payload->'items') < 1 or jsonb_array_length(payload->'items') > 30 then raise exception 'At least one and at most thirty quote items are required'; end if;

  insert into public.quotes (customer_name, customer_phone, customer_email, city, desired_delivery_date, notes, consent_given_at)
  values (trim(payload->>'customer_name'), trim(payload->>'customer_phone'), nullif(trim(payload->>'customer_email'), ''), trim(payload->>'city'), nullif(payload->>'desired_delivery_date', '')::date, left(coalesce(payload->>'notes', ''), 2000), now())
  returning * into quote_row;

  for item in select value from jsonb_array_elements(payload->'items') loop
    item_name := left(trim(coalesce(item->>'product_name', '')), 160);
    item_quantity := case when coalesce(item->>'quantity', '') ~ '^[0-9]+$' then (item->>'quantity')::integer else 0 end;
    if item_name = '' or item_quantity < 1 or item_quantity > 99 then raise exception 'Invalid quote item'; end if;
    insert into public.quote_items (quote_id, product_id, product_name, quantity, size, color, personalization, embroidered_name, notes)
    values (quote_row.id, nullif(item->>'product_id', '')::uuid, item_name, item_quantity, left(nullif(trim(item->>'size'), ''), 80), left(nullif(trim(item->>'color'), ''), 80), left(nullif(trim(item->>'personalization'), ''), 500), left(nullif(trim(item->>'embroidered_name'), ''), 120), left(coalesce(item->>'notes', ''), 500));
  end loop;

  insert into public.quote_status_history (quote_id, new_status, note) values (quote_row.id, 'pending', 'Solicitud recibida');
  return jsonb_build_object('id', quote_row.id, 'reference_code', quote_row.reference_code, 'status', quote_row.status);
end;
$$;

revoke all on function public.create_quote_request(jsonb) from public;
grant execute on function public.create_quote_request(jsonb) to anon, authenticated;
