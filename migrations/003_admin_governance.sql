-- ============================================================================
-- Migration 003: Admin Governance & User Status
-- Applied via Supabase SQL Editor / Management API
-- ============================================================================

-- 1. Add governance and moderation columns to public.profiles
ALTER TABLE public.profiles 
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS status_reason TEXT,
  ADD COLUMN IF NOT EXISTS is_admin BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS quota_overrides JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS updated_by TEXT;

-- Enforce status values
DO $$ BEGIN
  ALTER TABLE public.profiles 
    ADD CONSTRAINT check_profile_status CHECK (status IN ('active', 'suspended', 'blocked'));
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Create admin audit log table for security and tracking
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_email TEXT NOT NULL,
  target_user_email TEXT NOT NULL,
  action TEXT NOT NULL, -- 'promote_plan', 'demote_plan', 'block_user', 'unblock_user', 'reset_usage'
  previous_state JSONB,
  new_state JSONB,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Indexes for high-speed admin querying
CREATE INDEX IF NOT EXISTS idx_audit_target_email ON public.admin_audit_logs(target_user_email);
CREATE INDEX IF NOT EXISTS idx_audit_created_at ON public.admin_audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_status ON public.profiles(status);
CREATE INDEX IF NOT EXISTS idx_profiles_plan ON public.profiles(plan);

-- 4. Enable RLS on audit logs
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  DROP POLICY IF EXISTS "Allow anon read audit logs" ON public.admin_audit_logs;
  CREATE POLICY "Allow anon read audit logs" ON public.admin_audit_logs FOR ALL TO anon USING (true) WITH CHECK (true);
END $$;
