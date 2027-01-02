import test, { describe } from "node:test"
import assert from "node:assert"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import vm from "node:vm"
import { emitPwaAssets, OfflineManifest } from "./pwa"
import type { GlobalConfiguration } from "../cfg"

describe("emitPwaAssets", () => {
  test("emits valid manifest, service worker, offline manifest, offline page, and headers", async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "quartz-pwa-test-"))
    try {
      await fs.mkdir(path.join(tmpDir, "static", "scripts"), { recursive: true })
      await fs.mkdir(path.join(tmpDir, "static", "plugins", "obsidian-flavored-markdown", "pele"), {
        recursive: true,
      })
      await fs.mkdir(path.join(tmpDir, "attachments"), { recursive: true })
      await fs.mkdir(path.join(tmpDir, "neurology"), { recursive: true })

      await fs.writeFile(path.join(tmpDir, "index.html"), "<html><body>Home</body></html>")
      await fs.writeFile(path.join(tmpDir, "404.html"), "<html><body>404</body></html>")
      await fs.writeFile(
        path.join(tmpDir, "neurology", "index.html"),
        "<html><body>Neurology</body></html>",
      )
      await fs.writeFile(
        path.join(tmpDir, "neurology", "cranial-nerves.html"),
        "<html><body>Cranial Nerves</body></html>",
      )
      await fs.writeFile(
        path.join(tmpDir, "cn-alias.html"),
        '<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=/neurology/cranial-nerves"></head></html>',
      )
      await fs.writeFile(path.join(tmpDir, "index-abc12345.css"), "body{}")
      await fs.writeFile(path.join(tmpDir, "index-og-image.webp"), "og-binary")
      await fs.writeFile(path.join(tmpDir, "static", "contentIndex.json"), "{}")
      await fs.writeFile(path.join(tmpDir, "static", "scripts", "m3.js"), "console.log(1)")
      await fs.writeFile(
        path.join(tmpDir, "static", "plugins", "obsidian-flavored-markdown", "pele", "lazy.js"),
        "export default 1",
      )
      await fs.writeFile(path.join(tmpDir, "attachments", "diagram.png"), "png-bytes")

      const cfg = { pageTitle: "Note Vault" } as GlobalConfiguration
      await emitPwaAssets(tmpDir, cfg)

      const manifestRaw = await fs.readFile(path.join(tmpDir, "manifest.webmanifest"), "utf-8")
      const manifest = JSON.parse(manifestRaw)
      assert.strictEqual(manifest.name, "Note Vault")
      assert.strictEqual(manifest.display, "standalone")
      assert.ok(manifest.icons.some((i: { purpose?: string }) => i.purpose === "maskable"))
      assert.ok(manifest.shortcuts.some((s: { url: string }) => s.url === "/?action=search"))

      const offlineRaw = await fs.readFile(path.join(tmpDir, "offline-manifest.json"), "utf-8")
      const offline = JSON.parse(offlineRaw) as OfflineManifest
      assert.strictEqual(offline.noteCount, 1)
      assert.strictEqual(offline.pageCount, 3)
      assert.strictEqual(offline.attachmentCount, 1)
      assert.strictEqual(offline.assetCount, 1)
      const urls = offline.entries.map((e) => e.url)
      assert.ok(urls.includes("/"))
      assert.ok(urls.includes("/neurology/"))
      assert.ok(urls.includes("/neurology/cranial-nerves"))
      assert.ok(urls.includes("/attachments/diagram.png"))
      assert.ok(urls.includes("/static/plugins/obsidian-flavored-markdown/pele/lazy.js"))
      assert.ok(!urls.includes("/404"))
      assert.ok(!urls.includes("/cn-alias"))
      assert.ok(!urls.some((u) => u.includes("og-image")))
      assert.ok(offline.appShell.includes("/offline"))
      assert.ok(offline.appShell.includes("/index-abc12345.css"))
      assert.ok(offline.appShell.includes("/static/contentIndex.json"))

      const swRaw = await fs.readFile(path.join(tmpDir, "sw.js"), "utf-8")
      // Syntax check emitted service worker JS
      new vm.Script(swRaw, { filename: "sw.js" })
      assert.ok(swRaw.includes('OFFLINE_URL = "/offline"'))
      assert.ok(swRaw.includes("cleanResponseForCache"))
      assert.ok(swRaw.includes("fonts.googleapis.com"))
      assert.ok(swRaw.includes("/npm/katex"))

      const offlineHtml = await fs.readFile(path.join(tmpDir, "offline.html"), "utf-8")
      assert.ok(offlineHtml.includes("You're offline"))

      const headers = await fs.readFile(path.join(tmpDir, "_headers"), "utf-8")
      assert.ok(headers.includes("/sw.js"))
      assert.ok(headers.includes("no-cache"))
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true })
    }
  })
})
