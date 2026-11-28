# Deep Web Threat Model Report (Post-Hardening) — JobMerge

**Disclaimer:** Six-stage `deep` threat model (`analysis_depth: deep`, `REVIEW_SCOPE: security`, `METHODS: []`, `PRIVACY_PROFILES: []`) in `threat-model/2026-11-28-deep-web-2/`. Does not certify security, compliance, or production readiness. Risks are `unrated`; treatments are `proposed`; verifications `V-001`–`V-004` are `not_run`.

## Inspection coverage
- **Inspected scope:** `00-context.json`–`04-treatment-plan.json` from `SYSTEM_UNDER_REVIEW.md` (`E1`–`E12`, including post-hardening fixes and `npm test` / `securityHardening.test.ts` results).
- **Consequential omissions:** `.env`, `lib/opendataloader-pdf-cli.jar` (`G4`), unread AI/auto-apply Express routes (`G1`), live Supabase RLS deployment (`G2`), extension crawlers (`G3`), secondary admin routes (`G5`), and `git status` (`not_checked`).

## Verified Controls (`C-001`–`C-003`)
- `C-001`: Fail-closed HMAC-SHA256 admin auth, Clerk JWT + `checkResumeOwnership` on `/api/resumes/*` & `/api/user/*`, `409` duplicate-email overwrite guard on early-access, cookie CSRF check, and Razorpay `orders.fetch` verification (`tested`).
- `C-002`: Allowlist HTML sanitizer (`sanitizeHtmlForPreview`) and CSP without `'unsafe-eval'` (`tested`).
- `C-003`: JVM heap (`-Xmx256m`), `ExitOnOutOfMemoryError`, `15000ms` `SIGKILL` timeout, and `10MB` stdout cap (`implemented`).

## Remaining Grounded Threats
1. **`T-001` (Evidenced Weakness — `web`, `api`):** Unauthenticated Gemini AI quota & prompt-injection surface on `/api/optimize-resume-for-jd` (`E8`, `G1`).
2. **`T-002` (Design Hypothesis — `api`):** Unverified OS/container isolation of `opendataloader-pdf-cli.jar` JVM subprocess (`E7`, `G4`).
3. **`T-003` (Design Hypothesis — `web`, `api`):** Unverified live deployment of `20261128` Supabase RLS migrations (`E9`, `G2`).
4. **`T-004` (Design Hypothesis — `web`, `api`):** In-memory rate-limiting store resets across serverless cold starts/instances (`E2`).

## Action Register

| ID | Type | Linked Threat / Gap | Status | Proposed Action / Next Evidence | Owner / Date |
| --- | --- | --- | --- | --- | --- |
| `TR-001` / `V-001` | Treatment / Verification | `T-001` / `G1` | `proposed` / `not_run` | Require Clerk JWT auth & per-user quota on AI endpoints; test unauth `401`. | `unknown` |
| `TR-002` / `V-002` | Treatment / Verification | `T-002` / `G4` | `proposed` / `not_run` | Run JVM PDF parser in isolated container/worker; verify runtime sandbox. | `unknown` |
| `TR-003` / `V-003` | Treatment / Verification | `T-003` / `G2` | `proposed` / `not_run` | Apply `20261128` RLS migrations to live Supabase; test anon-key queries. | `unknown` |
| `TR-004` / `V-004` | Treatment / Verification | `T-004` | `proposed` / `not_run` | Back rate limiter with Redis/Upstash or WAF edge; test multi-instance `429`. | `unknown` |
| `G3`, `G5` | Open Gaps | Unread crawlers/admin | `open` | Inspect remaining extension crawlers and secondary admin routes. | `unknown` |
