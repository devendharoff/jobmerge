-- Migration: User Customized Portfolios & Media Storage
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.user_portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  username_slug TEXT NOT NULL UNIQUE,
  template_slug TEXT NOT NULL,
  title TEXT DEFAULT 'My Portfolio',
  resume_input TEXT DEFAULT '',
  text_slots JSONB NOT NULL DEFAULT '{}'::jsonb,
  media_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
  link_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_portfolios_user_id ON public.user_portfolios(user_id);
CREATE INDEX IF NOT EXISTS idx_user_portfolios_slug ON public.user_portfolios(username_slug);

ALTER TABLE public.user_portfolios ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public published portfolios are viewable" ON public.user_portfolios;
CREATE POLICY "Public published portfolios are viewable"
  ON public.user_portfolios
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Create public Storage bucket for user-swapped portfolio images (max 2MB) and videos (max 4MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  4194304, -- 4 MB hard cap
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 4194304,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'];
