import { FullSlug, resolveRelative } from "../util/path"
import { QuartzPluginData } from "../plugins/vfile"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

type DisciplineKey =
  | "pharm"
  | "micro"
  | "neuro"
  | "forensic"
  | "dch"
  | "clinical"
  | "plum"
  | "olive"

type BadgeShape = "squircle" | "clover" | "arch" | "scallop" | "circle" | "pill"

interface DisciplineMeta {
  theme: DisciplineKey
  shape: BadgeShape
  subtitle: string
  order: number
}

interface SubBranch {
  slugSegment: string
  displayName: string
  folderSlug: FullSlug
  count: number
}

interface FolderGroup {
  groupKey: string
  slugSegment: string
  displayName: string
  folderSlug: FullSlug
  notes: QuartzPluginData[]
  subBranches: Map<string, SubBranch>
  meta: DisciplineMeta
}

const KNOWN_DISCIPLINES: Record<string, DisciplineMeta> = {
  anatomy: {
    theme: "neuro",
    shape: "arch",
    subtitle: "Gross anatomy, neuroanatomy, histology & embryology",
    order: 1,
  },
  biochemistry: {
    theme: "pharm",
    shape: "squircle",
    subtitle: "Metabolism, enzymes, genetics & endocrine signaling",
    order: 2,
  },
  physiology: {
    theme: "dch",
    shape: "circle",
    subtitle: "Organ systems, homeostasis & physiological pathways",
    order: 3,
  },
  pathology: {
    theme: "plum",
    shape: "scallop",
    subtitle: "Disease mechanisms, histopathology & lab correlations",
    order: 4,
  },
  pharmacology: {
    theme: "pharm",
    shape: "squircle",
    subtitle: "Drug classes, mechanisms & toxicities",
    order: 5,
  },
  microbiology: {
    theme: "micro",
    shape: "clover",
    subtitle: "Pathogens, virulence & antimicrobials",
    order: 6,
  },
  neurology: {
    theme: "neuro",
    shape: "arch",
    subtitle: "Neuroanatomy, tracts & cranial nerves",
    order: 7,
  },
  "neurology-and-special-senses": {
    theme: "neuro",
    shape: "arch",
    subtitle: "Neuroanatomy, tracts & special senses",
    order: 7,
  },
  "forensic-medicine": {
    theme: "forensic",
    shape: "scallop",
    subtitle: "Toxicology, poisoning & clinical forensics",
    order: 8,
  },
  dch: {
    theme: "dch",
    shape: "circle",
    subtitle: "Community medicine, pediatrics & OSPEs",
    order: 9,
  },
  "clinical-skills": {
    theme: "clinical",
    shape: "pill",
    subtitle: "Bedside procedures & ward protocols",
    order: 10,
  },
}

const FALLBACK_THEMES: DisciplineKey[] = ["plum", "olive", "pharm", "neuro", "clinical", "forensic"]
const FALLBACK_SHAPES: BadgeShape[] = ["squircle", "clover", "arch", "scallop", "circle", "pill"]

function hashString(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function formatSegmentName(slugSegment: string, relativePath?: string, segIndex = 0): string {
  if (relativePath) {
    const rawParts = relativePath.split("/")
    const raw = rawParts[segIndex]?.trim()
    if (raw && !raw.toLowerCase().endsWith(".md")) return raw
  }
  return slugSegment
    .split("-")
    .map((part) => (part.length <= 3 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1)))
    .join(" ")
}

function getDisciplineMeta(slugSegment: string): DisciplineMeta {
  const key = slugSegment.toLowerCase()
  if (KNOWN_DISCIPLINES[key]) return KNOWN_DISCIPLINES[key]
  const idx = hashString(key)
  return {
    theme: FALLBACK_THEMES[idx % FALLBACK_THEMES.length],
    shape: FALLBACK_SHAPES[idx % FALLBACK_SHAPES.length],
    subtitle: "High-yield study notes & summaries",
    order: 100,
  }
}

function DisciplineIcon({ slugSegment }: { slugSegment: string }) {
  const key = slugSegment.toLowerCase()
  switch (key) {
    case "anatomy":
      // Spine / Structural anatomy
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3v18" />
          <path d="M7 6.5c1.6 1 3.3 1.5 5 1.5s3.4-.5 5-1.5" />
          <path d="M6.5 11c1.8 1 3.6 1.5 5.5 1.5s3.7-.5 5.5-1.5" />
          <path d="M7.5 15.5c1.5.9 3 1.3 4.5 1.3s3-.4 4.5-1.3" />
          <circle cx="12" cy="4.2" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case "biochemistry":
      // Molecular hexagon / metabolism
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="12 3 18.5 6.8 18.5 14.2 12 18 5.5 14.2 5.5 6.8" />
          <circle cx="12" cy="10.5" r="2.3" />
          <path d="M12 18v3M5.5 14.2 3 15.7M18.5 14.2 21 15.7" />
        </svg>
      )
    case "physiology":
      // Activity / physiological waveform
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 12h4l2.5-6.5L12.5 18l3-9 2 3H22" />
        </svg>
      )
    case "pharmacology":
      // Capsule / Pill
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
          <path d="m8.5 8.5 7 7" />
        </svg>
      )
    case "microbiology":
    case "pathology":
      // Microscope / Bio-cell
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
          <circle cx="10.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="13.2" r="1.2" fill="currentColor" stroke="none" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
        </svg>
      )
    case "neurology":
    case "neurology-and-special-senses":
      // Brain / Neural network
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M12 5v13" />
        </svg>
      )
    case "forensic-medicine":
      // Scales of forensic medicine / toxicology
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
          <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      )
    case "dch":
      // Heart-pulse / Community & Child Health
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h6.28" />
        </svg>
      )
    case "clinical-skills":
      // Stethoscope
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 2v2" />
          <path d="M5 2v2" />
          <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
          <path d="M8 15a6 6 0 0 0 12 0v-3" />
          <circle cx="20" cy="10" r="2" />
        </svg>
      )
    default:
      // Medical Book / Notes
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path d="M12 7v6M9 10h6" />
        </svg>
      )
  }
}

