# Contributing to the Tarispace Website

Thank you for helping maintain the official website of Tarispace Digital Solutions Ltd. Changes must preserve the site's corporate identity, security model, accessibility, and commitment to verifiable content.

## Before you begin

1. Read `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, and `docs/SECURITY.md`.
2. Create a focused branch from the current default branch.
3. Never commit credentials, `.env.local`, customer information, inquiry data, or administrator details.
4. Confirm that new public statements are approved company information. Do not invent evidence, clients, results, biographies, or contact details.

## Development workflow

```bash
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Use the environment values for an approved development Supabase project. Do not point routine development work at production unless the task explicitly requires it.

## Implementation standards

- Prefer React Server Components; use client components only for necessary interaction.
- Validate untrusted input with Zod on the server, including server actions and route handlers.
- Enforce authentication and authorization on the server and through database RLS.
- Preserve keyboard access, meaningful focus states, semantic landmarks, labels, and reduced-motion behavior.
- Keep the visual system light, using gold, white, milk, and charcoal. Avoid generic blue SaaS styling and dark page backgrounds.
- Add dependencies only when the existing stack cannot reasonably solve the problem.
- Update documentation when configuration, security, content workflows, or operating procedures change.

## Required checks

Run the complete application suite before opening a pull request:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

When database policies or migrations change, also run:

```bash
npm run supabase:start
npm run supabase:test
```

Report exact failures rather than describing checks as successful when they were skipped.

## Database changes

- Create migrations through the Supabase CLI; do not edit a deployed database without a versioned migration.
- Review all grants, RLS policies, functions, triggers, and storage policies.
- Never authorize from user-editable metadata.
- Regenerate `src/types/database.types.ts` after schema changes.
- Test migrations against a local stack or disposable branch before production.

## Pull requests

A useful pull request includes:

- A concise description of the user-visible outcome.
- The routes and systems affected.
- Screenshots for meaningful interface changes.
- Exact lint, typecheck, test, build, and database-test results.
- Any new environment variables, migrations, content approvals, or operational steps.
- A rollback note for changes that affect authentication, data, or deployment.

Keep changes cohesive. Separate unrelated refactors from product work.
