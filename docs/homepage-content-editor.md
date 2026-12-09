# Homepage content editor

The admin editor is available at `/admin/homepage` and is protected by the existing admin dashboard authentication. It currently edits copy for ten fields in Vietnamese and English. Images, links, service cards, section order, contact form behavior, and SEO metadata/schema remain code-managed to protect existing site behavior.

## Supabase setup

1. Apply `scripts/042_create_homepage_content.sql` to the project's Supabase database.
2. Confirm the web server has `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and the server-only `SUPABASE_SERVICE_ROLE_KEY` environment variable.
3. Open `/admin/homepage`, edit each language independently, and save. The API checks the signed-in user against `admin_users`; only then does it use the server-only service-role key to upsert the locale row. Public pages can read the published copy through the anon key.

Until the table exists, public pages continue to render their existing code defaults. The editor reports that the migration is needed. No default rows are inserted by the migration; unchanged fields use the same code-defined copy as before.
