SYSTEM_UNDER_REVIEW
Bundle: jobmerge, revision 0ec13a4fef6fe49709f1c086902f2c64644ff835 (plus post-hardening working-tree edits); working tree not_checked: git filter.lfs.clean and filter.lfs.process configured globally.
Run: deep, PROJECT_ROOT=., LIBRARY_ROOT=grim-prompter (revision 2a94457c7bc63ffbc4a44ea50ae645ab8cee26bf), selected prompt paths: deep/web/00-scope-and-evidence.md..05-report-and-handoff.md.
Purpose: Deep six-stage architectural threat model of the entire JobMerge codebase after security hardening, identifying remaining design-level threats, trust boundaries, and proposed treatments. Primary architecture: web (secondaries: api, browser-extension, payments-transactions).
Scope: Next.js 16.4.6 App Router, Express API server (`server.ts`), `services/resumeParser.ts` (Java `opendataloader-pdf-cli.jar` & `mammoth`), `services/adminStore.ts`, Supabase PostgreSQL + RLS migrations (`20261117`, `20261122`, `20261128`, `004`), Razorpay payment endpoints, Gemini AI integrations, `ReadmeStudio` markdown/SVG preview, Python ingestion (`services/pipeline/pipeline_runner.py`), and Chrome MV3 extension (`jobmerge-extension`). Out of scope: `.env` secret values, `node_modules/`, `.next/`, `migrations/backups/`, and static UI templates (`src/components/templates/`).

E1 — configuration observation
Locator: package.json:1-67; next.config.mjs:1-82. Next.js 16.4.6, Express 4.21.2, Clerk, Supabase, `@google/genai`, Razorpay, `pdf-parse`, `mammoth`, `compression`, `express-rate-limit`. `next.config.mjs` sets HSTS, `X-Frame-Options: SAMEORIGIN`, `Content-Security-Policy` (with `'unsafe-inline'` and `'unsafe-eval'`), `images.remotePatterns` (`https://**`), and proxies unmatched `/api/*` to Express. `NEXT_PUBLIC_GEMINI_API_KEY` is not exposed.

E2 — implementation observation
Locator: src/middleware.ts:1-115; src/utils/rateLimiter.ts:1-110. Edge/Node middleware applies in-memory sliding-window rate limiting keyed by trusted IP headers (`cf-connecting-ip` / `x-real-ip` / `x-forwarded-for` first hop) and sets security headers on all matched routes.

E3 — implementation observation
Locator: src/lib/adminAuth.ts:1-64; src/app/api/admin/login/route.ts:1-45; src/app/api/admin/portfolios/route.ts:1-330; src/App.tsx:305-315. Admin auth fails closed when `ADMIN_EMAIL` or `ADMIN_PASSWORD` is unset, signs HMAC-SHA256 tokens with `ADMIN_TOKEN_SECRET` (24h TTL), and validates with `crypto.timingSafeEqual`. `src/App.tsx` checks `sessionStorage.getItem('jobmerge_admin_token')` or Clerk `publicMetadata.role === 'admin'`.

E4 — implementation observation
Locator: src/app/api/auto-apply/early-access/route.ts:1-325; server.ts:2235-2450. Both Next.js and Express early-access endpoints require `verifyAdminRequest` for `all=true`, unfiltered `GET`, and `approve`/`reject` actions, and require Clerk session or admin auth for single-email `GET`. `POST` `request` validates email and sanitizes inputs.

E5 — implementation observation
Locator: server.ts:89-296. Express security middleware rejects cross-origin `__session` cookie mutations (`403`). `/api/create-order` enforces `AUTHORIZED_PLAN_PRICES[planTier]`; `/api/verify-payment` requires non-empty `RAZORPAY_KEY_SECRET`, validates `planTier`, verifies HMAC-SHA256 with `timingSafeEqual`, and fetches order status/amount from `razorpayInstance.orders.fetch(razorpay_order_id)`.

E6 — implementation observation
Locator: server.ts:1536-1865, 3863-3940. `/api/resumes/:id*`, `/api/resumes/user/:email`, `/api/resumes/save`, `/api/resumes/delete/:id`, `/api/user/profile`, and `/api/user/subscription-status` enforce Clerk JWT verification (`authenticateUserRequest` via `@clerk/backend`) or `verifyAdminRequest`, with email-ownership checks on user-email endpoints. `/api/config/keys` returns `410 Gone`.

E7 — implementation observation
Locator: services/resumeParser.ts:645-685; server.ts:1179-1495. PDF parsing writes uploaded base64 files to temp storage and spawns `java -Djava.awt.headless=true -jar lib/opendataloader-pdf-cli.jar <tempFilePath> --format text --to-stdout --quiet` (`spawn("java", args)`).

