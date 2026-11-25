# Portfolio webapp

Upload a self-contained HTML demo through the existing SAIKI Admin panel and share a public, unlisted URL (no client login).

## Deployment

1. Back up the current deployment/database. Run `docs/database/create_portfolios_table.sql` in the existing Supabase project's SQL Editor. This creates a new table and private bucket; it does not modify other business tables. The restrictive storage policy applies only to this bucket. Review existing Storage policies before deploying.
2. Keep the existing environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_PASSWORD`. `NEXT_PUBLIC_SITE_URL=https://saiki.id` determines the copied share link. No new secret is needed. Ensure the Supabase project's global Storage file-size limit is at least 20 MiB (or use smaller HTML files).
3. Deploy the updated source to the existing project. Run `npm ci`, `npm run build`, and use the existing hosting deployment procedure. The Next.js route uses dynamic server rendering; a static-only deployment is not supported.
4. Open `/admin`, select **Portfolio**, then **Tambah portfolio**. For the LASA/Busty example: title `LASA School × Busty Wear`, slug `lasabustywearwebapp`, select `SAIKI_LASA_Busty_Interactive_Elegant.html`, tick **Publish dan aktifkan link publik**, then save. This creates `https://saiki.id/portfolio/lasabustywearwebapp` only after successful publication.
5. Use **Copy link** or **Buka**. Test in a private/incognito window. To replace a demo without changing the URL, use **Edit** and upload a new HTML file. Use **Unpublish** to return 404 for new requests, or **Hapus** to delete metadata and its current storage object. Previously loaded/downloaded content cannot be recalled.

## Behavior and boundaries

- Supports a single HTML/HTM file up to 20 MiB containing inline CSS/JS, data-URI images/fonts, and demo interactions. Other local files, external scripts, remote images/fonts, forms submitting over the network, storage/session access, real payment and API requests are intentionally not supported. Use a separate origin for a real multi-file app or backend-enabled prototype.
- Signed direct uploads bypass a hosting function's request body limit. The storage bucket is private; the server verifies the file before saving metadata. Failed or abandoned uploads may leave unreferenced private objects: review the bucket and remove objects not referenced by `saikiweb_portfolios.object_path` (after allowing in-flight uploads to finish). Replacement and deletion attempt to clean old objects automatically. Do not manually delete referenced files.
- Public routes bypass locale redirection, require `published=true`, use no-store responses, and return 404 for unknown or unpublished slugs. URLs are not placed in the sitemap and request noindex; this is **not** access control. Anyone with the URL can read the published file. Never publish credentials or private customer data.
- The viewer embeds the HTML in a full-screen iframe with `sandbox=allow-scripts` (no `allow-same-origin`). The raw preview endpoint also sends CSP sandbox, restrictive content security policy and permissions policy. Inline interactive scripts are allowed; access to SAIKI's origin/storage and network fetches is blocked by design. Only upload trusted demo HTML; do not treat the sandbox as a guarantee against all browser vulnerabilities or deceptive content. Existing admin authentication remains unchanged: existing `admin_pw` sessionStorage and server-side password validation. Do not share the admin password.
- The database table uses RLS and revokes direct anon/authenticated access; the service role performs CRUD. The signed upload token grants access to a single new object for a limited time.
- Publishing a demo is separate from deploying a production webapp; data and buttons can be simulated.

## Acceptance checks after deployment

- Login, create draft, verify both public and `/preview` URL return 404 in incognito.
- Publish, open and verify all demo navigation, images, and sample interactions on desktop/mobile.
- Test duplicate slug, invalid filename, oversized file, upload failure, and unauthorized API access (401).
- Replace HTML and verify the same URL serves the new version. Unpublish and verify both URLs now return 404; republish and delete.
- Verify the raw preview has the sandbox/CSP response headers and cannot access parent sessionStorage or internal API responses.
- Confirm the existing localized pages and admin features are unchanged.