const HomeDashboard: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
  if (fileData.slug !== "index") return null

  const validNotes: QuartzPluginData[] = []
  const topStats = new Map<string, { directNotes: number; subFolders: Set<string> }>()

  for (const page of allFiles) {
    const slug = page.slug
    if (!slug || slug === "index" || slug === "404") continue
    if (slug.startsWith("tags/") || slug === "tags") continue
    if (slug.endsWith("/index")) continue

    validNotes.push(page)
    const parts = slug.split("/")
    const top = parts.length > 1 ? parts[0] : "general"
    let stat = topStats.get(top)
    if (!stat) {
      stat = { directNotes: 0, subFolders: new Set() }
      topStats.set(top, stat)
    }
    if (parts.length === 2) {
      stat.directNotes += 1
    } else if (parts.length >= 3) {
      stat.subFolders.add(parts[1])
    }
  }

  // Unwrap top-level container folders (e.g., College -> Anatomy, Biochemistry, Physiology;
  // General Principles -> Microbiology; Organ Systems -> Neurology) when they hold no direct notes
  // so the dashboard surfaces real study disciplines instead of collapsing into one giant card.
  const unwrappedTops = new Set<string>()
  for (const [top, stat] of topStats.entries()) {
    if (stat.directNotes === 0 && stat.subFolders.size > 0) {
      unwrappedTops.add(top)
    }
  }

  const folderMap = new Map<string, FolderGroup>()
  const totalNotes = validNotes.length

  for (const page of validNotes) {
    const slug = page.slug!
    const parts = slug.split("/")
    const top = parts.length > 1 ? parts[0] : "general"
    const isUnwrapped = unwrappedTops.has(top) && parts.length >= 3

    const discSegIdx = isUnwrapped ? 1 : 0
    const discSegment = parts.length > discSegIdx + 1 ? parts[discSegIdx] : "general"
    const groupKey = isUnwrapped ? `${parts[0]}/${parts[1]}` : discSegment
    const folderSlug = `${groupKey}/index` as FullSlug

    let group = folderMap.get(groupKey)
    if (!group) {
      group = {
        groupKey,
        slugSegment: discSegment,
        displayName: formatSegmentName(discSegment, page.relativePath, discSegIdx),
        folderSlug,
        notes: [],
        subBranches: new Map(),
        meta: getDisciplineMeta(discSegment),
      }
      folderMap.set(groupKey, group)
    }
    group.notes.push(page)

    // Track direct sub-branches (e.g., Head and Neck, CNS, Carbohydrates and Diabetes)
    const subIdx = discSegIdx + 1
    if (parts.length > subIdx + 1) {
      const subSeg = parts[subIdx]
      const subPath = parts.slice(0, subIdx + 1).join("/")
      const existingSub = group.subBranches.get(subPath)
      if (existingSub) {
        existingSub.count += 1
      } else {
        group.subBranches.set(subPath, {
          slugSegment: subSeg,
          displayName: formatSegmentName(subSeg, page.relativePath, subIdx),
          folderSlug: `${subPath}/index` as FullSlug,
          count: 1,
        })
      }
    }
  }

  const folders = Array.from(folderMap.values()).sort((a, b) => {
    if (a.meta.order !== b.meta.order) return a.meta.order - b.meta.order
    if (b.notes.length !== a.notes.length) return b.notes.length - a.notes.length
    return a.displayName.localeCompare(b.displayName)
  })

  for (const group of folders) {
    group.notes.sort((a, b) => {
      const aTitle = (a.frontmatter?.title ?? a.slug ?? "").toLowerCase()
      const bTitle = (b.frontmatter?.title ?? b.slug ?? "").toLowerCase()
      return aTitle.localeCompare(bTitle)
    })
  }

  const heroTitle = fileData.frontmatter?.title ?? cfg.pageTitle ?? "Note Vault"
  const heroDesc =
    "High-yield USMLE & medical study notes — organized by discipline with comparison tables, clinical vignettes, flowcharts, and self-test questions."

  return (
    <section class="m3-home-dashboard" aria-label="Study Hub">
      <header class="m3-home-hero">
        <div class="m3-hero-ornament m3-hero-ornament-a" aria-hidden="true" />
        <div class="m3-hero-ornament m3-hero-ornament-b" aria-hidden="true" />

        <div class="m3-hero-eyebrow">
          <span class="m3-hero-dot" aria-hidden="true" />
          <span>Medical Study Hub</span>
          <span class="m3-hero-sep" aria-hidden="true">·</span>
          <span>
            {totalNotes} {totalNotes === 1 ? "Note" : "Notes"}
          </span>
          <span class="m3-hero-sep" aria-hidden="true">·</span>
          <span>
            {folders.length} {folders.length === 1 ? "Discipline" : "Disciplines"}
          </span>
        </div>

        <h1 class="m3-hero-title">{heroTitle}</h1>
        <p class="m3-hero-subtitle">{heroDesc}</p>

        <div class="m3-hero-actions">
          <button
            type="button"
            class="m3-hero-search-pill"
            data-m3-open-search="true"
            aria-label="Search study notes"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span class="m3-hero-search-placeholder">Search drugs, organisms, vignettes, mnemonics…</span>
            <kbd class="m3-kbd-chip">⌘K</kbd>
          </button>
        </div>
      </header>

      <div class="m3-section-heading-row">
        <h2 class="m3-section-heading">Browse by Discipline</h2>
        <span class="m3-section-count">
          {folders.length} {folders.length === 1 ? "subject" : "subjects"}
        </span>
      </div>

      <div class="m3-subject-grid">
        {folders.map((folder) => {
          const folderHref = resolveRelative(fileData.slug!, folder.folderSlug)
          const noteWord = folder.notes.length === 1 ? "note" : "notes"
          const subBranchList = Array.from(folder.subBranches.values()).sort((a, b) => {
            if (b.count !== a.count) return b.count - a.count
            return a.displayName.localeCompare(b.displayName)
          })
          const hasSubBranches = subBranchList.length > 0
          const visibleSubs = subBranchList.slice(0, 6)
          const remainingSubs = subBranchList.length - visibleSubs.length
          const previewNotes = folder.notes.slice(0, 4)
          const remainingNotes = folder.notes.length - previewNotes.length

          return (
            <div
              key={folder.groupKey}
              class="m3-subject-card"
              data-discipline={folder.meta.theme}
            >
              <div class="m3-subject-card-top">
                <a
                  href={folderHref}
                  class={`m3-subject-icon-badge m3-shape-${folder.meta.shape}`}
                  aria-label={`Open ${folder.displayName}`}
                  tabindex={-1}
                >
                  <DisciplineIcon slugSegment={folder.slugSegment} />
                </a>
                <a href={folderHref} class="m3-subject-count-pill">
                  <span>
                    {folder.notes.length} {noteWord}
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>

              <div class="m3-subject-card-header">
                <h3 class="m3-subject-title">
                  <a href={folderHref} class="internal">
                    {folder.displayName}
                  </a>
                </h3>
                <p class="m3-subject-desc">{folder.meta.subtitle}</p>
              </div>

              <ul
                class="m3-subject-topics"
                aria-label={hasSubBranches ? `${folder.displayName} units` : `${folder.displayName} notes`}
              >
                {hasSubBranches ? (
                  <>
                    {visibleSubs.map((sub) => {
                      const subHref = resolveRelative(fileData.slug!, sub.folderSlug)
                      return (
                        <li key={sub.folderSlug}>
                          <a href={subHref} class="m3-topic-pill internal">
                            <span>{sub.displayName}</span>
                            <span class="m3-topic-count">{sub.count}</span>
                          </a>
                        </li>
                      )
                    })}
                    {remainingSubs > 0 && (
                      <li>
                        <a href={folderHref} class="m3-topic-pill m3-topic-more">
                          +{remainingSubs} more {remainingSubs === 1 ? "unit" : "units"}
                        </a>
                      </li>
                    )}
                  </>
                ) : (
                  <>
                    {previewNotes.map((note) => {
                      const noteHref = resolveRelative(fileData.slug!, note.slug!)
                      const noteTitle = note.frontmatter?.title ?? note.slug
                      return (
                        <li key={note.slug}>
                          <a href={noteHref} class="m3-topic-pill internal" data-slug={note.slug}>
                            {noteTitle}
                          </a>
                        </li>
                      )
                    })}
                    {remainingNotes > 0 && (
                      <li>
                        <a href={folderHref} class="m3-topic-pill m3-topic-more">
                          +{remainingNotes} more
                        </a>
                      </li>
                    )}
                  </>
                )}
              </ul>
            </div>
          )
        })}
      </div>

      <div class="m3-home-shortcuts" aria-label="Keyboard shortcuts">
        <span class="m3-shortcut-item"><kbd>⌘K</kbd> Quick Search</span>
        <span class="m3-shortcut-item"><kbd>⌘\</kbd> Toggle Explorer</span>
        <span class="m3-shortcut-item"><kbd>⌘⇧\</kbd> Toggle Outline &amp; Graph</span>
      </div>
    </section>
  )
}

export default (() => HomeDashboard) satisfies QuartzComponentConstructor
