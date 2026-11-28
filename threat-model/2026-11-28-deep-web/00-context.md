# Stage 00: Web Scope and Evidence — JobMerge

**Disclaimer:** Stage 00 (`TM_CONTEXT`, `analysis_depth: deep`) establishes scope, evidence, and open gaps only. No system reconstruction, threat analysis, or verification has occurred yet.

## Inspection coverage
- **Inspected scope:** `SYSTEM_UNDER_REVIEW.md` at revision `0ec13a4fef6fe49709f1c086902f2c64644ff835` (including post-hardening working-tree edits).
- **Omissions:** `.env`, `lib/opendataloader-pdf-cli.jar` (`G4`), unread `server.ts` AI/auto-apply routes (`G1`), live Supabase RLS state (`G2`), extension crawler scripts (`G3`), secondary admin routes (`G5`), and `git status` (`not_checked` due to global `filter.lfs` config).

## Scope & Evidence Summary
- **Primary Architecture:** `web` (bounded secondaries: `api`, `browser-extension`, `payments-transactions`).
- **Evidence Recorded:** `E1`–`E11` covering Next.js config/CSP, rate-limiting middleware, fail-closed admin auth, early-access auth, Razorpay server-side order fetch + CSRF check, Clerk JWT enforcement on resume/profile routes, JVM PDF parsing, local JSON governance store, Supabase RLS migrations, SVG/markdown preview sanitization, and Chrome MV3 extension origin lockdown.
