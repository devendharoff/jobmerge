# Stage 01: Web System Model — JobMerge

**Disclaimer:** Stage 01 (`TM_SYSTEM_MODEL`, `analysis_depth: deep`) reconstructs assets, actors, data, zones, boundaries, and flows only. Threat analysis occurs in Stage 02.

## Inspection coverage
- **Inspected scope:** Consumed `00-context.json` (revision `1`).
- **Omissions:** `.env`, `lib/opendataloader-pdf-cli.jar` (`G4`), unread `server.ts` AI/auto-apply routes (`G1`), live Supabase RLS state (`G2`), and extension crawlers (`G3`).

## System Summary
- **Assets:** `A-WEB` (Next.js App Router), `A-EXPRESS` (Express server), `A-PDF-JVM` (Java PDF CLI), `A-SUPABASE` (PostgreSQL + RLS), `A-LOCAL-STORE` (local JSON governance/early-access files), `A-EXT` (Chrome MV3 extension).
- **Boundaries:** `B-BROWSER-SERVER` (owner: `web`), `B-SERVER-JVM` (owner: `api`, gap `G4`), `B-SERVER-DATA` (owner: `api`, gap `G2`).
