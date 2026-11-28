# Stage 02: Web Threat Analysis (Refreshed) — JobMerge

**Disclaimer:** Stage 02 (`TM_ANALYSIS`, `analysis_depth: deep`) develops remaining post-hardening threats (`T-001`–`T-004`).

## Threats Identified
- **`T-001` (Evidenced Weakness):** Unauthenticated AI quota & prompt-injection surface on `/api/optimize-resume-for-jd` (`E8`, `G1`).
- **`T-002` (Design Hypothesis):** Unverified container isolation of `opendataloader-pdf-cli.jar` JVM subprocess (`E7`, `G4`).
- **`T-003` (Design Hypothesis):** Unverified live deployment of `20261128` Supabase RLS migrations (`E9`, `G2`).
- **`T-004` (Design Hypothesis):** In-memory rate-limiting store resets across serverless cold starts/instances (`E2`).
