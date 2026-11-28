# Threat Model Change Review — JobMerge Hardening (`T-001`–`T-005`)

**Disclaimer:** This is a Grim Prompter `change` review (`analysis_depth: deep`) against baseline `jobmerge-deep-tm` revision `6` (`05-report.json`).

## Inspection coverage
- **Inspected scope:** Post-hardening edits in `services/resumeParser.ts`, `services/deterministicDb.ts`, `server.ts`, `src/app/api/auto-apply/early-access/route.ts`, `migrations/004_tailored_resumes_and_ats_scans.sql`, `supabase/migrations/20261128_remove_hardcoded_admin_email_rls.sql`, `next.config.mjs`, `src/utils/security.ts`, and test output in `tests/securityHardening.test.ts` (`E12`).
- **Omissions:** `.env`, `lib/opendataloader-pdf-cli.jar` (`G4`), unread AI/auto-apply Express routes (`G1`), live Supabase RLS state (`G2`), extension crawlers (`G3`), and `git status` (`not_checked` due to global `filter.lfs` config).

## Threat Disposition Summary
- **`T-005` (`resolved`, `V-005: passed`):** Upgraded `sanitizeHtmlForPreview` to a strict tag/attribute allowlist, removed `'unsafe-eval'` from `next.config.mjs` CSP, and verified with `tests/securityHardening.test.ts` (`E12`).
- **`T-002` (`open`, `low` confidence):** Implemented `checkResumeOwnership` + `getDeterministicResumeOwner` and required auth on `POST /api/resumes` (`401` verified); synthetic cross-owner `403` test (`V-002`) remains `not_run`.
- **`T-003` (`open`, `low` confidence):** Added `409 Conflict` guard against unauthenticated duplicate-email overwrites on `POST /api/auto-apply/early-access`; live `409` test (`V-003`) remains `not_run`.
- **`T-004` (`open`, `medium` confidence):** Removed hardcoded admin email from `migrations/004` and updated `20261128_remove_hardcoded_admin_email_rls.sql`; live Supabase deployment (`G2`, `V-004`) remains `not_run`.
- **`T-001` (`open`, `low` confidence):** Added `-Xmx256m`, `-XX:+ExitOnOutOfMemoryError`, `15000ms` SIGKILL timeout, and `10MB` stdout cap (`C-004`); container isolation (`G4`, `V-001`) remains `not_run`.
