import path from "node:path"
import fs from "node:fs/promises"
import { Root, Element, ElementContent } from "hast"
import { visit } from "unist-util-visit"
import { FilePath, FullSlug, joinSegments, simplifySlug } from "../../util/path"
import { BuildCtx } from "../../util/ctx"
import { QuartzEmitterPlugin } from "../types"
import { ProcessedContent, QuartzPluginData } from "../vfile"
import {
  ConnectionRole,
  KGConnection,
  KGFolder,
  KGHeading,
  KGNote,
  KGStub,
  KnowledgeGraphData,
  KnowledgeSearchIndex,
  NoteSubject,
  RelatedNoteEntry,
  RelationReason,
} from "../../components/scripts/knowledge-types"
import { classifyNoteSubject } from "../../components/scripts/subject-meta"

const MERMAID_BLOCK_RE =
  /^[ \t]*(?:(?:graph|flowchart)\s+(?:TD|TB|BT|RL|LR)|sequenceDiagram|stateDiagram(?:-v2)?|classDiagram|erDiagram|gantt|pie|mindmap|timeline)\b[^\n]*(?:\n(?![ \t]*\n)[^\n]*)*/gm

const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "been",
  "being",
  "between",
  "both",
  "but",
  "by",
  "can",
  "cause",
  "causes",
  "caused",
  "causing",
  "common",
  "commonly",
  "could",
  "do",
  "does",
  "done",
  "during",
  "each",
  "e.g",
  "eg",
  "etc",
  "for",
  "form",
  "from",
  "has",
  "have",
  "having",
  "he",
  "her",
  "here",
  "high",
  "his",
  "how",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "key",
  "less",
  "like",
  "may",
  "more",
  "most",
  "must",
  "no",
  "non",
  "not",
  "note",
  "notes",
  "of",
  "often",
  "on",
  "one",
  "only",
  "or",
  "other",
  "out",
  "over",
  "patient",
  "patients",
  "per",
  "see",
  "she",
  "should",
  "show",
  "shows",
  "side",
  "since",
  "some",
  "such",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "through",
  "to",
  "two",
  "type",
  "under",
  "up",
  "use",
  "used",
  "using",
  "usually",
  "very",
  "via",
  "was",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "who",
  "will",
  "with",
  "within",
  "without",
  "yield",
  "also",
  "after",
  "before",
  "first",
  "second",
  "third",
  "feature",
  "features",
  "clinical",
  "classic",
  "overview",
  "summary",
  "table",
  "test",
  "result",
  "takeaway",
  "board",
  "pearl",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "gif",
  "svg",
  "pdf",
  "left",
  "right",
  "fig",
  "snell",
  "aid",
  "page",
  "severe",
  "normal",
  "present",
  "associated",
  "including",
  "add",
  "adds",
  "added",
  "sketchy",
  "young",
  "host",
  "study",
  "lecture",
  "chapter",
  "edition",
  // Generic medical / USMLE boilerplate terms that cause noisy cross-topic TF-IDF matches
  "manifestation",
  "manifestations",
  "presentation",
  "presentations",
  "presents",
  "presenting",
  "diagnosis",
  "diagnostic",
  "diagnose",
  "treatment",
  "treatments",
  "treat",
  "treated",
  "treating",
  "therapy",
  "therapeutic",
  "management",
  "manage",
  "prophylaxis",
  "prevention",
  "infection",
  "infections",
  "infectious",
  "syndrome",
  "syndromes",
  "disease",
  "diseases",
  "disorder",
  "disorders",
  "condition",
  "conditions",
  "complication",
  "complications",
  "symptom",
  "symptoms",
  "sign",
  "signs",
  "finding",
  "findings",
  "history",
  "exam",
  "examination",
  "physical",
  "laboratory",
  "lab",
  "labs",
  "imaging",
  "mechanism",
  "mechanisms",
  "pathogenesis",
  "pathophysiology",
  "etiology",
  "epidemiology",
  "prognosis",
  "differential",
  "comparison",
  "identification",
  "virulence",
  "acute",
  "chronic",
  "subacute",
  "mild",
  "moderate",
  "major",
  "minor",
  "primary",
  "secondary",
  "tertiary",
  "systemic",
  "local",
  "localized",
  "general",
  "specific",
  "nonspecific",
  "positive",
  "negative",
  "increased",
  "decreased",
  "elevated",
  "reduced",
  "low",
  "level",
  "levels",
  "rate",
  "rates",
  "risk",
  "factor",
  "factors",
  "early",
  "late",
  "rapid",
  "slow",
  "fever",
  "pain",
  "fatigue",
  "malaise",
  "blood",
  "cell",
  "cells",
  "tissue",
  "tissues",
  "skin",
  "body",
  "organ",
  "organs",
  "system",
  "systems",
  "pathway",
  "pathways",
  "surface",
  "surfaces",
  "agent",
  "agents",
  "drug",
  "drugs",
  "dose",
  "doses",
  "oral",
  "intravenous",
  "empiric",
  "line",
  "resistance",
  "resistant",
  "sensitive",
  "susceptible",
  "culture",
  "cultures",
  "strain",
  "strains",
  "flora",
  "action",
  "effect",
  "effects",
  "adverse",
  "toxicity",
  "reaction",
  "reactions",
  "response",
  "immune",
  "human",
  "humans",
  "adult",
  "adults",
  "child",
  "children",
  "woman",
  "women",
  "man",
  "men",
  "age",
  "year",
  "years",
  "day",
  "days",
  "week",
  "weeks",
  "month",
  "months",
  "hour",
  "hours",
  "quick",
  "self",
  "symbol",
  "click",
  "expand",
  "sources",
  "review",
  "principles",
  "microbiology",
  "pharmacology",
  "pathology",
  "snapshot",
  "classically",
  "typically",
  "frequently",
  "especially",
  "particularly",
  "usually",
  "primarily",
  "mainly",
  "important",
  "essential",
  "classic",
])

