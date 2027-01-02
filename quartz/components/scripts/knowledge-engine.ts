import {
  KGFolder,
  KGHeading,
  KGNote,
  KnowledgeGraphData,
  KnowledgeSearchIndex,
  RelationReason,
  SearchMatch,
  SearchRelatedItem,
  TreeFocus,
} from "./knowledge-types"
import { FullSlug, getFullSlug, pathToRoot } from "../../util/path"

let cachedGraphPromise: Promise<KnowledgeGraphData | null> | null = null
let cachedGraphData: KnowledgeGraphData | null = null
let cachedSearchPromise: Promise<KnowledgeSearchIndex | null> | null = null
let cachedSearchData: KnowledgeSearchIndex | null = null

export function normalizeSlug(raw: string): string {
  const clean = raw
    .replace(/^\/+|\/+$/g, "")
    .split("#")[0]
    .split("?")[0]
    .trim()
    .toLowerCase()
  if (clean.endsWith("/index")) return clean.slice(0, -"/index".length)
  return clean
}

export function getKnowledgeGraphUrl(): string {
  const fullSlug = getFullSlug(window) as FullSlug
  const root = pathToRoot(fullSlug)
  const cleanRoot = root.replace(/\/+$/, "")
  return `${cleanRoot}/static/knowledgeGraph.json`
}

export function getKnowledgeSearchUrl(): string {
  const fullSlug = getFullSlug(window) as FullSlug
  const root = pathToRoot(fullSlug)
  const cleanRoot = root.replace(/\/+$/, "")
  return `${cleanRoot}/static/knowledgeSearch.json`
}

export function hydrateGraphSearchText(
  graph: KnowledgeGraphData,
  searchIndex: KnowledgeSearchIndex | null,
): void {
  if (!searchIndex) return
  for (const [slug, text] of Object.entries(searchIndex)) {
    if (graph.notes[slug]) {
      graph.notes[slug].searchText = text
    }
  }
}

export function loadKnowledgeSearch(
  graph?: KnowledgeGraphData | null,
): Promise<KnowledgeSearchIndex | null> {
  if (cachedSearchData) {
    if (graph) hydrateGraphSearchText(graph, cachedSearchData)
    return Promise.resolve(cachedSearchData)
  }
  if (cachedSearchPromise) {
    return cachedSearchPromise.then((idx) => {
      if (graph) hydrateGraphSearchText(graph, idx)
      return idx
    })
  }

  const url = getKnowledgeSearchUrl()
  cachedSearchPromise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json() as Promise<KnowledgeSearchIndex>
    })
    .then((data) => {
      cachedSearchData = data
      if (cachedGraphData) hydrateGraphSearchText(cachedGraphData, data)
      if (graph) hydrateGraphSearchText(graph, data)
      return data
    })
    .catch((err) => {
      console.warn("[KnowledgeGraph] Failed to load static/knowledgeSearch.json:", err)
      cachedSearchPromise = null
      return null
    })

  return cachedSearchPromise
}

export function resolveNoteUrl(targetSlug: string, hash?: string): URL {
  const fullSlug = getFullSlug(window) as FullSlug
  const root = pathToRoot(fullSlug)
  const cleanRoot = root.replace(/\/+$/, "")
  const encodedPath = targetSlug
    .split("/")
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join("/")
  const base = `${cleanRoot}/${encodedPath}`
  const url = new URL(base, window.location.href)
  if (hash) {
    url.hash = hash.startsWith("#") ? hash : `#${hash}`
  }
  return url
}

export function loadKnowledgeGraph(): Promise<KnowledgeGraphData | null> {
  if (cachedGraphData) return Promise.resolve(cachedGraphData)
  if (cachedGraphPromise) return cachedGraphPromise

  const url = getKnowledgeGraphUrl()
  cachedGraphPromise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json() as Promise<KnowledgeGraphData>
    })
    .then((data) => {
      cachedGraphData = data
      if (cachedSearchData) hydrateGraphSearchText(data, cachedSearchData)
      return data
    })
    .catch((err) => {
      console.warn("[KnowledgeGraph] Failed to load static/knowledgeGraph.json:", err)
      cachedGraphPromise = null
      return null
    })

  return cachedGraphPromise
}

export function resolveCurrentPageFocus(graph: KnowledgeGraphData): TreeFocus {
  const rawSlug = normalizeSlug(getFullSlug(window))
  if (rawSlug && graph.notes[rawSlug]) {
    return { kind: "note", slug: rawSlug }
  }
  if (rawSlug && graph.folders[rawSlug]) {
    return { kind: "folder", slug: rawSlug }
  }
  return { kind: "vault" }
}

