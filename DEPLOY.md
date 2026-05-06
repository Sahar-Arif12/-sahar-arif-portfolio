# Deploy this portfolio

The site is a static Vite build (`npm run build` → `dist/`). Pick one host below.

## Vercel (fastest)

1. Push the repo to GitHub (or GitLab / Bitbucket).
2. Sign in at [vercel.com](https://vercel.com) → **Add New** → **Project** → import the repo.
3. Leave defaults (framework: Vite, build: `npm run build`, output: `dist`). Deploy.
4. In the project **Settings → Environment Variables**, add:
   - `VITE_SITE_ORIGIN` = your production URL (no trailing slash), e.g. `https://portfolio.vercel.app`
   - Optional: `VITE_PLAUSIBLE_DOMAIN`, `VITE_RESUME_FILENAME`, etc.
5. Redeploy after changing env vars so OG/meta and resume paths rebuild correctly.

## Netlify

1. Push to Git.
2. [app.netlify.com](https://app.netlify.com) → **Add new site** → import repo.  
   This repo includes `netlify.toml` (`build` / `publish`).
3. Add the same `VITE_*` variables under **Site configuration → Environment variables**.
4. Trigger a new deploy.

## GitHub Pages

1. Push to GitHub on branch `main` or `master`.
2. **Settings → Pages → Build and deployment**: set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. The workflow `.github/workflows/deploy-github-pages.yml` runs on push; after the first run, Pages shows your URL (often `https://<user>.github.io/<repo>/`).

### If the URL is `https://<user>.github.io/<repo>/` (project site)

Set **repository variables** (Settings → Secrets and variables → Actions → **Variables**):

| Variable              | Example                         |
|-----------------------|---------------------------------|
| `VITE_BASE_PATH`      | `/your-repo-name/`              |
| `VITE_SITE_ORIGIN`    | `https://youruser.github.io/your-repo-name` (no trailing slash) |

Then re-run the workflow (Actions → workflow → **Run workflow**) or push a commit.

### If the URL is `https://<user>.github.io/` (user site, repo `youruser.github.io`)

Leave `VITE_BASE_PATH` unset (defaults to `/`). Set `VITE_SITE_ORIGIN` to `https://youruser.github.io`.

### Custom domain

Point DNS to the host (Vercel/Netlify/GitHub docs). Set `VITE_SITE_ORIGIN` to `https://yourdomain.com` and rebuild.

## Local check before deploy

```bash
npm ci
npm run build
npm run preview
```

For a GitHub **project** base path locally:

```bash
VITE_BASE_PATH=/repo-name/ npm run build && npm run preview
```
