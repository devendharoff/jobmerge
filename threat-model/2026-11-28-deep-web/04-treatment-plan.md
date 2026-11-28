# Stage 04: Web Treatment and Validation — JobMerge

**Disclaimer:** Stage 04 (`TM_TREATMENT_PLAN`, `analysis_depth: deep`) records proposed treatments, unrated risks (no rubric supplied), and `not_run` verification plans. Stage 05 produces the final report and action register.

## Inspection coverage
- **Inspected scope:** Consumed `03-reviewed-model.json` (revision `4`).
- **Omissions:** `G1`–`G4` and `G-TECH-PACK` (no secure-coding pack supplied).

## Proposed Treatments & Verification Plans
- **`TR-001` / `V-001` (`T-001`):** Sandbox/bound JVM PDF parsing (`opendataloader-pdf-cli.jar`).
- **`TR-002` / `V-002` (`T-002`):** Bind `resumeId` ownership to authenticated `userId`/`email` on `/api/resumes/:id*`.
- **`TR-003` / `V-003` (`T-003`):** Prevent unauthenticated email-keyed overwrites on `POST /api/auto-apply/early-access`.
- **`TR-004` / `V-004` (`T-004`):** Apply `20261128` RLS migrations to live Supabase and update migration `004` RLS policies.
- **`TR-005` / `V-005` (`T-005`):** Upgrade `ReadmeStudio` sanitization to DOMPurify / sandboxed iframe and tighten CSP.
