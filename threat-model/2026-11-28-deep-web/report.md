# Deep Web Threat Model Report — JobMerge

**Disclaimer:** This is a six-stage `deep` threat model (`analysis_depth: deep`, `REVIEW_SCOPE: security`, `METHODS: []`, `PRIVACY_PROFILES: []`) based on bounded source inspection. It does not certify security, compliance, or production readiness. All risks remain `unrated` (no rubric supplied), all treatments remain `proposed`, and all verification plans remain `not_run`.

## Inspection coverage
- **Inspected scope:** `00-context.json` through `04-treatment-plan.json` derived from `SYSTEM_UNDER_REVIEW.md` at revision `0ec13a4fef6fe49709f1c086902f2c64644ff835` (including post-hardening edits).
- **Consequential omissions:** `.env`, `lib/opendataloader-pdf-cli.jar` (`G4`), unread AI/auto-apply Express routes (`G1`), live Supabase RLS deployment (`G2`), extension crawler scripts (`G3`), secondary admin routes (`G5`), and `git status` (`not_checked` due to global `filter.lfs` config).

## Grounded Threats & Protective Counterevidence
1. **`T-001` (Design Hypothesis — `api`, `web`):** Unbounded Java PDF subprocess (`opendataloader-pdf-cli.jar`) on uploaded PDFs (`E7`, `G4`). *Counterevidence:* 10MB upload cap on `/api/resumes`; however, compressed PDFs can expand beyond 10MB in JVM heap without observed `-Xmx`/timeout caps.
2. **`T-002` (Evidenced Weakness — `web`, `api`):** Missing per-`resumeId` owner binding on `/api/resumes/:id`, `/raw`, `PUT`, and `/reprocess` (`E6`). *Counterevidence:* Unauthenticated callers are blocked (`401`), and random IDs resist brute force, but any leaked ID is accessible to any signed-in user.
3. **`T-003` (Evidenced Weakness — `web`, `api`):** Unauthenticated overwrite by email on `POST /api/auto-apply/early-access` (`action: request`) (`E4`). *Counterevidence:* Rate limiting slows flooding and `approve`/`reject` are admin-gated, but pending records can be overwritten for a known email.
4. **`T-004` (Design Hypothesis — `web`, `api`):** Migration `004` (`ats_scans`, `custom_job_descriptions`) retains a hardcoded admin email, and live deployment of `20261128` RLS migrations is unverified (`E9`, `G2`).
5. **`T-005` (Design Hypothesis — `web`):** Regex-based HTML sanitization in `ReadmeStudio` under permissive CSP (`'unsafe-inline'`, `'unsafe-eval'`) (`E1`, `E10`). *Counterevidence:* Self-preview context limits cross-user impact unless shared markdown is loaded.

## Action Register

| ID | Type | Linked Threat / Gap | Status | Proposed Action / Next Evidence | Owner / Date |
| --- | --- | --- | --- | --- | --- |
| `TR-001` / `V-001` | Treatment / Verification | `T-001` / `G4` | `proposed` / `not_run` | Bound JVM heap/timeout or isolate PDF parsing; test crafted high-expansion PDF. | `unknown` |
| `TR-002` / `V-002` | Treatment / Verification | `T-002` | `proposed` / `not_run` | Store `userId`/`email` with extraction jobs and enforce owner check on `/api/resumes/:id*`. | `unknown` |
| `TR-003` / `V-003` | Treatment / Verification | `T-003` | `proposed` / `not_run` | Require Clerk session or reject duplicate email overwrites on `POST` early-access. | `unknown` |
| `TR-004` / `V-004` | Treatment / Verification | `T-004` / `G2` | `proposed` / `not_run` | Apply `20261128` RLS migrations to Supabase and update migration `004` policies. | `unknown` |
| `TR-005` / `V-005` | Treatment / Verification | `T-005` | `proposed` / `not_run` | Upgrade `ReadmeStudio` sanitizer to DOMPurify / sandboxed iframe and tighten CSP. | `unknown` |
| `G1`, `G3`, `G5` | Open Gaps | Unread routes/scripts | `open` | Inspect unread AI/auto-apply Express routes, extension crawlers, and secondary admin routes. | `unknown` |
