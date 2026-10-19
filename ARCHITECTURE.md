# System Architecture & Technical Specifications 🏛️

This document details the architectural topology, data models, component interactions, and security mechanisms governing the **JobMerge** platform.

---

## 📑 Table of Contents

1. [Architectural Overview](#1-architectural-overview)
2. [Component Layer Breakdown](#2-component-layer-breakdown)
3. [Data Models & Supabase Schemas](#3-data-models--supabase-schemas)
4. [AI Orchestration & Heuristics](#4-ai-orchestration--heuristics)
5. [Browser Extension Architecture (MV3)](#5-browser-extension-architecture-mv3)
6. [Security, Rate Limiting & Performance](#6-security-rate-limiting--performance)

---

## 1. Architectural Overview

JobMerge utilizes a decoupled hybrid architecture combining a high-speed Next.js/React frontend, an Express API proxy with Server-Sent Events (SSE), an autonomous Chrome Extension (MV3), and a cloud PostgreSQL database (Supabase).

```mermaid
graph TB
    subgraph ClientTier ["1. Presentation & Client Tier"]
        NextApp["Next.js 16 (App Router)"]
        ReactUI["React 19 Components"]
        Tailwind["Tailwind CSS v4 & Framer Motion"]
        StateHub["App State Hub (App.tsx)"]
    end

    subgraph ClientExtension ["2. Browser Agent Tier"]
        MV3["Manifest V3 Extension"]
        CrawlerEngine["DOM Crawlers (LinkedIn, Indeed, etc.)"]
        SyncWorker["Background Sync Worker"]
    end

    subgraph ServerTier ["3. Application & API Proxy Tier"]
        Express["Express Server (Port 3001)"]
        GzipComp["Compression (Gzip / Brotli)"]
        RateLimiter["Rate Limiting (300 req / 15 min)"]
        SSEHub["SSE Live Event Hub"]
        DocEngines["pdf-parse & mammoth Decoders"]
        DetEngine["Deterministic Fact Extractor Engine"]
    end

    subgraph CloudTier ["4. Cloud Services & Data Tier"]
        SupabaseDB[("Supabase PostgreSQL")]
        GeminiCloud["Google Gemini 2.5 Flash API"]
        RazorpayGateway["Razorpay Payments Engine"]
        IngestionCron["GitHub Actions Pipeline Runner"]
    end

    ReactUI --> StateHub
    NextApp --> ReactUI
    Tailwind -.-> ReactUI
    
    StateHub <--> Express
    MV3 --> CrawlerEngine
    CrawlerEngine --> SyncWorker
    SyncWorker -- "POST /api/auto-apply/sync" --> Express
    Express -- "SSE Stream" --> StateHub

    Express --> GzipComp --> RateLimiter
    Express --> DocEngines
    Express --> DetEngine
    Express <--> GeminiCloud
    Express <--> RazorpayGateway
    Express <--> SupabaseDB
    
    IngestionCron -- "Daily Cron Ingestion" --> SupabaseDB
```

---

## 2. Component Layer Breakdown

### A. Next.js App Router (`src/app/`)
- **`layout.tsx`**: Wraps the entire tree with authentication providers (Clerk / Supabase), injects global CSS tokens, sets viewport meta tags.
- **`page.tsx`**: Dynamically imports the core `App.tsx` client component with SSR disabled (`ssr: false`) to avoid client-server hydration mismatch on browser-specific APIs (e.g. `localStorage`, `window.navigator`, `EventSource`).
- **`globals.css`**: Configures Tailwind CSS v4 variables, typography standards, and glassmorphism styling.

### B. Core Application State Controller (`src/App.tsx`)
- Central hub orchestrating:
  - Active screen router (`Landing`, `Dashboard`, `SignIn`, `SignUp`, `AdminDashboard`).
  - Active dashboard navigation tabs (`FindJobs`, `JobStudio`, `AutoApply`, `Dashboard` [Tracker], `Saved`, `Salaries`, `Profile`).
  - User session hydration, profile synchronization, and job filtering states.

### C. Backend API & Proxy (`server.ts`)
- Configured with Node.js ESM modules (`tsx`).
- Serves as the high-throughput proxy for:
  - Google Gemini API calls (hiding secrets from browser client).
  - Razorpay order creation and HMAC payment verification.
  - PDF/DOCX binary stream processing.
  - Extension sync ingestion and SSE event broadcasting.

---

## 3. Data Models & Supabase Schemas

The application relies on four primary PostgreSQL tables within Supabase:

### 1. `applications` (Authoritative Application Tracker Table)
Stores all candidate applications submitted either manually or autonomously via the Chrome Extension.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `text` / `uuid` | Primary Key | Unique application ID (or job ID) |
| `job_id` | `text` | Indexed | Associated job posting identifier |
| `job_title` | `text` | Not Null | Position title |
| `company` | `text` | Not Null | Company name |
| `applied_date` | `date` | Default: `CURRENT_DATE` | Date application was submitted |
| `status` | `text` | Default: `'Applied'` | `'Applied'`, `'Interviewing'`, `'Offered'`, `'Rejected'` |
| `notes` | `text` | Nullable | Custom candidate notes or source extension flag |
| `user_email` | `text` | Indexed | Candidate account attribution |
| `created_at` | `timestamptz` | Default: `now()` | Record creation timestamp |

### 2. `job_posts` (Live Aggregated Listings)
Populated daily by the automated Python ingestion pipeline (`pipeline_runner.py`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `text` | Primary Key | Deterministic SHA-256 hash signature |
| `title` | `text` | Not Null | Job title |
| `company` | `text` | Not Null | Company name |
| `location` | `text` | Not Null | Location or `'Remote'` |
| `category` | `text` | Indexed | `'Students'`, `'Freshers'`, `'Graduates'`, `'Experienced'` |
| `type` | `text` | Default: `'Full-time'` | Employment type |
| `apply_url` | `text` | Not Null | Direct external application link |
| `posted_date` | `timestamptz` | Default: `now()` | Ingestion date (pruned after 30 days) |

### 3. `saved_jobs` (Candidate Bookmarks)
Tracks bookmarks saved by candidates.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | Primary Key | Bookmark entry ID |
| `user_id` | `text` | Indexed | User identifier |
| `job_id` | `text` | Foreign Key (`job_posts.id`) | Saved job identifier |
| `created_at` | `timestamptz` | Default: `now()` | Timestamp when bookmarked |

### 4. `profiles` (User Candidate Facts)
Stores candidate resume details, contact links, and subscription tiers.

---

## 4. AI Orchestration & Heuristics

JobMerge uses a two-tier strategy for document processing:

```mermaid
flowchart TD
    Doc[Candidate Resume PDF/DOCX]
    
    subgraph Tier1 ["Tier 1: Deterministic Engine (Sub-100ms)"]
        Regex[Pre-compiled Regex & Lexical AST]
        CParser[Contacts, Emails, Phones, URLs]
        DParser[Dates & Tenures]
        SParser[Canonical Skill Dictionary]
    end
    
    subgraph Tier2 ["Tier 2: Gemini 2.5 Flash Engine"]
        XYZ[Google X-Y-Z Formula Review]
        JDFit[Semantic Fit & Gap Analysis]
        Synthesis[Targeted Bullet Synthesis]
    end
    
    Doc --> Tier1
    Tier1 --> VerifiedData[Normalized Fact Model]
    VerifiedData --> Tier2
    Doc --> Tier2
```

1. **Deterministic Processing (`services/deterministicExtractor/`)**:
   - Zero hallucination.
   - Extracts contact details, phone numbers, degrees, dates, and matches skills against a canonical dictionary of 1,200+ technology terms.
2. **Gemini 2.5 Flash Review (`@google/genai`)**:
   - Evaluates bullet quality using Google's X-Y-Z formula: *"Accomplished [X] as measured by [Y], by doing [Z]"*.
   - Computes score (0–100) based on quantitative metrics, action verb strength, and ATS keyword presence.

---

## 5. Browser Extension Architecture (MV3)

The **JobMerge Unstoppable Extension** acts as a browser-side agent executing within user sessions without triggering bot detection:

1. **`manifest.json`**:
   - Permissions: `activeTab`, `storage`, `scripting`, and host permissions for major job portals.
2. **Content Script Crawlers (`*-crawler.js`)**:
   - `linkedin-crawler.js`: Easy Apply form traversal, modal input injection, and submission verification.
   - `indeed-crawler.js`: Indeed Apply multi-step form handling.
   - `greenhouse-crawler.js` & `lever-crawler.js`: Standardized ATS form parsing.
   - `naukri-crawler.js`, `unstop-crawler.js`, `glassdoor-crawler.js`, `ziprecruiter-crawler.js`.
3. **Bridge Worker (`dashboard-sync.js`)**:
   - Posts completed submissions to `http://localhost:3001/api/auto-apply/sync` (or production API).
   - Manages connection retry logic and offline badge indicators.

---

## 6. Security, Rate Limiting & Performance

- **Rate Limiting**: `express-rate-limit` enforces a strict 300 requests per 15-minute window per IP to defend against API abuse.
- **Payload Compression**: `compression` middleware provides Gzip/Brotli compression for all JSON payloads over 512 bytes.
- **Signature Verification**: Razorpay webhooks and payment confirmations require cryptographic HMAC SHA-256 verification before elevating user privileges.
- **Client Route Protection**: Unauthenticated users cannot access mutation APIs or private dashboard screens.
