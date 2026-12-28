insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true), ('product-images', 'product-images', true), ('quote-attachments', 'quote-attachments', false)
on conflict (id) do update set public = excluded.public;

create policy public_read_site_assets on storage.objects for select using (bucket_id in ('site-assets', 'product-images'));
create policy admins_insert_assets on storage.objects for insert to authenticated with check (bucket_id in ('site-assets', 'product-images') and public.is_admin_or_owner());
create policy admins_update_assets on storage.objects for update to authenticated using (bucket_id in ('site-assets', 'product-images') and public.is_admin_or_owner()) with check (bucket_id in ('site-assets', 'product-images') and public.is_admin_or_owner());
create policy admins_delete_assets on storage.objects for delete to authenticated using (public.is_admin_or_owner());
create policy admins_manage_quote_attachments on storage.objects for all to authenticated using (bucket_id = 'quote-attachments' and public.is_admin_or_owner()) with check (bucket_id = 'quote-attachments' and public.is_admin_or_owner());
