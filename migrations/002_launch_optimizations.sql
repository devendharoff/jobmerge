-- ============================================================================
-- Migration 002: Launch Optimizations & Resume Persistence
-- Applied via Supabase Management API
-- ============================================================================

-- 1. Expand platform_source enum to avoid scraper ingestion crashes
DO $$ BEGIN
  ALTER TYPE public.platform_source ADD VALUE IF NOT EXISTS 'google';
  ALTER TYPE public.platform_source ADD VALUE IF NOT EXISTS 'glassdoor';
  ALTER TYPE public.platform_source ADD VALUE IF NOT EXISTS 'greenhouse';
  ALTER TYPE public.platform_source ADD VALUE IF NOT EXISTS 'lever';
  ALTER TYPE public.platform_source ADD VALUE IF NOT EXISTS 'ziprecruiter';
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Create resumes table (Cloud persistence for Resume Studio & Deterministic Parser)
CREATE TABLE IF NOT EXISTS public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT NOT NULL REFERENCES public.profiles(email) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'My Resume',
  template_id TEXT NOT NULL DEFAULT 'modern',
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_primary BOOLEAN DEFAULT false,
  version INTEGER NOT NULL DEFAULT 1,
  file_name TEXT,
  file_hash TEXT,
  parser_version TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_resumes_user_email ON public.resumes(user_email);
CREATE INDEX IF NOT EXISTS idx_resumes_file_hash ON public.resumes(file_hash);

-- 3. Create resume_versions table (Snapshot history for undo/redo and tailoring)
CREATE TABLE IF NOT EXISTS public.resume_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  change_summary TEXT DEFAULT 'Update',
  snapshot_content JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT resume_versions_unique_ver UNIQUE (resume_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_resume_versions_resume_id ON public.resume_versions(resume_id);

-- 4. Enable RLS and add policies matching current development configuration
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_versions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  DROP POLICY IF EXISTS "Allow anon access to resumes" ON public.resumes;
  CREATE POLICY "Allow anon access to resumes" ON public.resumes FOR ALL TO anon USING (true) WITH CHECK (true);
  
  DROP POLICY IF EXISTS "Allow anon access to resume_versions" ON public.resume_versions;
  CREATE POLICY "Allow anon access to resume_versions" ON public.resume_versions FOR ALL TO anon USING (true) WITH CHECK (true);
END $$;

-- 5. Drop redundant duplicate index on job_posts(tags)
DROP INDEX IF EXISTS public.idx_job_posts_tags;

-- 6. Add performance indexes for applications and saved_jobs
CREATE INDEX IF NOT EXISTS idx_applications_user_email ON public.applications(user_email);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_job_id ON public.saved_jobs(job_id);