let toastTimer: number | null = null

export function showKnowledgeToast(message: string, duration = 3200): void {
  let snackbar = document.getElementById("m3-snackbar")
  if (!snackbar) {
    snackbar = document.createElement("div")
    snackbar.id = "m3-snackbar"
    snackbar.className = "m3-snackbar"
    snackbar.setAttribute("role", "status")
    snackbar.setAttribute("aria-live", "polite")
    document.body.appendChild(snackbar)
  }
  snackbar.innerHTML = ""
  const textSpan = document.createElement("span")
  textSpan.className = "m3-snackbar-text"
  textSpan.textContent = message
  snackbar.appendChild(textSpan)
  snackbar.classList.remove("has-action", "is-visible")
  void snackbar.offsetWidth
  snackbar.classList.add("is-visible")

  if (toastTimer !== null) {
    window.clearTimeout(toastTimer)
    toastTimer = null
  }
  toastTimer = window.setTimeout(() => {
    snackbar?.classList.remove("is-visible")
    toastTimer = null
  }, duration)
}

export function showUnavailableNotice(title: string): void {
  showKnowledgeToast(`"${title}" is a planned First Aid topic — not published yet`)
}

export function navigateToVaultSlug(slug: string, hash?: string): void {
  const url = resolveNoteUrl(slug, hash)
  // Close active modals cleanly before navigation
  document.querySelectorAll(".search-container.active").forEach((el) => el.classList.remove("active"))
  document.querySelectorAll(".global-graph-outer.active").forEach((el) => el.classList.remove("active"))
  document.documentElement.classList.remove("lock-scroll")
  document.body.classList.remove("lock-scroll")

  const spaNav = (window as unknown as { spaNavigate?: (u: URL, isBack?: boolean) => void }).spaNavigate
  if (typeof spaNav === "function") {
    spaNav(url, false)
  } else {
    window.location.assign(url.toString())
  }
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

// ----------------------------------------------------------------------------
// Fuzzy + Concept Search Engine
// ----------------------------------------------------------------------------

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[β]/g, "beta")
    .replace(/[α]/g, "alpha")
    .replace(/[γ]/g, "gamma")
    .replace(/[₁]/g, "1")
    .replace(/[₂]/g, "2")
    .replace(/[₃]/g, "3")
    .replace(/\s+/g, " ")
    .trim()
}

