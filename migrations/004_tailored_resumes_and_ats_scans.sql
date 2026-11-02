-- ============================================================================
-- Migration 004: Tailored Resumes & Traceable ATS Scans
-- Applied via Supabase SQL Editor / Management API
-- ============================================================================

-- 1. Add Master vs. Tailored lineage columns to public.resumes
ALTER TABLE public.resumes 
  ADD COLUMN IF NOT EXISTS is_master BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS master_resume_id UUID REFERENCES public.resumes(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS target_job_id TEXT,
  ADD COLUMN IF NOT EXISTS target_job_title TEXT,
  ADD COLUMN IF NOT EXISTS target_company TEXT,
  ADD COLUMN IF NOT EXISTS tailored_at TIMESTAMPTZ;

-- 2. Performance indexes for job and candidate queries
CREATE INDEX IF NOT EXISTS idx_resumes_master_id ON public.resumes(master_resume_id);
CREATE INDEX IF NOT EXISTS idx_resumes_target_job ON public.resumes(user_email, target_job_id);

-- 3. Create ATS Scans & Audit History Table
CREATE TABLE IF NOT EXISTS public.ats_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT NOT NULL REFERENCES public.profiles(email) ON DELETE CASCADE,
  resume_id UUID REFERENCES public.resumes(id) ON DELETE CASCADE,
  target_role TEXT,
  target_company TEXT,
  overall_score INT NOT NULL,
  quality_score INT,
  category_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  matched_skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  missing_skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommendations TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ats_scans_user ON public.ats_scans(user_email);
CREATE INDEX IF NOT EXISTS idx_ats_scans_created_at ON public.ats_scans(created_at DESC);

-- 4. Create Custom / Pasted Job Descriptions Table
CREATE TABLE IF NOT EXISTS public.custom_job_descriptions (
  id TEXT PRIMARY KEY,
  user_email TEXT NOT NULL REFERENCES public.profiles(email) ON DELETE CASCADE,
  title TEXT NOT NULL,
  company TEXT,
  raw_text TEXT NOT NULL,
  categorized_keywords JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_custom_jds_user ON public.custom_job_descriptions(user_email);

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.ats_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_job_descriptions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  DROP POLICY IF EXISTS "Users can manage their own ATS scans" ON public.ats_scans;
  CREATE POLICY "Users can manage their own ATS scans"
    ON public.ats_scans FOR ALL
    USING (user_email = (auth.jwt()->>'email') OR (auth.jwt()->>'email' = 'avasarama04@gmail.com'))
    WITH CHECK (user_email = (auth.jwt()->>'email') OR (auth.jwt()->>'email' = 'avasarama04@gmail.com'));

  DROP POLICY IF EXISTS "Users can manage their own custom JDs" ON public.custom_job_descriptions;
  CREATE POLICY "Users can manage their own custom JDs"
    ON public.custom_job_descriptions FOR ALL
    USING (user_email = (auth.jwt()->>'email') OR (auth.jwt()->>'email' = 'avasarama04@gmail.com'))
    WITH CHECK (user_email = (auth.jwt()->>'email') OR (auth.jwt()->>'email' = 'avasarama04@gmail.com'));
END $$;
