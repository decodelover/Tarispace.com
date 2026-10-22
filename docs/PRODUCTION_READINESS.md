# Production Readiness Audit

Audit date: 21 October 2026
Scope: Phase 3A production hardening for the Tarispace corporate website
Deployment or live-database changes: none

## Executive assessment

No critical credential exposure, public inquiry disclosure, or administrator privilege-escalation path was found in the repository. The application has a sound server-side authorization and RLS design, and the production build passes after the hardening changes in this phase.

The codebase is **conditionally ready for a controlled pre-production release**, but it is **not ready for an official public launch** until the launch blockers in this document are closed. The main blockers are operational: the official domain is not confirmed, legal copy and real company contact details remain unfinished, hosted Supabase settings and policies have not been verified against the intended project, and browser/device QA was unavailable in this environment.

## Security findings

### Verified controls

- Administrator identity is verified from Supabase-signed claims and `public.profiles.role`; user-editable metadata is not used for authorization.
- Every CMS mutation calls `requireAdmin()` before database or Storage changes.
- RLS is enabled in migrations for profiles, content, inquiries, settings, media metadata, and the private rate-limit table.
- Ordinary authenticated users cannot promote themselves: profile updates require `private.is_admin()`, and the role defaults to `editor`.
- Anonymous users can read only published/active content. Published articles additionally require `published_at <= now()`.
- Inquiries have no anonymous table privileges or policies. Writes occur through the controlled server endpoint using the server-only secret key.
- The secret key module and admin Supabase client import `server-only`; no privileged key has a `NEXT_PUBLIC_` prefix.
- A tracked-source scan found no real Supabase key, access token, private key, or credential. `.env.example` contains placeholders only.
- Local Supabase configuration disables general and email signup. The hosted project setting still requires manual verification.
- Supabase SSR owns session cookie creation and refresh. The proxy refreshes admin sessions, while each protected operation performs its own authorization check.
- Next.js Server Actions provide same-origin Origin/Host checks. The public inquiry endpoint separately rejects a mismatched `Origin`.
- Article HTML is sanitized on write and again on render with a narrow tag/attribute/scheme allowlist. A regression test covers script and `javascript:` URL removal.
- The inquiry endpoint validates content type, raw and declared body size, all fields, consent, and the honeypot before persistence. It returns success only after a successful insert.
- Inquiry throttling is atomic in PostgreSQL and stores an HMAC of the client address rather than the raw address.
- Application code does not log inquiry payloads. The new global error UI logs only an opaque Next.js digest.

### Fixes applied

- Added Content Security Policy, frame denial, MIME sniffing protection, strict referrer policy, restricted browser-feature policy, production HSTS, and removal of the framework disclosure header.
- Added `private, no-store` caching for admin responses and `no-store` for API responses.
- Added an admin layout-wide `noindex`, `nofollow`, `noarchive`, and `nosnippet` policy.
- Configured an 11 MB Server Action request ceiling so the documented 10 MB media limit works with multipart overhead.
- Media uploads now validate file signatures, derive extensions from trusted MIME types, and require image alternative text.
- Media deletion now resolves the Storage path from the authorized database record; a submitted path can no longer select a different object.
- CMS updates and deletions now request the changed row and reject stale/nonexistent records instead of reporting success for a zero-row mutation.
- Article content must retain at least 50 readable characters after sanitization.
- Removed unused direct dependencies (`cn` and `@radix-ui/react-slot`).

### Remaining security risks and operational checks

- The CSP retains `'unsafe-inline'` for scripts and styles because the current partially prerendered Next.js application requires inline bootstrap/style content. Moving to a nonce-based CSP would force dynamic rendering and needs a separate performance review.
- Hosted Supabase public-signup settings, redirect allowlists, Site URL, session lifetime, Security Advisor, and Performance Advisor were not accessible from this repository and must be checked in the intended project.
- The repository pgTAP policy suite was not executed because Docker is not installed in this environment. Run it locally or against an approved disposable Supabase branch before launch.
- The public inquiry endpoint has application/database throttling, not an infrastructure edge/WAF limit. Add platform-level rate controls if traffic or abuse justifies them.
- Authentication-provider brute-force and breached-password protections are hosted Supabase settings and require dashboard verification.
- Do not add a privileged key to Preview unless Preview is intentionally allowed to write to an isolated, non-production project.

## Content management reliability

- Services, solutions, case studies, careers, and articles all query explicit publication states on public routes.
- Draft and archived services/solutions/articles/case studies are blocked by both public query filters and RLS.
- Future-dated articles are blocked by both application queries and RLS.
- Direct unpublished service, solution, or article URLs resolve as not found when the backend responds normally.
- Public content reads are request-bound because the Supabase server client calls `connection()`; React `cache()` only deduplicates detail reads within a render request. There is no cross-request application data cache that can retain deleted content.
- Mutations revalidate indexes and detail URLs. Slug changes also revalidate the old detail URL.
- A public solution detail route was added so published solution slugs have a search-friendly destination.
- Database mutation failures and zero-row writes now produce error notices rather than fabricated success.
- Inquiry-list database failures now show a professional error state rather than a misleading empty state.