function tokenizeQuery(rawQuery: string): { isTagQuery: boolean; tokens: string[]; cleanQuery: string } {
  const trimmed = rawQuery.trim()
  const isTagQuery = trimmed.startsWith("#")
  const stripped = isTagQuery ? trimmed.slice(1).trim() : trimmed
  const cleanQuery = normalizeForMatch(stripped)
  const tokens = cleanQuery
    .split(/[\s,]+/)
    .map((t) => t.replace(/^#+/, "").trim())
    .filter((t) => t.length > 0)
  return { isTagQuery, tokens, cleanQuery }
}

/** Bounded Levenshtein edit distance (early exits if > maxDist). */
function editDistanceWithin(a: string, b: string, maxDist: number): number {
  const la = a.length
  const lb = b.length
  if (Math.abs(la - lb) > maxDist) return maxDist + 1
  if (a === b) return 0
  let prev = new Array<number>(lb + 1)
  let curr = new Array<number>(lb + 1)
  for (let j = 0; j <= lb; j++) prev[j] = j

  for (let i = 1; i <= la; i++) {
    curr[0] = i
    let rowMin = i
    const ca = a.charCodeAt(i - 1)
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
      curr[j] = val
      if (val < rowMin) rowMin = val
    }
    if (rowMin > maxDist) return maxDist + 1
    const tmp = prev
    prev = curr
    curr = tmp
  }
  return prev[lb]
}

function fuzzyWordMatch(token: string, words: string[]): number {
  if (token.length < 4) return 0
  const maxDist = token.length >= 7 ? 2 : 1
  let best = 0
  for (const w of words) {
    if (w.length < 3) continue
    if (w.startsWith(token)) return 0.9
    if (Math.abs(w.length - token.length) > maxDist) continue
    const dist = editDistanceWithin(token, w, maxDist)
    if (dist <= maxDist) {
      const score = dist === 1 ? 0.72 : 0.52
      if (score > best) best = score
    }
  }
  return best
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Match a query token against normalized text.
 * - 1-2 char tokens (like "v" or "cn" in "CN V") require full word boundaries so "v"
 *   doesn't falsely match every word containing the letter v (e.g. "lavage", "valve").
 * - 3 char tokens (like "eye", "ear", "rib") require a left word boundary (and in body text,
 *   also a right word/plural boundary) so "ear" doesn't match "early"/"near"/"heart" and
 *   "eye" doesn't match "Reye".
 */
function textContainsToken(haystack: string, token: string, strictShortBody = false): boolean {
  if (!haystack || !token) return false
  if (token.length <= 2) {
    const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(token)}(?:$|[^a-z0-9])`, "i")
    return re.test(haystack)
  }
  if (token.length === 3) {
    const pattern = strictShortBody
      ? `(?:^|[^a-z0-9])${escapeRegex(token)}(?:s|ball|lid|drum)?(?:$|[^a-z0-9])`
      : `(?:^|[^a-z0-9])${escapeRegex(token)}`
    return new RegExp(pattern, "i").test(haystack)
  }
  return haystack.includes(token)
}

function countTokenOccurrences(haystack: string, token: string, strictShortBody = false): number {
  if (!haystack || !token) return 0
  if (token.length <= 2 || (token.length === 3 && strictShortBody)) {
    const pattern =
      token.length <= 2
        ? `(?:^|[^a-z0-9])${escapeRegex(token)}(?=$|[^a-z0-9])`
        : `(?:^|[^a-z0-9])${escapeRegex(token)}(?:s|ball|lid|drum)?(?=$|[^a-z0-9])`
    const re = new RegExp(pattern, "gi")
    let count = 0
    while (re.exec(haystack) !== null && count < 6) count++
    return count
  }
  if (token.length === 3) {
    const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(token)}`, "gi")
    let count = 0
    while (re.exec(haystack) !== null && count < 6) count++
    return count
  }
  let count = 0
  let pos = 0
  while ((pos = haystack.indexOf(token, pos)) !== -1 && count < 6) {
    count++
    pos += token.length
  }
  return count
}

function buildHighlightedSnippet(note: KGNote, tokens: string[], fallback?: string): string {
  const source = note.searchText || note.excerpt || fallback || ""
  if (!source) return ""
  const lower = source.toLowerCase()
  let bestIdx = -1
  for (const tok of tokens) {
    if (tok.length < 2) continue
    const idx = lower.indexOf(tok)
    if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
      bestIdx = idx
    }
  }
  let snippet: string
  if (bestIdx === -1) {
    snippet = note.excerpt || source.slice(0, 175)
  } else {
    const start = Math.max(0, bestIdx - 52)
    const end = Math.min(source.length, bestIdx + 128)
    const prefix = start > 0 ? "…" : ""
    const suffix = end < source.length ? "…" : ""
    snippet = prefix + source.slice(start, end).trim() + suffix
  }
  return highlightTextHtml(snippet, tokens)
}

export function highlightTextHtml(text: string, tokens: string[]): string {
  const escaped = escapeHtml(text)
  const validTokens = Array.from(new Set(tokens.filter((t) => t.length >= 2)))
  if (validTokens.length === 0) return escaped
  const pattern = validTokens
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")
  if (!pattern) return escaped
  const re = new RegExp(`(${pattern})`, "gi")
  return escaped.replace(re, '<mark class="ks-mark">$1</mark>')
}

export interface KnowledgeSearchResult {
  query: string
  tokens: string[]
  directMatches: SearchMatch[]
  relatedMatches: SearchRelatedItem[]
  matchingFolders: KGFolder[]
  recommendedRoot: TreeFocus
}

