SYSTEM_UNDER_REVIEW
Bundle: jobmerge, revision 0ec13a4fef6fe49709f1c086902f2c64644ff835; working tree not_checked: git filter.lfs.clean and filter.lfs.process configured globally.
Run: quick, PROJECT_ROOT=., LIBRARY_ROOT=grim-prompter (revision 2a94457c7bc63ffbc4a44ea50ae645ab8cee26bf), selected prompt paths: helpers/architecture-selector.md, quick/web.md.
Purpose: Identify design-level security concerns, trust boundaries, threats, and proposed architectural treatments for JobMerge after initial security hardening. Primary architecture: pending selection (candidate: web).
Scope: Next.js frontend and App Router API routes, Express backend (`server.ts`), Supabase PostgreSQL + RLS policies, Clerk/Admin authentication, Razorpay payment endpoints, Gemini AI integrations, GitSkins/GitHub README proxy, Python ingestion pipeline, and Chrome MV3 extension (`jobmerge-extension`). Out of scope: `.env` secret values, `node_modules/`, `.next/`, `migrations/backups/`, static portfolio marketing templates (`src/components/templates/`), and live runtime execution.

E1 — configuration observation
Locator: package.json:1-67. Next.js 16.4.6 (`next`), Express 4.21.2 (`express`), Clerk (`@clerk/nextjs`, `@clerk/clerk-react`), Supabase (`@supabase/supabase-js`), Google GenAI (`@google/genai`), Razorpay (`razorpay`), `pdf-parse`, `mammoth`, `compression`, `express-rate-limit`.

E2 — configuration observation
Locator: next.config.mjs:1-82. Configures `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`; sets security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `X-XSS-Protection`, `Content-Security-Policy` with `'unsafe-inline'` and `'unsafe-eval'`); sets `images.remotePatterns` to `https://**`; rewrites unmatched `/api/:path*` to `http://127.0.0.1:${backendPort}/api/:path*`. `typescript.ignoreBuildErrors: true` is enabled.

E3 — implementation observation
Locator: src/middleware.ts:1-115. Applies in-memory sliding-window rate limiting (`src/utils/rateLimiter.ts`) keyed by `cf-connecting-ip` / `x-real-ip` / `x-forwarded-for` first hop on `/api/*` (skipping `/api/health`, `/api/ping`, `/api/readme-image`), and sets security headers on responses.

E4 — implementation observation
Locator: src/lib/adminAuth.ts:1-64. Admin authentication requires `ADMIN_EMAIL` and `ADMIN_PASSWORD` env vars (failing closed if unset), signs HMAC-SHA256 base64 tokens with `ADMIN_TOKEN_SECRET` (or derived SHA-256 of password), enforces 24-hour TTL, and validates with `crypto.timingSafeEqual`.

E5 — implementation observation
Locator: src/app/api/admin/login/route.ts:1-45; src/app/api/admin/portfolios/route.ts:1-330; src/app/api/admin/users/route.ts:1-66; src/app/api/admin/user/plan/route.ts:1-44; src/app/api/admin/notes/route.ts:1-114. Next.js admin API routes validate requests via `verifyAdminRequest(req)` and interact with Supabase (`profiles`, `admin_notes`, `portfolio_templates`) using `SUPABASE_SERVICE_ROLE_KEY` (falling back to `SUPABASE_ANON_KEY`) plus local JSON/in-memory stores (`data/portfolio_templates.json`, `services/adminStore.ts`).

E6 — implementation observation
Locator: src/app/api/auto-apply/early-access/route.ts:1-316. `GET` with `all=true` or no `email` and `POST` `approve`/`reject` require `verifyAdminRequest(req)`. `GET` with `email` queries `data/autoapply_early_access.json` and Supabase `profiles` without requiring a user session. `POST` `request` accepts public submissions with `isValidEmail` and `sanitizeInput`.

E7 — implementation observation
Locator: src/app/api/readme-image/route.ts:1-137. Server-side SVG proxy enforcing `https:`, `ALLOWED_TARGET_HOSTS` (`www.gitskins.com`, `gitskins.com`), path prefixes (`/api/section/`, `/api/readme-reference/`), port `443`, regex SVG sanitization (`sanitizeSvg`), and response `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox`.

E8 — implementation observation
Locator: src/app/api/readme-profile/route.ts:1-193. Rate-limited endpoint (keyed by Clerk `userId` if authenticated, else `x-forwarded-for`) fetching profile/repo data from `gitskins.com` and `api.github.com` for validated GitHub usernames.

