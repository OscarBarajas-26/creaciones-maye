-- Creaciones Maye — initial Supabase schema.
-- This migration contains no project credentials.

create extension if not exists pgcrypto;

create type public.user_role as enum ('owner', 'admin', 'editor');
create type public.publish_status as enum ('draft', 'published', 'archived');
create type public.product_availability as enum ('on_request', 'available', 'unavailable');
create type public.quote_status as enum ('pending', 'in_review', 'quoted', 'accepted', 'rejected', 'in_progress', 'ready', 'completed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.user_role not null default 'editor',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  commercial_name text not null default 'Creaciones Maye', tagline text,
  logo_url text, alternate_logo_url text, favicon_url text,
  contact_email text, whatsapp text, city text,
  settings jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.theme_settings (
  id uuid primary key default gen_random_uuid(),
  status public.publish_status not null default 'draft',
  colors jsonb not null default '{}'::jsonb, typography jsonb not null default '{}'::jsonb,
  appearance jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.pages (
  id uuid primary key default gen_random_uuid(), slug text not null unique, title text not null,
  status public.publish_status not null default 'draft', seo jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.page_sections (
  id uuid primary key default gen_random_uuid(), page_id uuid not null references public.pages(id) on delete cascade,
  section_type text not null, position integer not null default 0, is_enabled boolean not null default true,
  content jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(), unique (page_id, position)
);

create table public.page_revisions (
  id uuid primary key default gen_random_uuid(), page_id uuid not null references public.pages(id) on delete cascade,
  created_by uuid references public.profiles(id) on delete set null, revision_number integer not null,
  snapshot jsonb not null, created_at timestamptz not null default now(), unique (page_id, revision_number)
);

create table public.navigation_items (
  id uuid primary key default gen_random_uuid(), location text not null check (location in ('header', 'footer')),
  label text not null, href text not null, position integer not null default 0, is_visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique (location, position)
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(), storage_bucket text not null check (storage_bucket in ('site-assets', 'product-images', 'quote-attachments')),
  storage_path text not null unique, file_name text not null, mime_type text not null,
  file_size bigint not null check (file_size > 0), alt_text text not null default '',
  created_by uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
  description text, status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(), category_id uuid references public.categories(id) on delete set null,
  name text not null, slug text not null unique, description text not null default '',
  status public.publish_status not null default 'draft', availability public.product_availability not null default 'on_request',
  indicative_price numeric(12,2) check (indicative_price is null or indicative_price >= 0),
  estimated_days integer check (estimated_days is null or estimated_days > 0),
  customization_options jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, alt_text text not null default '', position integer not null default 0, is_primary boolean not null default false,
  unique (product_id, position)
);

create table public.product_options (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  name text not null, position integer not null default 0, unique (product_id, position)
);

create table public.product_option_values (
  id uuid primary key default gen_random_uuid(), option_id uuid not null references public.product_options(id) on delete cascade,
  value text not null, position integer not null default 0, unique (option_id, position)
);

create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('CM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  status public.quote_status not null default 'pending', customer_name text not null, customer_phone text not null,
  customer_email text, city text not null, desired_delivery_date date, notes text not null default '',
  consent_given_at timestamptz not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.quote_items (
  id uuid primary key default gen_random_uuid(), quote_id uuid not null references public.quotes(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null, product_name text not null,
  quantity integer not null default 1 check (quantity > 0), size text, color text, personalization text,
  embroidered_name text, notes text not null default ''
);

create table public.quote_attachments (
  id uuid primary key default gen_random_uuid(), quote_id uuid not null references public.quotes(id) on delete cascade,
  storage_path text not null, file_name text not null, mime_type text not null, file_size bigint not null check (file_size > 0)
);

create table public.quote_status_history (
  id uuid primary key default gen_random_uuid(), quote_id uuid not null references public.quotes(id) on delete cascade,
  previous_status public.quote_status, new_status public.quote_status not null, note text not null default '',
  changed_by uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(), author_name text not null, content text not null,
  status public.publish_status not null default 'draft', position integer not null default 0, created_at timestamptz not null default now()
);

create table public.faq_items (
  id uuid primary key default gen_random_uuid(), question text not null, answer text not null,
  status public.publish_status not null default 'draft', position integer not null default 0, created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id) on delete set null,
  action text not null, entity_type text not null, entity_id uuid, metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index products_public_idx on public.products (status, category_id, updated_at desc);
create index product_images_product_idx on public.product_images (product_id, position);
create index quotes_status_idx on public.quotes (status, created_at desc);
create index quote_items_quote_idx on public.quote_items (quote_id);
create index page_sections_page_idx on public.page_sections (page_id, position);

create or replace function public.is_admin_or_owner()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role in ('owner', 'admin')); $$;

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.theme_settings enable row level security;
alter table public.pages enable row level security;
alter table public.page_sections enable row level security;
alter table public.page_revisions enable row level security;
alter table public.navigation_items enable row level security;
alter table public.media_assets enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_options enable row level security;
alter table public.product_option_values enable row level security;
alter table public.quotes enable row level security;
alter table public.quote_items enable row level security;
alter table public.quote_attachments enable row level security;
alter table public.quote_status_history enable row level security;
alter table public.testimonials enable row level security;
alter table public.faq_items enable row level security;
alter table public.audit_logs enable row level security;

create policy published_products_read on public.products for select using (status = 'published');
create policy published_categories_read on public.categories for select using (status = 'published');
create policy published_product_images_read on public.product_images for select using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published'));
create policy published_product_options_read on public.product_options for select using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published'));
create policy published_option_values_read on public.product_option_values for select using (exists (select 1 from public.product_options o join public.products p on p.id = o.product_id where o.id = option_id and p.status = 'published'));
create policy published_pages_read on public.pages for select using (status = 'published');
create policy published_sections_read on public.page_sections for select using (exists (select 1 from public.pages p where p.id = page_id and p.status = 'published'));
create policy published_navigation_read on public.navigation_items for select using (is_visible = true);
create policy published_testimonials_read on public.testimonials for select using (status = 'published');
create policy published_faq_read on public.faq_items for select using (status = 'published');

create policy own_profile_read on public.profiles for select using (id = auth.uid());
create policy admins_manage_profiles on public.profiles for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_site_settings on public.site_settings for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_theme_settings on public.theme_settings for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_pages on public.pages for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_page_sections on public.page_sections for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_page_revisions on public.page_revisions for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_navigation_items on public.navigation_items for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_media_assets on public.media_assets for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_categories on public.categories for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_products on public.products for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_product_images on public.product_images for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_product_options on public.product_options for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_product_option_values on public.product_option_values for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_quote_items on public.quote_items for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_quote_attachments on public.quote_attachments for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_quote_status_history on public.quote_status_history for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_testimonials on public.testimonials for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_faq_items on public.faq_items for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy admin_manage_audit_logs on public.audit_logs for all using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
create policy quote_admin_read on public.quotes for select using (public.is_admin_or_owner());
create policy quote_admin_update on public.quotes for update using (public.is_admin_or_owner()) with check (public.is_admin_or_owner());
