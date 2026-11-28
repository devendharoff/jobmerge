# Stage 03: Web Challenge and Consolidation — JobMerge

**Disclaimer:** Stage 03 (`TM_REVIEWED_MODEL`, `analysis_depth: deep`) challenges threat prerequisites and control sufficiency. Stage 04 (treatments/verification) and Stage 05 (final report) follow next.

## Inspection coverage
- **Inspected scope:** Consumed `02-threat-analysis.json` (revision `3`).
- **Omissions:** Unread `server.ts` AI/auto-apply routes (`G1`), live Supabase RLS state (`G2`), extension crawlers (`G3`), and `opendataloader-pdf-cli.jar` (`G4`).

## Challenge Summary
- `T-001`..`T-005` were each challenged against existing protections (`C-001`–`C-003`), rate limits, and viewer privilege. No threats were merged or retired; all 5 remain distinct and open.