Deletion remains **permanent hard deletion**. No deletion semantics were changed. Published content already supports an `archived` state, and administrators should archive important corporate content before deletion. A future approved phase should add a trash/restore workflow and retention policy.

Media deletion is also permanent. Media references are stored as text paths and there is no database-level reference table, so the CMS cannot currently prove that an asset is unused before deletion. Add reference tracking or an “in use” check before enabling routine asset deletion in production.

## Performance findings

- Public pages remain Server Components except for necessary navigation, form, copyright-year, editor, and motion interactions.
- TipTap is isolated to the administrator article editor and is not imported by public routes.
- The three source hero images are approximately 1.8–2.2 MB each, but public heroes use `next/image` with responsive sizing and optimization. Confirm CDN image-cache behavior after deployment.
- Fonts use `next/font` with local self-hosting and `display: swap`.
- Public database queries use publication filters and indexed order columns defined in migrations.
- Detail reads select one slug and public lists use indexed publication-state/order fields.
- A lightweight proxy existence check performs an additional indexed `id` lookup for public service, solution, and article detail URLs. This is intentional so confirmed unpublished records return a true HTTP 404 before the partially prerendered shell begins streaming.
- Motion respects the existing global reduced-motion rule.
- Two unused direct dependencies were removed.

No Lighthouse or Core Web Vitals score is claimed. Run Lighthouse and real-user monitoring against the staged production build, not the development server.

## Technical SEO

- Public pages have unique titles and descriptions.
- Shared metadata now provides Open Graph and Twitter/X summary metadata.
- Canonical URLs are emitted only when a valid non-local HTTPS `NEXT_PUBLIC_SITE_URL` exists.
- Local, unconfigured, and Vercel Preview environments are `noindex, nofollow`; their `robots.txt` disallows all crawling and their sitemap is empty.
- The production sitemap includes published service, solution, and article detail URLs only.
- Draft privacy and terms pages remain excluded from indexing and the production sitemap until approved.
- Organization JSON-LD is emitted only after an official HTTPS site URL is configured.
- Published articles emit Article JSON-LD with the company as organizational author/publisher; no person or unsupported identity is invented.
- Published article SEO title and meta description fields are used when present.
- A branded 404 page is present, and unavailable dynamic records do not expose draft content.

Remaining SEO work:

- Supply and approve a dedicated social-sharing image before adding `og:image` and Twitter image metadata.
- Confirm the official HTTPS domain, then verify canonical, sitemap, robots, JSON-LD, Search Console ownership, and social-card previews on the staged deployment.
- Do not index the draft legal pages until qualified review is complete.

## Accessibility and responsive quality

### Fixes and verified code controls

- The public mobile navigation now exposes dialog semantics, traps keyboard focus, closes on Escape, restores focus to its trigger, and prevents background scrolling.
- The administrator mobile menu exposes expanded/control relationships, closes on Escape, and restores trigger focus.
- The TipTap editing surface has a visible focus indicator; this cleared the deterministic UI audit error.
- Inquiry search, filter, and sort controls now have persistent labels.
- Image uploads require alternative text; decorative hero images retain empty alt text intentionally.
- Existing skip navigation, semantic landmarks, heading structure, form labels, error roles, focus styles, 320 px minimum support, and reduced-motion CSS were retained.
- The deterministic `21st review src --json` audit completed with 0 errors and 0 warnings. Its 29 suggestions are informational references to intentional design tokens/approved shadow colors.

### Not verified visually

No browser surface was available to the automation environment. Therefore visual checks at 320, 390, 768, 1024, and 1440 px, keyboard traversal in a real browser, modal focus behavior with assistive technology, horizontal overflow, and contrast sampling require a staged browser session before launch.

## Contact form and business data

- No inquiry was submitted during this audit, so no public or live record was created.
- A safe cross-origin request was rejected with HTTP 403 before validation or persistence.
- Client and server share the Zod inquiry schema, including normalized email, size limits, consent, and honeypot validation.
- Consent is persisted as `consent_at`, and inquiry workflow statuses/notes are database-backed.
- Inquiries are private under RLS and are read only by database-authorized administrators.
- Rate-limit/database failures return explicit non-success responses and do not claim delivery.

Persistence, status workflow, retention/deletion handling, and rate-limit behavior must be exercised against the intended project using an approved test inquiry immediately before launch. Do not use real sensitive data for that test.

## Error handling and reliability

- Added branded 404 and recoverable unexpected-error UI.
- Public database failures show unavailable states instead of invented fallback content.
- Admin inquiry query failures now show an error state.
- Form network, validation, service-unavailable, throttled, and insert-failure responses remain explicit.
- Missing dynamic content and backend outage states remain distinct: a confirmed missing record returns 404; a query outage shows a temporary-unavailable state.

Some content-admin list pages still rely on RLS returning an empty array when their read query fails. They do not mutate or destroy content, but explicit read-error banners should be added in a future admin reliability pass.

## Production environment requirements

Required variables:

