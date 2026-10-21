# Tarispace Website Architecture

## System overview

The application is a Next.js App Router project with public corporate pages and a private content-management workspace. Supabase provides PostgreSQL, Auth, and Storage. Vercel hosts the Next.js application.

```text
Public visitor
  ├─ Server-rendered corporate pages
  ├─ Published CMS records through RLS
  └─ POST /api/inquiries
       ├─ origin and size checks
       ├─ Zod validation and normalization
       ├─ honeypot and HMAC-based rate key
       ├─ atomic database rate limit
       └─ server-only inquiry insert

Administrator
  ├─ Supabase password authentication
  ├─ cookie-backed SSR session refresh
  ├─ server-side profile role check
  └─ RLS-protected CMS and private Storage operations
```

## Application boundaries

### Public presentation

Pages in `src/app` render approved static content and published database records. Database-backed lists use honest empty and unavailable states when Supabase is not configured or cannot be reached.

### Inquiry processing

The contact form posts to `src/app/api/inquiries/route.ts`. The route treats every submitted value as untrusted, validates it with the shared inquiry schema, applies abuse controls, and reports success only after persistence succeeds.

### Administration

The `/admin` routes use Supabase Auth for identity and `public.profiles.role` for authorization. The cookie proxy refreshes sessions, while `requireAdmin()` remains the server-side authorization boundary. Admin server actions repeat authorization close to every mutation.

### Content and storage

CMS tables support explicit draft, published, archived, active, or closed states as appropriate. The `company-media` bucket is private. Storage policies and server validation restrict supported formats, size, and path prefixes.

## Data model

The versioned schema includes:

- `profiles`
- `services`
- `solutions`
- `case_studies`
- `posts`
- `career_openings`
- `inquiries`
- `site_settings`
- `media_assets`
- Private inquiry rate-limit records

Refer to `supabase/migrations` for the authoritative definitions and `src/types/database.types.ts` for generated application types.

## Rendering and caching

- Public pages use Server Components by default.
- Interactive navigation, forms, editors, and admin shell behavior use focused Client Components.
- Authenticated content is resolved at request time and is never placed in a shared public cache.
- Published content paths are revalidated after approved CMS mutations.

## Security invariants

1. The browser receives only the publishable Supabase key.
2. The Supabase secret key is imported only from server-only modules.
3. UI visibility never replaces server authorization or RLS.
4. Authorization does not trust `user_metadata`.
5. Public inquiry writes go through the controlled route handler, not direct anonymous table access.
6. Private media is not exposed through a public bucket.

See `docs/SECURITY.md` for the detailed trust model.

## Architecture decisions pending real information

- Confirm the production domain and canonical URL.
- Confirm the final logo asset and image-delivery workflow.
- Confirm inquiry retention and deletion requirements.
- Confirm whether notifications, analytics, and monitoring providers will be introduced.
- Confirm approved contact, leadership, legal, and published CMS content.
