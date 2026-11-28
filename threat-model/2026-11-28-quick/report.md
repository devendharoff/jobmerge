# Quick Web Threat Model Report — JobMerge

**Important:** This is a `quick` analysis (`analysis_depth: quick`), not the six-stage deep threat modeling process, a formal method execution (STRIDE/PASTA/LINDDUN), or a model challenge. It does not certify security, compliance, or production readiness. All proposed treatments remain `proposed`, all risks remain `unrated` (no rubric supplied), and all verification plans remain `not_run`.

## Inspection coverage
- **Inspected scope:** `SYSTEM_UNDER_REVIEW.md` at commit `0ec13a4fef6fe49709f1c086902f2c64644ff835`, covering `package.json`, `next.config.mjs`, `src/middleware.ts`, `src/lib/adminAuth.ts`, `src/supabaseClient.ts`, `src/utils/security.ts`, `src/utils/readmeMarkdownGenerator.ts`, Next.js API routes (`admin/*`, `auto-apply/early-access`, `readme-image`, `readme-profile`, `portfolios`), partial `server.ts`, Supabase migrations (`20261117`, `20261122`, `20261128`), and `jobmerge-extension/manifest.json` + partial `background.js`/`dashboard-sync.js`.
- **Consequential omissions:**
  - `.env` secret stores (excluded per boundary).
  - Unread Express routes in `server.ts` (`/api/auto-apply/*`, `/api/applications`, `/api/ai/*`, `/api/parse-resume`, `/api/synthesize-resume`) — tracked as open gap `G1`.
  - Razorpay webhook / subscription persistence flow (`G2`).
  - Live Supabase RLS deployment state and policies on `resumes`, `tailored_resumes`, and `ats_scans` (`G3`).
  - Extension portal crawler scripts (`*-crawler.js`, `corner-hud.js`, `popup.js`) (`G4`) and secondary admin routes (`G5`).
  - Working tree cleanliness (`not_checked` due to global `filter.lfs` config).

## Scope & Major Assumptions
- **Primary architecture:** `web` (bounded secondaries: `api`, `browser-extension`, `payments-transactions`).
- **Assumptions:** `CLERK_SECRET_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_TOKEN_SECRET`, and `RAZORPAY_KEY_SECRET` are configured via runtime environment variables in production.

## Most Consequential Grounded Scenarios

1. **`T-001` (Evidenced Weakness — `web`, `api`): Unauthenticated Resume-by-ID Access & Mutation**
   - While `/api/resumes/user/:email`, `/api/resumes/save`, `/api/resumes/delete/:id`, and `/api/user/profile` enforce Clerk JWT authentication, `/api/resumes/:id`, `/api/resumes/:id/raw`, `PUT /api/resumes/:id`, and `POST /api/resumes/:id/reprocess` in `server.ts` do not verify session identity or ownership.
2. **`T-002` (Evidenced Weakness — `web`, `api`): Unauthenticated Email-Parameterized Status Enumeration**
   - `GET /api/auto-apply/early-access?email=...` and `GET /api/user/subscription-status?email=...` return applicant metadata (name, target role, purpose, approval status) or subscription tier for any supplied email without session verification.
3. **`T-003` (Design Hypothesis — `web`, `payments-transactions`): Cookie CSRF & Unverified Payment Entitlement**
   - Express routes accepting Clerk `__session` cookies do not validate `Origin`/`Referer` or CSRF tokens, and `/api/verify-payment` does not fetch Razorpay's order API or persist entitlement server-side (`G2`).
4. **`T-004` (Design Hypothesis — `web`): Regex Sanitizer Bypass & Permissive CSP in `ReadmeStudio`**
   - `ReadmeStudio.tsx` renders `renderReadmeToHtml` (which uses regex-based `sanitizeHtmlForPreview`) into `dangerouslySetInnerHTML`, while `next.config.mjs` CSP permits `'unsafe-inline'` and `'unsafe-eval'`.
5. **`T-005` (Design Hypothesis — `web`, `api`): Unapplied Live RLS Lockdown & Hardcoded Admin Email in RLS**
   - `20261128_lockdown_rls_policies.sql` must be applied to live Supabase to drop permissive `admin_notes` and `autoapply_early_access` policies; `20261117_enable_rls_policies.sql` also hardcodes `'avasarama04@gmail.com'`.

## Protective Evidence
- `C-001`: Clerk JWT + email ownership checks on `/api/resumes/user/:email`, `/api/resumes/save`, `/api/resumes/delete/:id`, and `/api/user/profile`.
- `C-002`: Sandboxed SVG proxy CSP (`default-src 'none'; style-src 'unsafe-inline'; sandbox`) on `/api/readme-image` and regex-based `sanitizeHtmlForPreview` / `sanitizeUrl` in `ReadmeStudio`.

## Proposed Outcomes (Treatments)
- **`TR-001`:** Enforce `authenticateUserRequest` and record-ownership checks on all `/api/resumes/:id*` and user-scoped Express routes.
- **`TR-002`:** Require authenticated session matching the requested email (or admin authority) on `GET /api/auto-apply/early-access` and `GET /api/user/subscription-status`.
- **`TR-003`:** Validate `Origin`/`Referer` on cookie-authenticated Express mutations and verify Razorpay order status/entitlements server-side via Razorpay orders/webhooks.
- **`TR-004`:** Replace regex-based HTML sanitization in `ReadmeStudio` with a DOM/AST sanitizer (e.g., DOMPurify) or sandboxed `<iframe>`, and tighten CSP.
- **`TR-005`:** Apply `20261128_lockdown_rls_policies.sql` to Supabase, replace hardcoded admin email literals in RLS with role claims, and audit RLS on all resume tables.

## Next Verification (`not_run`)
- **`V-001`:** Synthetic user A/B + signed-out + cross-origin tests against `/api/resumes/:id*` and payment endpoints.
- **`V-002`:** Synthetic user A/B + anon-key Supabase REST tests against early-access, subscription-status, and `admin_notes`.
- **`V-003`:** DOM XSS payload rendering tests against `ReadmeStudio` preview and CSP headers.
