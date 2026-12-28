-- Demo data for local development only. Never represents production inventory.
insert into public.categories (name, slug, description, status)
values ('Amigurumis', 'amigurumis', 'Personajes tejidos a mano', 'published')
on conflict (slug) do update set status = excluded.status;

insert into public.products (category_id, name, slug, description, status, availability, estimated_days)
select id, 'Conejito de lavanda', 'conejito-de-lavanda', 'Una compañía suave para regalar o conservar.', 'published', 'on_request', 10
from public.categories where slug = 'amigurumis'
on conflict (slug) do update set status = excluded.status, description = excluded.description;

insert into public.products (category_id, name, slug, description, status, availability, estimated_days)
select id, 'Personaje especial', 'personaje-especial', 'Tu idea convertida en una pieza hecha a mano.', 'published', 'on_request', 14
from public.categories where slug = 'amigurumis'
on conflict (slug) do update set status = excluded.status, description = excluded.description;
