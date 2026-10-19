# JobMerge API Reference 🔌

Comprehensive documentation for all REST API endpoints and Server-Sent Events (SSE) provided by the JobMerge backend (`server.ts`).

---

## 📑 Table of Contents

1. [Base Configuration & Headers](#1-base-configuration--headers)
2. [AI Resume & Document Endpoints](#2-ai-resume--document-endpoints)
3. [Auto-Apply & Extension Endpoints](#3-auto-apply--extension-endpoints)
4. [Payment & Subscription Endpoints](#4-payment--subscription-endpoints)
5. [User & Admin Management Endpoints](#5-user--admin-management-endpoints)

---

## 1. Base Configuration & Headers

- **Base URL (Local)**: `http://localhost:3001`
- **Default Content-Type**: `application/json`
- **Rate Limit**: 300 requests per 15-minute window per IP (enforced via `express-rate-limit`).
- **Response Compression**: Gzip/Brotli active for all payloads > 512 bytes.

---

## 2. AI Resume & Document Endpoints

### `POST /api/resume-review`
Submits a resume (PDF/DOCX buffer or text) along with an optional target job description to Google Gemini 2.5 Flash for scoring.

- **Request Body**:
  ```json
  {
    "resumeText": "String containing resume contents...",
    "jobDescription": "Optional target job description..."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "score": 88,
    "matchPercentage": 92,
    "strengths": ["Quantified impact with metrics", "Strong action verbs"],
    "improvements": ["Add more context around AWS architecture"],
    "missingKeywords": ["Kubernetes", "GraphQL"],
    "xyzFormulaFeedback": "Experience bullets align closely with the Accomplished [X] as measured by [Y] by doing [Z] format."
  }
  ```

---

### `POST /api/parse-resume`
Extracts text and candidate facts from an uploaded binary PDF or Word (`.docx`) file.

- **Request Body**:
  ```json
  {
    "fileBase64": "JVBERi0xLjQKJ...",
    "fileName": "John_Doe_Resume.pdf"
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "success": true,
    "text": "Extracted plain text...",
    "extractedProfile": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "skills": ["React", "TypeScript", "Node.js"]
    }
  }
  ```

---

### `POST /api/analyze-jd`
Analyzes a pasted job description to extract core competencies, tech stacks, and hard/soft skill requirements.

- **Request Body**:
  ```json
  {
    "jobDescription": "We are seeking a Senior Full Stack Engineer proficient in Next.js, PostgreSQL, and Docker..."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "title": "Senior Full Stack Engineer",
    "requiredSkills": ["Next.js", "PostgreSQL", "Docker", "TypeScript"],
    "experienceLevel": "Senior",
    "keywords": ["CI/CD", "REST API", "Microservices"]
  }
  ```

---

### `POST /api/optimize-resume-for-jd`
Tailors resume bullet points to highlight skills matching a specific job description.

- **Request Body**:
  ```json
  {
    "currentResume": "Candidate resume text...",
    "jobDescription": "Target job description text..."
  }
  ```

---

### `POST /api/generate-cover-letter`
Synthesizes a customized, personalized cover letter aligned with the candidate's experience and target job.

- **Request Body**:
  ```json
  {
    "candidateProfile": { "name": "Jane Doe", "skills": ["React", "Python"] },
    "jobDetails": { "title": "Staff Engineer", "company": "Stripe" },
    "tone": "confident"
  }
  ```

---

## 3. Auto-Apply & Extension Endpoints

### `POST /api/auto-apply/sync`
Primary synchronization bridge called by the Chrome Extension to save completed applications and broadcast real-time progress.

- **Request Body**:
  ```json
  {
    "status": "Applied",
    "log": "Successfully submitted application on LinkedIn",
    "applied": 14,
    "failed": 1,
    "targetLimit": 25,
    "jobTitle": "Frontend Engineer",
    "company": "Vercel",
    "platform": "LinkedIn",
    "userEmail": "user@jobmerge.ai"
  }
  ```
- **Behavior**:
  - Inserts the new application record into the authoritative Supabase `applications` table.
  - Broadcasts payload to all open SSE connections.
- **Response (`200 OK`)**:
  ```json
  {
    "success": true,
    "message": "Synchronized with dashboard & Supabase"
  }
  ```

---

### `GET /api/auto-apply/live-stream`
Server-Sent Events (SSE) stream enabling active browser dashboards to receive real-time updates as the Chrome Extension applies for jobs.

- **Response Headers**:
  ```http
  Content-Type: text/event-stream
  Cache-Control: no-cache
  Connection: keep-alive
  ```
- **Stream Message Format**:
  ```
  data: {"status":"Applied","log":"Applied to Google via LinkedIn","applied":5,"failed":0,"targetLimit":20,"timestamp":1729329000000}
  ```

---

### `GET /api/auto-apply/history`
Returns historical auto-apply run logs and metrics.

---

## 4. Payment & Subscription Endpoints

### `POST /api/create-order`
Creates a new Razorpay checkout order.

- **Request Body**:
  ```json
  {
    "amount": 99900,
    "currency": "INR",
    "planTier": "Pro"
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "id": "order_EKfLTdo8234yZz",
    "amount": 99900,
    "currency": "INR",
    "status": "created"
  }
  ```

---

### `POST /api/verify-payment`
Cryptographically verifies Razorpay payment signatures using HMAC SHA-256.

- **Request Body**:
  ```json
  {
    "razorpay_order_id": "order_EKfLTdo8234yZz",
    "razorpay_payment_id": "pay_29QQoUBi66xm2f",
    "razorpay_signature": "9ef5b22dbab56b77d8..."
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "success": true,
    "message": "Payment verified successfully"
  }
  ```

---

## 5. User & Admin Management Endpoints

### `GET /api/user/profile`
Retrieves sanitized candidate profile details and subscription level.

### `GET /api/admin/users`
Returns aggregated user statistics, registration counts, and activity logs (Admin role required).

### `POST /api/admin/promote-user`
Promotes a user account to `admin` or `pro` status.
