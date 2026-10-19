-- ============================================================================
-- JobMerge Supabase Database Schema Backup
-- Timestamp: 2026-10-19T09:27:12.628Z
-- Project Reference: ldicvvugyboovkwgytie
-- ============================================================================

-- 1. Custom Types / Enums
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_status') THEN
    CREATE TYPE public.job_status AS ENUM ('active', 'expired');
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'platform_source') THEN
    CREATE TYPE public.platform_source AS ENUM ('linkedin', 'indeed', 'internshala', 'unstop');
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'position_type') THEN
    CREATE TYPE public.position_type AS ENUM ('full-time', 'internship');
  END IF;
END $$;

-- Table: public.profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  email text NOT NULL,
  name text NOT NULL,
  role text,
  avatar_url text,
  skills text[],
  experience_years integer,
  desired_salary text,
  resume_text text,
  profile_completeness integer DEFAULT 0,
  updated_at timestamp with time zone DEFAULT now()
);

-- Table: public.saved_jobs
CREATE TABLE IF NOT EXISTS public.saved_jobs (
  user_email text NOT NULL,
  job_id text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Table: public.applications
CREATE TABLE IF NOT EXISTS public.applications (
  id text NOT NULL,
  user_email text,
  job_id text NOT NULL,
  job_title text NOT NULL,
  company text NOT NULL,
  logo_url text,
  applied_date text NOT NULL,
  status text DEFAULT 'Applied'::text NOT NULL,
  notes text,
  created_at timestamp with time zone DEFAULT now()
);

-- Table: public.job_posts
CREATE TABLE IF NOT EXISTS public.job_posts (
  id character varying NOT NULL,
  title character varying NOT NULL,
  company character varying NOT NULL,
  description text,
  original_url text NOT NULL,
  tags text[],
  platform public.platform_source,
  status public.job_status DEFAULT 'active'::job_status,
  pos_type public.position_type,
  created_at timestamp with time zone DEFAULT now(),
  logo_url text,
  location text,
  work_type text,
  job_type text,
  salary_range text,
  experience_required text,
  posted_time text,
  company_about text,
  requirements text[],
  benefits text[],
  category text
);

-- 3. Constraints
ALTER TABLE ONLY public.applications DROP CONSTRAINT IF EXISTS applications_pkey;
ALTER TABLE ONLY public.applications ADD CONSTRAINT applications_pkey PRIMARY KEY (id);
ALTER TABLE ONLY public.job_posts DROP CONSTRAINT IF EXISTS job_posts_pkey;
ALTER TABLE ONLY public.job_posts ADD CONSTRAINT job_posts_pkey PRIMARY KEY (id);
ALTER TABLE ONLY public.profiles DROP CONSTRAINT IF EXISTS profiles_pkey;
ALTER TABLE ONLY public.profiles ADD CONSTRAINT profiles_pkey PRIMARY KEY (email);
ALTER TABLE ONLY public.saved_jobs DROP CONSTRAINT IF EXISTS saved_jobs_pkey;
ALTER TABLE ONLY public.saved_jobs ADD CONSTRAINT saved_jobs_pkey PRIMARY KEY (user_email, job_id);

ALTER TABLE ONLY public.applications DROP CONSTRAINT IF EXISTS applications_user_email_fkey;
ALTER TABLE ONLY public.applications ADD CONSTRAINT applications_user_email_fkey FOREIGN KEY (user_email) REFERENCES public.profiles(email) ON DELETE CASCADE;
ALTER TABLE ONLY public.saved_jobs DROP CONSTRAINT IF EXISTS saved_jobs_user_email_fkey;
ALTER TABLE ONLY public.saved_jobs ADD CONSTRAINT saved_jobs_user_email_fkey FOREIGN KEY (user_email) REFERENCES public.profiles(email) ON DELETE CASCADE;

-- 4. Indexes
CREATE UNIQUE INDEX job_posts_original_url_key ON public.job_posts USING btree (original_url);
CREATE INDEX idx_job_posts_tags ON public.job_posts USING gin (tags);
CREATE INDEX job_posts_tags_gin_idx ON public.job_posts USING gin (tags);

-- 5. Row Level Security & Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon access to job_posts" ON public.job_posts;
CREATE POLICY "Allow anon access to job_posts" ON public.job_posts FOR ALL TO anon USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow anon access to profiles" ON public.profiles;
CREATE POLICY "Allow anon access to profiles" ON public.profiles FOR ALL TO anon USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow anon access to applications" ON public.applications;
CREATE POLICY "Allow anon access to applications" ON public.applications FOR ALL TO anon USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow anon access to saved_jobs" ON public.saved_jobs;
CREATE POLICY "Allow anon access to saved_jobs" ON public.saved_jobs FOR ALL TO anon USING (true) WITH CHECK (true);
