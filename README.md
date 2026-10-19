# JobMerge 💼🚀
> **The All-In-One Intelligent Job Search, Resume Studio & Autonomous Application Ecosystem.**

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Chrome Extension](https://img.shields.io/badge/Chrome_Extension-MV3-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/)

---

## 📌 Overview

**JobMerge** is a modern, high-concurrency career platform tailored for job seekers—ranging from fresh graduates and students to seasoned engineering leaders. It pairs an AI-powered job search engine with an automated resume optimization studio, application tracking dashboard, and an autonomous browser extension that auto-applies across major hiring portals.

---

## 🌟 Core Feature Matrix

| Feature | Description | Tech Stack / Engine |
| :--- | :--- | :--- |
| **Smart Job Discovery** | Instant keyword and multi-facet filtering (Experience level, remote/hybrid, job type) with verified local tech logos. | Next.js App Router, Supabase, Local Asset Engine |
| **Resume Studio & Templates** | Interactive resume editor supporting 8+ modern ATS-friendly templates with live preview, export, and universal section editing. | React 19, Motion, Lucide Icons, Canvas/PDF |
| **AI Resume Scoring & Match** | Dynamic matching score against any job description, pinpointing keywords, missing requirements, and Google X-Y-Z formula tips. | Google Gemini API (`@google/genai`), Custom Heuristics |
| **Deterministic Fact Extractor** | Rule-based extraction engine that extracts dates, contact information, education, work experience, and verified technical skills without AI hallucination. | Custom AST Parsers, `pdf-parse`, `mammoth` |
| **Unstoppable Auto-Apply Bot** | Automated multi-portal job crawler that navigates forms, fills candidate answers, and applies autonomously. | Chrome Extension MV3, DOM Crawlers |
| **Real-Time Application Tracker** | Kanban-style and list tracking for applications across statuses (`Applied`, `Interviewing`, `Offered`, `Rejected`) with live SSE updates. | Server-Sent Events (SSE), Supabase DB |
| **Salary & Market Insights** | Visualized compensation bands, percentile metrics, and geographic compensation trends. | Responsive Charting, Industry Aggregations |
| **Daily Ingestion Pipeline** | Automated Python scraping pipeline with SHA-256 deduplication and 30-day retention pruning. | Python 3.10+, SerpAPI, Scrapingdog, GitHub Actions |
| **Pro Monetization & Billing** | Subscription plans with integrated live payment gateway processing. | Razorpay SDK, Secure HMAC Verification |

---

## 🏗️ High-Level Architecture

```mermaid
flowchart TD
    User([Job Seeker / Candidate])

    subgraph Client ["Client Layer (Next.js 16 + React 19)"]
        Landing[Landing Page & Auth]
        FindJobs[Job Discovery & Search]
        ResumeStudio[Resume Studio & ATS Templates]
        Tracker[Application Tracker Dashboard]
        Salary[Salary Insights & Trends]
    end

    subgraph Extension ["Browser Extension (Chrome MV3)"]
        Crawlers[Crawlers: LinkedIn, Indeed, Glassdoor, Greenhouse, Lever, Naukri, Unstop]
        AutoApplyWorker[Background Script & Form Filler]
        SyncBridge[Dashboard Sync Bridge]
    end

    subgraph Backend ["Backend Proxy & API (Express + TSX)"]
        RateLimit[Compression & Rate Limiting]
        ResumeAPI[Resume Parser & Fact Extractor]
        GeminiProxy[Gemini AI Scoring Engine]
        SyncEndpoint["/api/auto-apply/sync & SSE Stream"]
        PaymentAPI[Razorpay Order & Webhook Engine]
    end

    subgraph Storage ["Cloud Infrastructure & External APIs"]
        Supabase[(Supabase PostgreSQL: Jobs, Profiles, Applications)]
        GeminiCloud[Google Gemini LLM]
        RazorpayGateway[Razorpay Payment API]
        PythonCron[GitHub Actions Ingestion Pipeline]
    end

    User --> Client
    User --> Extension
    Client <--> Backend
    Extension -- Sync Applications --> SyncEndpoint
    Backend <--> Supabase
    Backend <--> GeminiCloud
    Backend <--> RazorpayGateway
    PythonCron -- Ingest & Deduplicate --> Supabase
```

---

## 📂 Project Directory Structure

```
jobmerge/
├── .github/
│   └── workflows/
│       └── ingest_cron.yml            # Daily cron workflow for automated job ingestion
├── api/
│   └── index.ts                       # Serverless API entrypoint
├── assets/
│   └── logos/
│       ├── job_websites/              # High-res portal logos (LinkedIn, Glassdoor, etc.)
│       └── software_companies/        # Verified corporate logos (Google, Meta, Apple, etc.)
├── jobmerge-extension/                # Chrome Extension (Manifest V3)
│   ├── background.js                  # Extension service worker & badge manager
│   ├── dashboard-sync.js              # Live bridge syncing applied jobs with web app
│   ├── manifest.json                  # Extension permissions & content script definitions
│   ├── popup.html / popup.js          # Extension popup UI & configuration
│   └── *-crawler.js                   # Platform crawlers (LinkedIn, Indeed, Greenhouse, Lever...)
├── public/
│   ├── resume_templates_all/          # 8+ Standalone responsive ATS resume templates
│   └── ...                            # Static icons, branding assets, and favicon
├── services/
│   ├── deterministicExtractor/        # Rule-based zero-hallucination parser
│   │   ├── contactParser.ts           # Email, phone, LinkedIn, GitHub extractor
│   │   ├── dateParser.ts              # ISO & relative date normalizer
│   │   ├── documentParser.ts          # PDF/DOCX stream decoder
│   │   ├── educationParser.ts         # Degrees, GPA, institutions extractor
│   │   ├── experienceParser.ts        # Roles, companies, responsibilities parser
│   │   ├── skillsParser.ts            # Canonical tech skill dictionary matcher
│   │   └── engine.ts                  # Orchestration pipeline
│   ├── pipeline/
│   │   ├── pipeline_runner.py         # Python job scraping & deduplication engine
│   │   └── requirements.txt           # Python pipeline dependencies
│   ├── deterministicDb.ts             # Deterministic data persistence layer
│   ├── extractionJobManager.ts        # Async queue manager for large document parsing
│   ├── jdAnalyzer.ts                  # Job description keyword & requirement extractor
│   └── resumeParser.ts                # PDF/Word text extractor and sanitizer
├── src/
│   ├── app/                           # Next.js App Router root
│   │   ├── globals.css                # Tailwind CSS v4 design tokens
│   │   ├── layout.tsx                 # Root layout & Clerk Auth Provider
│   │   └── page.tsx                   # Dynamic client hydration entry
│   ├── components/
│   │   ├── AdminPanel.tsx             # Administrative metrics & user management
│   │   ├── AIResumeReview.tsx         # AI resume scoring & Google X-Y-Z analysis
│   │   ├── ApplicationTracker.tsx     # Kanban/List job application tracker
│   │   ├── AutoApplyBot.tsx           # Auto-Apply strategy wizard & stream monitor
│   │   ├── CoverLetterGenerator.tsx   # AI-generated customized cover letters
│   │   ├── DeterministicResumeScanner.tsx # Visual fact inspection interface
│   │   ├── JobDescriptionOptimizer.tsx # Match score booster & keyword inserter
│   │   ├── JobStudio.tsx              # Combined resume creation & optimization workspace
│   │   ├── LandingPage.tsx            # Marketing landing page with guest job search
│   │   ├── PricingModal.tsx           # Razorpay checkout modal
│   │   ├── ResumeBuilder.tsx          # Structured resume form editor
│   │   ├── ResumeStudio.tsx           # Full-fledged multi-template resume design studio
│   │   ├── ResumeTemplateRenderer.tsx # High-fidelity HTML/CSS template renderer
│   │   ├── SalaryInsights.tsx         # Compensation bands & salary benchmark charts
│   │   ├── SignIn.tsx / SignUp.tsx    # Auth modals
│   │   └── UserProfileManager.tsx     # Candidate profile & skills manager
│   ├── App.tsx                        # Master application state router
│   ├── data.ts                        # Seed data, fallbacks, and logo lookup helpers
│   ├── supabaseClient.ts              # Supabase browser & service role client
│   └── types.ts                       # Shared TypeScript models and interfaces
├── tests/
│   └── applicationsSync.test.ts       # Supabase applications schema verification test
├── .env.example                       # Environment variable template
├── next.config.mjs                    # Next.js 16 configuration
├── package.json                       # Scripts and Node dependencies
├── server.ts                          # Express production server, SSE stream, & API proxy
├── tsconfig.json                      # TypeScript compilation configuration
└── vite.config.ts                     # Legacy client build configuration
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
# Server Port
PORT=3001

# Google Gemini API Key (Required for AI Resume Review & Optimization)
GEMINI_API_KEY="AIzaSy..."

# Supabase Credentials
SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
SUPABASE_ANON_KEY="eyJhbGciOi..."
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOi..."

# Frontend Client Public Variables (Next.js / Vite compatibility)
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOi..."
VITE_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
VITE_SUPABASE_ANON_KEY="eyJhbGciOi..."

# Clerk Authentication (Optional / Integrated)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Razorpay Payment Gateway (Production / Test Keys)
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your_razorpay_secret"

# Job Ingestion Pipeline Keys (Optional: for Python runner)
SERPAPI_KEY="your_serpapi_key"
SCRAPINGDOG_KEY="your_scrapingdog_key"
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v20.x or v22.x LTS
- **npm**: v10.x+
- **Python**: 3.10+ (only required if running the ingestion scraper)
- **Google Chrome** (for testing the auto-apply extension)

### 2. Install Dependencies
```bash
npm install
```

### 3. Running the Development Environment

You can run either the Next.js App Router dev server or the full Express API backend:

**Option A: Run Next.js Frontend**
```bash
npm run dev
# Available at http://localhost:3000
```

**Option B: Run Full Express Backend + API Proxy**
```bash
npm run dev:server
# Express server listening at http://localhost:3001
```

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🧩 Chrome Extension Installation

The **JobMerge Extension** enables one-click auto-apply across LinkedIn, Indeed, Glassdoor, Greenhouse, Lever, and Naukri:

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Toggle **Developer mode** in the top-right corner.
3. Click **Load unpacked**.
4. Select the `jobmerge-extension` folder in the project directory.
5. The JobMerge badge will appear in your Chrome toolbar. Applications submitted through the extension automatically synchronize to your web dashboard in real time!

---

## 🐍 Automated Ingestion Pipeline

To run the job scraper manually:

```bash
# 1. Install Python requirements
pip install -r services/pipeline/requirements.txt

# 2. Run the ingestion runner
python services/pipeline/pipeline_runner.py
```

The pipeline:
1. Queries external job APIs for fresh openings.
2. Filters out irrelevant or miscategorized senior listings.
3. Computes a deterministic SHA-256 hash to prevent duplicates.
4. Purges expired listings older than 30 days.

---

## 🧪 Testing

Run the automated integration tests to verify database schema compliance and real-time synchronization:

```bash
npx tsx tests/applicationsSync.test.ts
```

---

## 📄 Documentation Sitemap

For complete technical and architectural clarity:

- 📘 [**WORKFLOW.md**](file:///c:/Users/deven/Downloads/jobmerge/WORKFLOW.md) — Detailed operational workflows, user journeys, extension lifecycle, and SSE sync.
- 📜 [**CHANGELOG.md**](file:///c:/Users/deven/Downloads/jobmerge/CHANGELOG.md) — Chronological history of platform releases, Next.js migration, and bug fixes.
- 🏛️ [**ARCHITECTURE.md**](file:///c:/Users/deven/Downloads/jobmerge/ARCHITECTURE.md) — System component design, security layers, and data schema relationships.
- 🔌 [**API_DOCUMENTATION.md**](file:///c:/Users/deven/Downloads/jobmerge/API_DOCUMENTATION.md) — Complete REST & SSE API endpoint reference guide.
- 🎨 [**LOGO_INTEGRATION.md**](file:///c:/Users/deven/Downloads/jobmerge/LOGO_INTEGRATION.md) — Local corporate & job portal branding system.
