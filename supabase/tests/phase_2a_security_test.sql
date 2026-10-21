begin;
select plan(28);

select has_table('public', 'profiles', 'profiles table exists');
select has_table('public', 'services', 'services table exists');
select has_table('public', 'solutions', 'solutions table exists');
select has_table('public', 'case_studies', 'case_studies table exists');
select has_table('public', 'posts', 'posts table exists');
select has_table('public', 'career_openings', 'career_openings table exists');
select has_table('public', 'inquiries', 'inquiries table exists');
select has_table('public', 'site_settings', 'site_settings table exists');
select has_table('public', 'media_assets', 'media assets table exists');
select has_table('private', 'inquiry_rate_limits', 'private rate-limit table exists');

select ok((select relrowsecurity from pg_class where oid = 'public.profiles'::regclass), 'profiles RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.services'::regclass), 'services RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.solutions'::regclass), 'solutions RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.case_studies'::regclass), 'case studies RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.posts'::regclass), 'posts RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.career_openings'::regclass), 'career openings RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.inquiries'::regclass), 'inquiries RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.site_settings'::regclass), 'site settings RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'public.media_assets'::regclass), 'media assets RLS enabled');
select ok((select relrowsecurity from pg_class where oid = 'private.inquiry_rate_limits'::regclass), 'rate limits RLS enabled');

select ok(not has_table_privilege('anon', 'public.inquiries', 'SELECT'), 'anonymous visitors cannot read inquiries');
select ok(not has_table_privilege('anon', 'public.inquiries', 'INSERT'), 'anonymous visitors cannot insert inquiries directly');
select ok(not has_table_privilege('anon', 'public.media_assets', 'SELECT'), 'anonymous visitors cannot read the media catalogue');
select ok(not has_function_privilege('anon', 'public.consume_inquiry_rate_limit(text,integer,integer)', 'EXECUTE'), 'anonymous visitors cannot execute rate limiter');
select ok(has_function_privilege('service_role', 'public.consume_inquiry_rate_limit(text,integer,integer)', 'EXECUTE'), 'service role can execute rate limiter');
select ok((select not public and file_size_limit = 10485760 from storage.buckets where id = 'company-media'), 'company media bucket is private with a 10MB limit');
select ok((select count(*) = 4 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'company_media_admin_%'), 'company media has four admin policies');

insert into public.services (title, slug, summary, description, status, sort_order)
values
  ('Draft service', 'draft-service', 'Draft service summary used only inside the rolled-back policy test.', 'Draft service description used only inside the rolled-back policy test.', 'draft', 1),
  ('Published service', 'published-service', 'Published service summary used only inside the rolled-back policy test.', 'Published service description used only inside the rolled-back policy test.', 'published', 2);

set local role anon;
select results_eq(
  $$select count(*)::bigint from public.services$$,
  $$values (1::bigint)$$,
  'anonymous visitors see published services only'
);
reset role;

select * from finish();
rollback;
