-- ============================================================================
-- Migration: 20261216_harden_admin_security.sql
-- Description:
--   1. Locks down admin_audit_logs, admin_notes, and autoapply_early_access RLS
--   2. Adds explicit service_role policy on portfolio_purchases
--   3. Creates admin_users, admin_sessions, and admin_rate_limits tables
-- ============================================================================

-- 1. Lock down admin_audit_logs (remove public anon/authenticated access)
DROP POLICY IF EXISTS "Allow anon access to audit logs" ON public.admin_audit_logs;
DROP POLICY IF EXISTS "Allow anon read audit logs" ON public.admin_audit_logs;
DROP POLICY IF EXISTS "Service role full access on admin_audit_logs" ON public.admin_audit_logs;
CREATE POLICY "Service role full access on admin_audit_logs"
  ON public.admin_audit_logs
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');

-- 2. Lock down admin_notes (remove anon/authenticated read-write)
DROP POLICY IF EXISTS "Allow anon read and write admin notes" ON public.admin_notes;

-- 3. Lock down autoapply_early_access SELECT (remove public read of all applicant emails)
DROP POLICY IF EXISTS "Public can view early access status" ON public.autoapply_early_access;
DROP POLICY IF EXISTS "Users can view own early access status" ON public.autoapply_early_access;
CREATE POLICY "Users can view own early access status"
  ON public.autoapply_early_access
  FOR SELECT
  TO authenticated
  USING (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    OR (SELECT auth.role()) = 'service_role'
  );

-- 4. Add service_role policy on portfolio_purchases (clears rls_enabled_no_policy lint)
DROP POLICY IF EXISTS "Service role full access on portfolio_purchases" ON public.portfolio_purchases;
CREATE POLICY "Service role full access on portfolio_purchases"
  ON public.portfolio_purchases
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');

-- 5. Create admin_users table
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  clerk_user_id TEXT,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'support')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Service role full access on admin_users" ON public.admin_users;
CREATE POLICY "Service role full access on admin_users"
  ON public.admin_users
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');

-- 6. Create admin_sessions table for revocable admin tokens
CREATE TABLE IF NOT EXISTS public.admin_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_email TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_sessions_email ON public.admin_sessions(admin_email);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON public.admin_sessions(expires_at);

ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Service role full access on admin_sessions" ON public.admin_sessions;
CREATE POLICY "Service role full access on admin_sessions"
  ON public.admin_sessions
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');

-- 7. Create admin_rate_limits table for distributed brute-force protection
CREATE TABLE IF NOT EXISTS public.admin_rate_limits (
  key TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  window_start TIMESTAMPTZ NOT NULL DEFAULT now(),
  locked_until TIMESTAMPTZ
);

ALTER TABLE public.admin_rate_limits ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Service role full access on admin_rate_limits" ON public.admin_rate_limits;
CREATE POLICY "Service role full access on admin_rate_limits"
  ON public.admin_rate_limits
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');