const GENERIC_TAGS = new Set([
  "usmle",
  "usmle/step1",
  "usmle/step2",
  "usmle/step3",
  "perl-exam",
])

const ACRONYM_MAP: Record<string, string> = {
  cgd: "CGD",
  mrsa: "MRSA",
  mssa: "MSSA",
  cn: "CN",
  hiv: "HIV",
  tb: "TB",
  uti: "UTI",
  cns: "CNS",
  pns: "PNS",
  gi: "GI",
  ecg: "ECG",
  ekg: "EKG",
  osce: "OSCE",
  ospe: "OSPE",
  dch: "DCH",
  usmle: "USMLE",
  nsaids: "NSAIDs",
  nsaid: "NSAID",
  dna: "DNA",
  rna: "RNA",
  atp: "ATP",
  igg: "IgG",
  igm: "IgM",
  iga: "IgA",
  ige: "IgE",
  ipc: "IPC",
  tss: "TSS",
  ssss: "SSSS",
  sjs: "SJS",
  ten: "TEN",
  pvl: "PVL",
  pwid: "PWID",
  pica: "PICA",
  aica: "AICA",
  vpm: "VPM",
  umn: "UMN",
  lmn: "LMN",
  iv: "IV",
  im: "IM",
  sc: "SC",
  v1: "V1",
  v2: "V2",
  v3: "V3",
}

const LOWERCASE_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "by",
  "for",
  "in",
  "of",
  "on",
  "or",
  "the",
  "to",
  "vs",
])

const VAULT_ASSET_EXT_RE =
  /\.(?:png|jpe?g|gif|webp|avif|svg|bmp|pdf|mp3|mp4|wav|m4a|ogg|webm|mov|canvas|base)$/i

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
}

function cleanText(text: string | undefined): string {
  if (!text) return ""
  return decodeHtmlEntities(text)
    .replace(MERMAID_BLOCK_RE, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/!\[\[[^\]]+\]\]/g, " ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/["“][^"”\n]{1,140}["”]\s+could not be found\.?/gi, " ")
    .replace(/\b[\w-]+\.(?:png|jpe?g|gif|webp|svg|pdf)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function buildExcerpt(
  snapshot: string | undefined,
  description: string | undefined,
  text: string,
): string {
  const candidate = cleanText(snapshot) || cleanText(description) || text
  if (candidate.length <= 180) return candidate
  const sliced = candidate.slice(0, 180)
  const lastSpace = sliced.lastIndexOf(" ")
  return (lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).trim() + "…"
}

const CONNECTION_ROLE_MAP: Record<string, ConnectionRole> = {
  prerequisite: "prerequisite",
  prerequisites: "prerequisite",
  prereq: "prerequisite",
  foundation: "prerequisite",
  foundations: "prerequisite",
  compare: "compare",
  comparison: "compare",
  differential: "compare",
  differentials: "compare",
  ddx: "compare",
  vs: "compare",
  mechanism: "mechanism",
  mechanisms: "mechanism",
  pathophysiology: "mechanism",
  pathway: "mechanism",
  virulence: "mechanism",
  disease: "disease",
  diseases: "disease",
  syndrome: "disease",
  syndromes: "disease",
  complication: "disease",
  complications: "disease",
  condition: "disease",
  treatment: "treatment",
  treatments: "treatment",
  drug: "treatment",
  drugs: "treatment",
  therapy: "treatment",
  management: "treatment",
  rx: "treatment",
  diagnosis: "diagnosis",
  diagnostic: "diagnosis",
  workup: "diagnosis",
  lab: "diagnosis",
  labs: "diagnosis",
  imaging: "diagnosis",
  dx: "diagnosis",
  related: "related",
  bridge: "related",
}

interface RawConnectionSpec {
  role: ConnectionRole
  targetTitle: string
  why?: string
}

function stripWikilinkWrapper(raw: string): string {
  const trimmed = raw.trim()
  const match = trimmed.match(/^\[\[([^\]|]+)(?:\|[^\]]+)?\]\]$/)
  return (match ? match[1] : trimmed).trim()
}

