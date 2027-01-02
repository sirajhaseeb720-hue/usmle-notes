#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import sharp from "sharp"

const VAULT_ROOT = process.env.OBSIDIAN_VAULT || "/Users/sirajhaseeb/Documents/Notes/Notes"
const ATTACHMENTS_DIR = path.join(VAULT_ROOT, "Attachments")
const CONTENT_DIR = path.resolve(process.cwd(), "content")
const CACHE_DIR = path.resolve(process.cwd(), ".quartz-cache")
const IMAGE_CACHE_PATH = path.join(CACHE_DIR, "image-opt-cache.json")
const SKIP_DIRS = new Set([".obsidian", ".trash", ".git", "Attachments", "node_modules"])

const MAX_IMAGE_WIDTH = 1600
const WEBP_QUALITY = 84
const OPTIMIZABLE_EXT_RE = /\.(png|jpe?g)$/i
const WIKI_LINK_RE = /(!?\[\[)([^\]|#\\]+?)(\\?(?:#[^\]|]*)?(?:\\?\|[^\]]*)?\]\])/g
const MD_LINK_RE = /(!?\[[^\]]*\]\()([^)\n]+)(\))/g

const args = new Set(process.argv.slice(2))
const OPTIMIZE_CONTENT_ONLY = args.has("--optimize-content")

function readImageCache() {
  try {
    if (!fs.existsSync(IMAGE_CACHE_PATH)) return {}
    const parsed = JSON.parse(fs.readFileSync(IMAGE_CACHE_PATH, "utf-8"))
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    return {}
  }
}

function writeImageCache(cache) {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true })
    fs.writeFileSync(IMAGE_CACHE_PATH, JSON.stringify(cache, null, 2))
  } catch {
    // Non-fatal cache write failure
  }
}

function writeFileIfChanged(destPath, content) {
  if (fs.existsSync(destPath)) {
    const existing = fs.readFileSync(destPath)
    const nextBuf = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf-8")
    if (existing.length === nextBuf.length && existing.equals(nextBuf)) {
      return false
    }
    fs.writeFileSync(destPath, nextBuf)
    return true
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true })
  fs.writeFileSync(destPath, content)
  return true
}

function copyFileIfChanged(srcPath, destPath) {
  const srcStat = fs.statSync(srcPath)
  if (fs.existsSync(destPath)) {
    const destStat = fs.statSync(destPath)
    if (destStat.size === srcStat.size) {
      const a = fs.readFileSync(srcPath)
      const b = fs.readFileSync(destPath)
      if (a.equals(b)) return false
    }
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true })
  fs.copyFileSync(srcPath, destPath)
  return true
}

async function optimizeImageToDest(srcPath, relPath, destRoot, cache) {
  const srcStat = fs.statSync(srcPath)
  const cacheKey = relPath.toLowerCase()
  const webpRel = relPath.replace(OPTIMIZABLE_EXT_RE, ".webp")
  const webpDest = path.join(destRoot, webpRel)
  const origDest = path.join(destRoot, relPath)

  const cached = cache[cacheKey]
  if (
    cached &&
    cached.mtimeMs === srcStat.mtimeMs &&
    cached.size === srcStat.size &&
    cached.destRel
  ) {
    const cachedDest = path.join(destRoot, cached.destRel)
    if (fs.existsSync(cachedDest)) {
      return {
        destRel: cached.destRel,
        converted: cached.converted === true,
        origBytes: srcStat.size,
        outBytes: fs.statSync(cachedDest).size,
        fromCache: true,
      }
    }
  }

  if (OPTIMIZABLE_EXT_RE.test(relPath)) {
    try {
      const origBuf = fs.readFileSync(srcPath)
      const webpBuf = await sharp(origBuf)
        .rotate()
        .resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY, effort: 4 })
        .toBuffer()

      if (webpBuf.length < origBuf.length) {
        writeFileIfChanged(webpDest, webpBuf)
        cache[cacheKey] = {
          mtimeMs: srcStat.mtimeMs,
          size: srcStat.size,
          destRel: webpRel,
          converted: true,
        }
        return {
          destRel: webpRel,
          converted: true,
          origBytes: origBuf.length,
          outBytes: webpBuf.length,
          fromCache: false,
        }
      }
    } catch (err) {
      console.warn(`[sync] WebP optimization failed for ${relPath}, keeping original:`, err.message)
    }
  }

  copyFileIfChanged(srcPath, origDest)
  cache[cacheKey] = {
    mtimeMs: srcStat.mtimeMs,
    size: srcStat.size,
    destRel: relPath,
    converted: false,
  }
  return {
    destRel: relPath,
    converted: false,
    origBytes: srcStat.size,
    outBytes: srcStat.size,
    fromCache: false,
  }
}

