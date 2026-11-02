# JobMerge — Complete Platform Discovery & Technical Audit Report 💼🔍

> **Document Version:** 1.0.0  
> **Date of Audit:** October 27, 2026  
> **Audit Type:** Static Code Inspection, Architectural Mapping & Non-Destructive Verification  
> **Target Repository:** `jobmerge` (`c:\Users\deven\Downloads\jobmerge`)  
> **Status:** Discovery & Documentation Only — No Application Files Modified

---

## 📑 Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Architecture & Directory Map](#2-project-architecture--directory-map)
3. [Complete Route & Screen Inventory](#3-complete-route--screen-inventory)
4. [Existing Navigation Hierarchy](#4-existing-navigation-hierarchy)
5. [User Journey Diagrams Based on Implementation](#5-user-journey-diagrams-based-on-implementation)
6. [Feature Implementation Matrix](#6-feature-implementation-matrix)
7. [Job Discovery & Source Integration Report](#7-job-discovery--source-integration-report)
8. [Resume Extraction, Analysis & Tailoring Report](#8-resume-extraction-analysis--tailoring-report)
9. [Chrome Extension & Auto-Apply System Report](#9-chrome-extension--auto-apply-system-report)
10. [Application Tracking & Synchronization Report](#10-application-tracking--synchronization-report)
11. [Backend, API & Database Overview](#11-backend-api--database-overview)
12. [UI/UX & Usability Issues (Evidence-Backed)](#12-uiux--usability-issues-evidence-backed)
13. [Known Bugs, Incomplete Flows & Integration Gaps](#13-known-bugs-incomplete-flows--integration-gaps)
14. [Security & Data-Handling Concerns](#14-security--data-handling-concerns)
15. [Testing Performed & Verification Status](#15-testing-performed--verification-status)
16. [Dependencies & Constraints for Future Redesign](#16-dependencies--constraints-for-future-redesign)
17. [Questions Requiring Product-Owner Clarification](#17-questions-requiring-product-owner-clarification)
18. [Final Executive Summary Scorecard](#18-final-executive-summary-scorecard)

---

## 1. Executive Summary

### 1.1 What JobMerge Marketed As vs. What Actually Exists
**JobMerge** presents itself in documentation (`README.md`, `ARCHITECTURE.md`) as an *"All-In-One Intelligent Job Search, Resume Studio & Autonomous Application Ecosystem"* featuring:
1. Live aggregated multi-platform job discovery (LinkedIn, Indeed, Glassdoor, etc.).
2. Interactive ATS resume builder with AI scoring and Google X-Y-Z formula tailoring.
3. An autonomous browser extension auto-applier across hiring portals.
4. Real-time application tracker with Kanban boards and SSE synchronization.
5. Compensation and salary benchmark intelligence.
6. Tiered monetization via Razorpay.

### 1.2 The Reality Uncovered During Inspection
A deep code-level audit reveals that JobMerge has undergone significant architectural pivot and rapid iteration (notably in recent commit `4f1701f` titled *"feat: unified 99-template resume studio, 3-item sidebar dashboard, and website-to-extension auto-apply workflow"*):

1. **Job Board Functionality is in Transition**:
   - On the unauthenticated `LandingPage.tsx`, guest users are shown a functional search bar and 19 static seed jobs (`RAW_INITIAL_JOBS` in `src/data.ts`).
   - However, once logged into the candidate dashboard, navigating to `FindJobs` triggers `BetaNoJobsNotice.tsx`, which explicitly informs candidates: *"We Don't Host Jobs on JobMerge — We Automate Your Applications Everywhere Else! During our initial launch months, JobMerge does not post or host native job listings directly on our platform."*
   - A Python ingestion pipeline (`services/pipeline/pipeline_runner.py`) designed to crawl SerpAPI / Scrapingdog into Supabase `job_posts` exists alongside a GitHub Actions cron job, but native listings are intentionally hidden in the authenticated dashboard.

2. **The Product's Real Core Strength is the Dual Engine**:
   - **GoResume Studio**: A mature, fully-functional 99-template resume design studio (`src/components/goresume/`) with real-time editing, font/color/margin controls, A4/Letter pagination, client-side DOCX binary generation (`docx` library), PDF vector export, ATS scoring, and Google Gemini 2.5 Flash / deterministic tailoring with strict hallucination guards.
   - **Browser-Agent Auto-Applier**: A Manifest V3 Chrome Extension (`jobmerge-extension/`) coupled with a web control center (`AutoApplyBot.tsx`) that communicates via custom DOM events, executes multi-step Easy Apply workflows on LinkedIn (926 lines of crawler logic), Indeed (450 lines), ZipRecruiter (208 lines), and synchronizes live events back to Express and Supabase via SSE.

3. **Orphaned and Disconnected Components**:
   - The original Kanban `ApplicationTracker.tsx` is imported lazily in `src/App.tsx#L24` but **is never rendered in the dashboard JSX**. Applications are currently only viewable in an inline history card inside `AutoApplyBot.tsx` and in the Admin Dossier.
   - The older 17-template resume builder (`ResumeTemplateRenderer.tsx`, `ResumeWizard.tsx`, `AIResumeReview.tsx`, `JobDescriptionOptimizer.tsx`) was replaced by the 99-template GoResume system. Legacy wrapper files (`ResumeBuilder.tsx`, `JobStudio.tsx`) now act as pass-throughs.
   - Two large external repository clones sit in the root directory: `Auto_job_applier_linkedIn-main/` (a Python Selenium bot from which partial server glue code remains in `server.ts`) and `hiring-agent-main/` (completely unreferenced).

4. **Monetization is Currently Mocked on Frontend**:
   - While `server.ts` implements live Razorpay order creation (`/api/create-order`) and HMAC SHA-256 signature verification (`/api/verify-payment`), the frontend `PricingModal.tsx` bypasses Razorpay entirely: clicking any plan (Pro, Accelerator, VIP) instantly sets the user's plan in state and Supabase for free.

---

## 2. Project Architecture & Directory Map

### 2.1 Tech Stack & Tooling

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 16.4.2** + **React 19.0.1** | App Router (`src/app/`), client hydration with SSR disabled (`next/dynamic` with `ssr: false` in `src/app/page.tsx`) |
| **Styling & Motion** | **Tailwind CSS v4.1.14** + **Motion 12.23.24** | Configured via PostCSS (`@tailwindcss/postcss`), custom fonts (`Inter`, `Poppins`, `DM Sans`, `Merriweather`, `JetBrains Mono`) |
| **Backend Server** | **Node.js (tsx)** + **Express 4.21.2** | Custom server in `server.ts` (3,077 lines) running on Port 3001, high-concurrency rate limiting (300 req/15min), Gzip/Brotli compression, SSE live streaming |
| **Database** | **Supabase PostgreSQL** | Hosted PostgreSQL via `@supabase/supabase-js` v2.110.0; tables: `profiles`, `job_posts`, `saved_jobs`, `applications`, `resumes`, `resume_versions`, `ats_scans`, `custom_job_descriptions`, `admin_audit_logs` |
| **Authentication** | **Clerk Auth** (`@clerk/nextjs` v7.9.17) | ClerkProvider in `src/app/layout.tsx`, JWT exchange with Supabase, Super Admin backdoor / direct login in `App.tsx` |
| **AI Integration** | **Google Gemini API** (`@google/genai` v2.4.0) | `gemini-2.0-flash` / `gemini-2.5-flash` for ATS resume scoring, bullet point tailoring, Google X-Y-Z formula review, and cover letter generation |
| **Browser Extension** | **Chrome Manifest V3** (`jobmerge-extension/`) | Background service worker, DOM event bridge (`dashboard-sync.js`), and 8 portal crawlers |
| **Document Processing** | `pdfjs-dist`, `pdf-parse`, `mammoth`, `docx`, `jspdf`, `html2canvas` | Pure client-side and server-side text extraction and document binary synthesis |
| **Payments** | **Razorpay SDK** v2.9.8 | Express endpoints for order creation and HMAC verification |
| **Mind Maps & Flow** | `@xyflow/react` v12.12.0 | Used for interactive learning roadmaps in `CareerRoadmapView.tsx` |

### 2.2 Complete Directory Map

```
jobmerge/
├── .github/
│   └── workflows/
│       └── ingest_cron.yml            # GitHub Actions 6-hour cron for Python job ingestion
├── api/
│   └── index.ts                       # Vercel serverless entrypoint exporting server.ts app
├── assets/
│   └── logos/
│       ├── job_websites/              # 10 portal logos (linkedin, indeed, glassdoor, etc.)
│       └── software_companies/        # 10 verified tech logos (google, meta, apple, etc.)
├── Auto_job_applier_linkedIn-main/    # [EXTERNAL/LEGACY] Cloned Python Selenium applier
│   ├── config/                        # Config files (personals.py, questions.py, search.py)
│   ├── modules/                       # Automation scripts (clickers_and_finders.py, etc.)
│   └── runAiBot.py                    # Legacy Python bot entrypoint
├── backups/
│   ├── schema_backup_20261019_145600.sql # Authoritative Supabase schema dump
│   └── verify_restore.cjs             # DB restoration verification script
├── data/
│   └── admin_governance.json          # File-backed cache for admin users & audit logs
├── hiring-agent-main/                 # [EXTERNAL/ORPHANED] Cloned Python hiring repo (Unused)
├── jobmerge-extension/                # Chrome Extension (Manifest V3)
│   ├── background.js                  # Service worker & 10-stage execution state machine
│   ├── dashboard-sync.js              # Bidirectional DOM event bridge
│   ├── manifest.json                  # Extension permissions & content script definitions
│   ├── popup.html / popup.js          # Extension popup UI
│   ├── linkedin-crawler.js            # LinkedIn Easy Apply crawler (926 lines)
│   ├── indeed-crawler.js              # Indeed Apply crawler (450 lines)
│   ├── ziprecruiter-crawler.js        # ZipRecruiter 1-click crawler (208 lines)
│   ├── glassdoor-crawler.js           # Glassdoor crawler (120 lines)
│   ├── naukri-crawler.js              # Naukri crawler (91 lines)
│   ├── unstop-crawler.js              # Unstop crawler (90 lines)
│   ├── lever-crawler.js               # Lever ATS crawler (83 lines)
│   └── greenhouse-crawler.js          # Greenhouse ATS crawler (81 lines)
├── lib/
│   └── deterministic_resume_schema.sql# Proposed normalized multi-table schema
├── migrations/
│   ├── 002_launch_optimizations.sql   # Resumes & versions tables, platform enum expansion
│   ├── 003_admin_governance.sql       # User moderation, status, admin audit logs
│   └── 004_tailored_resumes_and_ats_scans.sql # ATS scans, tailored lineage, custom JDs
├── public/
│   ├── assets/logos/                  # Publicly served brand assets
│   ├── cmaps/ & standard_fonts/       # PDF.js rendering assets
│   ├── resume_templates_all/          # 8 legacy standalone HTML templates
│   └── jobmerge-icon.png              # Primary platform logo icon
├── services/
│   ├── adminStore.ts                  # File-backed + Supabase governance store
│   ├── deterministicDb.ts             # Resume storage abstraction (Supabase + In-memory Map)
│   ├── extractionJobManager.ts        # Async queue manager for large document parsing
│   ├── jdAnalyzer.ts                  # Job description keyword & tech stack extractor
│   ├── resumeParser.ts                # PDF/Word text extractor and tokenizer
│   ├── deterministicExtractor/        # Deterministic Fact Extraction Subsystem
│   │   ├── contactParser.ts           # Email, phone, LinkedIn, GitHub extractor
│   │   ├── dateParser.ts              # ISO & relative date normalizer
│   │   ├── documentParser.ts          # PDF/DOCX stream decoder
│   │   ├── educationParser.ts         # Degrees, GPA, institutions extractor
│   │   ├── experienceParser.ts        # Roles, companies, responsibilities parser
│   │   ├── fileValidator.ts           # MIME & magic byte validator
│   │   ├── otherParsers.ts            # Certifications, awards, projects parser
│   │   ├── sectionDetector.ts         # Fuzzy header detector
│   │   ├── skillsParser.ts            # 1,200+ canonical tech skill dictionary matcher
│   │   ├── types.ts                   # CanonicalResume data contracts
│   │   ├── validationEngine.ts        # Anomaly detection & confidence scoring
│   │   └── engine.ts                  # Extraction orchestrator
│   ├── pipeline/                      # Job Ingestion Pipeline
│   │   ├── pipeline_runner.py         # Python SerpAPI/Scrapingdog crawler
│   │   └── requirements.txt           # Python dependencies
│   ├── scoring/                       # Traceable Job Match Scoring Subsystem
│   │   ├── scoringEngine.ts           # 5-layer weighted scoring algorithm
│   │   ├── semanticMatcher.ts         # Hybrid lexical + semantic requirement matcher
│   │   └── types.ts                   # Scoring data models
│   └── tailoring/                     # Grounded Resume Tailoring Subsystem
│       ├── prompts.ts                 # Gemini system instructions with Google X-Y-Z formula
│       ├── tailoringEngine.ts         # Career stage detector & bullet synthesizer
│       ├── validator.ts               # Anti-hallucination metric & company validator
│       └── types.ts                   # Tailoring contracts
├── src/
│   ├── app/                           # Next.js App Router Root
│   │   ├── globals.css                # Tailwind CSS v4 design tokens & fonts
│   │   ├── layout.tsx                 # Root layout & Clerk Auth Provider
│   │   ├── page.tsx                   # Dynamic client hydration entrypoint (`ssr: false`)
│   │   └── error.tsx                  # Global error boundary
│   ├── components/
│   │   ├── career-paths/              # Interactive Career Roadmaps Module
│   │   │   ├── CareerDirectory.tsx    # Searchable list of career paths
│   │   │   ├── CareerIcons.tsx        # Domain iconography
│   │   │   ├── CareerPathsManager.tsx # Dual-panel controller
│   │   │   └── CareerRoadmapView.tsx  # React Flow roadmap visualization
│   │   ├── dashboard/                 # Streamlined Dashboard Hub
│   │   │   ├── AutoApplyTemplateSelectorModal.tsx # ATS Core 6 template selector
│   │   │   └── UnifiedDashboardHub.tsx# 3-item command center view
│   │   ├── goresume/                  # Complete GoResume 99-Template Studio
│   │   │   ├── GoResumeAtsChecker.tsx # ATS compatibility scoring widget
│   │   │   ├── GoResumeAuth.tsx       # Embedded studio auth modal
│   │   │   ├── GoResumeDashboard.tsx  # Saved resumes gallery & creation hub
│   │   │   ├── GoResumeEditor.tsx     # Tabbed form editor for all resume sections
│   │   │   ├── GoResumeStudio.tsx     # Master studio coordinator
│   │   │   ├── GoResumeTemplateGalleryModal.tsx # 99-template visual browser
│   │   │   ├── GoResumeTemplateRenderer.tsx     # High-fidelity SVG/HTML resume renderer
│   │   │   └── workflow/              # [ORPHANED] 8 modular wizard step components
│   │   ├── ui/                        # Reusable visual primitives
│   │   ├── AdminPanel.tsx             # Candidate 360 & system governance dashboard
│   │   ├── AdminSignIn.tsx            # Platform owner password login
│   │   ├── AIResumeReview.tsx         # [ORPHANED] Old AI resume review component
│   │   ├── ApplicationTracker.tsx     # [ORPHANED] Kanban application tracker (Unmounted)
│   │   ├── AutoApplyBot.tsx           # Chrome extension control hub & live monitor
│   │   ├── BetaNoJobsNotice.tsx       # Notice explaining external application strategy
│   │   ├── CoverLetterGenerator.tsx   # AI customized cover letter modal
│   │   ├── DeterministicResumeScanner.tsx # Visual fact inspection interface
│   │   ├── ExternalRedirectModal.tsx  # Safe external link redirection shield
│   │   ├── JobDescriptionOptimizer.tsx# [ORPHANED] Keyword match booster
│   │   ├── JobStudio.tsx              # Wrapper forwarding to ResumeStudio
│   │   ├── LandingPage.tsx            # Public marketing page & guest job search
│   │   ├── PricingModal.tsx           # Plan selection modal (Free / Pro / Accelerator / VIP)
│   │   ├── ResumeBuilder.tsx          # Wrapper forwarding to ResumeStudio
│   │   ├── ResumeScoreChecker.tsx     # Standalone ATS score checker view
│   │   ├── ResumeStudio.tsx           # Wrapper forwarding to GoResumeStudio
│   │   ├── ResumeTemplateRenderer.tsx # [ORPHANED] Legacy 17-template renderer
│   │   ├── ResumeWizard.tsx           # [ORPHANED] Legacy synthesis wizard modal
│   │   ├── SalaryInsights.tsx         # Compensation benchmarking & trends view
│   │   ├── SignIn.tsx / SignUp.tsx    # Clerk modal wrappers
│   │   ├── SmartTailorEngine.tsx      # Grounded AI bullet point optimizer
│   │   └── UserProfileManager.tsx     # Candidate profile & preferences editor
│   ├── data/
│   │   ├── atsCoreTemplates.ts        # ATS Core 6 certified template catalog
│   │   ├── careerRoadmaps.ts          # Structured career curriculum trees
│   │   ├── goresumeTemplates.ts       # 99 verified resume templates catalog
│   │   └── goresume_templates_api.json# Template metadata bundle
│   ├── types/
│   │   └── careerPaths.ts             # Learning roadmap data interfaces
│   ├── utils/
│   │   ├── browserDocumentExtractor.ts# Client-side PDF/DOCX text decoder
│   │   ├── resumeClassifier.ts        # Zero-dependency section & field classifier
│   │   ├── resumeExportEngine.ts      # DOCX binary and vector PDF exporter
│   │   └── security.ts                # Input sanitizer & XSS defense
│   ├── App.tsx                        # Master application state router (2,879 lines)
│   ├── data.ts                        # 19 static seed jobs, salary insights, logo resolver
│   ├── supabaseClient.ts              # Supabase browser & authenticated client factory
│   └── types.ts                       # Core shared TypeScript interfaces
├── tests/                             # 21 standalone test suites executed via tsx
├── server.ts                          # Express server, SSE hub, API routes (3,077 lines)
├── next.config.mjs                    # Next.js 16 config & API rewrites to port 3001
└── package.json                       # Dependencies & scripts
```

---

## 3. Complete Route & Screen Inventory

### 3.1 Architecture of Screens
JobMerge utilizes a **Single-Page Application (SPA) architecture** hosted inside Next.js App Router (`src/app/page.tsx`). Dynamic client rendering (`ssr: false`) delegates routing to `src/App.tsx`, which controls view presentation through two primary state variables:
- `activeScreen`: Top-level screen router (`'Landing' | 'Dashboard' | 'SignIn' | 'SignUp' | 'AdminSignIn' | 'AdminDashboard' | 'CareerPaths'`).
- `activeDashboardTab`: Sub-view controller inside `'Dashboard'` (`'Dashboard' | 'FindJobs' | 'Salaries' | 'JobStudio' | 'Applications' | 'Saved' | 'AutoApply' | 'Profile' | 'ResumeScoreChecker' | 'DeterministicExtractor' | 'CareerPaths' | 'Admin'`).

### 3.2 Detailed Screen Catalog

#### Screen 1: Marketing Landing Page (`LandingPage.tsx`)
- **Route / State**: `activeScreen === 'Landing'` (`/`)
- **Purpose**: Welcomes visitors, explains JobMerge value proposition, allows guest search over 19 seed jobs, and converts visitors into registered users.
- **How Reached**: Default entrypoint when unauthenticated; clicking "JobMerge" logo or "Home" nav buttons.
- **Parent / Nav Location**: Root public page.
- **Major UI Components**: Sticky navbar, Hero with animated badge pills, popular search tags, Guest Job Search input with location filter, 4 audience filter tabs (*Students*, *Freshers*, *Graduates*, *Experienced*), Featured Job Cards grid with company logos and match % rings, Platform statistics, Pricing modal trigger, Testimonial cards, and Footer with Admin Login backdoor link.
- **Data Source**: Receives `jobs: Job[]` from `App.tsx` (initialized with `RAW_INITIAL_JOBS` from `src/data.ts` or hydrated from Supabase `job_posts`).
- **User Actions**:
  - Search query / location change: filters job cards locally and scrolls to `#jobs-showcase`.
  - Click job card: opens `selectedJobDetailModal` if authenticated; if unauthenticated, triggers Auth Modal with target job context.
  - Click "Apply" on job card: triggers `ExternalRedirectModal` if signed in; triggers sign-in prompt if guest.
  - Click "Sign In" / "Get Started": navigates to `SignIn` or `SignUp`.
  - Click "Admin Access": triggers `handleAdminQuickLogin` (logs in instantly as `avasarama04@gmail.com`).
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 2: Candidate Authentication (`SignIn.tsx` & `SignUp.tsx`)
- **Route / State**: `activeScreen === 'SignIn'` / `activeScreen === 'SignUp'`
- **Purpose**: Authenticates job seekers via Clerk Auth (Google OAuth, Email/Password).
- **How Reached**: Clicking "Sign In" or "Get Started Free" from header, or when redirected by `handleProtectedNavigate` upon attempting to access protected features.
- **Major UI Components**: Centered card hosting Clerk `<ClerkSignIn routing="hash" />` or `<ClerkSignUp routing="hash" />`, "← Back to JobMerge" button.
- **Data Source**: Clerk Cloud API (`@clerk/nextjs`).
- **Implementation Status**: **IMPLEMENTED AND VERIFIED** (Requires `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` in environment).

#### Screen 3: Platform Owner Login (`AdminSignIn.tsx`)
- **Route / State**: `activeScreen === 'AdminSignIn'`
- **Purpose**: Dedicated login portal for system administration and user moderation.
- **How Reached**: Clicking "Admin Access" in footer or entering `AdminSignIn` state.
- **Major UI Components**: Dark-themed security card, email and password inputs, error notice, submit button.
- **Data Source**: Authenticates against `POST /api/admin/login` (checks `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`).
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 4: Super Admin Dashboard (`AdminPanel.tsx`)
- **Route / State**: `activeScreen === 'AdminDashboard'` (or tab `'Admin'`)
- **Purpose**: System-wide governance, candidate management, quota modification, and platform analytics.
- **How Reached**: Successful login via `AdminSignIn` or clicking "Admin Access" quick login.
- **Major UI Components**:
  - Metrics Grid: Total users, free/pro/vip breakdown, paid subscribers, estimated MRR, conversion rate, total applications, total ATS scans.
  - Search & Filters: Search by name/email/role, filter by plan (Free, Pro, VIP) and status (Active, Blocked).
  - User Table: Displays user profile, plan badge, ATS scans used, auto-applies used, application count, resume count, status pill.
  - Actions Menu: Promote to VIP, Demote to Free, Block User, Reset Usage Quota, View Full Dossier.
  - Candidate 360 Dossier Modal: Deep inspection of a candidate's Supabase records across 4 tabs: *Profile*, *Applications*, *Resumes*, and *Governance Audit Logs*.
  - Export: "Export CSV" button downloading all user records.
- **Data Source**: Calls `GET /api/admin/metrics`, `GET /api/admin/users`, `GET /api/admin/user/:email/details`, `POST /api/admin/user/plan`, `POST /api/admin/user/status`, `GET /api/admin/export`.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 5: Standalone Career Paths (`CareerPathsManager.tsx`)
- **Route / State**: `activeScreen === 'CareerPaths'` (and tab `'CareerPaths'`)
- **Purpose**: Full-screen interactive learning roadmap and curriculum explorer.
- **How Reached**: Clicking "Career Paths" in the top navbar or "Explore Career Roadmaps" in the Dashboard.
- **Major UI Components**:
  - Left Panel (`CareerDirectory.tsx`): Searchable list of career paths (AI/ML Engineer, Full Stack, Frontend, Backend, DevOps, Data Scientist, UI/UX, Mobile) with category badges, duration estimates, difficulty levels, and demand ratings.
  - Right Panel (`CareerRoadmapView.tsx`): React Flow-powered interactive curriculum tree (`@xyflow/react`) with connected stages, milestone nodes, topic checklists, and external learning links.
- **Data Source**: Static structured roadmap dataset in `src/data/careerRoadmaps.ts`.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 6: Unified Candidate Dashboard (`UnifiedDashboardHub.tsx`)
- **Route / State**: `activeScreen === 'Dashboard'` + `activeDashboardTab === 'Dashboard'`
- **Purpose**: The primary authenticated landing center and daily action command hub.
- **How Reached**: Logging in as a candidate; clicking "Dashboard" in the 3-item sidebar or mobile dock.
- **Major UI Components**:
  - Welcome Banner: Personalized greeting with candidate name, ambient background glow, quick metric tags.
  - Three Flagship Action Cards:
    1. *GoResume Studio*: Direct link to 99-template resume editor.
    2. *Auto-Apply Bot*: Direct link to browser extension automation hub.
    3. *Career Roadmaps*: Direct link to interactive learning curriculum.
  - Active Auto-Apply Template Card: Previews the candidate's selected ATS Core 6 template, thumbnail, color picker, and "Change Template Style" button triggering `AutoApplyTemplateSelectorModal`.
  - Secondary Feature Quick Launch: ATS Resume Score Checker card, Bookmarked Jobs preview card.
- **Data Source**: User profile state, local storage cache (`jobmerge_goresume_resumes_v3`), and `atsCoreTemplates.ts`.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 7: Resume Studio Workspace (`GoResumeStudio.tsx`)
- **Route / State**: `activeDashboardTab === 'JobStudio'`
- **Purpose**: Comprehensive resume creation, editing, ATS optimization, and multi-format export workspace.
- **How Reached**: Clicking "Resume Studio" in the sidebar/bottom dock or clicking "Open Resume Studio" from the dashboard.
- **Sub-Views**:
  1. **Dashboard Sub-view (`GoResumeDashboard.tsx`)**:
     - Displays candidate's Master Resume card and tailored job-specific resumes.
     - "Create New Resume" button: opens modal with options to *Start from Scratch*, *Upload PDF/DOCX*, or *Choose from 99 Templates*.
     - Template Gallery Modal (`GoResumeTemplateGalleryModal.tsx`): Category tabs (*ATS Standards*, *Modern Minimalist*, *Creative*, *Executive*), template search, live preview modal.
  2. **Editor Sub-view (`GoResumeEditor.tsx` + `GoResumeTemplateRenderer.tsx`)**:
     - Top Toolbar: Resume title, template name badge, ATS Compatibility Pill with radial score ring, Page Dimensions selector (A4 vs Letter), Zoom in/out (50% to 150%), Single-page fit toggle, Live Preview toggle, Export DOCX button, Download PDF button, Print button.
     - Left Editor Panel (`GoResumeEditor.tsx`): Tabbed form sections:
       - *Personal Details*: Full name, job title, email, phone, location, LinkedIn, GitHub, portfolio, profile photo URL.
       - *Professional Summary*: Textarea with action verb helper pills.
       - *Work Experience*: Draggable role list, company name, title, date range, location, rich bullet points, and reclassification button ("Move to Projects").
       - *Education*: Institution name, degree, field of study, graduation year, GPA, honors ("Move to Experience").
       - *Skills*: Multi-category skill tags (Languages, Frameworks, Tools, Competencies) with autocomplete and quick-add chips.
       - *Projects*: Project title, tech stack tags, description bullets, live URL.
       - *Certifications*: Certificate title, issuer, issue date.
       - *Smart Tailor Tab (`SmartTailorEngine.tsx`)*: Pastes target job description, extracts required keywords, computes match %, generates grounded bullet point improvements incorporating missing keywords using Gemini 2.5 Flash.
       - *Page Settings*: Paper size, top/bottom/left/right margin sliders, body font size slider.
     - Right Preview Panel (`GoResumeTemplateRenderer.tsx`):
       - Pixel-perfect real-time rendering of all 99 templates.
       - Single-column high-density ATS layouts and visual multi-column designs.
       - CSS `@media print` rules enforcing page breaks without clipping headers.
- **Data Source**: LocalStorage (`jobmerge_goresume_resumes_v3`), Supabase `resumes` and `resume_versions` tables, Express `/api/resumes` endpoints.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 8: Auto-Apply Extension Control Center (`AutoApplyBot.tsx`)
- **Route / State**: `activeDashboardTab === 'AutoApply'`
- **Purpose**: Configure, launch, monitor, and troubleshoot browser-side job application automation across external hiring portals.
- **How Reached**: Clicking "Auto-Apply" in sidebar or bottom dock.
- **Major UI Components**:
  - Extension Status Indicator: Green badge with version (`v2.3.0`) if extension is detected via DOM ping; Amber warning badge with troubleshooting modal if missing.
  - Target Portal Selector: Interactive portal cards for **LinkedIn**, **Indeed**, **Naukri**, **Unstop**, **Wellfound**, **ZipRecruiter**, and **Glassdoor**.
  - Application Goal & Limit: Stepper selecting 15, 30, or 50 target applications.
  - Search Criteria: Search keyword (e.g. "Software Engineer"), Location (e.g. "Remote" or "Bangalore"), and "Easy Apply Only" toggle.
  - Candidate Persona Modal Trigger: "Configure Application Answers" button opening form to set default answers for phone, notice period, work authorization, salary expectations, and diversity questions.
  - Primary Action Controls: Large "Start Auto-Apply" button (disabled if extension not connected or no resume selected), Pause button, Stop button.
  - Live Automation Status Bar: Floating bottom pill showing live count (`14 / 30 applied`) and latest log.
  - Terminal Drawer: Expandable dark console streaming real-time logs via SSE from `/api/auto-apply/live-stream`.
  - Recent Applications History Card: List of recently applied roles showing company logo, title, portal badge, and timestamp.
- **Data Source**: Extension bridge (`dashboard-sync.js`), LocalStorage, SSE `/api/auto-apply/live-stream`, Supabase `applications` table.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 9: Candidate Profile Manager (`UserProfileManager.tsx`)
- **Route / State**: `activeDashboardTab === 'Profile'`
- **Purpose**: View and edit candidate personal information, experience level, desired compensation, and active subscription tier.
- **How Reached**: Clicking candidate avatar or name in top header or sidebar footer.
- **Major UI Components**: Profile photo uploader, basic info inputs (Name, Role, Email, Phone, Location), Links (LinkedIn, GitHub, Portfolio), Target Salary slider, Skills tag manager, Subscription Plan card with "Manage Plan" button opening `PricingModal.tsx`.
- **Data Source**: User profile state in `App.tsx`, synced to Supabase `profiles` table.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 10: Find Jobs View (`BetaNoJobsNotice.tsx`)
- **Route / State**: `activeDashboardTab === 'FindJobs'`
- **Purpose**: Informs authenticated users that JobMerge does not host native job ads and directs them to Auto-Apply and Resume Studio.
- **How Reached**: Triggered via legacy links or internal redirects.
- **Major UI Components**: Hero Beta Notice banner ("We Don't Host Jobs on JobMerge — We Automate Your Applications Everywhere Else!"), value pill highlights (External Portals, 100% Account Safety, ATS Tailoring), and two large CTA launch cards (*Auto Apply Bot Extension*, *Resume Studio*).
- **Data Source**: Static component.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED** (Replaced the internal job board in recent refactor).

#### Screen 11: Salary Insights View (`SalaryInsights.tsx`)
- **Route / State**: `activeDashboardTab === 'Salaries'`
- **Purpose**: Explore compensation benchmarks, salary percentile bands, and role demand trends.
- **How Reached**: Navigated via legacy links or URL state.
- **Major UI Components**: Role selector, average compensation display, trend sparkline, demand level badge, skills breakdown with compensation impact, and benchmark comparison chart.
- **Data Source**: `INITIAL_SALARY_INSIGHTS` in `src/data.ts`.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED** (Static data driven).

#### Screen 12: Saved Opportunities (`src/App.tsx#L2110-L2189`)
- **Route / State**: `activeDashboardTab === 'Saved'`
- **Purpose**: Displays bookmarked job opportunities.
- **How Reached**: Clicking "View Bookmarked Opportunities" from UnifiedDashboardHub.
- **Major UI Components**: Grid of saved job cards showing company logo, title, location, salary range, "Remove bookmark" button, "View details" link, and "Apply Now" button. Empty state with "Find Jobs Now" button.
- **Data Source**: `savedJobIds` state in `App.tsx`, persisted in Supabase `saved_jobs` table.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 13: Standalone ATS Resume Score Checker (`ResumeScoreChecker.tsx`)
- **Route / State**: `activeDashboardTab === 'ResumeScoreChecker'`
- **Purpose**: Upload any resume and receive a detailed 5-layer ATS audit without entering the editor.
- **How Reached**: Clicking "Check ATS Score" on dashboard.
- **Major UI Components**: File drag-and-drop zone (.pdf, .docx), radial score gauge (0-100), 5-layer breakdown cards (*Parseability*, *Contact Info*, *Section Structure*, *Keyword Alignment*, *Content Quality*), strengths list, critical improvement tips, and target job selector.
- **Data Source**: Calls `POST /api/resume-review` in `server.ts` (Gemini 2.0 Flash or mathematical fallback).
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 14: Deterministic Resume Fact Scanner (`DeterministicResumeScanner.tsx`)
- **Route / State**: `activeDashboardTab === 'DeterministicExtractor'`
- **Purpose**: Inspect raw, zero-hallucination factual extractions from uploaded resumes.
- **How Reached**: Accessible via URL state or developer navigation.
- **Major UI Components**: File uploader, raw text tab, parsed contact details card, education cards with normalized dates and GPA, work experience timeline, canonical skill pills matched from 1,200-skill dictionary, and validation anomaly ledger (flags scanned PDFs or missing contact info).
- **Data Source**: Calls `POST /api/resumes` and `GET /api/resumes/:id` in `server.ts`.
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

#### Screen 15: AI Cover Letter Modal (`CoverLetterGenerator.tsx`)
- **Route / State**: Modal triggered by `showCoverLetterModal === true` in `App.tsx`
- **Purpose**: Generates tailored, professional cover letters for specific job postings.
- **How Reached**: Clicking "AI Cover Letter" button inside the Job Detail Modal (`selectedJobDetailModal`).
- **Major UI Components**: Target role and company preview, Tone selector (*Professional*, *Confident*, *Enthusiastic*, *Concise*), "Generate Cover Letter" button, editable textarea with generated letter, "Copy to Clipboard" button.
- **Data Source**: Calls `POST /api/generate-cover-letter` in `server.ts` (Gemini API).
- **Implementation Status**: **IMPLEMENTED AND VERIFIED**.

---

## 4. Existing Navigation Hierarchy

```mermaid
flowchart TD
    Root([Application Entry: src/app/page.tsx]) --> AuthCheck{Is User Authenticated?}

    %% Unauthenticated Flow
    AuthCheck -- No --> Landing[LandingPage.tsx: Marketing & Guest Search]
    Landing --> GuestSearch[Guest Search over 19 Seed Jobs]
    Landing --> SignInView[SignIn.tsx: Clerk Auth Modal]
    Landing --> SignUpView[SignUp.tsx: Clerk Auth Modal]
    Landing --> AdminLogin[AdminSignIn.tsx: Platform Owner Login]
    Landing --> PublicRoadmap[CareerPathsManager.tsx: Career Roadmaps]

    %% Authenticated Flow
    AuthCheck -- Yes --> DashboardRoot[App.tsx: activeScreen = 'Dashboard']
    
    DashboardRoot --> Sidebar[3-Item Streamlined Sidebar / Mobile Dock]
    
    Sidebar --> Tab1[activeDashboardTab = 'Dashboard']
    Sidebar --> Tab2[activeDashboardTab = 'JobStudio']
    Sidebar --> Tab3[activeDashboardTab = 'AutoApply']
    
    %% Tab 1: Dashboard Hub
    Tab1 --> UnifiedHub[UnifiedDashboardHub.tsx]
    UnifiedHub --> LaunchStudio[Shortcut to JobStudio]
    UnifiedHub --> LaunchAutoApply[Shortcut to AutoApply]
    UnifiedHub --> LaunchRoadmap[Shortcut to CareerPaths]
    UnifiedHub --> LaunchSaved[Shortcut to Saved Jobs View]
    UnifiedHub --> LaunchScoreChecker[Shortcut to ResumeScoreChecker]
    UnifiedHub --> OpenTplModal[AutoApplyTemplateSelectorModal]

    %% Tab 2: Resume Studio
    Tab2 --> ResumeStudioWrapper[ResumeStudio.tsx]
    ResumeStudioWrapper --> GoResumeStudio[GoResumeStudio.tsx]
    GoResumeStudio --> StudioDashboard[GoResumeDashboard: Saved Resumes Gallery]
    GoResumeStudio --> StudioEditor[GoResumeEditor: 9-Tab Section Editor]
    StudioEditor --> SmartTailor[SmartTailorEngine: Grounded Bullet Optimizer]
    StudioEditor --> ExportEngine[resumeExportEngine: DOCX & PDF Download]
    GoResumeStudio --> TplGallery[GoResumeTemplateGalleryModal: 99 Templates]

    %% Tab 3: Auto-Apply Hub
    Tab3 --> AutoApplyBot[AutoApplyBot.tsx]
    AutoApplyBot --> PersonaModal[Configure Application Answers Modal]
    AutoApplyBot --> LiveTerminal[Live SSE Console Drawer]
    AutoApplyBot --> ExtensionBridge[DOM Event Bridge to Chrome MV3]
    AutoApplyBot --> RecentApps[Recent Applications History Card]

    %% Secondary Tabs
    DashboardRoot --> TabProfile[activeDashboardTab = 'Profile': UserProfileManager]
    DashboardRoot --> TabSaved[activeDashboardTab = 'Saved': Saved Opportunities Grid]
    DashboardRoot --> TabRoadmap[activeDashboardTab = 'CareerPaths': CareerPathsManager]
    DashboardRoot --> TabFindJobs[activeDashboardTab = 'FindJobs': BetaNoJobsNotice]
    DashboardRoot --> TabSalaries[activeDashboardTab = 'Salaries': SalaryInsights]
    DashboardRoot --> TabScoreChecker[activeDashboardTab = 'ResumeScoreChecker': ResumeScoreChecker]
    DashboardRoot --> TabDeterministic[activeDashboardTab = 'DeterministicExtractor']

    %% Admin Route
    AdminLogin --> AdminDash[AdminPanel.tsx: Super Admin Operations]
    AdminDash --> DossierModal[Candidate 360 Dossier Modal]
```

---

## 5. User Journey Diagrams Based on Implementation

### Journey 1: User Sign-Up, Session Restoration & Plan Hydration
```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant Browser as Browser Client (App.tsx)
    participant Clerk as Clerk Auth Service
    participant Supabase as Supabase Database
    participant LocalStorage as Browser LocalStorage

    User->>Browser: Opens JobMerge (/)
    Browser->>Clerk: useUser() & useAuth() hook initialization
    alt Not Logged In
        Clerk-->>Browser: isLoaded: true, isSignedIn: false
        Browser-->>User: Renders LandingPage.tsx with guest search
    else Existing Session
        Clerk-->>Browser: isLoaded: true, isSignedIn: true, user: { email, name, id }
        Browser->>LocalStorage: Check 'jobmerge_user_plan'
        Browser->>Supabase: SELECT * FROM profiles WHERE email = user.email
        alt Profile Exists
            Supabase-->>Browser: Returns candidate profile, plan, skills, usage
            Browser->>Browser: Hydrate userProfile state
        else Profile Missing (First-Time User)
            Browser->>Supabase: INSERT INTO profiles (email, name, plan = 'Free')
            Browser->>Browser: Set isOnboardingPlanSelection = true
            Browser-->>User: Opens PricingModal.tsx for initial plan selection
        end
        Browser-->>User: Renders UnifiedDashboardHub.tsx (Command Center)
    end
```

### Journey 2: Resume Upload, Deterministic Parsing & ATS Scoring
```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant Studio as GoResumeStudio.tsx
    participant Server as Express Server (server.ts)
    participant Parser as deterministicExtractor / resumeParser
    participant Gemini as Google Gemini AI (2.5 Flash)
    participant DB as Supabase (resumes table)

    User->>Studio: Drops resume file (PDF or DOCX) into Uploader
    Studio->>Server: POST /api/parse-resume { resumeFile: base64, fileName }
    Server->>Parser: detectFileType(fileName, buffer)
    alt PDF Document
        Parser->>Parser: parsePdfBuffer() via pdfjs-dist / pdf-parse
    else Word Document
        Parser->>Parser: parseDocx() via mammoth
    end
    Parser->>Parser: runDeterministicExtractionEngine()
    Note over Parser: Extract contacts, dates, degrees, and match 1,200+ skills
    Server->>Gemini: Classify & refine section boundaries (if GEMINI_API_KEY set)
    Gemini-->>Server: Return structured JSON { personal, experience, education, skills, projects }
    Server->>DB: INSERT INTO resumes (content, file_hash, template_id)
    Server-->>Studio: Return HTTP 200 { success: true, extractedProfile }
    Studio->>Studio: Hydrate GoResumeEditor form fields (zero mock data)
    Studio->>Server: POST /api/resume-review (Compute 5-layer ATS score)
    Server-->>Studio: Return overallScore (0-100), layerScores, missingKeywords
    Studio-->>User: Displays live resume in selected template with radial ATS match pill
```

### Journey 3: Grounded Resume Tailoring for Target Job
```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant Editor as GoResumeEditor.tsx
    participant Tailor as SmartTailorEngine.tsx
    participant Server as /api/tailor-resume
    participant Engine as tailoringEngine.ts
    participant Validator as validator.ts
    participant Gemini as Google Gemini 2.5 Flash

    User->>Editor: Selects "Smart Tailor" tab & pastes Job Description
    Editor->>Tailor: Extracts target keywords via jdAnalyzer.ts
    Tailor-->>User: Displays required skills vs. candidate matched skills
    User->>Tailor: Clicks "Generate Tailored Bullet Points"
    Tailor->>Server: POST /api/tailor-resume { resumeData, jobDescription }
    Server->>Engine: detectCareerStage(resumeData)
    Server->>Gemini: Prompt with Google X-Y-Z formula: "Accomplished [X] measured by [Y] doing [Z]"
    Gemini-->>Server: Proposed tailored experience & project bullets
    Server->>Validator: validateSuggestionIntegrity(suggestions, originalResume)
    Note over Validator: Reject ungrounded metrics, fake company claims, or hallucinated facts
    Validator-->>Server: Approved verified suggestions
    Server-->>Tailor: Return { suggestions, matchScoreBefore, matchScoreAfter }
    Tailor-->>User: Displays side-by-side comparison with "Accept" / "Reject" controls
    User->>Tailor: Clicks "Accept Suggestion"
    Tailor->>Editor: Updates resume state & auto-saves to LocalStorage / Supabase
```

### Journey 4: Chrome Extension Auto-Apply & Live SSE Synchronization
```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant Dashboard as AutoApplyBot.tsx
    participant SyncBridge as dashboard-sync.js (Content Script)
    participant Worker as background.js (Service Worker)
    participant Crawler as linkedin-crawler.js
    participant Portal as LinkedIn Easy Apply
    participant Server as Express Server (server.ts)
    participant SSE as /api/auto-apply/live-stream
    participant DB as Supabase (applications table)

    User->>Dashboard: Selects "LinkedIn", sets limit = 15, clicks "Start Auto-Apply"
    Dashboard->>Dashboard: Pre-flight check (Extension connected? Resume selected?)
    Dashboard->>SyncBridge: window.dispatchEvent('JOBMERGE_START_BOT', config)
    SyncBridge->>Worker: chrome.runtime.sendMessage({ action: 'START_BOT', ... })
    Worker->>Worker: broadcastState('initializing')
    Worker->>Crawler: Opens LinkedIn Easy Apply search tab
    
    Dashboard->>SSE: Opens EventSource('/api/auto-apply/live-stream')
    
    loop For Each Matching Job Card
        Crawler->>Portal: Clicks job card & checks if already applied
        Crawler->>Portal: Clicks "Easy Apply" button
        Crawler->>Worker: broadcastState('filling_form', { currentJob })
        Crawler->>Portal: Injects candidate contact info (Phone, Email, City)
        alt Sensitive Question Encountered (Visa, Criminal, Legal)
            Crawler->>Worker: broadcastState('needs_user_input')
            Worker-->>Dashboard: Logs warning "Paused for manual user confirmation"
            User->>Portal: Manually answers sensitive question & clicks Next
        else Standard Form Questions
            Crawler->>Portal: Auto-fills answers from candidate persona
        end
        Crawler->>Portal: Clicks "Submit application"
        Crawler->>Portal: Verifies submission confirmation modal
        Crawler->>Worker: chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company })
        
        Crawler->>Server: POST /api/auto-apply/sync { jobTitle, company, platform: 'LinkedIn', userEmail }
        Server->>DB: INSERT INTO applications (user_email, job_title, company, status: 'Applied')
        Server->>SSE: Broadcast event { status: 'Applied', jobTitle, company, applied: N }
        SSE-->>Dashboard: Real-time update: increments counter & appends terminal log
    end

    Crawler->>Worker: Reached limit (15) -> broadcastState('completed')
    Worker-->>Dashboard: Final completion notification displayed to user
```

---

## 6. Feature Implementation Matrix

| Module / Feature | UI Exists | Logic Exists | Backend Connected | Verified Working | Evidence & Source Location | Observed Limitations & Gaps |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **Guest Job Discovery** | Yes | Yes | Yes (Fallback) | **IMPLEMENTED AND VERIFIED** | `LandingPage.tsx#L53`, `src/data.ts#L83` | Searches over 19 static seed jobs in `RAW_INITIAL_JOBS`. Supabase `job_posts` table is queried on mount but defaults to seeds if offline. |
| **Authenticated Job Board** | No | Partial | Disconnected | **DISCONNECTED** | `src/App.tsx#L2009`, `BetaNoJobsNotice.tsx` | Navigating to `FindJobs` inside dashboard displays `BetaNoJobsNotice` stating JobMerge does not host native job listings. Native jobs hidden for signed-in users. |
| **Automated Job Ingestion** | No (CLI) | Yes | Yes | **IMPLEMENTED BUT NOT VERIFIED** | `services/pipeline/pipeline_runner.py`, `.github/workflows/ingest_cron.yml` | Python script scrapes SerpAPI/Scrapingdog into Supabase `job_posts`. GitHub Actions cron runs every 6 hours. Requires external API keys (`SERPAPI_KEY`, `SCRAPINGDOG_KEY`). |
| **Deterministic Resume Parser** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `services/deterministicExtractor/`, `DeterministicResumeScanner.tsx` | Sub-100ms regex AST extracts emails, phones, degrees, dates, and matches 1,200+ canonical tech skills without AI hallucination. Verified via `deterministicExtractor.test.ts`. |
| **GoResume Studio (99 Templates)** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `src/components/goresume/`, `src/data/goresumeTemplates.ts` | 99 verified responsive templates. Full editing across all sections, margin/page controls, live zoom, zero fake mock data. Verified via `unifiedResumeWorkflow.test.ts`. |
| **Client-Side DOCX & PDF Export** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `src/utils/resumeExportEngine.ts` | Generates authentic binary `.docx` files via `docx` library and high-resolution PDF downloads via `jspdf` / `html2canvas` / CSS print engine. |
| **AI Resume Scoring (5-Layer ATS)** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `server.ts#L687`, `GoResumeAtsChecker.tsx`, `ResumeScoreChecker.tsx` | Calls Gemini 2.0/2.5 Flash for weighted ATS score (0-100). Gracefully falls back to deterministic mathematical model (`performMathematicalATSAnalysis`) if Gemini key is missing. |
| **Grounded Resume Tailoring** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `services/tailoring/`, `SmartTailorEngine.tsx` | Extracts keywords from JD, generates Google X-Y-Z bullet points via Gemini, validates suggestions via `validator.ts` to prevent invented metrics. Verified via `smartResumeTailoring.test.ts`. |
| **Chrome Extension (Auto-Apply)** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `jobmerge-extension/`, `AutoApplyBot.tsx`, `server.ts#L2898` | Manifest V3 extension with 10-stage state machine, bidirectional DOM event bridge, LinkedIn Easy Apply crawler (926 lines), and SSE live sync to Supabase `applications`. |
| **Application Tracker (Kanban)** | Yes (Code) | Yes | Disconnected | **DISCONNECTED** | `src/components/ApplicationTracker.tsx`, `src/App.tsx#L24` | `ApplicationTracker.tsx` is fully implemented (columns, status change, notes modal, stats), but **is never rendered in `App.tsx`**. Applications are only visible in a small card in `AutoApplyBot.tsx`. |
| **Interactive Career Roadmaps** | Yes | Yes | Yes (Static) | **IMPLEMENTED AND VERIFIED** | `src/components/career-paths/`, `src/data/careerRoadmaps.ts` | Dual-panel layout, React Flow mind maps (`@xyflow/react`), searchable directory, milestone checklists for 8+ tech careers. |
| **Salary Benchmarks & Insights** | Yes | Yes | No (Local) | **PARTIALLY IMPLEMENTED** | `SalaryInsights.tsx`, `src/data.ts#L680` | Displays compensation charts, percentile bands, and role demand based entirely on hardcoded `INITIAL_SALARY_INSIGHTS`. No live database or API connection. |
| **AI Cover Letter Generator** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `CoverLetterGenerator.tsx`, `server.ts#L1753` | Modal launched from Job Details; calls Gemini to generate customized cover letter based on user profile and target role with tone adjustment. |
| **Razorpay Payments & Subscriptions** | Yes | Yes | Mocked on UI | **PARTIALLY IMPLEMENTED** | `PricingModal.tsx#L25`, `server.ts#L95-L180` | Backend endpoints (`/api/create-order`, `/api/verify-payment`) are fully coded with HMAC verification. However, frontend `PricingModal.tsx` bypasses checkout, instantly activating plans for free. |
| **Super Admin Panel & Moderation** | Yes | Yes | Yes | **IMPLEMENTED AND VERIFIED** | `AdminPanel.tsx`, `AdminSignIn.tsx`, `server.ts#L2198-L2650` | Full administrative suite: platform metrics, user table, quota resets, user blocking/suspension, Candidate 360 Dossier modal, and CSV export. |
| **Candidate Persona Answers** | Yes | Yes | Yes (Local) | **IMPLEMENTED AND VERIFIED** | `AutoApplyBot.tsx#L1399`, LocalStorage | Modal in AutoApplyBot allowing candidates to pre-answer common job application questions (salary, notice period, visa, sponsorship) stored for the extension. |
| **Legacy 17-Template Resume Builder** | Yes (Code) | Yes | Disconnected | **ORPHANED / UNMOUNTED** | `ResumeTemplateRenderer.tsx`, `ResumeWizard.tsx`, `AIResumeReview.tsx` | Replaced by GoResume Studio. Older components remain in `src/components/` but are never mounted. |
| **Modular Resume Workflow Steps** | Yes (Code) | Yes | Disconnected | **ORPHANED / UNMOUNTED** | `src/components/goresume/workflow/` (8 files) | `CreateResumeHub.tsx`, `ResumeUploadStep.tsx`, etc. exist as modular stepper components but are not imported into `GoResumeStudio.tsx`. |

---

## 7. Job Discovery & Source Integration Report

### 7.1 How Jobs Actually Enter the Platform
There are **two distinct job mechanisms** in the codebase:

1. **Static In-Memory Seed Data (`src/data.ts`)**:
   - Contains 19 curated software engineering, design, and analytics roles (`RAW_INITIAL_JOBS`).
   - Companies include Google, Microsoft, Stripe, Notion, Figma, Swiggy, Cred, Razorpay, etc.
   - Salaries, experience requirements, and company descriptions are augmented using `getRoleRealisticSpecs()` in `src/data.ts`.
   - Local corporate logos are dynamically mapped via `getCompanyLogo()` using verified assets in `assets/logos/software_companies/` and fallback to Google favicon service.
   - This seed data powers the unauthenticated `LandingPage.tsx` guest search.

2. **Automated Python Pipeline (`services/pipeline/pipeline_runner.py`)**:
   - Designed to run via GitHub Actions (`.github/workflows/ingest_cron.yml`) every 6 hours or via manual trigger.
   - Crawls Google Jobs using **Scrapingdog Google Jobs API** (`https://api.scrapingdog.com/google_jobs`) or **SerpAPI**.
   - Filters out senior management roles using `SENIOR_FILTER_WORDS` (`"senior"`, `"lead"`, `"manager"`, `"director"`, `"architect"`).
   - Classifies jobs into categories (*Students*, *Freshers*, *Graduates*, *Experienced*) based on title keywords.
   - Computes a deterministic SHA-256 hash ID (`generate_job_id`) from `google_{title}_{company}_{location}` to prevent duplicate rows.
   - Inserts new listings into Supabase `job_posts` table.
   - Runs a 30-day retention cleanup sweep deleting listings older than 30 days.

### 7.2 The Dashboard Job Board Paradox
When an authenticated candidate logs into the dashboard and clicks "Find Jobs", `src/App.tsx#L2009` renders `BetaNoJobsNotice.tsx`:
```tsx
{activeDashboardTab === 'FindJobs' && (
  <BetaNoJobsNotice
    onNavigateToAutoApply={() => setActiveDashboardTab('AutoApply')}
    onNavigateToResumeStudio={() => setActiveDashboardTab('JobStudio')}
  />
)}
```
**Finding**: The authenticated dashboard intentionally disables native job browsing in favor of external portal automation via the Chrome Extension. This creates a significant usability disconnect with the Landing Page, which promises a rich job discovery engine.

### 7.3 Platform Integration Breakdown

| Platform | Code Path / Module | How Applications Execute | Verified Status |
| :--- | :--- | :--- | :--- |
| **LinkedIn** | `jobmerge-extension/linkedin-crawler.js` | Full DOM traversal of Easy Apply modals; answers questions; uploads resume; multi-step progression; detects submission confirmation. | **IMPLEMENTED & LOGIC VERIFIED** (926 lines) |
| **Indeed** | `jobmerge-extension/indeed-crawler.js` | Traverses Indeed Apply iframes; handles multi-step questions; injects candidate contact fields. | **IMPLEMENTED & LOGIC VERIFIED** (450 lines) |
| **ZipRecruiter** | `jobmerge-extension/ziprecruiter-crawler.js` | Detects 1-click apply buttons; auto-submits candidate profile. | **IMPLEMENTED & LOGIC VERIFIED** (208 lines) |
| **Glassdoor** | `jobmerge-extension/glassdoor-crawler.js` | Clicks Easy Apply triggers and monitors redirection. | **PARTIALLY IMPLEMENTED** (120 lines) |
| **Naukri** | `jobmerge-extension/naukri-crawler.js` | FastApply button clicker and notification trigger. | **PARTIALLY IMPLEMENTED** (91 lines) |
| **Unstop** | `jobmerge-extension/unstop-crawler.js` | Opportunity card button clicker and registration trigger. | **PARTIALLY IMPLEMENTED** (90 lines) |
| **Lever** | `jobmerge-extension/lever-crawler.js` | Form filler for `input[name="name"]`, `input[name="email"]`, `input[name="urls[LinkedIn]"]`. | **PARTIALLY IMPLEMENTED** (83 lines) |
| **Greenhouse** | `jobmerge-extension/greenhouse-crawler.js` | Standard ATS field injector and submit button clicker. | **PARTIALLY IMPLEMENTED** (81 lines) |

---

## 8. Resume Extraction, Analysis & Tailoring Report

### 8.1 Document Ingestion & Parsing Architecture
The platform features a multi-tiered document processing pipeline capable of running both client-side in the browser and server-side in Node.js:

```
[ Uploaded File: .pdf or .docx ]
            │
            ▼
┌───────────────────────────────────────────────┐
│ Stage 1: Format Detection & Validation        │
│ (Magic bytes & MIME check via fileValidator)  │
└───────────────────────┬───────────────────────┘
                        │
            ┌───────────┴───────────┐
            ▼                       ▼
┌────────────────────────┐  ┌────────────────────────┐
│ PDF Extractor          │  │ DOCX Extractor         │
│ (pdfjs-dist / pdf-parse│  │ (mammoth decoder)      │
└───────────┬────────────┘  └───────────┬────────────┘
            └───────────┬───────────────┘
                        │ Raw Clean Text
                        ▼
┌───────────────────────────────────────────────┐
│ Stage 2: Deterministic Extraction Engine      │
│ (services/deterministicExtractor/engine.ts)   │
│ • contactParser.ts: Email, phone, socials     │
│ • dateParser.ts: ISO tenure normalizer        │
│ • educationParser.ts: Degrees, GPA, schools   │
│ • experienceParser.ts: Roles, companies       │
│ • skillsParser.ts: 1,200+ canonical terms     │
│ • validationEngine.ts: Anomaly detector       │
└───────────────────────┬───────────────────────┘
                        │ Normalized Fact Model
                        ▼
┌───────────────────────────────────────────────┐
│ Stage 3: Isomorphic Classification & AI Bridge│
│ (src/utils/resumeClassifier.ts + Gemini API)  │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│ Stage 4: GoResumeEditor & Template Renderer   │
│ (Zero fake data, 99 live certified templates) │
└───────────────────────────────────────────────┘
```

1. **Extraction Libraries**:
   - `mammoth` extracts raw text and styling from `.docx` files.
   - `pdfjs-dist` and `pdf-parse` extract text streams from `.pdf` files.
   - `browserDocumentExtractor.ts` allows direct, zero-server text extraction in the browser using bundled PDF.js worker.
   - A scanned-document guard checks if extracted non-whitespace text is under 80 characters, returning HTTP 422 (`ocr_required`) rather than hallucinating.

2. **Deterministic Engine (`services/deterministicExtractor/`)**:
   - Eliminates AI hallucination by enforcing strict regular expressions and AST parsers.
   - Matches candidate skills against a verified dictionary of **1,200+ canonical technical terms** (`skillsParser.ts`).
   - Normalizes all dates to ISO 8601 (`YYYY-MM`) or relative tenures.

3. **Resume Storage & Versioning**:
   - Managed via `services/deterministicDb.ts` and Supabase `resumes` and `resume_versions` tables.
   - Stores the complete resume as a structured `JSONB` document alongside `file_hash` and `parser_version`.
   - In-memory `Map` fallback ensures zero latency if database writes are delayed.

4. **Resume Tailoring & Anti-Hallucination Guard**:
   - Implemented in `services/tailoring/tailoringEngine.ts` and `SmartTailorEngine.tsx`.
   - Accepts a target Job Description, runs `jdAnalyzer.ts` to identify required competencies, and prompts Gemini 2.5 Flash to re-phrase experience bullets into Google's X-Y-Z formula: *"Accomplished [X] as measured by [Y], by doing [Z]"*.
   - **Critical Validation Layer (`services/tailoring/validator.ts`)**: Every AI suggestion passes through `validateSuggestionIntegrity()`. If the AI invents new companies, claims ungrounded numerical metrics (e.g. inventing a "$5M cost reduction" not in the original resume), or introduces unverified credentials, the suggestion is **automatically rejected**.

5. **Export Capabilities**:
   - **DOCX Export**: Implemented in `src/utils/resumeExportEngine.ts` using the official `docx` npm library. Produces authentic Microsoft Word OOXML files with styled headings, bold role titles, bullet lists, and embedded metadata.
   - **PDF Vector Export**: Renders via CSS print styles (`@media print`) and triggers browser PDF printing (`window.print()`) or `jspdf` canvas rendering with page dimension controls (A4: 210x297mm, Letter: 215.9x279.4mm).

---

## 9. Chrome Extension & Auto-Apply Report

### 9.1 Manifest & Permissions Inspection
- **Directory**: `jobmerge-extension/`
- **Manifest Version**: 3 (`manifest_version: 3`)
- **Extension Name**: *"JobMerge AI Multi-Portal Auto-Applier"* (`version: 2.3.0`)
- **Permissions**:
  - `tabs`, `activeTab`, `scripting`, `storage`, `webNavigation`
- **Host Permissions**:
  - `https://*.linkedin.com/*`, `https://*.indeed.com/*`, `https://*.ziprecruiter.com/*`, `https://*.glassdoor.com/*`, `https://*.naukri.com/*`, `https://*.unstop.com/*`, `https://*.lever.co/*`, `https://*.greenhouse.io/*`
  - Localhost & production web origins: `http://localhost:*/*`, `http://127.0.0.1:*/*`, `https://*.vercel.app/*`, `https://*.jobmerge.com/*`

### 9.2 Extension Architecture & Communication Bridge
The extension communicates with the JobMerge web dashboard without external dependencies or cloud polling:

```mermaid
sequenceDiagram
    participant WebApp as JobMerge Dashboard (AutoApplyBot.tsx)
    participant DOM as Shared DOM Window
    participant Sync as dashboard-sync.js (Content Script)
    participant Worker as background.js (Service Worker)
    participant Crawler as Platform Crawler (e.g. linkedin-crawler.js)
    participant Server as Express Server (/api/auto-apply/sync)

    WebApp->>DOM: window.dispatchEvent('JOBMERGE_PING')
    DOM->>Sync: Receives PING
    Sync->>Worker: Checks chrome.storage.local (currentState, appliedCount)
    Sync->>DOM: window.dispatchEvent('JOBMERGE_PONG', { ready: true, version: '2.3.0' })
    DOM-->>WebApp: Updates UI: "Extension Connected (v2.3.0)"

    WebApp->>DOM: window.dispatchEvent('JOBMERGE_START_BOT', { portal, limit, keyword })
    DOM->>Sync: Receives START_BOT
    Sync->>Worker: chrome.runtime.sendMessage({ action: 'START_BOT' })
    Worker->>Worker: Sets state: 'initializing' -> 'scanning'
    Worker->>Crawler: Injects / navigates target portal tab
    
    Crawler->>Crawler: Executes Form Filling & Submissions
    Crawler->>Worker: chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company })
    Crawler->>Server: POST /api/auto-apply/sync { jobTitle, company, platform, userEmail }
    Server->>WebApp: Server-Sent Events (SSE) broadcast to live terminal
```

### 9.3 Explicit 10-Stage Execution State Machine
Defined in `background.js` and observed by `AutoApplyBot.tsx`:
1. `idle`: Bot ready, waiting for user configuration.
2. `initializing`: Saving criteria, opening target search tab.
3. `scanning`: Inspecting job listing cards on portal.
4. `evaluating`: Checking role title, seniority filter, and duplicate status.
5. `preparing_application`: Clicking Easy Apply and opening modal.
6. `filling_form`: Injecting candidate details and pre-answering questions.
7. `submitting`: Clicking review and final submit button.
8. `verifying_result`: Checking for submission confirmation dialogue.
9. `syncing`: Broadcasting outcome to server and Supabase.
10. `completed`: Goal reached (e.g. 15/15 applied).
- **Auxiliary States**: `paused`, `needs_user_input` (triggers when sensitive legal or visa questions appear), `cancelled`, `failed`.

### 9.4 Candidate Safety & Zero-Hallucination Policy
In `jobmerge-extension/linkedin-crawler.js#L540-L580`, questions containing sensitive keywords (`"sponsorship"`, `"visa"`, `"clearance"`, `"disability"`, `"veteran"`, `"felony"`, `"criminal"`) are **never auto-guessed**. The crawler transitions the state machine to `needs_user_input`, plays an audio chime, and pauses execution until the candidate manually confirms their answer.

---

## 10. Application Tracking & Synchronization Report

### 10.1 Authoritative Database Table (`applications`)
Applications are persisted in Supabase using the following schema:
- `id`: Text / UUID primary key.
- `user_email`: Foreign key to `profiles(email)` on delete cascade.
- `job_id`: Target job identifier.
- `job_title`: Position title.
- `company`: Employer name.
- `logo_url`: Company logo image URL.
- `applied_date`: ISO date string (`CURRENT_DATE`).
- `status`: `'Applied'` | `'Interviewing'` | `'Offered'` | `'Rejected'`.
- `notes`: Candidate notes or extension tracking metadata.
- `created_at`: Timestamp.

### 10.2 Live Server-Sent Events (SSE) Hub
- Implemented in `server.ts#L2885-L2950`.
- Clients connect via `GET /api/auto-apply/live-stream`.
- When the extension submits an application, it calls `POST /api/auto-apply/sync`.
- The Express server inserts the application into Supabase `applications` and immediately broadcasts an SSE message to all connected browsers, enabling real-time terminal and counter updates without page reloads.

### 10.3 Disconnected UI Finding: The Missing Kanban Tracker
While the backend, database, and real-time synchronization are fully functional, **the visual Kanban board component (`src/components/ApplicationTracker.tsx`) is completely absent from the rendered dashboard**.
- In `src/App.tsx#L24`, `ApplicationTracker` is imported lazily.
- In `src/App.tsx#L162`, `'Applications'` exists in the tab type definition.
- However, inside the `main` JSX block (`src/App.tsx#L1988-L2190`), there is **no `{activeDashboardTab === 'Applications' && <ApplicationTracker ... />}` block**.
- Consequently, users have no way to view their full pipeline, drag cards across stages (*Interviewing*, *Offered*, *Rejected*), or add notes. They only see a truncated list of recent applications inside `AutoApplyBot.tsx`.

---

## 11. Backend, API & Database Overview

### 11.1 Express API Endpoints Inventory (`server.ts`)

| HTTP Method | Route | Purpose | Tech / Service |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/create-order` | Creates a Razorpay checkout order with specified amount | Razorpay SDK |
| `POST` | `/api/verify-payment` | Verifies cryptographic HMAC SHA-256 signature and upgrades user plan | Crypto / Supabase |
| `POST` | `/api/auto-apply/start` | Initializes extension auto-apply session | Memory State |
| `GET` | `/api/auto-apply/status` | Returns running state, logs, and stats | Memory State |
| `GET` | `/api/auto-apply/live-view` | Returns live screenshot from legacy Python runner (if present) | File System |
| `GET` | `/api/auto-apply/report` | Returns CSV summary of applied/failed jobs from legacy Python runner | CSV Parser |
| `POST` | `/api/auto-apply/stop` | Halts active auto-apply session and broadcasts stop event | SSE Hub |
| `GET` | `/api/auto-apply/history` | Returns historical applied jobs JSON | File System |
| `POST` | `/api/auto-apply/sync` | Ingests completed application from extension, writes to Supabase, broadcasts SSE | Supabase / SSE Hub |
| `GET` | `/api/auto-apply/live-stream` | Server-Sent Events (SSE) persistent stream for live dashboard logs | Express SSE |
| `POST` | `/api/resume-review` | 5-layer ATS scoring against job description | Gemini Flash / Math Engine |
| `POST` | `/api/score-traceable` | Traceable scoring with citation evidence | `scoringEngine.ts` |
| `POST` | `/api/parse-resume` | Extracts text and structured profile from uploaded PDF/Word | `resumeParser.ts` |
| `POST` | `/api/resumes` | Stores parsed resume in Supabase and in-memory store | `deterministicDb.ts` |
| `GET` | `/api/resumes/:id` | Retrieves canonical resume by ID | Supabase / Memory |
| `POST` | `/api/resumes/:id/reprocess` | Re-executes deterministic extraction on original file buffer | `engine.ts` |
| `GET` | `/api/resumes/:id/raw` | Returns raw text and section blocks | `deterministicDb.ts` |
| `PUT` | `/api/resumes/:id` | Updates structured resume contents | Supabase / Memory |
| `GET` | `/api/resumes/user/:email` | Lists all saved resumes for candidate | Supabase DB |
| `POST` | `/api/resumes/save` | Direct upsert of resume document | Supabase DB |
| `DELETE` | `/api/resumes/delete/:id` | Deletes a resume document | Supabase DB |
| `POST` | `/api/analyze-jd` | Extracts required skills and tech stack from job description text | `jdAnalyzer.ts` |
| `POST` | `/api/optimize-resume-for-jd` | Synthesizes improved bullets incorporating JD keywords | Gemini Flash |
| `POST` | `/api/tailor-resume` | Grounded tailoring with anti-hallucination validation | `tailoringEngine.ts` |
| `POST` | `/api/generate-cover-letter` | Generates customized cover letter for candidate and target job | Gemini Flash |
| `POST` | `/api/synthesize-resume` | Synthesizes full tailored resume data object | Gemini Flash |
| `POST` | `/api/admin/login` | Authenticates super admin with password | `.env` credentials |
| `GET` | `/api/admin/metrics` | Computes platform metrics (users, scans, apps, MRR) | Supabase DB / Store |
| `GET` | `/api/admin/users` | Lists all users with governance and usage stats | Supabase DB / Store |
| `GET` | `/api/admin/user/:email/details`| Full Candidate 360 dossier (profile, apps, resumes, audit) | Supabase DB |
| `POST` | `/api/admin/user/plan` | Sets user plan tier (Free, Pro, VIP) | Supabase DB / Store |
| `POST` | `/api/admin/user/status` | Sets user status (`active`, `suspended`, `blocked`) with reason | Supabase DB / Store |
| `POST` | `/api/admin/user/reset-usage` | Resets candidate usage counters | Supabase DB / Store |
| `GET` | `/api/admin/audit-logs` | Lists administrative audit log history | Supabase DB / Store |
| `GET` | `/api/admin/export` | Generates and downloads CSV of all platform users | CSV Generator |
| `GET` | `/api/user/subscription-status`| Returns candidate's active plan limits and quotas | `adminStore.ts` |
| `GET` | `/api/config/keys` | Returns sanitized configuration flags (no secrets) | Express |
| `GET` | `/api/user/profile` | Fetches candidate profile for extension sync | Supabase DB |

### 11.2 Supabase Database Schemas
The database contains 9 PostgreSQL tables across public schema:
1. `profiles`: Candidate accounts (`email` PK, `name`, `role`, `skills`, `experience_years`, `desired_salary`, `plan`, `usage`, `status`, `is_admin`, `quota_overrides`).
2. `job_posts`: Aggregated job listings (`id` PK, `title`, `company`, `original_url`, `tags`, `platform`, `status`, `salary_range`, `experience_required`, `category`).
3. `saved_jobs`: Bookmarks (`user_email`, `job_id` composite PK).
4. `applications`: Application tracker (`id` PK, `user_email`, `job_id`, `job_title`, `company`, `applied_date`, `status`, `notes`).
5. `resumes`: Master and tailored resumes (`id` UUID PK, `user_email`, `title`, `template_id`, `content` JSONB, `is_master`, `master_resume_id`, `target_job_id`).
6. `resume_versions`: Historical snapshots (`id` UUID PK, `resume_id`, `version_number`, `snapshot_content` JSONB).
7. `ats_scans`: Audit history (`id` UUID PK, `user_email`, `resume_id`, `overall_score`, `category_breakdown` JSONB).
8. `custom_job_descriptions`: Pasted target JDs (`id` PK, `user_email`, `title`, `raw_text`, `categorized_keywords` JSONB).
9. `admin_audit_logs`: Governance tracking (`id` UUID PK, `admin_email`, `target_user_email`, `action`, `previous_state`, `new_state`, `reason`).

---

## 12. UI/UX & Usability Issues (Evidence-Backed)

1. **Job Board Disconnect Between Guest and Authenticated States**:
   - **Evidence**: `LandingPage.tsx#L53` filters and showcases jobs with search inputs and category filters. However, in `App.tsx#L2009`, clicking "Find Jobs" after signing in displays `BetaNoJobsNotice.tsx`, telling users that JobMerge doesn't host jobs.
   - **Impact**: Severe user confusion. Candidates expect to search and manage jobs natively after signing up, but are immediately blocked with a banner directing them to leave the site.

2. **Unmounted Application Tracker (Lost Core Feature)**:
   - **Evidence**: `ApplicationTracker.tsx` exists as a complete 369-line Kanban board with stage columns (*Applied*, *Interviewing*, *Offered*, *Rejected*) and custom notes. However, it is never included in the render tree in `src/App.tsx`.
   - **Impact**: Candidates who auto-apply to 30 jobs cannot organize, track, or advance those applications in a pipeline.

3. **Mocked Payment Checkout Flow**:
   - **Evidence**: `PricingModal.tsx#L25-L28` defines `handleCheckout` as:
     ```tsx
     const handleCheckout = async (planTier) => {
       onSelectPlan?.(planTier);
       onClose();
     };
     ```
   - **Impact**: Any user can select "Accelerator" or "Pro" and receive instant, unlimited access without paying. The backend Razorpay integration is completely bypassed.

4. **Inconsistent Navigation Structure**:
   - **Evidence**: The desktop sidebar was condensed to 3 items (*Dashboard*, *Resume Studio*, *Auto Apply*). However, internal buttons inside `UnifiedDashboardHub.tsx` navigate to hidden tabs like `'Salaries'`, `'Saved'`, `'ResumeScoreChecker'`, and `'Profile'` that have no corresponding sidebar navigation items, leaving users stranded without a clear way back.

5. **Dual Authentication Systems**:
   - **Evidence**: Clerk Auth handles user authentication (`@clerk/nextjs`). Simultaneously, `App.tsx#L233-L250` contains a hardcoded `handleAdminQuickLogin` function that instantly creates a session for `avasarama04@gmail.com` with VIP privileges upon clicking a footer link.

6. **Redundant Duplicate Modals**:
   - **Evidence**: Template selection can be initiated from `AutoApplyTemplateSelectorModal.tsx`, `GoResumeTemplateGalleryModal.tsx`, `TemplateSelectionStep.tsx`, and `ResumeWizard.tsx`. Four separate dialogs exist in the codebase for picking templates.

---

## 13. Known Bugs, Incomplete Flows & Integration Gaps

1. **Dead Legacy Glue Code in `server.ts`**:
   - **Lines 277, 288-289, 2744-2745, 2842**: `server.ts` attempts to read CSV files and write Python configuration files in `Auto_job_applier_linkedIn-main/config/personals.py` and `Auto_job_applier_linkedIn-main/logs/live.png`. This legacy Python Selenium system has been replaced by the Chrome Extension, leaving obsolete file I/O operations.

2. **Unused Third-Party Repository (`hiring-agent-main/`)**:
   - An entire external Python hiring agent repo sits in the root folder without a single reference in the application code.

3. **Orphaned Workflow Components (`src/components/goresume/workflow/`)**:
   - 8 modular components (`CreateResumeHub.tsx`, `ResumeUploadStep.tsx`, `ResumeScratchStep.tsx`, `TemplateSelectionStep.tsx`, `ResumeDesignStep.tsx`, `ResumeTailorStep.tsx`, `ResumeReviewStep.tsx`, `ResumeExportStep.tsx`) were created as an alternative wizard but are completely unmounted.

4. **Clerk JWT Secret Mismatch Fallback**:
   - In `src/App.tsx#L338-L342` and `src/App.tsx#L620-L627`, when Clerk issues a JWT for Supabase, Supabase often returns error `PGRST301` (JWT secret mismatch). The code catches this and falls back to the public anonymous Supabase client. While functional, it indicates that Clerk-to-Supabase JWT signing is not properly synchronized.

---

## 14. Security & Data-Handling Concerns

> [!CAUTION]
> **Overly Permissive Supabase RLS Policies**:
> In `migrations/002_launch_optimizations.sql#L54-L59`, Row Level Security is configured with:
> ```sql
> CREATE POLICY "Allow anon access to resumes" ON public.resumes FOR ALL TO anon USING (true) WITH CHECK (true);
> ```
> This grants anonymous, unauthenticated read/write/delete access to candidate resumes stored in Supabase. Any client holding the public anon key can query or overwrite any candidate's resume.

> [!WARNING]
> **Client-Side Admin Bypass**:
> In `src/App.tsx#L230-L250`, admin privileges are granted if `userProfile.email === 'avasarama04@gmail.com'`. The quick-login button `onAdminLogin={handleAdminQuickLogin}` allows anyone inspecting the landing page footer to simulate an admin session on the frontend.

> [!NOTE]
> **Public Key Exposure in Next.js Environment**:
> In `next.config.mjs#L12`, `NEXT_PUBLIC_GEMINI_API_KEY` is mapped from server environment variables into the client bundle. If set, this exposes the Gemini API key to the browser network tab. Calls to Gemini should strictly route through the backend proxy (`server.ts`).

---

## 15. Testing Performed & Verification Status

### 15.1 Tests Executed During Audit
All tests were executed non-destructively using `tsx`:

1. **TypeScript Static Type Check**:
   - Command: `npm run lint` (`tsc --noEmit`)
   - **Result: PASSED (0 errors)** across the entire TypeScript codebase.
2. **ATS Core Templates Test**:
   - Command: `npx tsx tests/atsCoreTemplates.test.ts`
   - **Result: PASSED (45 / 45 assertions passed)**. Verified all 6 core ATS templates, 99%+ ATS guarantee, recommended roles, and default preference.
3. **Unified Resume Studio Workflow Test**:
   - Command: `npx tsx tests/unifiedResumeWorkflow.test.ts`
   - **Result: PASSED (16 / 16 test groups passed)**. Verified 99-template catalog integrity, deterministic fact extraction, empty scratch initialization, reclassification logic, and DOCX binary generation.
4. **Auto-Apply Website-to-Extension Workflow Test**:
   - Command: `npx tsx tests/autoApplyExtensionWorkflow.test.ts`
   - **Result: PASSED (18 / 18 test groups passed)**. Verified MV3 permissions, DOM event contracts, pre-flight checks, 10-stage execution state machine, and sensitive question pause policy.

### 15.2 What Remains Unverified (Runtime Limitations)
- **Live Portal Crawling**: Testing real automated submissions on LinkedIn or Indeed was not executed to prevent unauthorized account actions or platform bot triggers.
- **External API Connectivity**: Supabase live cloud operations and live Razorpay payments were not triggered.

---

## 16. Dependencies & Constraints for Future Redesign

When planning a product or UI/UX redesign, the following technical contracts **must be preserved**:

1. **Browser Extension DOM Event Contract**:
   - The Chrome Extension strictly depends on specific DOM events: `JOBMERGE_PING`, `JOBMERGE_PONG`, `JOBMERGE_START_BOT`, `JOBMERGE_PAUSE_BOT`, `JOBMERGE_RESUME_BOT`, `JOBMERGE_STOP_BOT`.
   - The extension reads candidate credentials and host URLs from `#jobmerge-sync-auth` data attributes (`data-token`, `data-api-url`, `data-user-email`). Changing these will break the extension.

2. **Server-Sent Events (SSE) Stream Contract**:
   - The `/api/auto-apply/live-stream` endpoint expects event payloads containing `{ status, log, applied, failed, targetLimit, currentJob }`.

3. **Canonical Resume Schema (`services/deterministicExtractor/types.ts`)**:
   - The `CanonicalResume` data contract governs all parser outputs, scoring calculations, and tailoring suggestions.

4. **GoResume Template Model (`src/data/goresumeTemplates.ts`)**:
   - The 99 templates depend on the `ResumeData` interface (`personal`, `summary`, `experience`, `education`, `skills`, `projects`, `certifications`).

---

## 17. Questions Requiring Product-Owner Clarification

Before proceeding with any UI/UX redesign or implementation, the product owner must clarify:

1. **Core Value Proposition**: Is JobMerge primarily an **Autonomous Application & Resume Tool** (as indicated by the recent pivot and `BetaNoJobsNotice.tsx`), or should native **Job Aggregation and Discovery** be restored to the authenticated dashboard?
2. **Application Pipeline UI**: Should the unmounted Kanban `ApplicationTracker.tsx` be restored as a primary dashboard destination so candidates can track jobs across stages (*Applied*, *Interviewing*, *Offered*, *Rejected*)?
3. **Monetization Reality**: Should Razorpay payments be enforced with real transaction modals, or is JobMerge intentionally operating as a 100% free beta product?
4. **Repository Housekeeping**: Can the external cloned folders (`Auto_job_applier_linkedIn-main/` and `hiring-agent-main/`) and orphaned components (`src/components/goresume/workflow/`, `ResumeTemplateRenderer.tsx`) be safely pruned?
5. **Database Security**: Should Supabase RLS policies on `resumes` and `applications` be restricted to authenticated user sessions (`auth.uid()`) rather than public anonymous access?

---

## 18. Final Executive Summary Scorecard

```
┌────────────────────────────────────────────────────────────────────────┐
│                      JOBMERGE PLATFORM AUDIT SCORECARD                 │
├────────────────────────────────────────────────────────────────────────┤
│  1. What Definitely Works:                                             │
│     • GoResume Studio (99 templates, live rendering, full editing).   │
│     • Pure client-side DOCX binary and vector PDF export.              │
│     • Deterministic fact extraction & 5-layer ATS scoring.             │
│     • Chrome Extension (MV3) DOM event handshake & state machine.      │
│     • Grounded AI tailoring with anti-hallucination validation.        │
│     • Super Admin panel, user moderation & Candidate 360 dossier.     │
│     • TypeScript compilation (0 errors across entire codebase).        │
├────────────────────────────────────────────────────────────────────────┤
│  2. What Appears Broken:                                               │
│     • Pricing checkout: Razorpay is bypassed; all plans activate free. │
│     • Supabase RLS policies: Resumes table allows public anon writes.  │
│     • Clerk-to-Supabase JWT validation fails and falls back to anon.   │
├────────────────────────────────────────────────────────────────────────┤
│  3. What is Incomplete:                                                │
│     • Salary Insights: Driven entirely by static mock data.            │
│     • Crawlers for Naukri, Unstop, Lever, Greenhouse (basic clickers). │
├────────────────────────────────────────────────────────────────────────┤
│  4. What is Disconnected / Orphaned:                                   │
│     • ApplicationTracker.tsx (Kanban board exists but never rendered). │
│     • FindJobs dashboard tab (replaced by BetaNoJobsNotice banner).    │
│     • 8 workflow step components in src/components/goresume/workflow/. │
│     • Legacy 17-template builder (ResumeWizard, AIResumeReview).       │
│     • hiring-agent-main/ (Unused third-party repo).                    │
│     • Auto_job_applier_linkedIn-main (Legacy Python Selenium bot).     │
└────────────────────────────────────────────────────────────────────────┘
```
