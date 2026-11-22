-- ============================================================================
-- Migration: 20261122_admin_notes_and_early_access.sql
-- Description:
--   1. Creates public.admin_notes table with foreign key cascade to public.profiles
--   2. Creates public.autoapply_early_access table for persistent request tracking
--   3. Optimizes portfolio_templates RLS policy to resolve auth_rls_initplan warning
-- ============================================================================

-- 1. Create Admin Notes table
CREATE TABLE IF NOT EXISTS public.admin_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_user_email TEXT NOT NULL,
  admin_email TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Foreign key constraint with CASCADE if target user is deleted
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'admin_notes_target_user_email_fkey'
  ) THEN
    ALTER TABLE public.admin_notes
      ADD CONSTRAINT admin_notes_target_user_email_fkey
      FOREIGN KEY (target_user_email)
      REFERENCES public.profiles(email)
      ON DELETE CASCADE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_admin_notes_target_user ON public.admin_notes(target_user_email);
CREATE INDEX IF NOT EXISTS idx_admin_notes_created_at ON public.admin_notes(created_at DESC);

-- Enable RLS for admin_notes
ALTER TABLE public.admin_notes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role full access on admin_notes" ON public.admin_notes;
CREATE POLICY "Service role full access on admin_notes"
  ON public.admin_notes
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');

-- Allow authenticated/anon admin access fallback for local dev
DROP POLICY IF EXISTS "Allow anon read and write admin notes" ON public.admin_notes;
CREATE POLICY "Allow anon read and write admin notes"
  ON public.admin_notes
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);


-- 2. Create Auto-Apply Early Access Requests table
CREATE TABLE IF NOT EXISTS public.autoapply_early_access (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  target_role TEXT,
  purpose TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by TEXT
);

CREATE INDEX IF NOT EXISTS idx_early_access_status ON public.autoapply_early_access(status);
CREATE INDEX IF NOT EXISTS idx_early_access_email ON public.autoapply_early_access(email);

ALTER TABLE public.autoapply_early_access ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit early access" ON public.autoapply_early_access;
CREATE POLICY "Public can submit early access"
  ON public.autoapply_early_access
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view early access status" ON public.autoapply_early_access;
CREATE POLICY "Public can view early access status"
  ON public.autoapply_early_access
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Service role full access on early access" ON public.autoapply_early_access;
CREATE POLICY "Service role full access on early access"
  ON public.autoapply_early_access
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');


-- 3. Optimize portfolio_templates RLS policy (eliminates auth_rls_initplan linter warning)
DROP POLICY IF EXISTS "Service role can manage portfolio templates" ON public.portfolio_templates;
CREATE POLICY "Service role can manage portfolio templates"
  ON public.portfolio_templates
  FOR ALL
  TO service_role
  USING ((SELECT auth.role()) = 'service_role')
  WITH CHECK ((SELECT auth.role()) = 'service_role');