function rewriteImageRefs(markdown, convertedMap) {
  if (convertedMap.size === 0) return markdown

  const resolveReplacement = (rawTarget) => {
    const cleaned = rawTarget.trim().replace(/\\+$/, "")
    const normalized = cleaned.replace(/^(\.\.\/)+/, "").replace(/^Attachments\//i, "")
    const direct = convertedMap.get(normalized.toLowerCase())
    if (direct) {
      const prefix = cleaned.slice(0, cleaned.length - normalized.length)
      return `${prefix}${direct}`
    }
    const base = path.basename(normalized)
    const byBase = convertedMap.get(base.toLowerCase())
    if (byBase) {
      const dir = cleaned.slice(0, cleaned.length - base.length)
      return `${dir}${path.basename(byBase)}`
    }
    return null
  }

  let updated = markdown.replace(WIKI_LINK_RE, (full, open, target, close) => {
    const next = resolveReplacement(target)
    return next ? `${open}${next}${close}` : full
  })

  updated = updated.replace(MD_LINK_RE, (full, open, rawInner, close) => {
    const hashIdx = rawInner.indexOf("#")
    const targetPart = hashIdx === -1 ? rawInner : rawInner.slice(0, hashIdx)
    const hashPart = hashIdx === -1 ? "" : rawInner.slice(hashIdx)
    let decoded = targetPart.trim()
    try {
      decoded = decodeURIComponent(decoded)
    } catch {}
    const next = resolveReplacement(decoded)
    if (!next) return full
    const encoded = targetPart.includes("%20") ? next.replace(/ /g, "%20") : next
    return `${open}${encoded}${hashPart}${close}`
  })

  return updated
}

function collectFilesRecursive(dir, relBase = "", out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    const rel = relBase ? path.join(relBase, entry.name) : entry.name
    if (entry.isDirectory()) {
      collectFilesRecursive(full, rel, out)
    } else if (entry.isFile()) {
      out.push({ full, rel })
    }
  }
  return out
}

function pruneStaleContent(desiredRelPaths) {
  let removed = 0
  function walk(dir, relBase = "") {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      const rel = relBase ? path.join(relBase, entry.name) : entry.name
      if (rel === ".gitkeep") continue
      if (entry.isDirectory()) {
        walk(full, rel)
        try {
          if (fs.readdirSync(full).length === 0) {
            fs.rmdirSync(full)
          }
        } catch {}
      } else if (!desiredRelPaths.has(rel)) {
        fs.rmSync(full, { force: true, maxRetries: 5, retryDelay: 50 })
        removed++
      }
    }
  }
  walk(CONTENT_DIR)
  return removed
}

async function optimizeExistingContentInPlace() {
  const attachmentsDir = path.join(CONTENT_DIR, "Attachments")
  if (!fs.existsSync(attachmentsDir)) {
    console.log("No content/Attachments directory found.")
    return
  }

  const cache = readImageCache()
  const allAttachments = collectFilesRecursive(attachmentsDir)
  const convertedMap = new Map()
  let totalOrig = 0
  let totalOut = 0
  let convertedCount = 0

  for (const { full, rel } of allAttachments) {
    if (!OPTIMIZABLE_EXT_RE.test(rel)) continue
    const res = await optimizeImageToDest(full, rel, attachmentsDir, cache)
    totalOrig += res.origBytes
    totalOut += res.outBytes
    if (res.converted) {
      convertedCount++
      convertedMap.set(rel.toLowerCase(), res.destRel)
      convertedMap.set(path.basename(rel).toLowerCase(), path.basename(res.destRel))
      if (full !== path.join(attachmentsDir, res.destRel) && fs.existsSync(full)) {
        fs.rmSync(full, { force: true })
      }
    }
  }

  let updatedNotes = 0
  for (const { full, rel } of collectFilesRecursive(CONTENT_DIR)) {
    if (!rel.toLowerCase().endsWith(".md")) continue
    const raw = fs.readFileSync(full, "utf-8")
    const next = rewriteImageRefs(raw, convertedMap)
    if (next !== raw) {
      fs.writeFileSync(full, next, "utf-8")
      updatedNotes++
    }
  }

  writeImageCache(cache)
  console.log(
    `Optimized ${convertedCount} attachment(s) in content/Attachments/ (${(totalOrig / 1048576).toFixed(1)} MB -> ${(totalOut / 1048576).toFixed(1)} MB) and updated ${updatedNotes} note(s).`,
  )
}

