# The Miniature Archive

A personal miniature-painting portfolio with a public gallery and private admin dashboard. Built with Next.js, Supabase (database + authentication), and Cloudflare R2 (photographs).

## What is included
- Public homepage, collection pages and individual miniature profiles.
- Private email/password admin sign-in.
- Create collections, choose a distinct visual template per game, edit descriptions/status and publish/unpublish.
- Add miniatures with multiple photographs/angles.
- Supabase Row Level Security for collection and miniature records.
- Server-generated, short-lived R2 upload URLs. R2 credentials stay on the server.

## Where to upload what
- **Website code:** a private GitHub repository, then connect it to Vercel.
- **Database and admin account:** Supabase dashboard.
- **Miniature photos:** Cloudflare R2 bucket. Upload them through the website's `/admin` dashboard after deployment; you do not need to manually upload every photo in Cloudflare.
- Keep original full-resolution photographs on your own computer and a second backup. R2 is website storage, not your only backup.

## Setup
1. Create a Supabase project at https://supabase.com.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Authentication > Users, create your own admin user. Disable public sign-ups in Authentication settings after creating it.
4. Create a Cloudflare R2 bucket named `miniature-archive` (or change `R2_BUCKET_NAME`). Enable public access for the bucket using an `r2.dev` public development URL or, preferably, connect a custom domain. Copy the public base URL without a trailing slash.
5. Create an R2 API token with Object Read & Write access scoped to this bucket. Copy the Access Key ID and Secret Access Key; also note your Cloudflare Account ID.
6. Copy `.env.example` to `.env.local` and fill in the Supabase and R2 values.
7. Install dependencies and run locally:

   ```bash
   npm install
   npm run dev
   ```

8. Visit `http://localhost:3000`, then `/admin` to sign in. Create a collection, add miniatures and upload their photos.

## R2 CORS
For browser uploads to a public R2 bucket, configure the bucket's CORS policy to allow your local and production website origins. Example (replace origins with your exact URLs):

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://YOUR-SITE.vercel.app"],
    "AllowedMethods": ["PUT", "GET", "HEAD"],
    "AllowedHeaders": ["Content-Type"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## Deploy
1. Push this project to a private GitHub repository.
2. Import that repository in https://vercel.com.
3. Add every variable from `.env.example` in Vercel > Project > Settings > Environment Variables.
4. Deploy. Add the final Vercel domain to the R2 CORS `AllowedOrigins` list.
5. Keep `.env.local` out of GitHub. Never expose the R2 secret key or a Supabase service-role key in browser code.

## Notes
- The R2 upload route accepts JPG, PNG and WebP images up to 10 MB each.
- The public gallery only lists published collections. The public R2 bucket means anyone with a photo URL can view that image; do not upload private photographs.
- This is an initial personal-use version. Drag-and-drop sorting, deleting/editing individual miniature records, and a dedicated photo-management screen can be added next.
