-- Supports administrator/media ownership lookups and the auth.users foreign key.
create index if not exists media_assets_created_by_idx
  on public.media_assets (created_by)
  where created_by is not null;
