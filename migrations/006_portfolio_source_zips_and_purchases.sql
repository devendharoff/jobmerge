-- Migration: Paid Portfolio Source Code ZIPs & Purchases
ALTER TABLE public.portfolio_templates
  ADD COLUMN IF NOT EXISTS source_zip_path TEXT,
  ADD COLUMN IF NOT EXISTS source_zip_url TEXT,
  ADD COLUMN IF NOT EXISTS price_inr INTEGER NOT NULL DEFAULT 199;

CREATE TABLE IF NOT EXISTS public.portfolio_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  template_slug TEXT NOT NULL,
  razorpay_order_id TEXT NOT NULL,
  razorpay_payment_id TEXT NOT NULL,
  amount_inr INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'paid',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, template_slug)
);

CREATE INDEX IF NOT EXISTS idx_portfolio_purchases_user ON public.portfolio_purchases(user_id);

ALTER TABLE public.portfolio_purchases ENABLE ROW LEVEL SECURITY;

-- Private storage bucket for clean source-code ZIPs (never public)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-source-zips',
  'portfolio-source-zips',
  false,
  52428800, -- 50 MB max per clean ZIP
  ARRAY['application/zip', 'application/x-zip-compressed', 'application/octet-stream']
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 52428800,
  allowed_mime_types = ARRAY['application/zip', 'application/x-zip-compressed', 'application/octet-stream'];
