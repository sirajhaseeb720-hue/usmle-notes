#!/usr/bin/env node
import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { spawn } from "node:child_process"
import handler from "serve-handler"

const PORT = Number(process.env.PORT || 8080)
const VAULT_ROOT = process.env.OBSIDIAN_VAULT || "/Users/sirajhaseeb/Documents/USMLE/Notes"
const PUBLIC_DIR = path.resolve(process.cwd(), "public")

const LIVE_RELOAD_SCRIPT = `
<script>
(function () {
  const es = new EventSource("/__live-reload");
  es.addEventListener("reload", async () => {
    try {
      const res = await fetch(window.location.href, { method: "HEAD", cache: "no-store" });
      if (res.status === 404) {
        window.location.href = "/";
        return;
      }
    } catch {}
    window.location.reload();
  });
})();
</script>
`

const clients = new Set()

function notifyReload() {
  for (const res of clients) {
    res.write("event: reload\ndata: now\n\n")
  }
}

function runStep(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd: process.cwd(),
      stdio: "inherit",
      env: process.env,
    })
    child.on("close", (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${cmd} ${args.join(" ")} exited with code ${code}`))
    })
    child.on("error", reject)
  })
}

let isBuilding = false
let pendingRebuild = false

async function syncAndRebuild(reason) {
  if (isBuilding) {
    pendingRebuild = true
    return
  }
  isBuilding = true
  try {
    console.log(`\n[watch] Change detected (${reason}) — syncing & rebuilding...`)
    await runStep(process.execPath, ["scripts/sync-vault.mjs"])
    await runStep(process.execPath, ["./quartz/bootstrap-cli.mjs", "build"])
    console.log("[watch] Rebuild complete — refreshing browser.")
    notifyReload()
  } catch (err) {
    console.error("[watch] Rebuild failed:", err.message)
  } finally {
    isBuilding = false
    if (pendingRebuild) {
      pendingRebuild = false
      syncAndRebuild("queued changes")
    }
  }
}

function resolveHtmlFile(urlPathname) {
  let decoded
  try {
    decoded = decodeURIComponent(urlPathname)
  } catch {
    return null
  }
  const cleanPath = decoded.replace(/^\/+/, "")
  const candidates = []
  if (!cleanPath) {
    candidates.push(path.join(PUBLIC_DIR, "index.html"))
  } else {
    candidates.push(path.join(PUBLIC_DIR, cleanPath))
    candidates.push(path.join(PUBLIC_DIR, `${cleanPath}.html`))
    candidates.push(path.join(PUBLIC_DIR, cleanPath, "index.html"))
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate)
    if (!resolved.startsWith(PUBLIC_DIR)) continue
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile() && resolved.endsWith(".html")) {
      return resolved
    }
  }
  return null
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`)

  if (url.pathname === "/__live-reload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    })
    res.write(": connected\n\n")
    clients.add(res)
    req.on("close", () => clients.delete(res))
    return
  }

  if (req.method === "GET" || req.method === "HEAD") {
    const htmlFile = resolveHtmlFile(url.pathname)
    if (htmlFile) {
      const html = fs.readFileSync(htmlFile, "utf-8")
      const injected = html.includes("</body>")
        ? html.replace("</body>", `${LIVE_RELOAD_SCRIPT}</body>`)
        : `${html}${LIVE_RELOAD_SCRIPT}`
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      })
      res.end(req.method === "HEAD" ? undefined : injected)
      return
    }
  }

  return handler(req, res, {
    public: PUBLIC_DIR,
    cleanUrls: true,
    headers: [
      {
        source: "**/*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ],
  })
})

let debounceTimer = null
if (fs.existsSync(VAULT_ROOT)) {
  fs.watch(VAULT_ROOT, { recursive: true }, (_eventType, filename) => {
    if (!filename) return
    const normalized = filename.replace(/\\/g, "/")
    if (
      normalized.startsWith(".obsidian/") ||
      normalized.startsWith(".trash/") ||
      normalized.startsWith(".git/") ||
      normalized.endsWith(".DS_Store")
    ) {
      return
    }
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      syncAndRebuild(normalized)
    }, 400)
  })
}

server.listen(PORT, "127.0.0.1", () => {
  console.log(`USMLE Notes live preview running at http://localhost:${PORT}`)
  console.log(`Watching Obsidian vault: ${VAULT_ROOT}`)
  console.log("Toggle 'publish' in Obsidian and your browser will auto-refresh. Press Ctrl+C to stop.")
})
