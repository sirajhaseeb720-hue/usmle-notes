#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const VAULT_ROOT = process.env.OBSIDIAN_VAULT || "/Users/sirajhaseeb/Documents/Notes/Notes"
const ATTACHMENTS_DIR = path.join(VAULT_ROOT, "Attachments")
const CONTENT_DIR = path.resolve(process.cwd(), "content")
const SKIP_DIRS = new Set([".obsidian", ".trash", ".git", "Attachments", "node_modules"])

if (!fs.existsSync(VAULT_ROOT)) {
  console.error(`Vault folder not found: ${VAULT_ROOT}`)
  process.exit(1)
}

// 1. Clean content/ except .gitkeep
for (const entry of fs.readdirSync(CONTENT_DIR)) {
  if (entry === ".gitkeep") continue
  fs.rmSync(path.join(CONTENT_DIR, entry), { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
}

// 2. Scan vault recursively and copy ONLY notes with `publish: true` in frontmatter,
//    preserving their original folder structure.
let copiedNotes = 0
const markdownFiles = []

function scanAndCopy(srcDir, relBase = "") {
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue
    const srcPath = path.join(srcDir, entry.name)
    const relPath = relBase ? path.join(relBase, entry.name) : entry.name

    if (entry.isDirectory()) {
      scanAndCopy(srcPath, relPath)
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      const raw = fs.readFileSync(srcPath, "utf-8")
      let isPublic = false
      try {
        const parsed = matter(raw)
        isPublic = parsed.data?.publish === true
      } catch {
        isPublic = false
      }

      if (isPublic) {
        const destPath = path.join(CONTENT_DIR, relPath)
        fs.mkdirSync(path.dirname(destPath), { recursive: true })
        fs.copyFileSync(srcPath, destPath)
        copiedNotes++
        markdownFiles.push(destPath)
      }
    }
  }
}

scanAndCopy(VAULT_ROOT)

// 3. Copy only attachments referenced by published markdown notes
let copiedAttachments = 0
if (fs.existsSync(ATTACHMENTS_DIR) && markdownFiles.length > 0) {
  const availableAttachments = new Map()
  function indexAttachments(dir, relBase = "") {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const fullPath = path.join(dir, entry.name)
      const relPath = relBase ? path.join(relBase, entry.name) : entry.name
      if (entry.isDirectory()) {
        indexAttachments(fullPath, relPath)
      } else if (entry.isFile()) {
        availableAttachments.set(entry.name.toLowerCase(), { fullPath, relPath })
        availableAttachments.set(relPath.toLowerCase(), { fullPath, relPath })
      }
    }
  }
  indexAttachments(ATTACHMENTS_DIR)

  const copiedSet = new Set()
  const wikiLinkRe = /!?\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g
  const mdLinkRe = /!?\[[^\]]*\]\(([^)]+)\)/g

  for (const mdFile of markdownFiles) {
    const text = fs.readFileSync(mdFile, "utf-8")
    const candidates = new Set()
    for (const match of text.matchAll(wikiLinkRe)) {
      candidates.add(match[1].trim())
    }
    for (const match of text.matchAll(mdLinkRe)) {
      const target = decodeURIComponent(match[1].trim().split("#")[0])
      candidates.add(target)
      candidates.add(path.basename(target))
    }

    for (const rawTarget of candidates) {
      const normalized = rawTarget.replace(/^(\.\.\/)+/, "").replace(/^Attachments\//i, "")
      const found =
        availableAttachments.get(normalized.toLowerCase()) ||
        availableAttachments.get(path.basename(normalized).toLowerCase())
      if (found && !copiedSet.has(found.relPath)) {
        const dest = path.join(CONTENT_DIR, "Attachments", found.relPath)
        fs.mkdirSync(path.dirname(dest), { recursive: true })
        fs.copyFileSync(found.fullPath, dest)
        copiedSet.add(found.relPath)
        copiedAttachments++
      }
    }
  }
}

console.log(
  `Synced ${copiedNotes} published note(s) (publish: true) and ${copiedAttachments} referenced attachment(s) from ${VAULT_ROOT} into content/.`,
)
