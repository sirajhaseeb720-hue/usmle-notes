import crypto from "node:crypto"
import fs from "node:fs/promises"
import path from "node:path"
import { GlobalConfiguration } from "../cfg"

export interface OfflineManifestEntry {
  url: string
  hash: string
  size: number
  kind: "page" | "attachment" | "asset"
}

export interface OfflineManifest {
  version: string
  generatedAt: string
  totalBytes: number
  noteCount: number
  pageCount: number
  attachmentCount: number
  assetCount: number
  appShell: string[]
  entries: OfflineManifestEntry[]
}

const EXCLUDED_ROOT_FILES = new Set([
  "404.html",
  "offline.html",
  "sitemap.xml",
  "index.xml",
  "sw.js",
  "manifest.webmanifest",
  "offline-manifest.json",
  "_headers",
  "_redirects",
])

function encodeUrlPath(posixRelPath: string): string {
  return (
    "/" +
    posixRelPath
      .split("/")
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join("/")
  )
}

function toCleanPageUrl(posixRelPath: string): string {
  if (posixRelPath === "index.html") return "/"
  if (posixRelPath.endsWith("/index.html")) {
    const dir = posixRelPath.slice(0, -"/index.html".length)
    return encodeUrlPath(dir) + "/"
  }
  if (posixRelPath.endsWith(".html")) {
    return encodeUrlPath(posixRelPath.slice(0, -".html".length))
  }
  return encodeUrlPath(posixRelPath)
}

function shortSha256(buf: Buffer | string): string {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 12)
}

async function walkFiles(dir: string, rootDir: string, out: string[] = []): Promise<string[]> {
  let entries
  try {
    entries = await fs.readdir(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await walkFiles(full, rootDir, out)
    } else if (entry.isFile()) {
      const rel = path.relative(rootDir, full).split(path.sep).join("/")
      out.push(rel)
    }
  }
  return out
}

function isAppShellFile(rel: string): boolean {
  if (rel === "index.html") return true
  if (/^index-[a-f0-9]+\.css$/i.test(rel)) return true
  if (/^component-[a-f0-9]+\.css$/i.test(rel)) return true
  if (/^static\/icons-[a-f0-9]+\.svg$/i.test(rel)) return true
  if (rel === "static/contentIndex.json") return true
  if (rel === "static/encryptedContentIndex.json") return true
  if (rel === "static/icon.svg" || rel === "static/icon.png") return true
  if (rel === "static/pwa-192.png" || rel === "static/pwa-512.png") return true
  if (rel.startsWith("static/scripts/") && rel.endsWith(".js")) return true
  if (/^static\/resource-(after|before)-[a-f0-9]+\.js$/i.test(rel)) return true
  if (/^static\/resource-style-[a-f0-9]+\.css$/i.test(rel)) return true
  return false
}

