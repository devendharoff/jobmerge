-- ============================================================================
-- Migration: 20261128_lockdown_rls_policies.sql
-- Security Remediation:
--   1. Remove permissive anon/authenticated read-write policy on public.admin_notes
--   2. Remove permissive anon/authenticated SELECT policy on public.autoapply_early_access
--   3. Restrict early-access status reads to the owning user's JWT email or service_role
-- ============================================================================

-- 1. Lock down admin_notes to service_role only
DROP POLICY IF EXISTS "Allow anon read and write admin notes" ON public.admin_notes;

-- 2. Lock down autoapply_early_access SELECT to owning user or service_role
DROP POLICY IF EXISTS "Public can view early access status" ON public.autoapply_early_access;
CREATE POLICY "Users can view own early access status"
  ON public.autoapply_early_access
  FOR SELECT
  TO authenticated
  USING (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', auth.jwt() -> 'user_metadata' ->> 'email', ''))
    OR (SELECT auth.role()) = 'service_role'
  );
