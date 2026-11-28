# Stage 02: Web Threat Analysis — JobMerge

**Disclaimer:** Stage 02 (`TM_ANALYSIS`, `analysis_depth: deep`) develops grounded threats and records existing controls. Challenge/consolidation (Stage 03) and treatment planning (Stage 04) follow next.

## Inspection coverage
- **Inspected scope:** Consumed `01-system-model.json` (revision `2`).
- **Omissions:** Unread `server.ts` AI/auto-apply routes (`G1`), live Supabase RLS state (`G2`), extension crawlers (`G3`), and `opendataloader-pdf-cli.jar` (`G4`).

## Threats Identified
- **`T-001` (Design Hypothesis):** Unbounded Java PDF subprocess (`opendataloader-pdf-cli.jar`) on uploaded PDFs (`G4`).
- **`T-002` (Evidenced Weakness):** Missing per-`resumeId` ownership binding on `/api/resumes/:id*` for authenticated users.
- **`T-003` (Evidenced Weakness):** Unauthenticated overwrite/flooding by email on `POST /api/auto-apply/early-access` (`action: request`).
- **`T-004` (Design Hypothesis):** Migration 004 hardcoded admin email in `ats_scans`/`custom_job_descriptions` RLS and unverified live `20261128` RLS deployment (`G2`).
- **`T-005` (Design Hypothesis):** Regex-based HTML sanitization in `ReadmeStudio` under permissive CSP (`'unsafe-inline'`, `'unsafe-eval'`).
