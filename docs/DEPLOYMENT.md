# Deployment Guide

This guide covers a reviewed production deployment of the Tarispace website to Vercel.

## Preconditions

- The intended GitHub repository and default branch are confirmed.
- The intended Vercel account, team, and project are confirmed.
- The Supabase migrations have been applied to the dedicated Tarispace project.
- Public sign-up is disabled and the administrator role has been verified.
- All required environment variables are available without copying secrets into source control.
- `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass.

## Required Vercel environment variables

Configure these for **Production**. Use separate values for Preview where possible so preview deployments do not mutate production data.

| Name | Vercel type | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Config | Public project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Config | Browser-safe publishable key |
| `SUPABASE_SECRET_KEY` | Secret | Server-only; never expose publicly |
| `INQUIRY_RATE_LIMIT_SALT` | Secret | At least 32 cryptographically random characters |
| `NEXT_PUBLIC_SITE_URL` | Config | Final HTTPS production origin |

Do not commit `.env.local`. Do not prefix privileged values with `NEXT_PUBLIC_`.

## Link and verify the Vercel target

```bash
vercel login
vercel link
vercel project inspect --non-interactive
vercel env ls production
```

Confirm the returned owner and project before any deployment.

## Recommended release workflow

Create a production build without assigning the production domain, verify that exact build, then promote it:

```bash
vercel deploy --prod --skip-domain
vercel inspect YOUR_STAGED_URL --wait
vercel curl / --deployment YOUR_STAGED_URL
vercel curl /admin/sign-in --deployment YOUR_STAGED_URL
vercel promote YOUR_STAGED_URL
```

This keeps verification and production promotion tied to the same build artifact.

## Post-deployment checks

Verify:

1. `/`, `/about`, `/services`, `/solutions`, `/industries`, `/insights`, `/case-studies`, `/careers`, and `/contact` return successfully.
2. `/admin/sign-in` is reachable and excluded from indexing.
3. A valid administrator reaches `/admin`; a signed-out visitor does not.
4. Published content reads from the intended Supabase project.
5. The inquiry form stores a test message only when the production workflow has been approved.
6. `sitemap.xml` and `robots.txt` use the correct production origin.
7. Vercel runtime logs contain no new errors.
8. Supabase Auth redirect URLs contain only approved origins.

## Rollback

If production verification fails:

```bash
vercel rollback
```

Database migrations require a separately reviewed forward fix or rollback plan. Never assume a Vercel rollback reverses database changes.

## Domain and launch

Do not assign an official custom domain until ownership, canonical URL, legal pages, contact information, and launch content are approved. After the domain is connected, update `NEXT_PUBLIC_SITE_URL`, redeploy, and verify canonical metadata, sitemap output, Auth redirect URLs, and inquiry origin checks.
