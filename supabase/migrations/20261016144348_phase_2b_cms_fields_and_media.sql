-- Tarispace Phase 2B: non-destructive CMS fields and private media catalogue.

alter table public.inquiries
  add column internal_notes text
    check (internal_notes is null or char_length(internal_notes) <= 5000),
  add column updated_at timestamptz not null default now();

alter table public.services
  add column capabilities text[] not null default '{}'::text[],
  add column image_path text
    check (image_path is null or char_length(image_path) <= 500);

alter table public.solutions
  add column product_url text
    check (product_url is null or (char_length(product_url) <= 500 and product_url ~ '^https?://'));

alter table public.posts
  add column seo_title text
    check (seo_title is null or char_length(seo_title) between 2 and 160),
  add column meta_description text
    check (meta_description is null or char_length(meta_description) between 20 and 320);

alter table public.case_studies
  add column business_challenge text
    check (business_challenge is null or char_length(business_challenge) between 20 and 20000),
  add column solution_delivered text
    check (solution_delivered is null or char_length(solution_delivered) between 20 and 30000),
  add column verified_results text
    check (verified_results is null or char_length(verified_results) between 20 and 20000);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique
    check (storage_path ~ '^(images|documents)/[A-Za-z0-9][A-Za-z0-9._/-]{0,498}$'),
  file_name text not null check (char_length(file_name) between 1 and 255),
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf')),
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 10485760),
  alt_text text check (alt_text is null or char_length(alt_text) <= 300),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.media_assets enable row level security;

create index media_assets_created_idx on public.media_assets (created_at desc);
create index media_assets_mime_idx on public.media_assets (mime_type, created_at desc);

create trigger inquiries_set_updated_at
before update on public.inquiries
for each row execute function private.set_updated_at();

create trigger media_assets_set_updated_at
before update on public.media_assets
for each row execute function private.set_updated_at();

grant select, insert, update, delete on public.media_assets to authenticated;
revoke all privileges on table public.media_assets from anon;

create policy media_assets_admin_all
on public.media_assets
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

comment on table public.media_assets is 'Private catalogue for objects in the company-media bucket. Access requires a database-authorized administrator.';