E9 — implementation observation
Locator: server.ts:63-166. Express server initializes Supabase (`SUPABASE_SERVICE_ROLE_KEY` fallback to `VITE_SUPABASE_ANON_KEY`), Razorpay (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`), compression, security headers, and `express-rate-limit` (`apiLimiter`, `authLimiter`, `aiSolverLimiter`, `paymentLimiter`) with `50mb` JSON/urlencoded body limit. `apiLimiter` keys on `req.headers.authorization`, `req.query.email` / `req.body.email`, or `req.ip`.

E10 — implementation observation
Locator: server.ts:181-277. Razorpay payment endpoints: `/api/create-order` validates `planTier` against `AUTHORIZED_PLAN_PRICES` and enforces exact amount match; `/api/verify-payment` requires non-empty `razorpayKeySecret`, validates `planTier`, and verifies HMAC-SHA256 signature with `crypto.timingSafeEqual`, without querying Razorpay's order API or persisting subscription state server-side.

E11 — implementation observation
Locator: server.ts:1574-1860, 3840-3905. Express user/resume routes: `/api/resumes/user/:email`, `/api/resumes/save`, `/api/resumes/delete/:id`, and `/api/user/profile` enforce Clerk JWT verification via `authenticateUserRequest(req)` (`@clerk/backend` `verifyToken`) or `verifyAdminRequest` and check email ownership. However, `/api/resumes/:id`, `/api/resumes/:id/raw`, `/api/resumes/:id/reprocess`, `PUT /api/resumes/:id`, `/api/resumes/:id/status`, `/api/user/subscription-status`, `/api/auto-apply/start`, `/api/auto-apply/stop`, `/api/auto-apply/status`, `/api/auto-apply/live-view`, `/api/auto-apply/report`, `/api/auto-apply/history`, `/api/auto-apply/solve`, `/api/auto-apply/tailor-for-job`, `/api/auto-apply/sync`, `/api/applications`, `/api/parse-resume`, `/api/resume-review`, `/api/score-traceable`, `/api/tailor-resume`, `/api/analyze-jd`, `/api/optimize-resume-for-jd`, `/api/generate-cover-letter`, `/api/synthesize-resume`, and `/api/ai/*` were not all inspected for per-route authentication/ownership checks.

E12 — implementation observation
Locator: server.ts:3763-3767. `/api/config/keys` is retired and returns HTTP `410 Gone`.

E13 — implementation observation
Locator: supabase/migrations/20261117_enable_rls_policies.sql:1-168; supabase/migrations/20261122_admin_notes_and_early_access.sql:1-104; supabase/migrations/20261128_lockdown_rls_policies.sql:1-22. RLS policies isolate `applications`, `profiles`, and `saved_jobs` by JWT email (`auth.jwt() ->> 'email'`) or hardcoded admin email `'avasarama04@gmail.com'` / `service_role`. `20261128_lockdown_rls_policies.sql` drops the permissive anon/authenticated policies on `admin_notes` and `autoapply_early_access`.

E14 — implementation observation
Locator: src/utils/security.ts:1-241; src/utils/readmeMarkdownGenerator.ts:351-404; src/components/readme-studio/ReadmeStudio.tsx:940. `renderReadmeToHtml` converts markdown and sanitizes output via `sanitizeHtmlForPreview` and `sanitizeUrl` before `dangerouslySetInnerHTML`. `GoResumeTemplateGalleryModal.tsx:315` assigns static HTML string to `parent.innerHTML` on image `onError`.

E15 — implementation observation
Locator: jobmerge-extension/manifest.json:1-99; jobmerge-extension/dashboard-sync.js:1-150; jobmerge-extension/background.js:1-150. Chrome MV3 extension injects `dashboard-sync.js` on `jobmerge.ai`, `*.jobmerge.ai`, `localhost`, and `127.0.0.1`, syncing `candidateInfo`, `backendUrl`, `apiToken`, and `userEmail` from DOM `#jobmerge-sync-auth` and `localStorage` into `chrome.storage.local`, and injects portal crawlers on LinkedIn, Indeed, ZipRecruiter, Glassdoor, Naukri, Unstop, Lever, and Greenhouse.

E16 — implementation observation
Locator: services/pipeline/pipeline_runner.py:1-120. Python ingestion script reads `SUPABASE_URL`, `SUPABASE_KEY`, `SCRAPINGDOG_KEY`, and `SERPAPI_KEY` from environment variables and fetches Google Jobs data over HTTPS to upsert into Supabase.

E17 — configuration observation
Locator: C:/Users/deven/grim-prompter/quick/ (directory listing). Library prompt files present include `web.md`, `api.md`, `browser-extension.md`, `payments-transactions.md`, `ai-ml.md`.

G1 — Unknown: Express endpoints in `server.ts` lines 409-1565, 1800-2215, 2436-2874, 3896-4440 (`/api/auto-apply/*`, `/api/resumes/:id/*`, `/api/applications`, `/api/ai/*`, `/api/parse-resume`, `/api/synthesize-resume`) were only listed by route signature and not read in full; their authentication, authorization, file-upload parsing (`pdf-parse`, `mammoth`, `lib/opendataloader-pdf-cli.jar`), and prompt-injection defenses are unverified.
G2 — Unknown: Whether `server.ts` `/api/verify-payment` is paired with a Razorpay webhook or downstream entitlement persistence endpoint, and whether `RAZORPAY_KEY_SECRET` and `CLERK_SECRET_KEY` are configured in production.
G3 — Unknown: Whether `supabase/migrations/20261128_lockdown_rls_policies.sql` has been applied to the live Supabase instance, and what RLS policies exist on `resumes`, `resume_versions`, `tailored_resumes`, and `ats_scans` (`migrations/004_tailored_resumes_and_ats_scans.sql`).
G4 — Unknown: Contents of Chrome extension portal crawler scripts (`linkedin-crawler.js`, `indeed-crawler.js`, `corner-hud.js`, `popup.js`) and `dashboard-sync.js` lines 151-362.
G5 — Unknown: Contents of `src/app/api/admin/cleanup-demo/route.ts`, `src/app/api/admin/user/status/route.ts`, `src/app/api/admin/user/reset-usage/route.ts`, `src/app/api/admin/user/[email]/details/route.ts`, `src/app/api/admin/notes/[id]/route.ts`, and `services/adminStore.ts`.

Inspection coverage: Bounded discovery of `PROJECT_ROOT` (`package.json`, `next.config.mjs`, `src/middleware.ts`, `src/lib/adminAuth.ts`, `src/supabaseClient.ts`, `src/utils/security.ts`, `src/utils/rateLimiter.ts`, `src/utils/readmeMarkdownGenerator.ts`, selected `src/app/api/*` routes, selected excerpts of `server.ts`, Supabase migrations, `jobmerge-extension/manifest.json` + partial `background.js`/`dashboard-sync.js`, partial `services/pipeline/pipeline_runner.py`) at revision `0ec13a4fef6fe49709f1c086902f2c64644ff835`.
Files inspected:
- `package.json` (lines 1-67, full)
- `next.config.mjs` (lines 1-82, full)
- `vercel.json` (lines 1-4, full)
- `src/middleware.ts` (lines 1-115, full)
- `src/lib/adminAuth.ts` (lines 1-64, full)
- `src/supabaseClient.ts` (lines 1-32, full)
- `src/utils/security.ts` (lines 1-241, full)
- `src/utils/rateLimiter.ts` (lines 1-110, full)
- `src/utils/readmeMarkdownGenerator.ts` (lines 1-180, 250-404, partial)
- `src/app/api/admin/login/route.ts` (lines 1-45, full)
- `src/app/api/admin/users/route.ts` (lines 1-66, full)
- `src/app/api/admin/metrics/route.ts` (lines 1-60, partial)
- `src/app/api/admin/user/plan/route.ts` (lines 1-44, full)
- `src/app/api/admin/notes/route.ts` (lines 1-114, full)
- `src/app/api/admin/portfolios/route.ts` (lines 1-330, full)
- `src/app/api/auto-apply/early-access/route.ts` (lines 1-316, full)
- `src/app/api/portfolios/route.ts` (lines 1-156, full)
- `src/app/api/readme-image/route.ts` (lines 1-137, full)
- `src/app/api/readme-profile/route.ts` (lines 1-193, full)
- `server.ts` (lines 1-305, 1565-1860, 2215-2435, 2875-2970, 3763-3905, 4285-4315, 4435-4495, partial)
- `supabase/migrations/20261117_enable_rls_policies.sql` (lines 1-168, full)
- `supabase/migrations/20261122_admin_notes_and_early_access.sql` (lines 1-104, full)
- `supabase/migrations/20261128_lockdown_rls_policies.sql` (lines 1-22, full)
- `jobmerge-extension/manifest.json` (lines 1-99, full)
- `jobmerge-extension/background.js` (lines 1-150, partial)
- `jobmerge-extension/dashboard-sync.js` (lines 1-150, partial)
- `services/pipeline/pipeline_runner.py` (lines 1-120, partial)
Files or areas not inspected:
- `.env` (excluded — secret store)
- `node_modules/`, `.next/`, `migrations/backups/` (excluded — dependencies, build output, backups)
- `src/components/templates/` (excluded — static UI templates)
- `server.ts` unread route bodies (lines 306-1564, 1861-2214, 2436-2874, 2971-3762, 3906-4284, 4316-4434)
- `services/deterministicExtractor/`, `services/scoring/`, `services/tailoring/`, `services/adminStore.ts`, `services/deterministicDb.ts`, `lib/opendataloader-pdf-cli.jar`
- `jobmerge-extension/*-crawler.js`, `corner-hud.js`, `popup.js`
- `migrations/002_launch_optimizations.sql`, `003_admin_governance.sql`, `004_tailored_resumes_and_ats_scans.sql`, `deterministic_resume_schema.sql`
Unmapped trust boundaries:
- G1: Express AI, resume-ID, and auto-apply routes (`server.ts`) <-> Clerk/user session authority and local/Supabase storage.
- G3: Client/API Supabase queries <-> `resumes`, `resume_versions`, `tailored_resumes`, and `ats_scans` table RLS policies.
- G4: Chrome extension portal crawlers <-> third-party job portal DOMs and `dashboard-sync.js` <-> `chrome.storage.local`.
Redactions: none found after inspection.
