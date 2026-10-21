-- Tarispace Phase 2A: core schema, authorization, RLS, and inquiry throttling.
-- This migration intentionally inserts no fictional corporate content.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated, service_role;

create type public.app_role as enum ('editor', 'admin');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.career_status as enum ('draft', 'active', 'closed');
create type public.inquiry_status as enum ('new', 'in_review', 'resolved', 'spam');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (full_name is null or char_length(full_name) between 2 and 120),
  role public.app_role not null default 'editor',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 20 and 500),
  description text not null check (char_length(description) between 20 and 20000),
  icon text check (icon is null or char_length(icon) <= 100),
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.solutions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 20 and 500),
  description text not null check (char_length(description) between 20 and 30000),
  thumbnail text check (thumbnail is null or char_length(thumbnail) <= 500),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.case_studies (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 20 and 500),
  content text not null check (char_length(content) between 50 and 50000),
  cover_image text check (cover_image is null or char_length(cover_image) <= 500),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null check (char_length(excerpt) between 20 and 500),
  content text not null check (char_length(content) between 50 and 100000),
  cover_image text check (cover_image is null or char_length(cover_image) <= 500),
  category text not null check (char_length(category) between 2 and 80),
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_posts_require_date check (status <> 'published' or published_at is not null)
);

create table public.career_openings (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  department text not null check (char_length(department) between 2 and 100),
  location text not null check (char_length(location) between 2 and 160),
  employment_type text not null check (employment_type in ('full_time', 'part_time', 'contract', 'internship', 'temporary')),
  description text not null check (char_length(description) between 50 and 30000),
  status public.career_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  company_name text check (company_name is null or char_length(company_name) between 2 and 120),
  email text not null check (char_length(email) <= 254 and email = lower(email) and email ~ '^[a-z0-9.!#$%&''*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,63}$'),
  phone text check (phone is null or (char_length(phone) between 7 and 30 and phone ~ '^[+()0-9 .-]+$')),
  service_interest text not null check (char_length(service_interest) between 2 and 160),
  message text not null check (char_length(message) between 30 and 2000),
  status public.inquiry_status not null default 'new',
  consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (key ~ '^[a-z][a-z0-9_.-]{1,99}$'),
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table private.inquiry_rate_limits (
  rate_key text primary key check (char_length(rate_key) = 64),
  window_start timestamptz not null default now(),
  request_count integer not null default 1 check (request_count > 0)
);

alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.solutions enable row level security;
alter table public.case_studies enable row level security;
alter table public.posts enable row level security;
alter table public.career_openings enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;
alter table private.inquiry_rate_limits enable row level security;

create index services_public_order_idx on public.services (sort_order, title) where status = 'published';
create index solutions_published_idx on public.solutions (created_at desc) where status = 'published';
create index case_studies_published_idx on public.case_studies (created_at desc) where status = 'published';
create index posts_published_at_idx on public.posts (published_at desc) where status = 'published';
create index posts_category_published_idx on public.posts (category, published_at desc) where status = 'published';
create index career_openings_active_idx on public.career_openings (created_at desc) where status = 'active';
create index inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index inquiries_email_created_idx on public.inquiries (email, created_at desc);
create index rate_limits_window_idx on private.inquiry_rate_limits (window_start);

create function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'::public.app_role
  );
$$;

create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    case
      when char_length(trim(new.raw_user_meta_data ->> 'full_name')) between 2 and 120 then trim(new.raw_user_meta_data ->> 'full_name')
      else null
    end
  );
  return new;
end;
$$;

create function public.consume_inquiry_rate_limit(
  p_rate_key text,
  p_limit integer default 5,
  p_window_seconds integer default 3600
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_count integer;
begin
  if char_length(p_rate_key) <> 64 or p_limit < 1 or p_window_seconds < 60 then
    raise exception 'Invalid rate-limit parameters';
  end if;

  delete from private.inquiry_rate_limits
  where window_start < now() - interval '24 hours';

  insert into private.inquiry_rate_limits (rate_key, window_start, request_count)
  values (p_rate_key, now(), 1)
  on conflict (rate_key) do update
  set
    window_start = case
      when private.inquiry_rate_limits.window_start <= now() - make_interval(secs => p_window_seconds) then now()
      else private.inquiry_rate_limits.window_start
    end,
    request_count = case
      when private.inquiry_rate_limits.window_start <= now() - make_interval(secs => p_window_seconds) then 1
      else private.inquiry_rate_limits.request_count + 1
    end
  returning request_count into current_count;

  return current_count <= p_limit;
end;
$$;

revoke all on function private.is_admin() from public;
revoke all on function private.handle_new_user() from public;
revoke all on function private.set_updated_at() from public;
revoke all on function public.consume_inquiry_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function private.is_admin() to authenticated, service_role;
grant execute on function public.consume_inquiry_rate_limit(text, integer, integer) to service_role;
grant select, insert, update, delete on private.inquiry_rate_limits to service_role;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

create trigger profiles_set_updated_at before update on public.profiles for each row execute function private.set_updated_at();
create trigger services_set_updated_at before update on public.services for each row execute function private.set_updated_at();
create trigger solutions_set_updated_at before update on public.solutions for each row execute function private.set_updated_at();
create trigger case_studies_set_updated_at before update on public.case_studies for each row execute function private.set_updated_at();
create trigger posts_set_updated_at before update on public.posts for each row execute function private.set_updated_at();
create trigger career_openings_set_updated_at before update on public.career_openings for each row execute function private.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings for each row execute function private.set_updated_at();

grant select on public.services, public.solutions, public.case_studies, public.posts, public.career_openings, public.site_settings to anon;
grant select, insert, update, delete on public.profiles, public.services, public.solutions, public.case_studies, public.posts, public.career_openings, public.inquiries, public.site_settings to authenticated;

create policy profiles_select_self on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy profiles_admin_all on public.profiles for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy services_public_read on public.services for select to anon, authenticated using (status = 'published');
create policy services_admin_all on public.services for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy solutions_public_read on public.solutions for select to anon, authenticated using (status = 'published');
create policy solutions_admin_all on public.solutions for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy case_studies_public_read on public.case_studies for select to anon, authenticated using (status = 'published');
create policy case_studies_admin_all on public.case_studies for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy posts_public_read on public.posts for select to anon, authenticated using (status = 'published' and published_at <= now());
create policy posts_admin_all on public.posts for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy careers_public_read on public.career_openings for select to anon, authenticated using (status = 'active');
create policy careers_admin_all on public.career_openings for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy inquiries_admin_all on public.inquiries for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy settings_public_read on public.site_settings for select to anon, authenticated using (is_public);
create policy settings_admin_all on public.site_settings for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

comment on table public.services is 'Proposed and approved Tarispace service content; no seed data is included.';
comment on table public.inquiries is 'Private business inquiries. Direct anonymous access is intentionally denied; writes use the controlled server endpoint.';
comment on function public.consume_inquiry_rate_limit(text, integer, integer) is 'Atomic server-only inquiry rate limiter. Execute is granted only to service_role.';
