#!/usr/bin/env node
import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { spawn, execFileSync } from "node:child_process"
import handler from "serve-handler"

const args = new Set(process.argv.slice(2))
const ENABLE_SERVE = !args.has("--no-serve")
const ENABLE_DEPLOY = !args.has("--no-deploy")

const PORT = Number(process.env.PORT || 8080)
const VAULT_ROOT = process.env.OBSIDIAN_VAULT || "/Users/sirajhaseeb/Documents/Notes/Notes"
const PUBLIC_DIR = path.resolve(process.cwd(), "public")

const TOGGLE_DEPLOY_DELAY_MS = Number(process.env.TOGGLE_DEPLOY_DELAY_MS || 10_000)
const EDIT_DEPLOY_DELAY_MS = Number(process.env.EDIT_DEPLOY_DELAY_MS || 60_000)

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

function runStep(cmd, cmdArgs, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, {
      cwd: process.cwd(),
      stdio: "inherit",
      env: { ...process.env, ...extraEnv },
    })
    child.on("close", (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${cmd} ${cmdArgs.join(" ")} exited with code ${code}`))
    })
    child.on("error", reject)
  })
}

function getContentChanges() {
  const out = execFileSync("git", ["status", "--porcelain", "content/"], {
    cwd: process.cwd(),
    encoding: "utf-8",
  }).trim()
  if (!out) return { hasChanges: false, hasToggle: false, lines: [] }
  const lines = out.split("\n").filter(Boolean)
  // Untracked (??), added (A), or deleted (D) files in content/ indicate a publish/unpublish toggle
  const hasToggle = lines.some((line) => /^(\?\?|A|D| A| D)/.test(line))
  return { hasChanges: true, hasToggle, lines }
}

let isBusy = false
let pendingSync = false
let deployTimer = null
let pendingDeploy = false

async function runAutoDeploy() {
  if (isBusy) {
    pendingDeploy = true
    return
  }
  isBusy = true
  try {
    const changes = getContentChanges()
    if (!changes.hasChanges) return

    await runStep("git", ["add", "content/"])
    try {
      execFileSync("git", ["diff", "--cached", "--quiet"], { cwd: process.cwd() })
      return
    } catch {
      // Staged changes exist — proceed to commit & push
    }

    const label = changes.hasToggle ? "Update published/unpublished notes" : "Update published note edits"
    console.log(`\n[deploy] ${label} (${changes.lines.length} file change(s)) — pushing to GitHub...`)
    await runStep("git", ["commit", "-m", label])
    await runStep("git", ["push"], { GIT_TERMINAL_PROMPT: "0" })
    console.log("[deploy] Pushed! Cloudflare Pages is updating https://usmle-notes.pages.dev/")
  } catch (err) {
    console.error("[deploy] Auto-deploy failed:", err.message)
  } finally {
    isBusy = false
    if (pendingSync) {
      pendingSync = false
      syncAndRebuild("queued vault changes")
    } else if (pendingDeploy) {
      pendingDeploy = false
      runAutoDeploy()
    }
  }
}

function scheduleAutoDeploy() {
  if (!ENABLE_DEPLOY) return
  const changes = getContentChanges()
  if (!changes.hasChanges) return

  const delayMs = changes.hasToggle ? TOGGLE_DEPLOY_DELAY_MS : EDIT_DEPLOY_DELAY_MS
  clearTimeout(deployTimer)
  console.log(
    `[deploy] Scheduled Cloudflare Pages deploy in ${Math.round(delayMs / 1000)}s (${
      changes.hasToggle ? "publish status changed" : "note edited"
    })...`,
  )
  deployTimer = setTimeout(() => {
    deployTimer = null
    runAutoDeploy()
  }, delayMs)
}

async function syncAndRebuild(reason) {
  if (isBusy) {
    pendingSync = true
    return
  }
  isBusy = true
  try {
    console.log(`\n[watch] Change detected (${reason}) — syncing...`)
    await runStep(process.execPath, ["scripts/sync-vault.mjs"])
    if (ENABLE_SERVE) {
      await runStep(process.execPath, ["./quartz/bootstrap-cli.mjs", "build"])
      console.log("[watch] Local rebuild complete — refreshing browser.")
      notifyReload()
    }
    scheduleAutoDeploy()
  } catch (err) {
    console.error("[watch] Sync/rebuild failed:", err.message)
  } finally {
    isBusy = false
    if (pendingSync) {
      pendingSync = false
      syncAndRebuild("queued vault changes")
    } else if (pendingDeploy) {
      pendingDeploy = false
      runAutoDeploy()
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

let debounceTimer = null
if (fs.existsSync(VAULT_ROOT)) {
  fs.watch(VAULT_ROOT, { recursive: true }, (_eventType, filename) => {
    if (!filename) return
    const normalized = filename.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "")
    const segments = normalized.split("/")
    // Ignore hidden files/dirs (.obsidian, .trash, .git, .OBSIDIANTEST, .DS_Store) and temp files
    if (
      segments.some((seg) => seg.startsWith(".")) ||
      normalized.endsWith(".tmp") ||
      normalized.endsWith("~")
    ) {
      return
    }
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      syncAndRebuild(normalized)
    }, 1000)
  })
} else {
  console.error(`[watch] Vault folder not found: ${VAULT_ROOT}`)
  process.exit(1)
}

if (ENABLE_SERVE) {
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

  server.listen(PORT, "127.0.0.1", () => {
    console.log(`Note Vault live preview running at http://localhost:${PORT}`)
    console.log(`Watching Obsidian vault: ${VAULT_ROOT}`)
    if (ENABLE_DEPLOY) {
      console.log("Auto-deploy to Cloudflare Pages: ENABLED (10s after publish toggle, 60s after edits)")
    } else {
      console.log("Auto-deploy to Cloudflare Pages: DISABLED (local preview only)")
    }
    console.log("Press Ctrl+C to stop.")
  })
} else {
  console.log(`Watching Obsidian vault: ${VAULT_ROOT}`)
  console.log("Headless auto-deploy to Cloudflare Pages: ENABLED (10s after publish toggle, 60s after edits)")
  console.log("Press Ctrl+C to stop.")
}
