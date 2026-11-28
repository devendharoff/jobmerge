SYSTEM_UNDER_REVIEW
Bundle: jobmerge, revision 0ec13a4fef6fe49709f1c086902f2c64644ff835 (plus post-hardening working-tree edits); working tree not_checked: git filter.lfs.clean and filter.lfs.process configured globally.
Run: deep, PROJECT_ROOT=., LIBRARY_ROOT=grim-prompter (revision 2a94457c7bc63ffbc4a44ea50ae645ab8cee26bf), RUN_DIR=threat-model/2026-11-28-deep-web-2, selected prompt paths: deep/web/00-scope-and-evidence.md..05-report-and-handoff.md.
Purpose: Refreshed six-stage deep web threat model of JobMerge reflecting all security remediations (`T-001`–`T-005`) and extended inspection of AI optimization and Chrome extension crawler modules. Primary architecture: web (secondaries: api, browser-extension, payments-transactions).
Scope: Next.js 16.4.6 App Router, Express API server (`server.ts`), `services/resumeParser.ts`, `services/deterministicDb.ts`, `services/adminStore.ts`, Supabase PostgreSQL + RLS migrations (`20261117`, `20261122`, `20261128`, `004`), Razorpay payment endpoints, Gemini AI integrations (`/api/optimize-resume-for-jd`), `ReadmeStudio` preview, Python ingestion (`services/pipeline/pipeline_runner.py`), and Chrome MV3 extension (`jobmerge-extension`). Out of scope: `.env` secret values, `node_modules/`, `.next/`, `migrations/backups/`, and static UI templates (`src/components/templates/`).

E1 — configuration observation
Locator: package.json:1-67; next.config.mjs:1-82. Next.js 16.4.6, Express 4.21.2, Clerk, Supabase, `@google/genai`, Razorpay, `pdf-parse`, `mammoth`, `compression`, `express-rate-limit`. `next.config.mjs` sets HSTS, `X-Frame-Options: SAMEORIGIN`, `Content-Security-Policy` (without `'unsafe-eval'`), `images.remotePatterns` (`https://**`), and proxies unmatched `/api/*` to Express. `NEXT_PUBLIC_GEMINI_API_KEY` is not exposed.

E2 — implementation observation
Locator: src/middleware.ts:1-115; src/utils/rateLimiter.ts:1-110. Edge/Node middleware applies in-memory sliding-window rate limiting keyed by trusted IP headers and sets security headers on all matched routes.

E3 — implementation observation
Locator: src/lib/adminAuth.ts:1-64; src/app/api/admin/login/route.ts:1-45; src/app/api/admin/portfolios/route.ts:1-330; src/App.tsx:305-315. Admin auth fails closed when `ADMIN_EMAIL` or `ADMIN_PASSWORD` is unset, signs HMAC-SHA256 tokens with `ADMIN_TOKEN_SECRET` (24h TTL), and validates with `crypto.timingSafeEqual`. `src/App.tsx` checks `sessionStorage.getItem('jobmerge_admin_token')` or Clerk `publicMetadata.role === 'admin'`.

E4 — implementation observation
Locator: src/app/api/auto-apply/early-access/route.ts:1-335; server.ts:2235-2530. Both Next.js and Express early-access endpoints enforce admin/session auth on `all=true`, single-email `GET`, and `approve`/`reject`, and return `409 Conflict` if an unauthenticated caller submits an existing email.

E5 — implementation observation
Locator: server.ts:89-296. Express rejects cross-origin `__session` cookie mutations (`403`). `/api/create-order` enforces `AUTHORIZED_PLAN_PRICES[planTier]`; `/api/verify-payment` requires non-empty `RAZORPAY_KEY_SECRET`, validates `planTier`, verifies HMAC-SHA256 with `timingSafeEqual`, and verifies order status/amount via `razorpayInstance.orders.fetch`.

