# Changelog 📋

All notable changes to the **JobMerge** platform are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased] - 2026-10-19

### Added
- **Automated Sync Verification Test (`tests/applicationsSync.test.ts`)**:
  - Integration test verifying end-to-end payload insertion and retrieval from Supabase.
  - Verifies primary keys, date formats, and error logging without mock dependencies.

### Fixed
- **Authoritative Applications Table Synchronization (`server.ts`)**:
  - Fixed `/api/auto-apply/sync` endpoint in `server.ts` to target the authoritative `applications` table instead of legacy `job_applications`.
  - Added support for `user_email` / `email` attribution so auto-applied roles associate directly with the user's dashboard account.
  - Formatted application notes to explicitly state the source portal (e.g. `Auto-applied on LinkedIn via JobMerge Chrome Extension`).

---

## [2.5.0] - 2026-10-19

### Added
- **Next.js App Router Architecture Migration (`src/app/`)**:
  - Migrated core web application into Next.js 16.4 App Router structure while preserving complete UI fidelity and dynamic client interactions.
  - Added `src/app/layout.tsx` with Clerk authentication context and global responsive meta tags.
  - Added `src/app/globals.css` with Tailwind CSS v4 design tokens and custom animations.
  - Added `src/app/page.tsx` with optimized non-blocking dynamic client hydration.
  - Added `next.config.mjs` with production optimization flags and environment bindings.

### Changed
- **Protected Dashboard Routes & Guest Navigation**:
  - Enabled unrestricted guest search on landing page so unregistered visitors can explore jobs and experience the platform.
  - Protected sensitive application state (`Dashboard`, `JobStudio`, `AutoApply`, `Saved`, `Profile`) behind login modal triggers with stored intent redirect (`redirectIntentScreen`).
  - Added profile sanitization preventing null pointer exceptions during user object hydration.

---

## [2.4.0] - 2026-10-01

### Added
- **8 New ATS Resume Templates (`public/resume_templates_all/`)**:
  - Added modern, industry-standard resume templates: Modern Clean, Tech Minimalist, Executive Classic, Slate Compact, Engineering Grid, and more.
  - Live template rendering via `ResumeTemplateRenderer.tsx` with dynamic CSS injection.
  - Seamless zero-data-loss switching between all templates in Resume Studio.
- **Dynamic Job Description Keyword Extraction (`services/jdAnalyzer.ts`)**:
  - Automated extraction of essential hard skills, soft skills, tools, and certifications from any pasted JD.
  - Real-time keyword density counters helping candidates tailor their resumes to beat ATS screeners.

### Changed
- **Universal Resume Text Editing**:
  - Allowed candidates to freely edit all text blocks (Summary, Work History, Education, Bullet Points) at every step of the creation wizard without resets.

---

## [2.3.0] - 2026-10-01

### Fixed
- **Vercel Serverless Resume Extraction Failure**:
  - Resolved 504 timeout and memory limits on Vercel serverless functions by implementing direct payload response handling with streaming fallback.
  - Added adaptive buffer chunking for large PDF uploads.

---

## [2.2.0] - 2026-09-28

### Added
- **Autonomous Auto-Apply Chrome Extension (`jobmerge-extension/`)**:
  - Migrated the auto-apply engine to a dedicated Manifest V3 Chrome Extension.
  - Built resilient DOM crawlers for LinkedIn, Indeed, Glassdoor, Greenhouse, Lever, Naukri, Unstop, and ZipRecruiter.
  - Implemented `dashboard-sync.js` bridging the extension's background worker directly to the web app backend via `POST /api/auto-apply/sync`.
  - Added real-time Server-Sent Events (SSE) live streaming (`/api/auto-apply/live-stream`) to broadcast application events to the candidate's active dashboard.

### Changed
- **Auto Apply UI Redesign (`AutoApplyBot.tsx`)**:
  - Redesigned interface featuring step-by-step application wizard, portal selector, strategy presets (Speed, Precision, Balanced), and live session analytics.
  - Integrated official high-resolution portal and company logo assets across all views.

---

## [2.1.0] - 2026-09-26

### Added
- **Production-Grade Deterministic Fact Extractor (`services/deterministicExtractor/`)**:
  - Zero-AI rule-based parser eliminating hallucinations for candidate credentials.
  - Dedicated sub-parsers: `contactParser.ts`, `dateParser.ts`, `educationParser.ts`, `experienceParser.ts`, `skillsParser.ts`, and `validationEngine.ts`.
  - Canonical Zod schema validation ensuring consistent JSON output structure.
- **Visual Fact Extractor Inspector (`DeterministicResumeScanner.tsx`)**:
  - Interactive cards rendering candidate Summary, Experience, Education, Projects, Certifications, and Languages with confidence scores.

### Optimized
- **Sub-100ms Extraction Performance**:
  - Pre-compiled regular expressions and added short-circuit length checks to achieve sub-100ms parsing on multi-page resumes.

---

## [2.0.0] - 2026-08-24

### Added
- **Split-Pane Resume Studio**:
  - Side-by-side editing pane and live document preview.
  - Integrated OpenDataLoader PDF extraction engine for parsing complex multi-column documents.
- **Local Corporate & Portal Logo Asset Engine (`assets/logos/`)**:
  - Curated high-resolution SVG and PNG logos for Fortune 500 tech companies (Google, Microsoft, Meta, Apple, NVIDIA, Oracle, SAP, IBM).
  - Replaced unreliable third-party CDN links with local assets to guarantee zero latency and offline resilience.

---

## [1.5.0] - 2026-08-20

### Added
- **Razorpay Payment Gateway Integration (`server.ts`, `PricingModal.tsx`)**:
  - Added `/api/create-order` and `/api/verify-payment` endpoints with secure SHA256 HMAC verification.
  - Support for Pro and Enterprise plan upgrades.

### Changed
- **Gemini AI Engine Upgrade**:
  - Upgraded AI Resume Reviewer and JD optimizer to Google Gemini 2.5 Flash via `@google/genai` SDK.
  - Implemented the Google X-Y-Z formula analysis: *"Accomplished [X] as measured by [Y], by doing [Z]"*.

---

## [1.0.0] - 2026-07-06

### Initial Release
- **Smart Job Search**: Aggregation and multi-dimensional filtering for freshers, students, and professionals.
- **Application Tracker**: Kanban and table tracking for job applications (`Applied`, `Interviewing`, `Offered`, `Rejected`).
- **Salary Insights**: Compensation benchmarks and salary bands across top tech roles.
- **Python Ingestion Pipeline**: Automated scraping runner with SerpAPI, Scrapingdog, SHA-256 deduplication, and 30-day retention pruning.
- **Supabase Integration**: PostgreSQL cloud database schema for user profiles, job posts, saved listings, and application history.
