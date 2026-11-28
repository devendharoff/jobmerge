-- ============================================================================
-- Migration: 20261128_remove_hardcoded_admin_email_rls.sql
-- Security Remediation (T-005):
--   Replace hardcoded admin email literal in RLS policies with JWT role claim
--   or service_role check across applications, profiles, and job_posts.
-- ============================================================================

-- 1. APPLICATIONS
DROP POLICY IF EXISTS "applications_select_own" ON public.applications;
CREATE POLICY "applications_select_own"
ON public.applications
FOR SELECT
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

DROP POLICY IF EXISTS "applications_update_own" ON public.applications;
CREATE POLICY "applications_update_own"
ON public.applications
FOR UPDATE
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

DROP POLICY IF EXISTS "applications_delete_own" ON public.applications;
CREATE POLICY "applications_delete_own"
ON public.applications
FOR DELETE
USING (
  user_email = (auth.jwt() ->> 'email')
  OR user_email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

-- 2. PROFILES
DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_select_own_or_admin"
ON public.profiles
FOR SELECT
USING (
  email = (auth.jwt() ->> 'email')
  OR email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
ON public.profiles
FOR UPDATE
USING (
  email = (auth.jwt() ->> 'email')
  OR email = (auth.jwt() -> 'user_metadata' ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

-- 3. JOB_POSTS
DROP POLICY IF EXISTS "job_posts_admin_mutate" ON public.job_posts;
CREATE POLICY "job_posts_admin_mutate"
ON public.job_posts
FOR ALL
USING (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

-- 4. ATS_SCANS & CUSTOM_JOB_DESCRIPTIONS (Migration 004 remediation)
DROP POLICY IF EXISTS "Users can manage their own ATS scans" ON public.ats_scans;
CREATE POLICY "Users can manage their own ATS scans"
ON public.ats_scans FOR ALL
USING (
  user_email = (auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
)
WITH CHECK (
  user_email = (auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);

DROP POLICY IF EXISTS "Users can manage their own custom JDs" ON public.custom_job_descriptions;
CREATE POLICY "Users can manage their own custom JDs"
ON public.custom_job_descriptions FOR ALL
USING (
  user_email = (auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
)
WITH CHECK (
  user_email = (auth.jwt() ->> 'email')
  OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  OR current_user = 'service_role'
);
