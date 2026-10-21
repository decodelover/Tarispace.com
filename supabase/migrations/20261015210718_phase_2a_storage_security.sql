-- Tarispace Phase 2A: private-by-default company media storage.

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'company-media',
  'company-media',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy company_media_admin_select
on storage.objects
for select
to authenticated
using (
  bucket_id = 'company-media'
  and (select private.is_admin())
);

create policy company_media_admin_insert
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'company-media'
  and (storage.foldername(name))[1] in ('images', 'documents')
  and (select private.is_admin())
);

create policy company_media_admin_update
on storage.objects
for update
to authenticated
using (
  bucket_id = 'company-media'
  and (select private.is_admin())
)
with check (
  bucket_id = 'company-media'
  and (storage.foldername(name))[1] in ('images', 'documents')
  and (select private.is_admin())
);

create policy company_media_admin_delete
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'company-media'
  and (select private.is_admin())
);

comment on policy company_media_admin_insert on storage.objects is 'Only database-authorized admins may upload approved types beneath images/ or documents/.';