E8 — implementation observation
Locator: services/adminStore.ts:1-120. Local JSON governance store (`data/admin_governance.json`) maintains in-memory cache with debounced disk writes and seeds default test/admin records (`avasarama04@gmail.com`, `devender.kumar@gmail.com`) on first initialization.

E9 — implementation observation
Locator: supabase/migrations/20261117_enable_rls_policies.sql:1-168; 20261122_admin_notes_and_early_access.sql:1-104; 20261128_lockdown_rls_policies.sql:1-22; 20261128_remove_hardcoded_admin_email_rls.sql:1-60; migrations/004_tailored_resumes_and_ats_scans.sql:1-67. `20261128_*` migrations lock down `admin_notes` and `autoapply_early_access` and replace `'avasarama04@gmail.com'` in `applications`, `profiles`, and `job_posts` with `app_metadata.role = 'admin'`. `migrations/004_tailored_resumes_and_ats_scans.sql:55-67` still references `'avasarama04@gmail.com'` in `ats_scans` and `custom_job_descriptions` RLS policies.

E10 — implementation observation
Locator: src/app/api/readme-image/route.ts:1-137; src/utils/security.ts:43-61; src/utils/readmeMarkdownGenerator.ts:351-404; src/components/readme-studio/ReadmeStudio.tsx:940. `/api/readme-image` proxies `gitskins.com` SVGs with `sanitizeSvg` and sandboxed CSP; `ReadmeStudio` renders markdown via regex-based `sanitizeHtmlForPreview` and `sanitizeUrl` into `dangerouslySetInnerHTML`.

E11 — implementation observation
Locator: jobmerge-extension/manifest.json:1-99; jobmerge-extension/dashboard-sync.js:1-150; jobmerge-extension/popup.js:1-100. Extension `dashboard-sync.js` is restricted to `jobmerge.ai`, `*.jobmerge.ai`, `localhost`, and `127.0.0.1` and syncs profile/token state from `#jobmerge-sync-auth` and `localStorage` into `chrome.storage.local`. Portal crawlers run on 8 job boards.

G1 — Unknown: Unread Express routes in `server.ts` (`/api/auto-apply/start`, `/api/auto-apply/solve`, `/api/auto-apply/tailor-for-job`, `/api/auto-apply/sync`, `/api/ai/*`, `/api/synthesize-resume`, `/api/generate-cover-letter`) were not inspected line-by-line for auth and prompt-injection guards.
G2 — Unknown: Whether `supabase/migrations/20261128_lockdown_rls_policies.sql` and `20261128_remove_hardcoded_admin_email_rls.sql` have been applied to the live Supabase instance, and what RLS policies exist on `resumes` / `resume_versions`.
G3 — Unknown: Contents of `jobmerge-extension/*-crawler.js` and `corner-hud.js` (DOM injection/XSS handling on third-party job boards).
G4 — Unknown: Contents of `lib/opendataloader-pdf-cli.jar` (binary JAR) and whether it runs in an isolated/sandboxed container or shares the Express host filesystem/network.
G5 — Unknown: Contents of `src/app/api/admin/cleanup-demo/route.ts`, `user/status/route.ts`, `user/reset-usage/route.ts`, `user/[email]/details/route.ts`, and `notes/[id]/route.ts`.

Inspection coverage: Bounded discovery across Next.js config/middleware/API routes, Express `server.ts` core/auth/resume/payment/early-access routes, `services/resumeParser.ts`, `services/adminStore.ts`, Supabase migrations (`20261117`, `20261122`, `20261128`, `004`), `jobmerge-extension/manifest.json` + partial `background.js`/`dashboard-sync.js`/`popup.js`, and `services/pipeline/pipeline_runner.py`.
Files inspected: See `SYSTEM_UNDER_REVIEW.md` locators `E1`–`E11`.
Files or areas not inspected: `.env`, `node_modules/`, `.next/`, `migrations/backups/`, `src/components/templates/`, unread `server.ts` AI/auto-apply routes (`G1`), `lib/opendataloader-pdf-cli.jar` (`G4`), extension crawler JS files (`G3`), secondary admin routes (`G5`).
Unmapped trust boundaries: Express AI/auto-apply routes <-> Gemini API (`G1`); `opendataloader-pdf-cli.jar` JVM process <-> host OS/filesystem (`G4`); extension crawlers <-> third-party job portal DOMs (`G3`).
Redactions: none found after inspection.
