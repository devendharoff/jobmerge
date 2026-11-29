-- ============================================================================
-- Migration: 20261129_create_waitlist_table.sql
-- Description:
--   Creates public.waitlist table to store emails collected from the waitlist
--   page. Includes tracking for launch email notifications ('notified', 'notified_at'),
--   referral tracking, and strict Row Level Security (RLS) policies.
-- ============================================================================

-- 1. Create Waitlist Table
CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'Technology Professional',
  experience_level TEXT,
  interests TEXT[] DEFAULT '{}',
  referral_code TEXT UNIQUE,
  referred_by TEXT,
  position INTEGER,
  -- Launch notification tracking
  notified BOOLEAN NOT NULL DEFAULT FALSE,
  notified_at TIMESTAMPTZ,
  launch_email_status TEXT DEFAULT 'pending', -- pending, sent, failed, unsubscribed
  status TEXT NOT NULL DEFAULT 'active',      -- active, archived, converted
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Comments for documentation
COMMENT ON TABLE public.waitlist IS 'Stores early access waitlist registrations for JobMerge launch notification';
COMMENT ON COLUMN public.waitlist.notified IS 'Set to TRUE once launch notification email has been successfully dispatched';
COMMENT ON COLUMN public.waitlist.notified_at IS 'Timestamp of when the launch notification email was sent';
COMMENT ON COLUMN public.waitlist.launch_email_status IS 'Lifecycle status of product launch email outreach';

-- 2. Indexes for fast lookup and batch notifications
CREATE INDEX IF NOT EXISTS idx_waitlist_email_lower ON public.waitlist (lower(trim(email)));
CREATE INDEX IF NOT EXISTS idx_waitlist_notified ON public.waitlist (notified) WHERE notified = FALSE;
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_referral_code ON public.waitlist (referral_code);

-- 3. Trigger for updated_at
CREATE OR REPLACE FUNCTION public.handle_waitlist_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tr_waitlist_updated_at ON public.waitlist;
CREATE TRIGGER tr_waitlist_updated_at
  BEFORE UPDATE ON public.waitlist
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_waitlist_updated_at();

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- 4a. Service role has full administrative access (backend, scripts, API)
DROP POLICY IF EXISTS "Service role full access on waitlist" ON public.waitlist;
CREATE POLICY "Service role full access on waitlist"
  ON public.waitlist
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 4b. Allow anon and authenticated users to submit/insert their email
DROP POLICY IF EXISTS "Allow anon and auth insert waitlist" ON public.waitlist;
CREATE POLICY "Allow anon and auth insert waitlist"
  ON public.waitlist
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email IS NOT NULL AND length(trim(email)) >= 5 AND position('@' in email) > 1
  );

-- 4c. Authenticated users can only read their own waitlist entry (protect candidate privacy)
DROP POLICY IF EXISTS "Users can read own waitlist entry" ON public.waitlist;
CREATE POLICY "Users can read own waitlist entry"
  ON public.waitlist
  FOR SELECT
  TO authenticated
  USING (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', auth.jwt() -> 'user_metadata' ->> 'email', ''))
  );
