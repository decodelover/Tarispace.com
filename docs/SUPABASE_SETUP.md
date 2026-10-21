# Supabase Setup

Always confirm the target project reference before applying migrations. Local environment configuration does not prove that the Supabase CLI is linked to the intended project.

## 1. Create or identify the Tarispace project

Create the project in the intended Supabase organization through the dashboard. Record its 20-character project reference. Do not reuse another application's project.

In **Authentication → Providers → Email**, disable public email sign-ups. The repository's local configuration already sets both `auth.enable_signup` and `auth.email.enable_signup` to `false`.

## 2. Link the repository

From the project root:

```bash
npx supabase login
npx supabase link --project-ref YOUR_TARISPACE_PROJECT_REF
npx supabase migration list --linked
npx supabase db push --linked --dry-run
```

Review the dry run. Only after approval, apply the repository's pending migrations:

```bash
npx supabase db push --linked
```

This creates the application tables, CMS fields, RLS policies, private rate-limit table, functions, triggers, indexes, media catalogue, and private `company-media` bucket. It does not seed public content.

## 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in values from the project's **Connect** dialog and **Settings → API Keys**:

- `NEXT_PUBLIC_SUPABASE_URL`: project API URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: modern `sb_publishable_...` key. This is the only key allowed in browser code.
- `SUPABASE_SECRET_KEY`: modern `sb_secret_...` key. Server-only; it bypasses RLS.
- `INQUIRY_RATE_LIMIT_SALT`: at least 32 cryptographically random characters.
- `NEXT_PUBLIC_SITE_URL`: official origin when known; use `http://localhost:3000` locally.

Generate a salt in PowerShell without printing other environment values:

```powershell
[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).ToLower()
```

Restart the Next.js server after changing environment variables.

## 4. Provision an administrator

There is no public registration route.

1. In Supabase Dashboard, open **Authentication → Users → Add user**.
2. Create the administrator with their real company-controlled email and a unique strong password. Do not auto-generate or commit credentials in this repository.
3. Copy the new user's UUID.
4. In the SQL Editor, run the following after replacing the placeholder:

```sql
update public.profiles
set role = 'admin'::public.app_role
where id = 'REPLACE_WITH_AUTH_USER_UUID'::uuid
returning id, full_name, role;
```

Exactly one row must be returned. If zero rows are returned, stop and verify that the auth-user trigger and migrations were applied. Never accept a role from client-submitted metadata.

## 5. Verify the connected database

```bash
npx supabase gen types --linked --schema public > src/types/database.types.ts
npx supabase test db --linked supabase/tests/phase_2a_security_test.sql
```

Then run Supabase's Security and Performance Advisors from the dashboard or MCP integration. Resolve findings before production use.

## Local database option

Docker is required:

```bash
npm run supabase:start
npm run supabase:test
npm run supabase:types
```

Local Auth is configured with public sign-up disabled and a 12-character password minimum. Local testing does not prove the hosted project's Auth settings match; verify the dashboard separately.
