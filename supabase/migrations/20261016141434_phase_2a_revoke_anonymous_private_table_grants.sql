-- Defense in depth: RLS already denies anonymous access, but Supabase's
-- default privileges may still grant table-level access to new public tables.
-- Remove those grants from data that is never intended for public access.

revoke all privileges on table public.profiles from anon;
revoke all privileges on table public.inquiries from anon;
