# Tarispace Corporate Website

<p align="center">
  <img src="public/images/hero-home.png" alt="Tarispace corporate website hero artwork" width="100%" />
</p>

<p align="center">
  The official corporate website and content-management workspace for<br />
  <strong>Tarispace Digital Solutions Ltd</strong>.
</p>

<p align="center">
  <a href="#getting-started">Getting started</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="docs/SECURITY.md">Security</a> ·
  <a href="docs/DEPLOYMENT.md">Deployment</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

## Overview

This repository contains the public Tarispace company website, a private administrator workspace, a secure inquiry workflow, and the Supabase database migrations that support managed corporate content.

The experience is intentionally company-led rather than personality-led. Its visual system uses Tarispace gold (`#D4AF37`), white, milk, and charcoal, with restrained motion and editorial photography. Unverified company information is left unpublished instead of being replaced with fabricated claims.

## Product status

The public site and the Phase 2 administration foundation are implemented. Before a formal public launch, Tarispace must still approve the final logo artwork, contact details, leadership information, legal copy, production domain, and published content.

Current capabilities include:

- Responsive corporate pages for company information, services, solutions, industries, insights, case studies, careers, and contact.
- Supabase-backed draft and publication workflows for services, solutions, articles, case studies, and vacancies.
- Restricted administrator authentication with database-controlled roles.
- Private inquiry management, validation, throttling, and server-only persistence.
- Private media storage with validated file types and administrator-only access.
- Search-engine metadata, Open Graph configuration, sitemap, and robots directives.
- Accessible navigation, semantic landmarks, visible focus treatment, and reduced-motion support.

## Visual direction

<table>
  <tr>
    <td width="50%"><img src="public/images/hero-company.png" alt="Tarispace company page artwork" /></td>
    <td width="50%"><img src="public/images/hero-technology.png" alt="Tarispace technology page artwork" /></td>
  </tr>
</table>

The current logo is a temporary CSS-rendered treatment. It must be replaced when the approved sculpted gold **T** artwork and exact **DIGITAL SOLUTION** lockup are supplied.

## Technology

| Layer | Implementation |
| --- | --- |
| Application | Next.js 16 App Router and React 19 |
| Language | TypeScript with strict checking |
| Styling | Tailwind CSS 4 and shadcn/ui-compatible primitives |
| Interaction | Motion and accessible client components where needed |
| Forms | React Hook Form and Zod validation |
| Backend | Supabase PostgreSQL, Auth, Storage, and Row Level Security |
| Testing | Node test runner through `tsx`, ESLint, TypeScript, and production builds |
| Hosting | Vercel |

## Architecture

```text
Browser
  ├─ Public pages ───────────────► published Supabase content
  ├─ Contact form ───────────────► validated route handler
  │                                  ├─ rate-limit RPC
  │                                  └─ private inquiry persistence
  └─ Admin workspace ────────────► Supabase Auth session
                                     ├─ server-side role verification
                                     ├─ RLS-protected content operations
                                     └─ private media storage
```

The public browser and cookie-scoped server clients use only the Supabase publishable key. Privileged credentials remain server-only. Authorization is enforced through server checks and database RLS—not hidden UI controls.

See [Architecture](docs/ARCHITECTURE.md) and [Security](docs/SECURITY.md) for implementation details.

## Project structure

```text
src/
  app/                    App Router pages, route handlers, and server actions
  components/             Public and administrator UI components
  lib/                    Auth, data, validation, security, and Supabase clients
  types/                  Generated database types
public/images/            Approved project artwork used by the website
supabase/
  migrations/             Versioned schema, RLS, storage, and CMS migrations
  tests/                  Database security tests
tests/                    Application-level validation tests
docs/                     Architecture, security, setup, deployment, and operations
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm
- A dedicated Supabase project for connected backend features
- Docker only when running Supabase locally

### Installation

```bash
git clone https://github.com/decodelover/Tarispace.com.git
cd Tarispace.com
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The administrator entry point is `/admin/sign-in`.

On macOS or Linux, replace the PowerShell copy command with:

```bash
cp .env.example .env.local
```

### Environment variables

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser-safe | Dedicated Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe | Modern Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Server-only secret | Trusted inquiry persistence and administrative server operations |
| `INQUIRY_RATE_LIMIT_SALT` | Server-only secret | HMAC salt for non-reversible request-rate keys |
| `NEXT_PUBLIC_SITE_URL` | Browser-safe | Canonical application origin |

Never commit `.env.local`, secret keys, tokens, administrator passwords, or production credentials. Public variables are still configuration and must point to the intended project.

## Supabase setup

The schema is managed through versioned migrations. Review [Supabase Setup](docs/SUPABASE_SETUP.md) before linking a project or applying changes.

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase migration list --linked
npx supabase db push --linked --dry-run
```

Apply migrations only after reviewing the dry run. Public sign-up should remain disabled; administrators are provisioned through Supabase and promoted through the `public.profiles` role field.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Database policy tests require a local Supabase stack:

```bash
npm run supabase:start
npm run supabase:test
```

## Deployment

Production deployment uses Vercel with environment variables configured in the project dashboard or CLI. Do not upload `.env.local` or expose `SUPABASE_SECRET_KEY` through a `NEXT_PUBLIC_` name.

Follow the reviewed workflow in [Deployment](docs/DEPLOYMENT.md). Operational checks and launch blockers are tracked in [Operations](docs/OPERATIONS.md).

## Content and legal review

The repository intentionally does not invent clients, testimonials, ratings, awards, case-study results, leadership biographies, or company contact details. Draft privacy and terms pages require qualified legal review before production publication.

Missing real company information is documented as a TODO in the relevant page or operations checklist.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes. Security concerns should follow the private reporting process in [.github/SECURITY.md](.github/SECURITY.md).

---

© 2026 Tarispace Digital Solutions Ltd. All company and product rights remain with their respective owners.
