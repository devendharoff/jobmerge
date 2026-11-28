# Architecture Selection — JobMerge

**Disclaimer:** This is an architecture selection output only (`analysis_depth: quick`); it does not enumerate threats, treatments, or verification, and does not certify security or production readiness.

## Inspection coverage
- **Inspected scope:** `SYSTEM_UNDER_REVIEW.md` (derived from bounded reads of `package.json`, `next.config.mjs`, `src/middleware.ts`, `src/lib/adminAuth.ts`, `src/app/api/*`, partial `server.ts`, Supabase migrations, `jobmerge-extension/manifest.json`, and partial `background.js`/`dashboard-sync.js` at commit `0ec13a4fef6fe49709f1c086902f2c64644ff835`).
- **Omissions:** `.env`, `node_modules/`, `.next/`, `migrations/backups/`, unread `server.ts` routes, extension portal crawlers, and `git status` (`not_checked` due to global `filter.lfs` config).

## Recommended Architecture
- **Primary:** `web` (`C:/Users/deven/grim-prompter/quick/web.md`, prompt body read in full). Next.js App Router + Express browser-facing request authority, session/admin boundaries, rendered markdown/SVG content, and proxy/cache flows dominate the system.
- **Bounded Secondaries:** `api`, `browser-extension`, `payments-transactions` (listed in `quick/`, bodies not read in this selection pass).
