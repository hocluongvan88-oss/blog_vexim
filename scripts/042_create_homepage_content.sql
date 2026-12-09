-- Homepage copy CMS: separate from ai_config and editable independently by locale.
CREATE TABLE IF NOT EXISTS public.homepage_content (
  locale TEXT PRIMARY KEY CHECK (locale IN ('vi', 'en')),
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.homepage_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read homepage content" ON public.homepage_content;
CREATE POLICY "Public can read homepage content"
  ON public.homepage_content FOR SELECT TO anon, authenticated USING (true);

-- Writes go through the server API, which checks the application's admin_users table
-- and then uses the server-only SUPABASE_SERVICE_ROLE_KEY.
GRANT SELECT ON public.homepage_content TO anon, authenticated;
GRANT ALL ON public.homepage_content TO service_role;
