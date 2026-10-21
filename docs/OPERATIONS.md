# Operations and Launch Checklist

## Application health

- [ ] Lint, typecheck, application tests, and production build pass on the release commit.
- [ ] Vercel deployment reaches `READY` and the public route smoke test passes.
- [ ] Vercel runtime error logs are clean after verification traffic.
- [ ] The operating system and CI clocks use automatic time synchronization; Supabase Auth tokens depend on accurate time.

## Supabase

- [ ] The deployment points to the dedicated Tarispace project.
- [ ] Migration history matches the repository.
- [ ] Security and Performance Advisors have been reviewed.
- [ ] Public email sign-up is disabled.
- [ ] Production redirect URLs and Site URL are restricted to approved origins.
- [ ] At least one administrator is verified in `public.profiles`.
- [ ] RLS and storage policy tests pass against an appropriate test environment.
- [ ] Secret-key rotation and administrator offboarding procedures are documented internally.

## Content approval

- [ ] Approved sculpted gold `T` logo artwork is supplied with the exact `DIGITAL SOLUTION` inscription.
- [ ] Official contact email, phone number, address, and service hours are confirmed.
- [ ] Leadership names, roles, biographies, and photography are approved.
- [ ] Services, solutions, articles, vacancies, and case studies are verified before publication.
- [ ] No client, testimonial, award, metric, or result appears without evidence and approval.

## Legal and privacy

- [ ] Privacy notice receives qualified legal and operational review.
- [ ] Terms receive qualified legal review.
- [ ] Inquiry purposes, lawful basis, retention, deletion, access, and response procedures are approved.
- [ ] Approved privacy and legal contact channels are published.
- [ ] Analytics, cookies, processors, and cross-border data handling are documented before activation.

## Domain and SEO

- [ ] The official domain is confirmed and connected.
- [ ] `NEXT_PUBLIC_SITE_URL` uses the final HTTPS origin.
- [ ] Canonical metadata, Open Graph previews, sitemap, and robots output are verified.
- [ ] Draft legal pages remain excluded from indexing until approval.

## Incident response

For a suspected security incident:

1. Preserve relevant logs and deployment identifiers without copying sensitive payloads into tickets.
2. Restrict or revoke affected credentials and sessions.
3. Roll back the application deployment when the application release is implicated.
4. Use a reviewed forward migration when database state is involved.
5. Document the scope, timeline, resolution, and follow-up controls through the company's approved private process.
