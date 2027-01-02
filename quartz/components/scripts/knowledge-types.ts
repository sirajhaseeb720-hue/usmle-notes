// ============================================================================
// Shared Knowledge Graph & Smart Search Types
// Used by both build-time emitter (quartz/plugins/emitters/knowledgeGraph.ts)
// and client-side search + branching tree graph modules.
// ============================================================================

import type { NoteSubject } from "./subject-meta"
export type { NoteSubject } from "./subject-meta"

export type ConnectionRole =
  | "prerequisite"
  | "compare"
  | "mechanism"
  | "disease"
  | "treatment"
  | "diagnosis"
  | "related"

export interface KGConnection {
  role: ConnectionRole
  targetTitle: string
  /** Resolved published note slug when target exists in the published vault */
  targetSlug?: string
  /** Resolved canonical stub ID (e.g. "stub:infective-endocarditis") when not yet published */
  stubId?: string
  /** Concise 5-10 word clinical explanation */
  why?: string
}

export type RelationReasonType =
  | "curated-connection"
  | "outgoing-link"
  | "backlink"
  | "same-branch"
  | "ancestor-branch"
  | "bridge-concept"
  | "shared-tag"
  | "shared-terms"

export interface RelationReason {
  type: RelationReasonType
  label: string
}

export interface RelatedNoteEntry {
  slug: string
  score: number
  reasons: RelationReason[]
}

export interface KGHeading {
  depth: number
  text: string
  slug: string
}

export interface KGNote {
  slug: string
  title: string
  filePath: string
  /** Canonical medical subject/discipline (e.g., anatomy, histology, embryology, biochemistry, physiology, biophysics) */
  subject?: NoteSubject
  aliases: string[]
  tags: string[]
  headings: KGHeading[]
  /** High-Yield Snapshot or cleaned lead summary */
  excerpt: string
  /** Cleaned searchable text (lazy-loaded from static/knowledgeSearch.json to keep graph fast at 1,000+ notes) */
  searchText?: string
  /** Human-readable folder lineage from root to immediate parent folder */
  folderPath: string[]
  /** Folder slugs matching folderPath, e.g. ["general-principles", "general-principles/microbiology"] */
  folderSlugs: string[]
  /** Immediate parent folder slug (empty string for root-level notes) */
  parentFolder: string
  /** Curated study connections from YAML frontmatter `connections:` */
  connections: KGConnection[]
  /** Published note slugs this note links to */
  outgoingLinks: string[]
  /** Published note slugs that link to this note */
  backlinks: string[]
  /** Unresolved wikilink/connection stub IDs (e.g. "stub:infective-endocarditis") referenced by this note */
  unresolvedLinks: string[]
  /** Top medical/domain terms (TF-IDF ranked) for explanations & concept matching */
  topTerms: string[]
  /** Precomputed ranked related published notes with human-readable reasons */
  related: RelatedNoteEntry[]
}

export interface KGFolder {
  slug: string
  name: string
  parentSlug: string
  ancestors: string[]
  childFolders: string[]
  noteSlugs: string[]
}

export interface KGStub {
  id: string
  slug: string
  title: string
  referencedBy: string[]
}

export interface KnowledgeGraphData {
  version: number
  generatedAt: string
  notes: Record<string, KGNote>
  folders: Record<string, KGFolder>
  stubs: Record<string, KGStub>
  topFolders: string[]
}

/** Lazy-loaded map of note slug -> cleaned searchable body text */
export type KnowledgeSearchIndex = Record<string, string>

export interface SearchMatch {
  slug: string
  score: number
  matchedAlias?: string
  matchedHeading?: KGHeading
  matchedTag?: string
  snippet: string
  matchKind: "title" | "alias" | "heading" | "tag" | "folder" | "content" | "stub"
}

export interface SearchRelatedItem {
  slug: string
  score: number
  reasons: RelationReason[]
  viaSlug?: string
  viaTitle?: string
}

export type TreeFocus =
  | { kind: "note"; slug: string }
  | { kind: "folder"; slug: string }
  | { kind: "stub"; id: string }
  | {
      kind: "query"
      query: string
      directSlugs: string[]
      relatedItems: SearchRelatedItem[]
    }
  | { kind: "vault" }

export interface TreeFilterState {
  links: boolean
  branch: boolean
  related: boolean
  unavailable: boolean
}
