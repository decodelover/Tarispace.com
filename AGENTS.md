# AGENTS.md — Tarispace website

You are working on the official corporate site of **Tarispace Digital Solutions Ltd**, a Nigerian technology company.

## Non-negotiable product identity
- Build a COMPANY website, NOT a founder portfolio, freelancer page, resume or personal landing page.
- Public brand is "Tarispace"; legal identity is "Tarispace Digital Solutions Ltd".
- Logo concept: a custom sculpted gold letter **T** which stands for Tarispace, with the exact inscription **DIGITAL SOLUTION** directly below in the logo lockup. Do not place "TARISPACE" in that lockup. The full company name is appropriate in legal/footer/about contexts.
- Gold #D4AF37, white #FFFFFF and milk #F8F6F0 dominate; #1A1A1A is for readable text and restrained details.
- No dark backgrounds or blue-accent default SaaS templates.
- No false client names, testimonials, ratings, awards, milestones, case study results or leadership biographies.

## Stack and standards
- Next.js App Router + TypeScript strict.
- Tailwind CSS + shadcn/ui; Motion only when it improves UX.
- Prefer React Server Components; client components only for necessary interactions.
- Supabase PostgreSQL/Auth/Storage when backend is required; current server-side cookie auth patterns.
- Zod validation for untrusted data, including all server actions and route handlers.
- React Hook Form on validated client forms.
- Use environment variables; never commit API keys, tokens or secrets.
- Enforce authorization server-side and RLS in database; hidden UI is not security.
- Never expose service-role keys or privileged credentials to the browser.
- Avoid unnecessary dependencies and premature microservices.

## Work method
1. Inspect repository and existing files before changes.
2. Make a brief implementation plan with files to edit and expected behavior.
3. Implement one cohesive phase at a time.
4. Run available lint, typecheck, tests and production build; report exact results and failures.
5. Preserve any user-provided artwork, content, names, and color requirements.
6. Use understandable component names and clear project structure.
7. Explain assumptions and leave a concise TODO for missing *real company information*.
8. Do not deploy, migrate live data or commit secrets without explicit approval.

## Accessibility / performance / SEO
- Responsive at 320px and above; accessible mobile nav, keyboard and focus states.
- Semantic landmarks, proper heading levels, meaningful labels, alt text, reduced-motion respect.
- Avoid excessive animation, heavy hero video and generic stock photos.
- Per-page metadata, canonical URLs after domain confirmed, Open Graph, sitemap and robots configuration.
- Prefer optimized images and fonts; keep Lighthouse targets high without inventing test scores.

## Done means
A feature is complete only when interactions work, states/errors are handled, content isn't misleading, and relevant checks pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