E6 — implementation observation
Locator: server.ts:1495-1865, 3863-3940; services/deterministicDb.ts:6-80. `POST /api/resumes`, `/api/resumes/:id*`, `/api/resumes/user/:email`, `/api/resumes/save`, `/api/resumes/delete/:id`, `/api/user/profile`, and `/api/user/subscription-status` enforce Clerk JWT (`authenticateUserRequest`) or `verifyAdminRequest`, plus `checkResumeOwnership` (`403` on mismatch). `/api/config/keys` returns `410 Gone`.

E7 — implementation observation
Locator: services/resumeParser.ts:645-705. PDF parser spawns `java -Xmx256m -XX:+ExitOnOutOfMemoryError -Djava.awt.headless=true -jar lib/opendataloader-pdf-cli.jar` with a `15000ms` `SIGKILL` timeout and `10MB` stdout cap.

E8 — implementation observation
Locator: server.ts:2085-2135. `/api/optimize-resume-for-jd` sends user-supplied `jobDescription` and `resumeData` to Gemini with `systemInstruction` and filters output skills against the original skill set.

E9 — implementation observation
Locator: migrations/004_tailored_resumes_and_ats_scans.sql:55-67; supabase/migrations/20261128_lockdown_rls_policies.sql:1-22; 20261128_remove_hardcoded_admin_email_rls.sql:1-95. All RLS migrations replace `'avasarama04@gmail.com'` with `app_metadata.role = 'admin'` / `service_role` and drop permissive `anon`/`authenticated` policies on `admin_notes` and `autoapply_early_access`.

E10 — implementation observation
Locator: src/app/api/readme-image/route.ts:1-137; src/utils/security.ts:42-95; src/utils/readmeMarkdownGenerator.ts:351-404; src/components/readme-studio/ReadmeStudio.tsx:940. `/api/readme-image` proxies `gitskins.com` SVGs with `sanitizeSvg` and sandboxed CSP; `ReadmeStudio` renders markdown via allowlist-based `sanitizeHtmlForPreview` and `sanitizeUrl`.

E11 — implementation observation
Locator: jobmerge-extension/manifest.json:1-99; dashboard-sync.js:1-150; linkedin-crawler.js:1-100. Chrome MV3 extension restricts `dashboard-sync.js` to `jobmerge.ai`, `*.jobmerge.ai`, `localhost`, and `127.0.0.1`; `linkedin-crawler.js` interacts with LinkedIn DOM and `chrome.storage.local`.

E12 — test_result observation
Locator: tests/securityRateLimiting.test.ts:1-463; tests/securityHardening.test.ts:1-240. Executed `npm test` (9/9 suites) and `npx tsx tests/securityHardening.test.ts` (7/7 suites) with exit code `0`.

G1 — Unknown: Remaining unread AI/auto-apply Express routes (`/api/auto-apply/solve`, `/api/auto-apply/tailor-for-job`, `/api/auto-apply/sync`, `/api/ai/live-token`).
G2 — Unknown: Live Supabase deployment status of `20261128_*` RLS migrations and `resumes`/`resume_versions` RLS policies.
G3 — Unknown: Remaining lines of `linkedin-crawler.js` (101-1865) and other portal crawlers (`indeed-crawler.js`, `corner-hud.js`).
G4 — Unknown: Binary internals of `lib/opendataloader-pdf-cli.jar` and host container isolation.
G5 — Unknown: Secondary Next.js admin routes (`cleanup-demo`, `user/status`, `user/reset-usage`, `user/[email]/details`, `notes/[id]`).

Inspection coverage: Refreshed bounded discovery across Next.js config/middleware/API routes, Express `server.ts`, `services/resumeParser.ts`, `services/deterministicDb.ts`, `services/adminStore.ts`, Supabase migrations, `jobmerge-extension`, and automated security test suites (`E1`–`E12`).
Files or areas not inspected: `.env`, `node_modules/`, `.next/`, `migrations/backups/`, `src/components/templates/`, `G1`–`G5`.
Redactions: none found after inspection.
