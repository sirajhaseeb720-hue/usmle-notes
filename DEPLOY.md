# Publishing Your USMLE Notes to Cloudflare Pages

## One-Time Setup (GitHub + Cloudflare Pages)

1. Create a **new empty GitHub repository** (private is fine — Cloudflare Pages deploys from private repos) at https://github.com/new (do **not** initialize with a README or `.gitignore`).
2. Push this project to your new repo:
   ```bash
   cd /Users/sirajhaseeb/.gemini/antigravity/scratch/usmle-notes-site
   git remote add origin https://github.com/somnorific/<your-repo-name>.git
   git push -u origin main
   ```
3. In the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**:
   - **Repository**: select your new GitHub repo
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `public`
   - **Environment variables** *(optional, also read from `.node-version`)*: `NODE_VERSION` = `22`
4. Click **Save and Deploy**. Once live, update `baseUrl` in `quartz.config.yaml` to your `.pages.dev` URL (or custom domain) and run `git commit -am "Set baseUrl" && git push`.

---

## Daily Workflow (Updating Notes)

1. In Obsidian, toggle `publish` on/off on any note in its existing folder, or edit your notes.
2. *(Optional)* Preview live as you toggle with `npm run preview` (`http://localhost:8080`).
3. Publish all current `publish: true` notes to Cloudflare Pages in one command:
   ```bash
   cd /Users/sirajhaseeb/.gemini/antigravity/scratch/usmle-notes-site
   npm run deploy
   ```
   Cloudflare Pages automatically rebuilds and updates your live site within ~1 minute.