async function syncFromVault() {
  if (!fs.existsSync(VAULT_ROOT)) {
    console.error(`Vault folder not found: ${VAULT_ROOT}`)
    process.exit(1)
  }

  // 1. Scan vault recursively for ONLY notes with `publish: true` in frontmatter
  const publishedNotes = []

  function scanNotes(srcDir, relBase = "") {
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue
      const srcPath = path.join(srcDir, entry.name)
      const relPath = relBase ? path.join(relBase, entry.name) : entry.name

      if (entry.isDirectory()) {
        scanNotes(srcPath, relPath)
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
          publishedNotes.push({ srcPath, relPath, raw })
        }
      }
    }
  }

  scanNotes(VAULT_ROOT)

  // 2. Index available attachments and collect ONLY those referenced by published notes
  const desiredRelPaths = new Set()
  const convertedMap = new Map()
  let copiedAttachments = 0
  let optimizedCount = 0
  let totalOrigBytes = 0
  let totalOutBytes = 0

  const cache = readImageCache()
  const destAttachmentsRoot = path.join(CONTENT_DIR, "Attachments")

  if (fs.existsSync(ATTACHMENTS_DIR) && publishedNotes.length > 0) {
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

    const referenced = new Map()
    const wikiExtractRe = /!?\[\[([^\]|#\\]+?)\\?(?:#[^\]|]*)?(?:\\?\|[^\]]*)?\]\]/g
    const mdExtractRe = /!?\[[^\]]*\]\(([^)\n]+)\)/g

    for (const note of publishedNotes) {
      const candidates = new Set()
      for (const match of note.raw.matchAll(wikiExtractRe)) {
        candidates.add(match[1].trim())
      }
      for (const match of note.raw.matchAll(mdExtractRe)) {
        let target = match[1].trim().split("#")[0]
        try {
          target = decodeURIComponent(target)
        } catch {}
        candidates.add(target)
        candidates.add(path.basename(target))
      }

      for (const rawTarget of candidates) {
        const normalized = rawTarget.replace(/^(\.\.\/)+/, "").replace(/^Attachments\//i, "")
        const found =
          availableAttachments.get(normalized.toLowerCase()) ||
          availableAttachments.get(path.basename(normalized).toLowerCase())
        if (found && !referenced.has(found.relPath)) {
          referenced.set(found.relPath, found)
        }
      }
    }

    for (const found of referenced.values()) {
      const res = await optimizeImageToDest(found.fullPath, found.relPath, destAttachmentsRoot, cache)
      const destRelFromContent = path.join("Attachments", res.destRel)
      desiredRelPaths.add(destRelFromContent)
      copiedAttachments++
      totalOrigBytes += res.origBytes
      totalOutBytes += res.outBytes
      if (res.converted) {
        optimizedCount++
        convertedMap.set(found.relPath.toLowerCase(), res.destRel)
        convertedMap.set(path.basename(found.relPath).toLowerCase(), path.basename(res.destRel))
      }
    }
  }

  // 3. Write published notes incrementally (rewriting optimized attachment extensions in content/ only)
  for (const note of publishedNotes) {
    const destPath = path.join(CONTENT_DIR, note.relPath)
    const processedMarkdown = rewriteImageRefs(note.raw, convertedMap)
    writeFileIfChanged(destPath, processedMarkdown)
    desiredRelPaths.add(note.relPath)
  }

  // 4. Remove stale notes/attachments that are no longer published or referenced
  pruneStaleContent(desiredRelPaths)
  writeImageCache(cache)

  const sizeSummary =
    optimizedCount > 0
      ? ` (${optimizedCount} WebP-optimized: ${(totalOrigBytes / 1048576).toFixed(1)} MB -> ${(totalOutBytes / 1048576).toFixed(1)} MB)`
      : ""
  console.log(
    `Synced ${publishedNotes.length} published note(s) (publish: true) and ${copiedAttachments} referenced attachment(s)${sizeSummary} from ${VAULT_ROOT} into content/.`,
  )
}

if (OPTIMIZE_CONTENT_ONLY) {
  await optimizeExistingContentInPlace()
} else {
  await syncFromVault()
}
