# Security Model

## Trust boundaries

- Browser and cookie-scoped server clients use only the publishable key.
- `SUPABASE_SECRET_KEY` is read only by server-only configuration and the protected inquiry persistence path. It must never use a `NEXT_PUBLIC_` prefix.
- Administrator authorization is based on `public.profiles.role`, read after Supabase verifies signed user claims. User-editable metadata is never used for authorization.
- `/admin` verifies both the session and database role on the server. The proxy refreshes cookies but is not the authorization boundary.

## Row Level Security

RLS is enabled on every application table. Anonymous and ordinary authenticated users can read only published services, solutions, case studies, articles, active openings, and explicitly public settings. Direct public access to inquiries and private settings is denied. Authenticated content writes require `private.is_admin()`.

The `private.is_admin()` function is `SECURITY DEFINER` only to avoid recursive RLS while checking the profile table. It has an empty search path, lives outside the exposed schema, and has narrowly granted execute permission. The rate-limit RPC is `SECURITY INVOKER` and executable only by `service_role`.

## Inquiries

`POST /api/inquiries` applies:

- request-size and same-origin checks;
- shared Zod validation and email normalization;
- a hidden honeypot field;
- HMAC hashing of the client address so raw addresses are not stored;
- an atomic five-attempts-per-hour database rate limit;
- server-only persistence using the secret key;
- success only after the insert succeeds.

No inquiry payload is logged by application code. CAPTCHA and paid anti-spam services were intentionally not added.

## Storage

`company-media` is private, limited to 10 MB, and accepts JPEG, PNG, WebP, AVIF, and PDF. Only database-authorized administrators may read or modify objects, and uploads must use `images/` or `documents/` paths. Public delivery should later use a reviewed public-asset workflow or short-lived signed URLs.

## Operational checks before production

- Confirm sign-up is disabled in hosted Auth settings.
- Use modern publishable and secret keys and establish a key-rotation process.
- Restrict production redirect URLs and set the official Site URL.
- Run database Security and Performance Advisors after applying migrations.
- Execute pgTAP policies against the intended project or a disposable branch.
- Confirm privacy/legal content and inquiry retention procedures.
- Consider infrastructure-level rate limiting at the deployment edge for higher-volume abuse.
- Keep deployment and developer workstation clocks synchronized; large clock drift invalidates signed Auth sessions.