export function slugifyCanonicalTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9()]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function parseFrontmatterConnections(raw: unknown): RawConnectionSpec[] {
  if (!raw) return []
  const list = Array.isArray(raw) ? raw : [raw]
  const out: RawConnectionSpec[] = []
  const seen = new Set<string>()

  for (const entry of list) {
    let rawRole = ""
    let rawTarget = ""
    let rawWhy = ""

    if (typeof entry === "string") {
      const parts = entry.split("|").map((p) => p.trim())
      if (parts.length < 2) continue
      rawRole = parts[0]
      rawTarget = parts[1]
      rawWhy = parts.slice(2).join(" | ").trim()
    } else if (entry && typeof entry === "object") {
      const obj = entry as Record<string, unknown>
      rawRole = String(obj.role ?? "related").trim()
      rawTarget = String(obj.target ?? obj.title ?? obj.note ?? "").trim()
      rawWhy = String(obj.why ?? obj.reason ?? "").trim()
    } else {
      continue
    }

    const targetTitle = stripWikilinkWrapper(rawTarget)
    if (!targetTitle) continue
    const role: ConnectionRole = CONNECTION_ROLE_MAP[rawRole.toLowerCase()] ?? "related"
    const dedupKey = `${role}:${targetTitle.toLowerCase()}`
    if (seen.has(dedupKey)) continue
    seen.add(dedupKey)

    out.push({
      role,
      targetTitle,
      why: rawWhy ? cleanText(rawWhy) : undefined,
    })
  }

  return out
}

function extractHighYieldSnapshot(tree: Root): string | undefined {
  let found: string | undefined
  visit(tree, "element", (node: Element) => {
    if (found) return
    if (node.tagName !== "blockquote") return
    const props = node.properties ?? {}
    const callout = String(props["dataCallout"] ?? props["data-callout"] ?? "").toLowerCase()
    if (callout !== "abstract" && callout !== "summary") return

    let contentText = ""
    visit(node, "element", (child: Element) => {
      const cls = child.properties?.className
      const classList = Array.isArray(cls) ? cls.map(String) : typeof cls === "string" ? cls.split(/\s+/) : []
      if (classList.includes("callout-content")) {
        contentText = extractElementText(child)
      }
    })
    const fallback = contentText || extractElementText(node)
    const cleaned = cleanText(fallback).replace(/^High-Yield Snapshot[:\s—-]*/i, "").trim()
    if (cleaned.length >= 24) {
      found = cleaned
    }
  })
  return found
}