function buildWebManifest(cfg: GlobalConfiguration): string {
  const title = cfg.pageTitle || "Note Vault"
  const shortName = title.length <= 12 ? title : "Note Vault"
  const manifest = {
    id: "/",
    name: title,
    short_name: shortName,
    description:
      "High-yield study notes, clinical pearls, tables, and diagrams — fast online and offline.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "any",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    categories: ["education", "medical", "books", "reference"],
    icons: [
      {
        src: "/static/pwa-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/static/pwa-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/static/pwa-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/static/pwa-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/static/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Search Notes",
        short_name: "Search",
        description: "Open instant full-text search across all notes",
        url: "/?action=search",
        icons: [{ src: "/static/pwa-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Home Dashboard",
        short_name: "Home",
        description: "Open the Note Vault dashboard",
        url: "/",
        icons: [{ src: "/static/pwa-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
    launch_handler: {
      client_mode: ["navigate-existing", "auto"],
    },
  }
  return JSON.stringify(manifest, null, 2) + "\n"
}

function buildOfflineHtml(cfg: GlobalConfiguration): string {
  const title = cfg.pageTitle || "Note Vault"
  return `<!doctype html>
<html lang="en" data-palette="mono-red" saved-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#0a0a0a" />
    <title>Offline · ${title}</title>
    <link rel="icon" type="image/svg+xml" href="/static/icon.svg" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <style>
      :root {
        --bg: #0a0a0a;
        --surface: #181818;
        --text: #f2f2f2;
        --muted: #b3b3b3;
        --primary: #ff5252;
        --on-primary: #1a0000;
        --outline: #2e2e2e;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: max(1.5rem, env(safe-area-inset-top)) max(1.25rem, env(safe-area-inset-right))
          max(1.5rem, env(safe-area-inset-bottom)) max(1.25rem, env(safe-area-inset-left));
        background: var(--bg);
        color: var(--text);
        font-family:
          "Inter",
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          Roboto,
          sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        width: 100%;
        max-width: 28rem;
        padding: 2.25rem 1.85rem;
        border-radius: 28px;
        background: var(--surface);
        border: 1px solid var(--outline);
        text-align: center;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
      }
      .icon-badge {
        width: 64px;
        height: 64px;
        margin: 0 auto 1.25rem;
        border-radius: 20px;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--primary) 16%, transparent);
        color: var(--primary);
      }
      .icon-badge svg {
        width: 30px;
        height: 30px;
      }
      h1 {
        margin: 0 0 0.6rem;
        font-size: 1.45rem;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      p {
        margin: 0 0 1.65rem;
        font-size: 0.94rem;
        line-height: 1.55;
        color: var(--muted);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
        justify-content: center;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.45rem;
        min-height: 42px;
        padding: 0 1.25rem;
        border-radius: 999px;
        font: inherit;
        font-size: 0.9rem;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        transition: transform 140ms ease, opacity 140ms ease;
      }
      .btn:active {
        transform: scale(0.97);
      }
      .btn-primary {
        background: var(--primary);
        color: var(--on-primary);
      }
      .btn-tonal {
        background: color-mix(in srgb, var(--text) 9%, transparent);
        color: var(--text);
        border-color: var(--outline);
      }
      .hint {
        margin-top: 1.35rem;
        font-size: 0.78rem;
        color: var(--muted);
        opacity: 0.85;
      }
    </style>
    <script>
      (function () {
        var PALETTES = {
          "mono-red": { bg: "#0a0a0a", surface: "#181818", text: "#f2f2f2", muted: "#b3b3b3", primary: "#ff5252", onPrimary: "#1a0000", outline: "#2e2e2e" },
          "ocean-ember": { bg: "#091225", surface: "#132342", text: "#e6eff5", muted: "#aec1d4", primary: "#46c7c7", onPrimary: "#042424", outline: "#243b59" },
          "sand-teal": { bg: "#efe8dd", surface: "#ece4d7", text: "#303841", muted: "#4c5661", primary: "#246669", onPrimary: "#ffffff", outline: "#c8bfb0" },
          "arctic-signal": { bg: "#f5f5f5", surface: "#dff1f1", text: "#142329", muted: "#3e535b", primary: "#cc0000", onPrimary: "#ffffff", outline: "#bbd5da" },
          "crimson-noir": { bg: "#000000", surface: "#140708", text: "#f5ebeb", muted: "#ccb3b3", primary: "#ff6161", onPrimary: "#240000", outline: "#421719" },
          "royal-orchid": { bg: "#1b002e", surface: "#360a52", text: "#f6f0e2", muted: "#d2bfd9", primary: "#eee3b0", onPrimary: "#2a1f00", outline: "#5f2775" },
          "navy-crimson": { bg: "#0c172b", surface: "#152d4e", text: "#eaf2f6", muted: "#b8cde0", primary: "#ff94a6", onPrimary: "#330410", outline: "#2a4e70" },
          "velvet-rose": { bg: "#201e22", surface: "#352831", text: "#f5edf0", muted: "#d4c0ca", primary: "#ff7385", onPrimary: "#2b030a", outline: "#5e384f" },
          "charcoal-citrus": { bg: "#353131", surface: "#4d4845", text: "#f5f4eb", muted: "#dcd8ca", primary: "#e0dc6e", onPrimary: "#242200", outline: "#736d60" }
        };
        try {
          var id = localStorage.getItem("m3-color-palette") || "mono-red";
          var p = PALETTES[id] || PALETTES["mono-red"];
          var s = document.documentElement.style;
          s.setProperty("--bg", p.bg);
          s.setProperty("--surface", p.surface);
          s.setProperty("--text", p.text);
          s.setProperty("--muted", p.muted);
          s.setProperty("--primary", p.primary);
          s.setProperty("--on-primary", p.onPrimary);
          s.setProperty("--outline", p.outline);
          var tc = document.querySelector('meta[name="theme-color"]');
          if (tc) tc.setAttribute("content", p.bg);
        } catch (e) {}
      })();
    </script>
  </head>
  <body>
    <main class="card" role="main">
      <div class="icon-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
          <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      </div>
      <h1>You're offline</h1>
      <p>
        This note hasn't been cached on your device yet. You can still browse your home dashboard
        and any notes you've already opened or downloaded.
      </p>
      <div class="actions">
        <a class="btn btn-primary" href="/">Go to Home</a>
        <button class="btn btn-tonal" type="button" onclick="window.location.reload()">
          Try Again
        </button>
      </div>
      <p class="hint">
        Tip: Open <strong>Themes &amp; Display → App &amp; Offline</strong> while online to save all
        notes for offline study.
      </p>
    </main>
  </body>
</html>
`
}

function buildServiceWorker(shellVersion: string, appShellUrls: string[]): string {
  const shellListJson = JSON.stringify(appShellUrls, null, 2)
  return `/* Note Vault PWA Service Worker (auto-generated by Quartz build) */
const SHELL_VERSION = ${JSON.stringify(shellVersion)};
const SHELL_CACHE = "note-vault-shell-" + SHELL_VERSION;
const PAGES_CACHE = "note-vault-pages-v1";
const ASSETS_CACHE = "note-vault-assets-v1";
const FONTS_CACHE = "note-vault-fonts-v1";
const OFFLINE_URL = "/offline";
const APP_SHELL_URLS = ${shellListJson};

const KEEP_CACHES = new Set([SHELL_CACHE, PAGES_CACHE, ASSETS_CACHE, FONTS_CACHE]);

async function cleanResponseForCache(res) {
  if (!res || !res.redirected) return res;
  const body = await res.clone().arrayBuffer();
  const headers = new Headers(res.headers);
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await Promise.allSettled(
        APP_SHELL_URLS.map(async (url) => {
          try {
            const req = new Request(url, { cache: "reload" });
            const res = await fetch(req);
            if (res && res.ok) {
              const clean = await cleanResponseForCache(res);
              await cache.put(url, clean);
            }
          } catch {
            // Skip individual failures so install still succeeds
          }
        }),
      );
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => (name.startsWith("note-vault-") || name.startsWith("usmle-")) && !KEEP_CACHES.has(name))
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isPageRequest(request, url) {
  if (request.mode === "navigate") return true;
  const p = url.pathname;
  if (
    p === "/__live-reload" ||
    p === "/sw.js" ||
    p === "/manifest.webmanifest" ||
    p === "/offline-manifest.json"
  ) {
    return false;
  }
  if (p.startsWith("/static/") || p.startsWith("/attachments/")) return false;
  if (p.endsWith("/") || p.endsWith(".html")) return true;
  // Clean URLs have no file extension on the final segment
  const lastSeg = p.slice(p.lastIndexOf("/") + 1);
  return !lastSeg.includes(".");
}

function pageCacheCandidates(url) {
  const path = url.pathname;
  const set = new Set([path]);
  if (path === "/" || path === "/index.html") {
    set.add("/");
    set.add("/index.html");
  } else if (path.endsWith("/")) {
    set.add(path.slice(0, -1));
    set.add(path + "index.html");
  } else if (path.endsWith(".html")) {
    set.add(path.slice(0, -5));
    if (path.endsWith("/index.html")) {
      set.add(path.slice(0, -"index.html".length));
      set.add(path.slice(0, -"/index.html".length));
    }
  } else {
    set.add(path + "/");
    set.add(path + ".html");
    set.add(path + "/index.html");
  }
  return Array.from(set);
}

async function matchCachedPage(url) {
  const candidates = pageCacheCandidates(url);
  for (const cacheName of [PAGES_CACHE, SHELL_CACHE]) {
    const cache = await caches.open(cacheName);
    for (const candidate of candidates) {
      const hit = await cache.match(candidate, { ignoreSearch: true });
      if (hit) return hit;
    }
  }
  return null;
}

function canonicalPageKey(url) {
  let p = url.pathname;
  if (p === "/index.html") return "/";
  if (p.endsWith("/index.html")) return p.slice(0, -"index.html".length);
  if (p.endsWith(".html") && p !== "/offline.html" && p !== "/404.html") {
    return p.slice(0, -5);
  }
  return p;
}

async function handlePageRequest(request, url) {
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("text/html")) {
        const key = canonicalPageKey(url);
        cleanResponseForCache(res.clone())
          .then((clean) => caches.open(PAGES_CACHE).then((cache) => cache.put(key, clean)))
          .catch(() => {});
      }
    }
    return res;
  } catch {
    const cached = await matchCachedPage(url);
    if (cached) return cleanResponseForCache(cached);
    if (request.mode === "navigate") {
      const shell = await caches.open(SHELL_CACHE);
      const offline =
        (await shell.match(OFFLINE_URL)) || (await shell.match("/offline.html"));
      if (offline) return cleanResponseForCache(offline);
    }
    return Response.error();
  }
}

async function handleNetworkFirstJson(request, url) {
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const clone = res.clone();
      caches.open(SHELL_CACHE).then((cache) => cache.put(url.pathname, clone)).catch(() => {});
    }
    return res;
  } catch {
    const hit = await caches.match(url.pathname, { ignoreSearch: true });
    if (hit) return hit;
    return Response.error();
  }
}

async function handleCacheFirst(request, cacheName) {
  const hit = await caches.match(request, { ignoreSearch: false });
  if (hit) return hit;
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(request);
    if (res && (res.ok || res.type === "opaque")) {
      cache.put(request, res.clone()).catch(() => {});
    }
    return res;
  } catch {
    const fallbackHit = await caches.match(request, { ignoreSearch: true });
    if (fallbackHit) return fallbackHit;
    return Response.error();
  }
}

async function handleStaleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === "opaque")) {
        cache.put(request, res.clone()).catch(() => {});
      }
      return res;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }
  const fresh = await networkPromise;
  return fresh || Response.error();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never intercept dev live-reload SSE or PWA control manifests
  if (
    url.origin === self.location.origin &&
    (url.pathname === "/__live-reload" ||
      url.pathname === "/sw.js" ||
      url.pathname === "/offline-manifest.json")
  ) {
    return;
  }

  // Google Fonts & KaTeX CDN assets: SWR for CSS, Cache-First for immutable font binaries
  if (url.origin === "https://fonts.googleapis.com") {
    event.respondWith(handleStaleWhileRevalidate(request, FONTS_CACHE));
    return;
  }
  if (url.origin === "https://fonts.gstatic.com") {
    event.respondWith(handleCacheFirst(request, FONTS_CACHE));
    return;
  }
  if (url.origin === "https://cdn.jsdelivr.net" && url.pathname.startsWith("/npm/katex")) {
    event.respondWith(handleCacheFirst(request, FONTS_CACHE));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Always fresh when online for search/explorer/graph indexes, cached fallback offline
  if (
    url.pathname === "/static/contentIndex.json" ||
    url.pathname === "/static/knowledgeGraph.json" ||
    url.pathname === "/static/knowledgeSearch.json" ||
    url.pathname === "/static/encryptedContentIndex.json"
  ) {
    event.respondWith(handleNetworkFirstJson(request, url));
    return;
  }

  // Pages (HTML navigations + Quartz SPA fetches): Network-first with offline cache fallback
  if (isPageRequest(request, url)) {
    event.respondWith(handlePageRequest(request, url));
    return;
  }

  // Never cache social preview OG images
  if (url.pathname.endsWith("-og-image.webp") || url.pathname === "/static/og-image.png") {
    return;
  }

  // Content-hashed shell bundles: Cache-first in SHELL_CACHE (auto-pruned on SW updates)
  if (
    /^\\/(index|component)-[a-f0-9]+\\.css$/i.test(url.pathname) ||
    /^\\/static\\/(icons-[a-f0-9]+\\.svg|resource-.+-[a-f0-9]+\\.(js|css))$/i.test(url.pathname)
  ) {
    event.respondWith(handleCacheFirst(request, SHELL_CACHE));
    return;
  }

  // Attachments & lazy plugin chunks: Cache-first in persistent ASSETS_CACHE
  if (
    url.pathname.startsWith("/attachments/") ||
    url.pathname.startsWith("/static/plugins/")
  ) {
    event.respondWith(handleCacheFirst(request, ASSETS_CACHE));
    return;
  }

  // Everything else on same origin (scripts, icons, manifest): Stale-while-revalidate
  event.respondWith(handleStaleWhileRevalidate(request, SHELL_CACHE));
});
`
}

function buildCloudflareHeaders(): string {
  return `# PWA freshness headers for Cloudflare Pages
/sw.js
  Cache-Control: no-cache, no-store, must-revalidate
  Service-Worker-Allowed: /

/manifest.webmanifest
  Cache-Control: no-cache, must-revalidate
  Content-Type: application/manifest+json; charset=utf-8

/offline-manifest.json
  Cache-Control: no-cache, must-revalidate
  Content-Type: application/json; charset=utf-8

/offline
  Cache-Control: no-cache, must-revalidate

/offline.html
  Cache-Control: no-cache, must-revalidate

/static/contentIndex.json
  Cache-Control: public, max-age=0, must-revalidate

/static/knowledgeGraph.json
  Cache-Control: public, max-age=0, must-revalidate

/static/knowledgeSearch.json
  Cache-Control: public, max-age=0, must-revalidate

/attachments/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400
`
}

export async function emitPwaAssets(outputDir: string, cfg: GlobalConfiguration): Promise<void> {
  const allFiles = await walkFiles(outputDir, outputDir)
  allFiles.sort()

  const appShellSet = new Set<string>(["/", "/offline", "/manifest.webmanifest"])
  const shellHashInputs: string[] = []
  const entries: OfflineManifestEntry[] = []

  let totalBytes = 0
  let noteCount = 0
  let pageCount = 0
  let attachmentCount = 0
  let assetCount = 0

  for (const rel of allFiles) {
    if (EXCLUDED_ROOT_FILES.has(rel)) continue
    if (rel.endsWith("-og-image.webp") || rel === "static/og-image.png") continue
    if (rel.startsWith("static/giscus/")) continue

    const fullPath = path.join(outputDir, rel)
    const buf = await fs.readFile(fullPath)
    const hash = shortSha256(buf)
    const size = buf.byteLength

    if (isAppShellFile(rel)) {
      const shellUrl = rel === "index.html" ? "/" : encodeUrlPath(rel)
      appShellSet.add(shellUrl)
      shellHashInputs.push(`${shellUrl}:${hash}`)
    }

    if (rel.endsWith(".html")) {
      // Skip lightweight alias/permalink meta-refresh redirect stubs from offline manifest
      const isRedirectStub = size < 4096 && buf.toString("utf-8").includes('http-equiv="refresh"')
      if (isRedirectStub) continue

      const url = toCleanPageUrl(rel)
      entries.push({ url, hash, size, kind: "page" })
      totalBytes += size
      pageCount++
      // Count real study notes (exclude home, folder index, and tag pages)
      if (rel !== "index.html" && !rel.endsWith("/index.html") && !rel.startsWith("tags/")) {
        noteCount++
      }
    } else if (rel.startsWith("attachments/")) {
      const url = encodeUrlPath(rel)
      entries.push({ url, hash, size, kind: "attachment" })
      totalBytes += size
      attachmentCount++
    } else if (
      rel.startsWith("static/plugins/") ||
      rel === "static/knowledgeGraph.json" ||
      rel === "static/knowledgeSearch.json"
    ) {
      // Include lazy plugin chunks and knowledge search/graph indexes so offline study stays complete
      const url = encodeUrlPath(rel)
      entries.push({ url, hash, size, kind: "asset" })
      totalBytes += size
      assetCount++
    }
  }

  const webManifest = buildWebManifest(cfg)
  const offlineHtml = buildOfflineHtml(cfg)
  shellHashInputs.push(`manifest:${shortSha256(webManifest)}`)
  shellHashInputs.push(`offline:${shortSha256(offlineHtml)}`)

  const shellVersion = shortSha256(shellHashInputs.sort().join("|"))
  const manifestVersion = shortSha256(
    [shellVersion, ...entries.map((e) => `${e.url}:${e.hash}`)].join("|"),
  )

  const appShell = Array.from(appShellSet).sort()
  const offlineManifest: OfflineManifest = {
    version: manifestVersion,
    generatedAt: new Date().toISOString(),
    totalBytes,
    noteCount,
    pageCount,
    attachmentCount,
    assetCount,
    appShell,
    entries,
  }

  const swSource = buildServiceWorker(shellVersion, appShell)
  const cfHeaders = buildCloudflareHeaders()

  await Promise.all([
    fs.writeFile(path.join(outputDir, "manifest.webmanifest"), webManifest, "utf-8"),
    fs.writeFile(
      path.join(outputDir, "offline-manifest.json"),
      JSON.stringify(offlineManifest),
      "utf-8",
    ),
    fs.writeFile(path.join(outputDir, "offline.html"), offlineHtml, "utf-8"),
    fs.writeFile(path.join(outputDir, "sw.js"), swSource, "utf-8"),
    fs.writeFile(path.join(outputDir, "_headers"), cfHeaders, "utf-8"),
  ])
}
