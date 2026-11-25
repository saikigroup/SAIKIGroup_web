-- Run in the Supabase SQL Editor before deploying the Portfolio module.
CREATE TABLE IF NOT EXISTS public.saikiweb_portfolios (
  slug text PRIMARY KEY CHECK (length(slug) <= 100 AND slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  client_name text NOT NULL DEFAULT '' CHECK (length(client_name) <= 160),
  filename text NOT NULL CHECK (length(filename) BETWEEN 1 AND 255),
  object_path text NOT NULL UNIQUE,
  size_bytes integer NOT NULL CHECK (size_bytes BETWEEN 1 AND 20971520),
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.saikiweb_portfolios ENABLE ROW LEVEL SECURITY;
-- All reads and writes, including public viewer lookups, go through server routes.
REVOKE ALL ON TABLE public.saikiweb_portfolios FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.saikiweb_portfolios TO service_role;
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('portfolio-html', 'portfolio-html', false, 20971520, ARRAY['text/html'])
ON CONFLICT (id) DO UPDATE SET public = false, file_size_limit = 20971520,
  allowed_mime_types = ARRAY['text/html'];
-- No public read or write policy is required. Signed upload tokens allow upload to one object.
-- Review any existing broad storage.objects policies in the project to ensure they
-- do not grant anon/authenticated access to this bucket.
-- Protect this private bucket even if another module has a broad permissive
-- storage policy. Service-role operations and scoped signed uploads are separate.
DROP POLICY IF EXISTS portfolio_html_block_direct_access ON storage.objects;
CREATE POLICY portfolio_html_block_direct_access ON storage.objects
  AS RESTRICTIVE FOR ALL TO anon, authenticated
  USING (bucket_id <> 'portfolio-html') WITH CHECK (bucket_id <> 'portfolio-html');
