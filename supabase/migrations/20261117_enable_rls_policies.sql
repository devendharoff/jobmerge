-- ==============================================================================
-- JobMerge Supabase Row-Level Security (RLS) & Multi-Tenant Data Isolation Policies
-- Generated: 2026-11-17
--
-- Security Objectives:
-- 1. Ensure candidates can only read, insert, update, and delete their OWN applications.
-- 2. Prevent user enumeration and candidate profile snooping.
-- 3. Protect job postings and platform governance records from unauthorized tampering.
-- 4. Enable seamless authenticated access via Clerk JWTs while supporting service_role.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. APPLICATIONS TABLE
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.applications ENABLE ROW LEVEL SECURITY;

-- Drop any previous overlapping policies
DROP POLICY IF EXISTS "applications_select_own" ON public.applications;
DROP POLICY IF EXISTS "applications_insert_own" ON public.applications;
DROP POLICY IF EXISTS "applications_update_own" ON public.applications;
DROP POLICY IF EXISTS "applications_delete_own" ON public.applications;
DROP POLICY IF EXISTS "Users can view their own applications" ON public.applications;
DROP POLICY IF EXISTS "Users can insert their own applications" ON public.applications;
DROP POLICY IF EXISTS "Users can update their own applications" ON public.applications;
DROP POLICY IF EXISTS "Users can delete their own applications" ON public.applications;

-- Select policy: Only owner or service_role can read
CREATE POLICY "applications_select_own"
ON public.applications
FOR SELECT
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);

-- Insert policy: Only owner can insert their own email records
CREATE POLICY "applications_insert_own"
ON public.applications
FOR INSERT
WITH CHECK (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR current_user = 'service_role'
);

-- Update policy: Only owner or admin can update status/notes
CREATE POLICY "applications_update_own"
ON public.applications
FOR UPDATE
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);

-- Delete policy: Only owner or admin can remove applications
CREATE POLICY "applications_delete_own"
ON public.applications
FOR DELETE
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);

-- ------------------------------------------------------------------------------
-- 2. PROFILES TABLE
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;

-- Select policy: Candidate reads own profile, Super Admin reads all
CREATE POLICY "profiles_select_own_or_admin"
ON public.profiles
FOR SELECT
USING (
  email = (auth.jwt() ->> 'email')
  OR email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);

-- Insert policy: Candidate can create their own profile
CREATE POLICY "profiles_insert_own"
ON public.profiles
FOR INSERT
WITH CHECK (
  email = (auth.jwt() ->> 'email')
  OR email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR current_user = 'service_role'
);

-- Update policy: Candidate updates own profile, Admin can update governance
CREATE POLICY "profiles_update_own"
ON public.profiles
FOR UPDATE
USING (
  email = (auth.jwt() ->> 'email')
  OR email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);

-- ------------------------------------------------------------------------------
-- 3. SAVED_JOBS TABLE
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.saved_jobs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "saved_jobs_select_own" ON public.saved_jobs;
DROP POLICY IF EXISTS "saved_jobs_insert_own" ON public.saved_jobs;
DROP POLICY IF EXISTS "saved_jobs_delete_own" ON public.saved_jobs;

CREATE POLICY "saved_jobs_select_own"
ON public.saved_jobs
FOR SELECT
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR current_user = 'service_role'
);

CREATE POLICY "saved_jobs_insert_own"
ON public.saved_jobs
FOR INSERT
WITH CHECK (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR current_user = 'service_role'
);

CREATE POLICY "saved_jobs_delete_own"
ON public.saved_jobs
FOR DELETE
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR current_user = 'service_role'
);

-- ------------------------------------------------------------------------------
-- 4. JOB_POSTS TABLE
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.job_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "job_posts_select_public" ON public.job_posts;
DROP POLICY IF EXISTS "job_posts_admin_mutate" ON public.job_posts;

-- Public can view active jobs
CREATE POLICY "job_posts_select_public"
ON public.job_posts
FOR SELECT
USING (true);

-- Only Super Admin or service_role can mutate job listings
CREATE POLICY "job_posts_admin_mutate"
ON public.job_posts
FOR ALL
USING (
  (auth.jwt() ->> 'email') = 'avasarama04@gmail.com'
  OR current_user = 'service_role'
);
