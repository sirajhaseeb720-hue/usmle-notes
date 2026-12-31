# USMLE Notes Website (`usmle-notes`)

This workspace contains the **Quartz v5** static site that publishes selected Obsidian notes from the user's USMLE vault to **Cloudflare Pages**.

## Key Locations & URLs

- **Live site**: https://usmle-notes.pages.dev/
- **GitHub repository**: `https://sirajhaseeb720-hue@github.com/sirajhaseeb720-hue/usmle-notes.git` (branch `main`, per-repo macOS Keychain credential via `credential.useHttpPath = true`)
- **Source Obsidian vault**: `/Users/sirajhaseeb/Documents/USMLE/Notes` *(do not edit study notes here unless the user asks — study/note-making happens in the separate `USMLE` project)*
- **Quartz site project (this repo)**: `/Users/sirajhaseeb/.gemini/antigravity/scratch/usmle-notes-site`
- **Node binary on this Mac**: `/usr/local/bin/node` (ensure `/usr/local/bin` is on `PATH` in non-interactive shells)

## Publishing Architecture

- **Opt-in toggle (`publish: true`)**: Notes stay in their original Obsidian folders (`Clinical Skills`, `DCH`, `Forensic Medicine`, `Microbiology`, `Neurology`, `Pharmacology`, etc.). Only notes with `publish: true` in YAML frontmatter are synced into `content/`.
- **Sync script (`scripts/sync-vault.mjs`)**: Clears `content/` (preserving `.gitkeep`), copies only `publish: true` markdown notes preserving folder structure, and copies **only** files from `Attachments/` referenced by those published notes into `content/Attachments/`.
- **Quartz config (`quartz.config.yaml`)**: Quartz v5.6.0 with `@quartz-community/explicit-publish` enabled as a second privacy guard, `baseUrl: usmle-notes.pages.dev`, and date priority `[frontmatter, filesystem, git]`.
- **Cloudflare Pages build settings**:
  - Production branch: `main`
  - Build command: `npm run build` (runs `prebuild` -> `./node_modules/.bin/tsx ./quartz/plugins/loader/install-plugins.ts` -> `node ./quartz/bootstrap-cli.mjs build`)
  - Output directory: `public`
  - `.node-version`: `v22.22.0`; `.npmrc`: `legacy-peer-deps=true`

## Background Auto-Deploy (macOS LaunchAgent)

A persistent macOS LaunchAgent runs `node scripts/serve.mjs --no-serve` even when Antigravity is closed:

- **Plist**: `/Users/sirajhaseeb/Library/LaunchAgents/com.usmle-notes.autodeploy.plist`
- **Label**: `com.usmle-notes.autodeploy` (UID `501`)
- **Logs**: `/Users/sirajhaseeb/Library/Logs/usmle-notes-autodeploy.log` and `usmle-notes-autodeploy.err.log`
- **Debounce rules**:
  - `publish` toggled on/off (file added/removed in `content/`): commits `content/` and pushes to GitHub after **10s** (batches consecutive toggles).
  - Edit to an already-published note: commits and pushes after **60s** of inactivity.
  - Edits to unpublished notes: ignored completely.

## NPM Scripts

- `npm run preview:local` — live-reloading local preview at `http://localhost:8080` (auto-deploy disabled so it doesn't duplicate the LaunchAgent)
- `npm run preview` — live-reloading local preview + auto-deploy
- `npm run sync` — sync `publish: true` notes and referenced attachments into `content/`
- `npm run build` — build static site into `public/`
- `npm run deploy` — force immediate sync, commit `content/`, and push to GitHub
