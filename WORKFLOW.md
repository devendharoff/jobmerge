# JobMerge System Workflows & User Journeys 🔄

This document outlines the end-to-end technical workflows, component interactions, user journeys, and data pipelines within the **JobMerge** platform.

---

## 📑 Table of Contents

1. [High-Level System Lifecycle](#1-high-level-system-lifecycle)
2. [Workflow 1: Authentication & Session Management](#2-workflow-1-authentication--session-management)
3. [Workflow 2: Job Discovery, Search & Filtering](#3-workflow-2-job-discovery-search--filtering)
4. [Workflow 3: AI Resume Review & Optimization Engine](#4-workflow-3-ai-resume-review--optimization-engine)
5. [Workflow 4: Resume Studio & Live Template Builder](#5-workflow-4-resume-studio--live-template-builder)
6. [Workflow 5: Deterministic Fact Extractor Pipeline](#6-workflow-5-deterministic-fact-extractor-pipeline)
7. [Workflow 6: Chrome Extension Auto-Apply & Live Sync](#7-workflow-6-chrome-extension-auto-apply--live-sync)
8. [Workflow 7: Application Tracker Lifecycle](#8-workflow-7-application-tracker-lifecycle)
9. [Workflow 8: Automated Job Ingestion Pipeline](#9-workflow-8-automated-job-ingestion-pipeline)
10. [Workflow 9: Razorpay Subscription & Monetization](#10-workflow-9-razorpay-subscription--monetization)

---

## 1. High-Level System Lifecycle

```mermaid
flowchart TD
    Candidate([Candidate / Job Seeker])
    
    subgraph Discovery ["1. Job Discovery"]
        Search[Search & Filter Listings]
        SaveJob[Save & Bookmark Roles]
    end
    
    subgraph Optimization ["2. Resume Preparation"]
        UploadResume[Upload PDF/Word Resume]
        DeterministicEngine[Deterministic Fact Extractor]
        AIRating[Gemini AI Resume Scoring & Match]
        Studio[Resume Studio / Template Customization]
    end
    
    subgraph Application ["3. Application Execution"]
        DirectApply[External Direct Application]
        AutoApplyBot[Chrome Extension Autonomous Bot]
    end
    
    subgraph Tracking ["4. Tracking & Management"]
        SyncStream[Real-Time SSE Sync Stream]
        SupabaseApps[(Authoritative Supabase 'applications' Table)]
        TrackerUI[Application Tracker Kanban / Table]
    end
    
    Candidate --> Search
    Search --> SaveJob
    Search --> UploadResume
    UploadResume --> DeterministicEngine
    DeterministicEngine --> AIRating
    AIRating --> Studio
    Studio --> AutoApplyBot
    SaveJob --> AutoApplyBot
    SaveJob --> DirectApply
    AutoApplyBot --> SyncStream
    SyncStream --> SupabaseApps
    SupabaseApps --> TrackerUI
```

---

## 2. Workflow 1: Authentication & Session Management

JobMerge supports seamless guest browsing for job discovery while protecting core personalization workflows (Resume Studio, Application Tracker, Auto-Apply).

```mermaid
sequenceDiagram
    autonumber
    actor User as Job Seeker
    participant Frontend as Next.js Client (App.tsx)
    participant Clerk as Clerk / Supabase Auth
    participant Server as Express Server (server.ts)
    participant DB as Supabase PostgreSQL

    User->>Frontend: Access Landing Page / Search Jobs
    Frontend-->>User: Allow guest browsing & read-only search
    
    User->>Frontend: Clicks "Resume Studio", "Auto Apply", or "Track"
    Frontend->>Frontend: Check authentication state (`isSignedIn`)
    alt Not Authenticated
        Frontend->>Frontend: Save `redirectIntentScreen` (e.g. 'JobStudio')
        Frontend->>User: Display Auth Modal (Clerk / Custom SignIn)
        User->>Clerk: Enters Credentials / Social Login
        Clerk-->>Frontend: Returns Auth Token & Profile Object
        Frontend->>Frontend: Hydrate User Profile & redirect to intended screen
    else Already Authenticated
        Frontend->>DB: Fetch user profile, saved jobs & application stats
        DB-->>Frontend: Return hydrated profile data
        Frontend->>User: Display requested Dashboard Tab
    end
```

---

## 3. Workflow 2: Job Discovery, Search & Filtering

Provides sub-millisecond client-side filtering across live scraped listings and verified corporate logos.

1. **Initial Hydration**:
   - The application fetches active jobs from Supabase `job_posts` table (or falls back to high-fidelity seed data if offline).
   - Only active jobs that passed the deduplication and quality check are served.
2. **Multi-Facet Filtering**:
   - **Target Audience**: `Students`, `Freshers`, `Graduates`, `Experienced`.
   - **Work Arrangement**: `Remote`, `Hybrid`, `On-site`.
   - **Employment Type**: `Full-time`, `Internship`, `Contract`.
   - **Search Query**: Real-time multi-field matching (Title, Company, Location, Skill tags).
3. **Local Brand Icon Engine**:
   - Company logos are resolved using `getCompanyLogo()` in `src/data.ts`.
   - Verified local SVG/PNG assets from `/assets/logos/software_companies/` and `/assets/logos/job_websites/` are prioritized over external URLs to guarantee instant zero-layout-shift rendering.
4. **Action Traps**:
   - Candidates can **Bookmark** jobs (synced to Supabase `saved_jobs`).
   - Candidates can trigger **Direct Apply**, launching a tracked modal that registers an intent before redirecting to the external employer portal.

---

## 4. Workflow 3: AI Resume Review & Optimization Engine

JobMerge pairs deterministic parsing with Google Gemini 2.5 Flash to eliminate hallucinations while providing actionable, ATS-level feedback.

```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant UI as AIResumeReview.tsx
    participant Server as /api/resume-review
    participant Gemini as Google Gemini AI (2.5 Flash)

    User->>UI: Uploads Resume (PDF/DOCX) + Selects Target Job
    UI->>Server: POST /api/resume-review (base64/text + job description)
    Server->>Server: Extract raw document text via pdf-parse / mammoth
    Server->>Gemini: Prompt with Google X-Y-Z formula & ATS criteria
    Note over Server,Gemini: "Accomplished [X] as measured by [Y], by doing [Z]"
    Gemini-->>Server: JSON (Score 0-100, Strengths, Weaknesses, Missing Keywords)
    Server-->>UI: Return Structured Review Result
    UI->>User: Renders Circular Match Ring, Keyword Badges & Optimization Suggestions
    User->>UI: Clicks "Optimize for Job"
    UI->>Server: POST /api/optimize-resume-for-jd
    Server->>Gemini: Synthesize improved bullet points incorporating target keywords
    Gemini-->>Server: Tailored resume sections
    Server-->>UI: Instantly updates candidate's working resume in Resume Studio
```

---

## 5. Workflow 4: Resume Studio & Live Template Builder

The Resume Studio enables universal editing across all candidate sections and renders 8+ ATS-compliant templates in real time.

```
Step 1: Ingestion
  ├── Upload existing PDF/DOCX or load saved profile facts
  └── Parse into standardized sections (Contact, Summary, Experience, Education, Skills, Projects)

Step 2: Universal Editing
  ├── Live editable text fields across every step
  ├── Dynamic keyword extractor pulls vital terms from target Job Descriptions
  └── In-line suggestions to boost keyword density for ATS algorithms

Step 3: Template Switching
  ├── 8+ ATS-optimized designs (Modern Clean, Tech Minimalist, Executive, Slate, etc.)
  ├── Zero-data-loss switching via `ResumeTemplateRenderer.tsx`
  └── Direct CSS print-rule integration for pixel-perfect PDF export
```

---

## 6. Workflow 5: Deterministic Fact Extractor Pipeline

Unlike probabilistic LLMs that can introduce incorrect dates or hallucinated degrees, the **Deterministic Extractor** enforces 100% factual accuracy from the candidate's original document.

```mermaid
flowchart LR
    Doc[Input File: PDF / DOCX] --> DocParser[documentParser.ts]
    DocParser --> TextClean[Clean & Normalize UTF-8 Text]
    
    TextClean --> SecDetect[sectionDetector.ts]
    
    SecDetect --> CParse[contactParser.ts: Email, Phone, Socials]
    SecDetect --> DParse[dateParser.ts: ISO / Tenure Normalizer]
    SecDetect --> EParse[educationParser.ts: Degrees, GPA, Institutions]
    SecDetect --> ExpParse[experienceParser.ts: Companies, Titles, Bullets]
    SecDetect --> SParse[skillsParser.ts: Canonical Dictionary Matcher]
    
    CParse & DParse & EParse & ExpParse & SParse --> ValEngine[validationEngine.ts]
    ValEngine --> VerifiedProfile[(Normalized Fact Store)]
```

---

## 7. Workflow 6: Chrome Extension Auto-Apply & Live Sync

The JobMerge Chrome Extension (`jobmerge-extension`) operates as an autonomous agent in the user's browser, handling forms and reporting back to the web dashboard via real-time streams.

```mermaid
sequenceDiagram
    autonumber
    actor User as Job Seeker
    participant Ext as Chrome Extension (background.js + crawlers)
    participant Portal as Job Board (LinkedIn, Indeed, Greenhouse, etc.)
    participant Server as Express Server (/api/auto-apply/sync)
    participant SSE as Server-Sent Events (/api/auto-apply/live-stream)
    participant WebApp as Dashboard (AutoApplyBot.tsx / Tracker)
    participant DB as Supabase (applications table)

    User->>Ext: Configures Search Criteria & Target Applications Count
    User->>Ext: Clicks "Start Auto-Apply"
    
    WebApp->>SSE: Opens EventSource listener
    
    loop For each matching job listing
        Ext->>Portal: Navigates to job application page
        Ext->>Portal: Detects form fields (Name, Phone, Resume file, Questions)
        Ext->>Ext: Solves form inputs using candidate's synced profile
        Ext->>Portal: Submits application form
        
        Ext->>Server: POST /api/auto-apply/sync (jobTitle, company, platform, status)
        Server->>DB: INSERT into 'applications' (status: 'Applied')
        Server->>SSE: Broadcast SSE event to live connected dashboards
        SSE-->>WebApp: Update live progress bar, counter & stream logs
    end
    
    Ext->>Server: POST /api/auto-apply/sync (status: 'Completed')
    Server->>SSE: Final completion event
    WebApp->>User: Displays completion summary notification
```

---

## 8. Workflow 7: Application Tracker Lifecycle

Tracks candidate applications throughout their entire hiring lifecycle, synchronizing manual entries and extension auto-applications.

```
[ Auto-Apply Extension / Manual Entry ]
                     │
                     ▼
             ┌──────────────┐
             │   APPLIED    │ ◄── Automatically created with company, title, date
             └──────┬───────┘
                    │
         ┌──────────┴──────────┐
         ▼                     ▼
┌──────────────────┐  ┌──────────────────┐
│   INTERVIEWING   │  │     REJECTED     │
└────────┬─────────┘  └──────────────────┘
         │
         ▼
┌──────────────────┐
│     OFFERED      │
└──────────────────┘
```

- **Persistence**: All stage changes update the Supabase `applications` table in real time.
- **Custom Notes**: Users can attach interview dates, recruiter contacts, and salary discussions to each card.
- **Search & Sort**: Real-time filtering by status, platform, or company name.

---

## 9. Workflow 8: Automated Job Ingestion Pipeline

To keep the platform's job board fresh, an automated Python pipeline runs on a scheduled basis.

```mermaid
flowchart TD
    Cron([GitHub Actions Cron Trigger: Daily]) --> Runner[pipeline_runner.py]
    
    subgraph Extraction ["1. Ingestion & Fetching"]
        Runner --> SerpAPI[SerpAPI Google Jobs Engine]
        Runner --> Scrapingdog[Scrapingdog Fallback Crawler]
    end
    
    subgraph Sanitization ["2. Quality & Filtering"]
        SerpAPI & Scrapingdog --> Filter[Seniority & Spam Filter]
        Filter --> HashGen[SHA-256 Hash Signature Generator]
        HashGen --> DedupCheck{Already in Supabase?}
    end
    
    subgraph Persistence ["3. Database Write & Retention"]
        DedupCheck -- No --> InsertDB[INSERT into job_posts]
        DedupCheck -- Yes --> Skip[Skip Duplicate Listing]
        InsertDB --> PruneSweep[Retention Sweep: DELETE jobs older than 30 days]
    end
```

---

## 10. Workflow 9: Razorpay Subscription & Monetization

Enables frictionless upgrading to Pro and Enterprise tiers for unlimited auto-applies and advanced AI features.

1. **Plan Selection**: User chooses a tier in `PricingModal.tsx`.
2. **Order Creation**: Frontend calls `POST /api/create-order` with the plan amount.
3. **Razorpay Checkout**: Server initializes order with Razorpay SDK; returns `order_id` to client.
4. **Payment Flow**: Razorpay popup handles UPI, NetBanking, Card, or Wallet transactions.
5. **HMAC Signature Verification**:
   - Razorpay returns `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`.
   - Client sends payload to `POST /api/verify-payment`.
   - Server computes SHA256 HMAC using `RAZORPAY_KEY_SECRET`.
   - If verified, the user's role is upgraded to `pro` in the database.