export function humanizeSlugTitle(rawSlug: string): string {
  const leaf = rawSlug.replace(/\/+$/, "").split("/").pop() ?? rawSlug
  const decoded = (() => {
    try {
      return decodeURIComponent(leaf)
    } catch {
      return leaf
    }
  })()
  const words = decoded
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  return words
    .map((word, idx) => {
      const lower = word.toLowerCase()
      if (ACRONYM_MAP[lower]) return ACRONYM_MAP[lower]
      if (idx > 0 && LOWERCASE_WORDS.has(lower)) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(" ")
}

function normalizeTag(tag: string): string {
  return tag.replace(/^#+/, "").trim().toLowerCase()
}

function normalizeAliases(raw: unknown): string[] {
  if (!raw) return []
  const list = Array.isArray(raw) ? raw : [raw]
  return list
    .map((item) => String(item ?? "").trim())
    .filter((item) => item.length > 0)
}

function normalizeSlugKey(raw: string): string {
  const stripped = raw
    .replace(/^\/+|\/+$/g, "")
    .split("#")[0]
    .trim()
    .toLowerCase()
  if (stripped.endsWith("/index")) {
    return stripped.slice(0, -"/index".length)
  }
  return stripped
}

function isVirtualOrSystemPage(fullSlug: string, filePath: string): boolean {
  const normFull = fullSlug.replace(/^\/+|\/+$/g, "").toLowerCase()
  const normFp = filePath.replace(/^\/+/, "").toLowerCase()
  if (!normFull || normFull === "index" || normFull === "404") return true
  if (normFull === "tags" || normFull.startsWith("tags/")) return true
  if (normFull.endsWith("/index")) return true
  if (!normFp || normFp.startsWith("tags/") || normFp === "index.md" || normFp.endsWith("/index.md")) {
    return true
  }
  return false
}

function tokenizeTerms(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/[β]/g, "beta ")
    .replace(/[α]/g, "alpha ")
    .replace(/[γ]/g, "gamma ")
    .replace(/[₁]/g, "1")
    .replace(/[₂]/g, "2")
    .replace(/[₃]/g, "3")
    .replace(/[^a-z0-9\-/]+/g, " ")

  const out: string[] = []
  for (const rawTok of normalized.split(/\s+/)) {
    const tok = rawTok.replace(/^-+|-+$/g, "")
    if (!tok || tok.length < 3) continue
    if (/^\d+$/.test(tok)) continue
    if (STOPWORDS.has(tok)) continue
    out.push(tok)
  }
  return out
}

function extractElementText(node: Element | ElementContent): string {
  if (node.type === "text") return node.value
  if ("children" in node && Array.isArray(node.children)) {
    return node.children.map((c) => extractElementText(c)).join("")
  }
  return ""
}

function extractLinkLabelsFromTree(tree: Root): Map<string, string> {
  const labels = new Map<string, string>()
  visit(tree, "element", (node: Element) => {
    if (node.tagName !== "a") return
    const props = node.properties ?? {}
    const rawSlug = typeof props["dataSlug"] === "string" ? props["dataSlug"] : ""
    if (!rawSlug) return
    const key = normalizeSlugKey(rawSlug)
    if (!key) return
    const text = extractElementText(node).replace(/\s+/g, " ").trim()
    if (!text) return
    // Prefer a descriptive label over a short acronym alias if we have multiple mentions
    const existing = labels.get(key)
    const slugWordCount = key.split(/[-/]/).filter(Boolean).length
    if (!existing || (text.length > existing.length && text.split(/\s+/).length >= slugWordCount)) {
      labels.set(key, text)
    }
  })
  return labels
}

function extractHeadings(data: QuartzPluginData): KGHeading[] {
  const toc = (data.toc as Array<{ depth?: number; text?: string; slug?: string }> | undefined) ?? []
  const headings: KGHeading[] = []
  for (const item of toc) {
    const text = String(item.text ?? "").trim()
    const slug = String(item.slug ?? "").trim()
    const depth = Number(item.depth ?? 2)
    if (text && slug && depth <= 3) {
      headings.push({ depth, text, slug })
    }
  }
  return headings
}

interface RawNoteRecord {
  slug: string
  title: string
  filePath: string
  subject: NoteSubject
  aliases: string[]
  tags: string[]
  headings: KGHeading[]
  excerpt: string
  searchText: string
  folderPath: string[]
  folderSlugs: string[]
  parentFolder: string
  rawLinks: string[]
  rawConnections: RawConnectionSpec[]
  linkLabels: Map<string, string>
  termFreqs: Map<string, number>
}

export function buildKnowledgeArtifacts(content: ProcessedContent[]): {
  graph: KnowledgeGraphData
  searchIndex: KnowledgeSearchIndex
} {
  const rawNotes = new Map<string, RawNoteRecord>()
  const folders: Record<string, KGFolder> = {}

  const ensureFolderChain = (folderNames: string[], slugParts: string[]): string[] => {
    const chain: string[] = []
    let parentSlug = ""
    for (let i = 0; i < folderNames.length; i++) {
      const name = folderNames[i]
      const seg = slugParts[i] ?? name.toLowerCase().replace(/\s+/g, "-")
      const folderSlug = parentSlug ? `${parentSlug}/${seg}` : seg
      chain.push(folderSlug)

      if (!folders[folderSlug]) {
        folders[folderSlug] = {
          slug: folderSlug,
          name,
          parentSlug,
          ancestors: chain.slice(0, -1),
          childFolders: [],
          noteSlugs: [],
        }
      }
      if (parentSlug && folders[parentSlug] && !folders[parentSlug].childFolders.includes(folderSlug)) {
        folders[parentSlug].childFolders.push(folderSlug)
      }
      parentSlug = folderSlug
    }
    return chain
  }

  for (const [tree, file] of content) {
    const data = (file.data ?? {}) as QuartzPluginData
    if (data.unlisted === true || data.encrypted === true) continue

    const fullSlug = String(data.slug ?? "") as FullSlug
    const filePath = String(data.relativePath ?? "")
    if (isVirtualOrSystemPage(fullSlug, filePath)) continue

    const slug = normalizeSlugKey(simplifySlug(fullSlug))
    if (!slug) continue

    const fm = (data.frontmatter ?? {}) as Record<string, unknown>
    const title = String(fm.title ?? "").trim() || humanizeSlugTitle(slug)
    const aliases = normalizeAliases(fm.aliases)
    const tags = Array.from(
      new Set(
        ((fm.tags as string[] | undefined) ?? [])
          .map((t) => normalizeTag(String(t ?? "")))
          .filter(Boolean),
      ),
    )
    const headings = extractHeadings(data)
    const cleanedBody = cleanText(typeof data.text === "string" ? data.text : "")
    const snapshot = extractHighYieldSnapshot(tree as Root)
    const excerpt = buildExcerpt(
      snapshot,
      typeof data.description === "string" ? data.description : undefined,
      cleanedBody,
    )
    const searchText = cleanedBody.slice(0, 6000)
    const rawConnections = parseFrontmatterConnections(fm.connections)

    const fpParts = filePath.split("/").filter(Boolean)
    const folderPath = fpParts.length > 1 ? fpParts.slice(0, -1) : []
    const subject = classifyNoteSubject({
      frontmatterSubject: fm.subject,
      title,
      tags,
      folderPath,
    })
    const slugParts = slug.split("/").filter(Boolean)
    const folderSlugParts = slugParts.length > 1 ? slugParts.slice(0, -1) : []
    const folderSlugs = ensureFolderChain(folderPath, folderSlugParts)
    const parentFolder = folderSlugs.length > 0 ? folderSlugs[folderSlugs.length - 1] : ""

    if (parentFolder && folders[parentFolder]) {
      folders[parentFolder].noteSlugs.push(slug)
    }

    const rawLinks = Array.from(
      new Set(
        ((data.links as string[] | undefined) ?? [])
          .map((l) => normalizeSlugKey(String(l ?? "")))
          .filter((l) => l && l !== slug && l !== "index" && !l.startsWith("tags/") && !VAULT_ASSET_EXT_RE.test(l)),
      ),
    )
    const linkLabels = extractLinkLabelsFromTree(tree as Root)

    // Weighted term frequencies for TF-IDF (title + aliases + headings weighted higher than body)
    const termFreqs = new Map<string, number>()
    const addWeighted = (source: string, weight: number) => {
      for (const tok of tokenizeTerms(source)) {
        termFreqs.set(tok, (termFreqs.get(tok) ?? 0) + weight)
      }
    }
    addWeighted(title, 4)
    for (const alias of aliases) addWeighted(alias, 3)
    for (const h of headings) addWeighted(h.text, 2)
    addWeighted(cleanedBody, 1)

    rawNotes.set(slug, {
      slug,
      title,
      filePath,
      subject,
      aliases,
      tags,
      headings,
      excerpt,
      searchText,
      folderPath,
      folderSlugs,
      parentFolder,
      rawLinks,
      rawConnections,
      linkLabels,
      termFreqs,
    })
  }

  // Sort folder children & notes deterministically
  for (const folder of Object.values(folders)) {
    folder.childFolders.sort((a, b) => folders[a].name.localeCompare(folders[b].name))
    folder.noteSlugs.sort((a, b) =>
      (rawNotes.get(a)?.title ?? a).localeCompare(rawNotes.get(b)?.title ?? b),
    )
  }

  const publishedSlugs = new Set(rawNotes.keys())
  const folderSlugSet = new Set(Object.keys(folders))

  // Lookup maps for resolving curated frontmatter `connections:` targets by title, slug leaf, or alias
  const titleToSlug = new Map<string, string>()
  const leafSlugToSlug = new Map<string, string>()
  const aliasToSlug = new Map<string, string>()
  for (const [slug, note] of rawNotes) {
    titleToSlug.set(note.title.toLowerCase(), slug)
    const leaf = slug.split("/").pop() ?? slug
    if (!leafSlugToSlug.has(leaf)) leafSlugToSlug.set(leaf, slug)
    for (const alias of note.aliases) {
      const key = alias.toLowerCase()
      if (!aliasToSlug.has(key)) aliasToSlug.set(key, slug)
    }
  }

  const resolveCuratedTargetSlug = (targetTitle: string): string | undefined => {
    const lower = targetTitle.toLowerCase()
    if (titleToSlug.has(lower)) return titleToSlug.get(lower)
    const normSlug = normalizeSlugKey(targetTitle)
    if (publishedSlugs.has(normSlug)) return normSlug
    const slugified = slugifyCanonicalTitle(targetTitle)
    if (leafSlugToSlug.has(slugified)) return leafSlugToSlug.get(slugified)
    if (leafSlugToSlug.has(normSlug)) return leafSlugToSlug.get(normSlug)
    if (aliasToSlug.has(lower)) return aliasToSlug.get(lower)
    return undefined
  }

  // Resolve outgoing links, backlinks, curated connections, and unresolved stubs
  const outgoingMap = new Map<string, string[]>()
  const backlinksMap = new Map<string, string[]>()
  const unresolvedMap = new Map<string, string[]>()
  const resolvedConnectionsMap = new Map<string, KGConnection[]>()
  const stubs: Record<string, KGStub> = {}
  const stubTitleCandidates = new Map<string, string>()

  for (const slug of publishedSlugs) {
    outgoingMap.set(slug, [])
    backlinksMap.set(slug, [])
    unresolvedMap.set(slug, [])
    resolvedConnectionsMap.set(slug, [])
  }

  const ensureStub = (rawTargetSlug: string, preferredTitle: string, referencingSlug: string, isCurated = false): string => {
    const stubId = `stub:${rawTargetSlug}`
    if (!unresolvedMap.get(referencingSlug)!.includes(stubId)) {
      unresolvedMap.get(referencingSlug)!.push(stubId)
    }
    const prev = stubTitleCandidates.get(stubId)
    // Curated canonical titles take priority over inferred body link text
    if (!prev || isCurated || preferredTitle.length > prev.length) {
      stubTitleCandidates.set(stubId, preferredTitle)
    }
    if (!stubs[stubId]) {
      stubs[stubId] = {
        id: stubId,
        slug: rawTargetSlug,
        title: preferredTitle,
        referencedBy: [],
      }
    }
    if (!stubs[stubId].referencedBy.includes(referencingSlug)) {
      stubs[stubId].referencedBy.push(referencingSlug)
    }
    return stubId
  }

  for (const [slug, note] of rawNotes) {
    for (const target of note.rawLinks) {
      if (folderSlugSet.has(target)) continue
      if (publishedSlugs.has(target)) {
        if (!outgoingMap.get(slug)!.includes(target)) outgoingMap.get(slug)!.push(target)
        if (!backlinksMap.get(target)!.includes(slug)) backlinksMap.get(target)!.push(slug)
      } else {
        const label = note.linkLabels.get(target)
        const slugWords = target.split(/[-/]/).filter(Boolean)
        const preferredLabel =
          label && label.split(/\s+/).length >= Math.max(1, slugWords.length - 1) && label.length >= 4
            ? label
            : humanizeSlugTitle(target)
        ensureStub(target, preferredLabel, slug, false)
      }
    }

    // Resolve curated frontmatter connections (links both live notes and future First Aid stubs)
    for (const spec of note.rawConnections) {
      const targetSlug = resolveCuratedTargetSlug(spec.targetTitle)
      if (targetSlug && targetSlug !== slug) {
        resolvedConnectionsMap.get(slug)!.push({
          role: spec.role,
          targetTitle: rawNotes.get(targetSlug)?.title ?? spec.targetTitle,
          targetSlug,
          why: spec.why,
        })
        if (!backlinksMap.get(targetSlug)!.includes(slug)) {
          backlinksMap.get(targetSlug)!.push(slug)
        }
      } else if (!targetSlug) {
        const canonicalSlug = slugifyCanonicalTitle(spec.targetTitle) || normalizeSlugKey(spec.targetTitle)
        if (!canonicalSlug) continue
        const stubId = ensureStub(canonicalSlug, spec.targetTitle, slug, true)
        resolvedConnectionsMap.get(slug)!.push({
          role: spec.role,
          targetTitle: spec.targetTitle,
          stubId,
          why: spec.why,
        })
      }
    }
  }

  for (const stub of Object.values(stubs)) {
    stub.title = stubTitleCandidates.get(stub.id) ?? stub.title
    stub.referencedBy.sort((a, b) =>
      (rawNotes.get(a)?.title ?? a).localeCompare(rawNotes.get(b)?.title ?? b),
    )
  }

  // Compute IDF across published notes for TF-IDF similarity
  const totalNotes = Math.max(1, rawNotes.size)
  const docFreq = new Map<string, number>()
  const tagDocFreq = new Map<string, number>()

  for (const note of rawNotes.values()) {
    for (const term of note.termFreqs.keys()) {
      docFreq.set(term, (docFreq.get(term) ?? 0) + 1)
    }
    const expandedTags = new Set<string>()
    for (const tag of note.tags) {
      const parts = tag.split("/")
      for (let i = 0; i < parts.length; i++) {
        expandedTags.add(parts.slice(0, i + 1).join("/"))
      }
    }
    for (const t of expandedTags) {
      tagDocFreq.set(t, (tagDocFreq.get(t) ?? 0) + 1)
    }
  }

  const tfidfVectors = new Map<string, Map<string, number>>()
  const vectorNorms = new Map<string, number>()
  const topTermsMap = new Map<string, string[]>()

  for (const [slug, note] of rawNotes) {
    const vec = new Map<string, number>()
    let normSq = 0
    for (const [term, tf] of note.termFreqs) {
      const df = docFreq.get(term) ?? 1
      // Ignore ultra-ubiquitous terms when vault has many notes
      if (totalNotes >= 8 && df / totalNotes > 0.75) continue
      const idf = Math.log((totalNotes + 1) / (df + 0.5)) + 0.5
      const weight = Math.log1p(tf) * idf
      vec.set(term, weight)
      normSq += weight * weight
    }
    tfidfVectors.set(slug, vec)
    vectorNorms.set(slug, Math.sqrt(normSq) || 1)

    const rankedTerms = Array.from(vec.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([term]) => term)
    topTermsMap.set(slug, rankedTerms)
  }

  // Compute pairwise related notes with rich, human-readable explanations
  const notes: Record<string, KGNote> = {}
  const noteList = Array.from(rawNotes.values())

  for (const src of noteList) {
    const srcOut = new Set(outgoingMap.get(src.slug) ?? [])
    const srcBack = new Set(backlinksMap.get(src.slug) ?? [])
    const srcStubs = new Set(unresolvedMap.get(src.slug) ?? [])
    const srcVec = tfidfVectors.get(src.slug)!
    const srcNorm = vectorNorms.get(src.slug)!

    const relatedCandidates: RelatedNoteEntry[] = []

    for (const dst of noteList) {
      if (dst.slug === src.slug) continue

      let score = 0
      const reasons: RelationReason[] = []

      // 0. Curated frontmatter connection
      const srcCurated = resolvedConnectionsMap.get(src.slug) ?? []
      const curatedMatch = srcCurated.find((c) => c.targetSlug === dst.slug)
      if (curatedMatch) {
        score += 7.0
        reasons.push({
          type: "curated-connection",
          label: curatedMatch.why || `Curated ${curatedMatch.role}`,
        })
      }

      // 1. Direct outgoing link
      if (srcOut.has(dst.slug)) {
        score += 5.5
        reasons.push({ type: "outgoing-link", label: `Linked from ${src.title}` })
      }

      // 2. Direct backlink
      if (srcBack.has(dst.slug)) {
        score += 5.0
        reasons.push({ type: "backlink", label: `Links to ${src.title}` })
      }

      // 3. Co-cited unresolved bridge concepts (e.g., both reference [[Infective Endocarditis]])
      const dstStubs = unresolvedMap.get(dst.slug) ?? []
      const sharedStubs = dstStubs.filter((id) => srcStubs.has(id))
      if (sharedStubs.length > 0) {
        score += Math.min(6.0, sharedStubs.length * 3.2)
        const names = sharedStubs.slice(0, 2).map((id) => stubs[id]?.title ?? id.slice(5))
        reasons.push({
          type: "bridge-concept",
          label: `Both reference ${names.join(" & ")}`,
        })
      }

      // 4. Shared published neighbor (2-hop bridge) if not directly linked
      if (!srcOut.has(dst.slug) && !srcBack.has(dst.slug)) {
        const dstNeighbors = new Set([
          ...(outgoingMap.get(dst.slug) ?? []),
          ...(backlinksMap.get(dst.slug) ?? []),
        ])
        const srcNeighbors = [...srcOut, ...srcBack]
        const sharedNeighbor = srcNeighbors.find((n) => n !== dst.slug && dstNeighbors.has(n))
        if (sharedNeighbor && rawNotes.has(sharedNeighbor)) {
          score += 2.2
          reasons.push({
            type: "bridge-concept",
            label: `Connected via ${rawNotes.get(sharedNeighbor)!.title}`,
          })
        }
      }

      // 5. Folder taxonomy proximity
      if (src.parentFolder && src.parentFolder === dst.parentFolder) {
        score += 3.2
        const branchName = folders[src.parentFolder]?.name ?? src.folderPath[src.folderPath.length - 1]
        reasons.push({ type: "same-branch", label: `Same branch: ${branchName}` })
      } else {
        // Deepest shared ancestor folder
        let deepestShared = ""
        const minLen = Math.min(src.folderSlugs.length, dst.folderSlugs.length)
        for (let i = 0; i < minLen; i++) {
          if (src.folderSlugs[i] === dst.folderSlugs[i]) {
            deepestShared = src.folderSlugs[i]
          } else {
            break
          }
        }
        if (deepestShared && folders[deepestShared]) {
          const depthBonus = deepestShared.split("/").length
          score += 1.2 + depthBonus * 0.45
          reasons.push({
            type: "ancestor-branch",
            label: `Under ${folders[deepestShared].name}`,
          })
        }
      }

      // 6. Hierarchical tag overlap (weighted by specificity/IDF so broad tags like usmle/step1 don't dominate)
      let bestTag = ""
      let bestTagWeight = 0
      let tagOverlapScore = 0

      for (const sTag of src.tags) {
        const sParts = sTag.split("/")
        for (const dTag of dst.tags) {
          const dParts = dTag.split("/")
          let commonLen = 0
          while (
            commonLen < sParts.length &&
            commonLen < dParts.length &&
            sParts[commonLen] === dParts[commonLen]
          ) {
            commonLen++
          }
          if (commonLen === 0) continue
          const commonTag = sParts.slice(0, commonLen).join("/")
          if (GENERIC_TAGS.has(commonTag)) continue
          const df = tagDocFreq.get(commonTag) ?? totalNotes
          // Skip overly generic tags shared by >=40% of vault when shallow
          if (df / totalNotes >= 0.4 && commonLen <= 2) continue
          const specificity = Math.log((totalNotes + 1) / (df + 0.5)) * (0.7 + commonLen * 0.45)
          tagOverlapScore += specificity
          if (specificity > bestTagWeight) {
            bestTagWeight = specificity
            bestTag = commonTag
          }
        }
      }
      if (tagOverlapScore > 0.5 && bestTag) {
        score += Math.min(3.5, tagOverlapScore * 0.85)
        const displayTag = bestTag.split("/").pop() ?? bestTag
        reasons.push({
          type: "shared-tag",
          label: `Shared topic: #${displayTag}`,
        })
      }

      // 7. Medical term TF-IDF cosine similarity
      const dstVec = tfidfVectors.get(dst.slug)!
      const dstNorm = vectorNorms.get(dst.slug)!
      let dot = 0
      const sharedTermScores: Array<[string, number]> = []
      for (const [term, w1] of srcVec) {
        const w2 = dstVec.get(term)
        if (w2 !== undefined) {
          const prod = w1 * w2
          dot += prod
          sharedTermScores.push([term, prod])
        }
      }
      const cosine = dot / (srcNorm * dstNorm)
      if (cosine >= 0.085 && sharedTermScores.length >= 2) {
        score += Math.min(4.5, cosine * 13)
        sharedTermScores.sort((a, b) => b[1] - a[1])
        const topShared = sharedTermScores
          .slice(0, 3)
          .map(([t]) => ACRONYM_MAP[t] ?? t)
        if (topShared.length > 0) {
          reasons.push({
            type: "shared-terms",
            label: `Shared concepts: ${topShared.join(", ")}`,
          })
        }
      }

      const onlyTextOverlap = reasons.length > 0 && reasons.every((r) => r.type === "shared-terms")
      const onlyWeakAncestor = reasons.length > 0 && reasons.every((r) => r.type === "ancestor-branch")
      const minScore = onlyTextOverlap ? 2.2 : 1.4

      if (!onlyWeakAncestor && score >= minScore && reasons.length > 0) {
        // Keep top 2 most informative reasons
        const priority: Record<RelationReason["type"], number> = {
          "curated-connection": 0,
          "outgoing-link": 1,
          backlink: 2,
          "bridge-concept": 3,
          "same-branch": 4,
          "shared-tag": 5,
          "shared-terms": 6,
          "ancestor-branch": 7,
        }
        reasons.sort((a, b) => priority[a.type] - priority[b.type])
        relatedCandidates.push({
          slug: dst.slug,
          score: Math.round(score * 100) / 100,
          reasons: reasons.slice(0, 2),
        })
      }
    }

    relatedCandidates.sort((a, b) => b.score - a.score)

    notes[src.slug] = {
      slug: src.slug,
      title: src.title,
      filePath: src.filePath,
      subject: src.subject,
      aliases: src.aliases,
      tags: src.tags,
      headings: src.headings.filter((h) => h.depth <= 1).slice(0, 10),
      excerpt: src.excerpt,
      folderPath: src.folderPath,
      folderSlugs: src.folderSlugs,
      parentFolder: src.parentFolder,
      connections: resolvedConnectionsMap.get(src.slug) ?? [],
      outgoingLinks: (outgoingMap.get(src.slug) ?? []).sort(),
      backlinks: (backlinksMap.get(src.slug) ?? []).sort(),
      unresolvedLinks: (unresolvedMap.get(src.slug) ?? []).sort(),
      topTerms: topTermsMap.get(src.slug) ?? [],
      related: relatedCandidates.slice(0, 6),
    }
  }

  const searchIndex: KnowledgeSearchIndex = {}
  for (const [slug, raw] of rawNotes) {
    searchIndex[slug] = raw.searchText
  }

  const topFolders = Object.values(folders)
    .filter((f) => f.parentSlug === "")
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((f) => f.slug)

  return {
    graph: {
      version: 2,
      generatedAt: new Date().toISOString(),
      notes,
      folders,
      stubs,
      topFolders,
    },
    searchIndex,
  }
}

export function buildKnowledgeGraphData(content: ProcessedContent[]): KnowledgeGraphData {
  return buildKnowledgeArtifacts(content).graph
}

async function emitKnowledgeGraphFiles(ctx: BuildCtx, content: ProcessedContent[]): Promise<FilePath[]> {
  const { graph, searchIndex } = buildKnowledgeArtifacts(content)
  const graphPath = joinSegments(ctx.argv.output, "static", "knowledgeGraph.json") as FilePath
  const searchPath = joinSegments(ctx.argv.output, "static", "knowledgeSearch.json") as FilePath
  await fs.mkdir(path.dirname(graphPath), { recursive: true })
  await Promise.all([
    fs.writeFile(graphPath, JSON.stringify(graph), "utf8"),
    fs.writeFile(searchPath, JSON.stringify(searchIndex), "utf8"),
  ])
  return [graphPath, searchPath]
}

export const KnowledgeGraph: QuartzEmitterPlugin = () => ({
  name: "KnowledgeGraph",
  async *emit(ctx, content) {
    const files = await emitKnowledgeGraphFiles(ctx, content)
    for (const f of files) yield f
  },
  async *partialEmit(ctx, content) {
    const files = await emitKnowledgeGraphFiles(ctx, content)
    for (const f of files) yield f
  },
})