| Variable | Exposure | Requirement |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser-safe | Dedicated Tarispace project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe | Modern publishable key only |
| `SUPABASE_SECRET_KEY` | Server-only | Secret key; never expose to Preview/browser |
| `INQUIRY_RATE_LIMIT_SALT` | Server-only | At least 32 cryptographically random characters |
| `NEXT_PUBLIC_SITE_URL` | Public | Final canonical HTTPS origin, no trailing-path content |

Production configuration checklist:

- [ ] Confirm the intended Vercel team/project and Git repository.
- [ ] Use an isolated Supabase project for Preview, or omit privileged Preview variables.
- [ ] Confirm the hosted Auth Site URL and redirect allowlist contain only approved origins.
- [ ] Confirm public email signup is disabled in the hosted project.
- [ ] Apply migrations only after reviewing `supabase db push --linked --dry-run` against the confirmed project reference.
- [ ] Run pgTAP RLS tests and Supabase Security/Performance Advisors.
- [ ] Configure the five environment variables above without printing or committing values.
- [ ] Verify CSP and Supabase connectivity on the deployment; add only documented origins when a real integration requires them.
- [ ] Verify admin responses remain `Cache-Control: private, no-store`.
- [ ] Stage the exact production build, complete smoke/accessibility/responsive checks, then promote that artifact.
- [ ] Keep Vercel rollback available. Handle database rollback separately through a reviewed forward fix or migration plan.

## Automated verification

Passed:

- `npm run lint` — passed with 0 errors after fixes.
- `npm run typecheck` — passed.
- `npm test` — 11/11 tests passed, including inquiry validation/rate-key tests plus new rich-text, media-signature, and indexing regressions.
- `npm run build` — passed on Next.js 16.4.1; 32 static/PPR pages generated and dynamic routes compiled.
- `npm audit --omit=dev` — 0 production vulnerabilities.
- `npx 21st review src --json` — 0 errors, 0 warnings, 29 informational design-token suggestions.
- Local HTTP smoke test — major public routes returned 200; unknown and confirmed-unpublished service/solution/article URLs returned true 404 responses with the branded not-found UI; signed-out `/admin` returned 307 to `/admin/sign-in`; admin response was `no-store`; CSP was present; cross-origin inquiry POST returned 403.
- Local indexing safety — localhost pages emitted `noindex`; `robots.txt` disallowed all; sitemap was empty.

Not passed / requires follow-up:

- Full `npm audit` reports 9 high-severity development-tool findings in the `braces`/`micromatch`/`fast-glob` chain through current shadcn and Next ESLint tooling. The production dependency audit is clean, and npm offers only a breaking forced change. Track upstream updates; do not run `npm audit fix --force` without a dedicated compatibility review.
- `npm run supabase:test` was not executed because Docker is unavailable.
- Live hosted RLS/Auth/Storage verification was not executed because no live migration or data access was authorized.
- Browser visual, viewport, keyboard, screen-reader, and Lighthouse testing was not executed because no browser automation surface was available.
- Contact persistence was not executed to avoid creating a real record without approval.

## Launch blockers

- [ ] Confirm the official domain and set the final HTTPS `NEXT_PUBLIC_SITE_URL`.
- [ ] Complete qualified review and approval of privacy and terms content.
- [ ] Supply approved logo artwork and real company contact information identified in the existing operations checklist.
- [ ] Verify the intended hosted Supabase project, Auth settings, migrations, RLS tests, Storage policies, and advisors.
- [ ] Complete browser/device/accessibility QA at 320, 390, 768, 1024, 1440, and large desktop widths.
- [ ] Perform one approved end-to-end inquiry test with non-sensitive test data and verify retention/status handling.
- [ ] Approve a social-sharing image and verify previews.
- [ ] Review the development-tool audit findings when patched compatible versions become available.

## Final launch-readiness checklist

- [ ] All launch blockers above are closed and documented.
- [ ] Lint, typecheck, tests, build, pgTAP, and production dependency audit pass on the release commit.
- [ ] No draft, archived, future-dated, legal-draft, admin, API, or Preview content is indexable.
- [ ] Administrator access, expiration, sign-out, invite acceptance, and unauthorized-role behavior pass in the staged environment.
- [ ] CMS create/edit/publish/archive/delete and old-slug invalidation pass with approved test content.
- [ ] Media upload validation, signed preview, reference checks, and deletion behavior are approved.
- [ ] Inquiry success, validation, throttling, failure, privacy, and status workflow pass with approved test data.
- [ ] Security headers, canonical URLs, social metadata, sitemap, robots, Organization JSON-LD, and Article JSON-LD are verified on the final origin.
- [ ] Responsive, keyboard, screen-reader, reduced-motion, and Lighthouse checks are complete.
- [ ] A staged rollback rehearsal and responsible operator are confirmed.

## TODO: real company information

Obtain approved logo artwork, official domain, public contact channels, registered/operating address if intended for publication, legal/privacy contact, reviewed legal text, approved services/solutions/case studies, and an approved social-sharing image. Do not infer or invent these details.