export function searchKnowledge(
  graph: KnowledgeGraphData,
  rawQuery: string,
  fallbackFocus: TreeFocus = { kind: "vault" },
): KnowledgeSearchResult {
  const { isTagQuery, tokens, cleanQuery } = tokenizeQuery(rawQuery)
  if (!cleanQuery || tokens.length === 0) {
    return {
      query: rawQuery.trim(),
      tokens: [],
      directMatches: [],
      relatedMatches: [],
      matchingFolders: [],
      recommendedRoot: fallbackFocus,
    }
  }

  const allNotes = Object.values(graph.notes)
  const directMatches: SearchMatch[] = []

  // Find matching folders (e.g. searching "microbiology" or "forensic")
  const matchingFolders = Object.values(graph.folders)
    .filter((f) => {
      const nameNorm = normalizeForMatch(f.name)
      return nameNorm.includes(cleanQuery) || tokens.every((t) => nameNorm.includes(t))
    })
    .sort((a, b) => a.ancestors.length - b.ancestors.length)

  for (const note of allNotes) {
    const titleNorm = normalizeForMatch(note.title)
    const titleWords = titleNorm.split(/[^a-z0-9]+/).filter(Boolean)
    const folderNorm = normalizeForMatch(note.folderPath.join(" "))
    const bodyNorm = normalizeForMatch(note.searchText ?? note.excerpt ?? "")
    const aliasesNorm = note.aliases.map((a) => ({ raw: a, norm: normalizeForMatch(a) }))
    const headingsNorm = note.headings.map((h) => ({ raw: h, norm: normalizeForMatch(h.text) }))
    const stubTitles = note.unresolvedLinks.map((id) => ({
      id,
      raw: graph.stubs[id]?.title ?? id.slice(5),
      norm: normalizeForMatch(graph.stubs[id]?.title ?? id.slice(5)),
    }))

    let score = 0
    let matchedTokens = 0
    let bestKind: SearchMatch["matchKind"] = "content"
    let bestKindWeight = 0
    let matchedAlias: string | undefined
    let matchedHeading: KGHeading | undefined
    let matchedTag: string | undefined

    const considerKind = (kind: SearchMatch["matchKind"], weight: number) => {
      if (weight > bestKindWeight) {
        bestKindWeight = weight
        bestKind = kind
      }
    }

    if (isTagQuery) {
      for (const tag of note.tags) {
        const tagNorm = tag.toLowerCase()
        if (tagNorm === cleanQuery) {
          score += 95
          matchedTag = tag
          considerKind("tag", 95)
        } else if (tagNorm.endsWith(`/${cleanQuery}`) || tagNorm.includes(cleanQuery)) {
          score += 65
          matchedTag = matchedTag ?? tag
          considerKind("tag", 65)
        } else if (tokens.every((t) => tagNorm.includes(t))) {
          score += 45
          matchedTag = matchedTag ?? tag
          considerKind("tag", 45)
        }
      }
      if (score > 0) {
        directMatches.push({
          slug: note.slug,
          score,
          matchedTag,
          snippet: highlightTextHtml(note.excerpt, tokens),
          matchKind: "tag",
        })
      }
      continue
    }

    // Whole-query exact/prefix boosts
    if (titleNorm === cleanQuery) {
      score += 140
      considerKind("title", 140)
    } else if (titleNorm.startsWith(cleanQuery)) {
      score += 105
      considerKind("title", 105)
    } else if (textContainsToken(titleNorm, cleanQuery)) {
      score += 78
      considerKind("title", 78)
    }

    let bestAliasWhole = 0
    for (const alias of aliasesNorm) {
      if (alias.norm === cleanQuery) {
        bestAliasWhole = 130
        matchedAlias = alias.raw
        considerKind("alias", 130)
        break
      } else if (alias.norm.startsWith(cleanQuery) || textContainsToken(alias.norm, cleanQuery)) {
        if (88 > bestAliasWhole) {
          bestAliasWhole = 88
          matchedAlias = matchedAlias ?? alias.raw
          considerKind("alias", 88)
        }
      }
    }
    score += bestAliasWhole

    for (const h of headingsNorm) {
      if (textContainsToken(h.norm, cleanQuery)) {
        score += 54
        matchedHeading = matchedHeading ?? h.raw
        considerKind("heading", 54)
        break
      }
    }

    if (textContainsToken(folderNorm, cleanQuery)) {
      score += 36
      considerKind("folder", 36)
    }

    for (const tag of note.tags) {
      if (textContainsToken(tag, cleanQuery)) {
        score += 42
        matchedTag = matchedTag ?? tag
        considerKind("tag", 42)
        break
      }
    }

    for (const st of stubTitles) {
      if (textContainsToken(st.norm, cleanQuery)) {
        score += 40
        considerKind("stub", 40)
        break
      }
    }

    if (cleanQuery.length >= 3 && textContainsToken(bodyNorm, cleanQuery, true)) {
      score += 34
      considerKind("content", 34)
    }

    // Per-token scoring (handles multi-word queries + typos via fuzzy matching)
    const vocabWords = [
      ...titleWords,
      ...note.topTerms,
      ...note.aliases.flatMap((a) => normalizeForMatch(a).split(/\s+/)),
    ]

    for (const tok of tokens) {
      let tokScore = 0
      if (textContainsToken(titleNorm, tok)) {
        tokScore = Math.max(tokScore, 36)
        considerKind("title", 36)
      }
      for (const alias of aliasesNorm) {
        if (textContainsToken(alias.norm, tok)) {
          tokScore = Math.max(tokScore, 32)
          matchedAlias = matchedAlias ?? alias.raw
          considerKind("alias", 32)
          break
        }
      }
      for (const h of headingsNorm) {
        if (textContainsToken(h.norm, tok)) {
          tokScore = Math.max(tokScore, 24)
          matchedHeading = matchedHeading ?? h.raw
          considerKind("heading", 24)
          break
        }
      }
      for (const tag of note.tags) {
        if (textContainsToken(tag, tok)) {
          tokScore = Math.max(tokScore, 22)
          matchedTag = matchedTag ?? tag
          considerKind("tag", 22)
          break
        }
      }
      if (textContainsToken(folderNorm, tok)) {
        tokScore = Math.max(tokScore, 18)
        considerKind("folder", 18)
      }
      for (const st of stubTitles) {
        if (textContainsToken(st.norm, tok)) {
          tokScore = Math.max(tokScore, 20)
          considerKind("stub", 20)
          break
        }
      }
      if (textContainsToken(bodyNorm, tok, true)) {
        const occurrences = countTokenOccurrences(bodyNorm, tok, true)
        tokScore = Math.max(tokScore, 12 + occurrences * 2.5)
        considerKind("content", 14)
      }
      if (tokScore === 0) {
        const fuzzy = fuzzyWordMatch(tok, vocabWords)
        if (fuzzy > 0) {
          tokScore = fuzzy * 22
          considerKind("content", 12)
        }
      }
      if (tokScore > 0) {
        matchedTokens++
        score += tokScore
      }
    }

    // Require strong token coverage for multi-word queries (all tokens for 2-word queries like "CN V")
    const coverage = matchedTokens / tokens.length
    if (tokens.length === 2 && matchedTokens < 2) continue
    if (tokens.length > 2 && coverage < 0.6) continue
    if (coverage === 1 && tokens.length > 1) score += 20

    if (score >= 12) {
      directMatches.push({
        slug: note.slug,
        score: Math.round(score * 10) / 10,
        matchedAlias,
        matchedHeading,
        matchedTag,
        snippet: buildHighlightedSnippet(note, tokens),
        matchKind: bestKind,
      })
    }
  }

  directMatches.sort((a, b) => b.score - a.score)

  // Compute Related & Helpful to Understand recommendations (notes NOT already in top direct matches)
  const topDirectSet = new Set(directMatches.slice(0, 12).map((m) => m.slug))
  const relatedMap = new Map<
    string,
    { score: number; reasons: RelationReason[]; viaSlug?: string; viaTitle?: string }
  >()

  const seedWeights = [1.0, 0.72, 0.55, 0.42, 0.34]
  const seedMatches = directMatches.slice(0, seedWeights.length)
  seedMatches.forEach((match, idx) => {
    const seedNote = graph.notes[match.slug]
    if (!seedNote) return
    const seedWeight = seedWeights[idx] ?? 0.3

    for (const rel of seedNote.related) {
      if (topDirectSet.has(rel.slug)) continue
      if (!graph.notes[rel.slug]) continue
      const weightedScore = rel.score * seedWeight
      const existing = relatedMap.get(rel.slug)
      if (!existing) {
        relatedMap.set(rel.slug, {
          score: weightedScore,
          reasons: [...rel.reasons],
          viaSlug: seedNote.slug,
          viaTitle: seedNote.title,
        })
      } else {
        existing.score += weightedScore * 0.65
        for (const r of rel.reasons) {
          if (!existing.reasons.some((er) => er.label === r.label) && existing.reasons.length < 2) {
            existing.reasons.push(r)
          }
        }
      }
    }
  })

  // Also check if query directly matches an unresolved stub (e.g. "vancomycin" or "endocarditis")
  const matchingStubs = Object.values(graph.stubs).filter((stub) => {
    const norm = normalizeForMatch(stub.title)
    return norm.includes(cleanQuery) || tokens.every((t) => norm.includes(t))
  })
  for (const stub of matchingStubs) {
    for (const refSlug of stub.referencedBy) {
      const refNote = graph.notes[refSlug]
      if (!refNote) continue
      for (const rel of refNote.related) {
        if (topDirectSet.has(rel.slug)) continue
        const existing = relatedMap.get(rel.slug)
        if (!existing) {
          relatedMap.set(rel.slug, {
            score: rel.score * 0.7,
            reasons: [{ type: "bridge-concept", label: `Related via ${refNote.title}` }],
            viaSlug: refNote.slug,
            viaTitle: refNote.title,
          })
        }
      }
    }
  }

  const relatedMatches: SearchRelatedItem[] = Array.from(relatedMap.entries())
    .map(([slug, data]) => ({
      slug,
      score: Math.round(data.score * 100) / 100,
      reasons: data.reasons.slice(0, 2),
      viaSlug: data.viaSlug,
      viaTitle: data.viaTitle,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)

  // Smart auto-rooting:
  // 1. Exact folder name match (e.g., "Microbiology", "Forensic Medicine") when no note title beat it strongly
  // 2. Clear single primary note match (title/alias hit or large margin over #2) -> root on that note
  // 3. Broad concept spanning multiple notes -> virtual Query Topic node
  let recommendedRoot: TreeFocus = fallbackFocus
  const top = directMatches[0]
  const second = directMatches[1]

  const exactFolder = matchingFolders.find((f) => normalizeForMatch(f.name) === cleanQuery)

  if (exactFolder && (!top || (top.matchKind !== "title" && top.matchKind !== "alias"))) {
    recommendedRoot = { kind: "folder", slug: exactFolder.slug }
  } else if (top) {
    const topNote = graph.notes[top.slug]
    const topTitleNorm = topNote ? normalizeForMatch(topNote.title) : ""
    const topAliasExact = topNote?.aliases.some((a) => normalizeForMatch(a) === cleanQuery)
    const topAliasPrefix = topNote?.aliases.some((a) => {
      const n = normalizeForMatch(a)
      return n === cleanQuery || n.startsWith(cleanQuery)
    })
    const isExactMatch = topTitleNorm === cleanQuery || Boolean(topAliasExact)
    const isPrefixMatch = topTitleNorm.startsWith(cleanQuery) || Boolean(topAliasPrefix)
    const secondIsStrongTopic =
      Boolean(second) && (second.matchKind === "title" || second.matchKind === "alias")
    const isStrongSingleNote =
      !isTagQuery &&
      (directMatches.length === 1 ||
        (isExactMatch && (!second || top.score >= second.score * 1.25)) ||
        (isPrefixMatch && !secondIsStrongTopic && (!second || top.score >= second.score * 1.25)))
    if (isStrongSingleNote) {
      recommendedRoot = { kind: "note", slug: top.slug }
    } else {
      recommendedRoot = {
        kind: "query",
        query: rawQuery.trim(),
        directSlugs: directMatches.slice(0, 12).map((m) => m.slug),
        relatedItems: relatedMatches,
      }
    }
  } else if (matchingStubs.length > 0) {
    recommendedRoot = { kind: "stub", id: matchingStubs[0].id }
  } else if (matchingFolders.length > 0) {
    recommendedRoot = { kind: "folder", slug: matchingFolders[0].slug }
  }

  return {
    query: rawQuery.trim(),
    tokens,
    directMatches: directMatches.slice(0, 12),
    relatedMatches,
    matchingFolders,
    recommendedRoot,
  }
}

export function getSuggestedTopics(graph: KnowledgeGraphData): string[] {
  const suggestions: string[] = []
  const notes = Object.values(graph.notes)
  // Prefer crisp clinical aliases (skip generic "... Notes" aliases)
  for (const n of notes) {
    if (suggestions.length >= 3) break
    const clinicalAlias = n.aliases.find(
      (a) => a.length >= 3 && a.length <= 15 && !/\bnotes?\b/i.test(a),
    )
    if (clinicalAlias && !suggestions.includes(clinicalAlias)) {
      suggestions.push(clinicalAlias)
    }
  }
  // Include a shared bridge concept stub (e.g., Infective Endocarditis / Vancomycin)
  const bridgeStubs = Object.values(graph.stubs)
    .filter((s) => s.referencedBy.length >= 2)
    .sort((a, b) => b.referencedBy.length - a.referencedBy.length)
  if (bridgeStubs[0] && !suggestions.includes(bridgeStubs[0].title)) {
    suggestions.push(bridgeStubs[0].title)
  }
  // Include top-level disciplines / major branches
  for (const fSlug of graph.topFolders) {
    const folder = graph.folders[fSlug]
    if (folder && suggestions.length < 6 && !suggestions.includes(folder.name)) {
      suggestions.push(folder.name)
    }
  }
  return suggestions.slice(0, 6)
}
