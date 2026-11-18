-- Supabase Migration: 20261118_create_portfolio_templates.sql
-- Description: Creates dynamic portfolio_templates table managed by Admins and read by candidates.

CREATE TABLE IF NOT EXISTS public.portfolio_templates (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT 'JobMerge Studio',
  category TEXT NOT NULL DEFAULT 'Portfolio',
  role_category TEXT NOT NULL DEFAULT 'Design & Creative',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT NOT NULL DEFAULT '',
  thumbnail TEXT NOT NULL,
  video_preview TEXT,
  preview_url TEXT,
  is_premium BOOLEAN NOT NULL DEFAULT false,
  is_new BOOLEAN NOT NULL DEFAULT true,
  rating TEXT NOT NULL DEFAULT '4.9',
  reviews_count INTEGER NOT NULL DEFAULT 12,
  accent_color TEXT NOT NULL DEFAULT '#4f46e5',
  prompt TEXT NOT NULL,
  code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indices for rapid querying & filtering
CREATE INDEX IF NOT EXISTS idx_portfolio_templates_slug ON public.portfolio_templates(slug);
CREATE INDEX IF NOT EXISTS idx_portfolio_templates_role_category ON public.portfolio_templates(role_category);
CREATE INDEX IF NOT EXISTS idx_portfolio_templates_is_new ON public.portfolio_templates(is_new);
CREATE INDEX IF NOT EXISTS idx_portfolio_templates_created_at ON public.portfolio_templates(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.portfolio_templates ENABLE ROW LEVEL SECURITY;

-- Policy 1: Public Read Access (Anyone can view portfolio templates)
DROP POLICY IF EXISTS "Public can view portfolio templates" ON public.portfolio_templates;
CREATE POLICY "Public can view portfolio templates"
  ON public.portfolio_templates
  FOR SELECT
  USING (true);

-- Policy 2: Service Role Full Access (Admin APIs)
DROP POLICY IF EXISTS "Service role can manage portfolio templates" ON public.portfolio_templates;
CREATE POLICY "Service role can manage portfolio templates"
  ON public.portfolio_templates
  FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');
