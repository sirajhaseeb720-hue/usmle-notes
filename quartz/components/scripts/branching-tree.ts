import {
  ConnectionRole,
  KGFolder,
  KGNote,
  KGStub,
  KnowledgeGraphData,
  NoteSubject,
  TreeFilterState,
  TreeFocus,
} from "./knowledge-types"
import { navigateToVaultSlug, showUnavailableNotice } from "./knowledge-engine"
import { compareSubjects, getNoteSubject, getSubjectMeta } from "./subject-meta"

const SVG_NS = "http://www.w3.org/2000/svg"

const ICONS = {
  note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
  planned: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-dasharray="3.2 3.2"/><path d="M12 8.5v7"/><path d="M8.5 12h7"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  vault: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="M12 12 4 7"/><path d="M12 12l8-5"/><path d="M12 17 5 13"/><path d="M12 17l7-4"/></svg>`,
  open: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>`,
}

export type TreeMode = "sidebar" | "search" | "fullscreen"
export type TreeDepth = 1 | 2 | 3

export interface BranchingTreeOptions {
  container: HTMLElement
  graph: KnowledgeGraphData
  mode: TreeMode
  initialFocus: TreeFocus
  filters?: Partial<TreeFilterState>
  onFocusChange?: (focus: TreeFocus) => void
  onOpenNote?: (slug: string) => void
}

type EdgeTone =
  | "lineage"
  | "prerequisite"
  | "compare"
  | "mechanism"
  | "disease"
  | "treatment"
  | "diagnosis"
  | "backlink"
  | "link"
  | "branch"
  | "related"
  | "unavailable"

const RIGHT_ROLE_ORDER: ConnectionRole[] = [
  "compare",
  "treatment",
  "disease",
  "mechanism",
  "diagnosis",
  "related",
]

const ROLE_LABELS: Record<ConnectionRole, { lane: string; badge: string }> = {
  prerequisite: { lane: "Prerequisites", badge: "Prerequisite" },
  compare: { lane: "Compare & Differentials", badge: "Compare" },
  treatment: { lane: "Treatment & Management", badge: "Treatment" },
  disease: { lane: "Diseases & Complications", badge: "Disease" },
  mechanism: { lane: "Mechanisms & Pathways", badge: "Mechanism" },
  diagnosis: { lane: "Diagnosis & Workup", badge: "Diagnosis" },
  related: { lane: "Key Bridges", badge: "Bridge" },
}

interface TreeLaneItem {
  id: string
  kind: "note" | "folder" | "stub"
  title: string
  subtitle?: string
  targetSlug?: string
  stubId?: string
  edgeKind: EdgeTone
  /** Canonical medical subject for color coding & sorting */
  subject?: NoteSubject
  /** Optional role/status badge rendered inside the card */
  badge?: string
  /** True when link is bidirectional (A <-> B) */
  isMutual?: boolean
  /** ID of the parent/connected DOM node this item links from (or to, for upstream) */
  connectNodeId?: string
}

interface TreeLane {
  key: string
  label: string
  tone: EdgeTone
  /** Set when this lane groups notes of a specific medical subject */
  subject?: NoteSubject
  items: TreeLaneItem[]
  /** Optional hub overflow summary grouped by branch (for high-degree backlink hubs) */
  branchOverflow?: Array<{ folderSlug: string; folderName: string; count: number }>
}

interface HoverPreviewData {
  kind: "note" | "folder" | "stub"
  title: string
  badge: string
  subject?: NoteSubject
  excerpt: string
  headings?: string[]
  openSlug?: string
  stubTitle?: string
}

function pluralNotes(count: number): string {
  return count === 1 ? "1 note" : `${count} notes`
}

function focusKey(f: TreeFocus): string {
  switch (f.kind) {
    case "note":
      return `note:${f.slug}`
    case "folder":
      return `folder:${f.slug}`
    case "stub":
      return `stub:${f.id}`
    case "query":
      return `query:${f.query}`
    case "vault":
      return "vault"
  }
}

function focusLabel(graph: KnowledgeGraphData, f: TreeFocus): string {
  switch (f.kind) {
    case "note":
      return graph.notes[f.slug]?.title ?? f.slug
    case "folder":
      return graph.folders[f.slug]?.name ?? f.slug
    case "stub":
      return graph.stubs[f.id]?.title ?? f.id.slice(5)
    case "query":
      return `"${f.query}"`
    case "vault":
      return "Note Vault"
  }
}

export class BranchingTreeView {
  private container: HTMLElement
  private graph: KnowledgeGraphData
  private mode: TreeMode
  private focus: TreeFocus
  private initialFocus: TreeFocus
  private filters: TreeFilterState
  private history: TreeFocus[] = []
  private expandedLanes = new Set<string>()
  private expandedNodeIds = new Set<string>()
  private onFocusChange?: (focus: TreeFocus) => void
  private onOpenNote?: (slug: string) => void

  private rootEl: HTMLDivElement
  private viewportEl: HTMLDivElement
  private stageEl: HTMLDivElement
  private svgEl: SVGSVGElement
  private gridEl: HTMLDivElement
  private inspectorEl: HTMLDivElement | null = null
  private depthPillBtn: HTMLButtonElement | null = null
  private subjectBarEl: HTMLDivElement | null = null
  private activeSubjectFilter: NoteSubject | null = null

  private scale = 1
  private tx = 0
  private ty = 0
  private depth: TreeDepth = 1
  private manualDepthOverride = false
  private isDragging = false
  private dragStartX = 0
  private dragStartY = 0
  private dragOrigTx = 0
  private dragOrigTy = 0
  private resizeObserver: ResizeObserver | null = null
  private edgeRaf: number | null = null
  private hoverPreview: HoverPreviewData | null = null
  private hoverResetTimer: number | null = null
  private cleanups: Array<() => void> = []

  constructor(opts: BranchingTreeOptions) {
    this.container = opts.container
    this.graph = opts.graph
    this.mode = opts.mode
    this.focus = opts.initialFocus
    this.initialFocus = opts.initialFocus
    this.onFocusChange = opts.onFocusChange
    this.onOpenNote = opts.onOpenNote
    this.filters = {
      links: opts.filters?.links ?? true,
      branch: opts.filters?.branch ?? true,
      related: opts.filters?.related ?? true,
      unavailable: opts.filters?.unavailable ?? true,
    }

    this.rootEl = document.createElement("div")
    this.rootEl.className = `kt-root kt-mode-${this.mode}`

    this.viewportEl = document.createElement("div")
    this.viewportEl.className = "kt-viewport"

    this.stageEl = document.createElement("div")
    this.stageEl.className = "kt-stage"

    this.svgEl = document.createElementNS(SVG_NS, "svg")
    this.svgEl.setAttribute("class", "kt-edges")
    this.svgEl.setAttribute("aria-hidden", "true")

    this.gridEl = document.createElement("div")
    this.gridEl.className = "kt-grid"

    this.stageEl.append(this.svgEl, this.gridEl)
    this.viewportEl.appendChild(this.stageEl)
    this.rootEl.appendChild(this.viewportEl)

    if (this.mode !== "sidebar") {
      this.subjectBarEl = document.createElement("div")
      this.subjectBarEl.className = "kt-subject-bar"
      this.subjectBarEl.setAttribute("role", "group")
      this.subjectBarEl.setAttribute("aria-label", "Subject color legend and filter")
      this.subjectBarEl.hidden = true
      this.viewportEl.appendChild(this.subjectBarEl)

      this.depthPillBtn = document.createElement("button")
      this.depthPillBtn.type = "button"
      this.depthPillBtn.className = "kt-depth-pill"
      this.depthPillBtn.title = "Zoom out to reveal deeper branches (or click to cycle depth)"
      this.depthPillBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.cycleDepth()
      })
      this.viewportEl.appendChild(this.depthPillBtn)

      const zoomBar = document.createElement("div")
      zoomBar.className = "kt-zoom-bar"
      const zoomOut = this.makeZoomBtn("−", "Zoom out (reveals deeper branches)", () => this.zoomBy(0.78))
      const zoomFit = this.makeZoomBtn("Fit", "Fit tree to view", () => {
        this.manualDepthOverride = false
        this.fitToView(true)
      })
      const zoomIn = this.makeZoomBtn("+", "Zoom in", () => this.zoomBy(1.26))
      zoomBar.append(zoomOut, zoomFit, zoomIn)
      this.viewportEl.appendChild(zoomBar)

      this.inspectorEl = document.createElement("div")
      this.inspectorEl.className = "kt-inspector"
      this.rootEl.appendChild(this.inspectorEl)
    }

    this.container.innerHTML = ""
    this.container.appendChild(this.rootEl)

    this.bindPanZoom()
    this.updateDepthPill()
    this.render(true, true)

    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => {
        this.scheduleEdgesAndFit(false, false)
      })
      this.resizeObserver.observe(this.viewportEl)
    }
  }

  public setFocus(next: TreeFocus, pushHistory = false): void {
    if (pushHistory && focusKey(next) !== focusKey(this.focus)) {
      this.history.push(this.focus)
      if (this.history.length > 10) this.history.shift()
    } else if (!pushHistory) {
      this.history = []
    }
    this.focus = next
    this.expandedLanes.clear()
    this.expandedNodeIds.clear()
    this.activeSubjectFilter = null
    this.hoverPreview = null
    this.depth = 1
    this.manualDepthOverride = false
    this.updateDepthPill()
    this.render(true, true)
    this.onFocusChange?.(this.focus)
  }

  public setFilters(next: Partial<TreeFilterState>): void {
    this.filters = { ...this.filters, ...next }
    this.render(true, true)
  }

  public getFocus(): TreeFocus {
    return this.focus
  }

  public getDepth(): TreeDepth {
    return this.depth
  }

  public fitToView(animate = false): void {
    const vpW = this.viewportEl.clientWidth
    const vpH = this.viewportEl.clientHeight
    const contentW = this.gridEl.offsetWidth
    const contentH = this.gridEl.offsetHeight
    if (!vpW || !vpH || !contentW || !contentH) return

    const padX = this.mode === "sidebar" ? 10 : vpW < 520 ? 14 : 32
    const hasSubjectBar = Boolean(this.subjectBarEl && !this.subjectBarEl.hidden)
    const padTop = this.mode === "sidebar" ? 28 : hasSubjectBar ? 54 : 26
    const padBottom = this.mode === "sidebar" ? 10 : 48
    const availW = Math.max(60, vpW - padX * 2)
    const availH = Math.max(60, vpH - padTop - padBottom)

    const fitScale = Math.min(availW / contentW, availH / contentH)
    const maxScale = this.mode === "sidebar" ? 0.94 : 1.04
    const minScale = this.mode === "sidebar" ? 0.2 : 0.24
    this.scale = Math.max(minScale, Math.min(maxScale, fitScale))

    this.tx = (vpW - contentW * this.scale) / 2
    this.ty = padTop + (availH - contentH * this.scale) / 2
    this.applyTransform(animate)
  }

  public destroy(): void {
    if (this.edgeRaf !== null) cancelAnimationFrame(this.edgeRaf)
    if (this.hoverResetTimer !== null) window.clearTimeout(this.hoverResetTimer)
    this.resizeObserver?.disconnect()
    for (const fn of this.cleanups) fn()
    this.cleanups = []
    this.rootEl.remove()
  }

  private cycleDepth(): void {
    if (this.mode === "sidebar") return
    const nextDepth: TreeDepth = this.depth === 1 ? 2 : this.depth === 2 ? 3 : 1
    this.manualDepthOverride = nextDepth > 1
    this.setDepthPreservingFocal(nextDepth, true)
  }

  private updateDepthPill(): void {
    if (!this.depthPillBtn) return
    const label =
      this.depth === 1
        ? "Depth 1 · Zoom out or click +"
        : this.depth === 2
          ? "Depth 2 · Extended"
          : "Depth 3 · Deep tree"
    this.depthPillBtn.innerHTML = `${ICONS.layers}<span>${label}</span>`
    this.depthPillBtn.dataset.depth = String(this.depth)
  }

  private checkSemanticZoomDepth(prevScale: number): void {
    if (this.mode === "sidebar") return
    const vpW = this.viewportEl.clientWidth
    const d2In = vpW < 520 ? 0.36 : 0.72
    const d2Out = vpW < 520 ? 0.42 : 0.8
    const d3In = vpW < 520 ? 0.27 : 0.52
    const d3Out = vpW < 520 ? 0.32 : 0.59

    const zoomingOut = this.scale < prevScale
    const zoomingIn = this.scale > prevScale

    let target: TreeDepth = this.depth
    if (zoomingOut) {
      this.manualDepthOverride = false
      if (this.depth < 3 && this.scale <= d3In) target = 3
      else if (this.depth < 2 && this.scale <= d2In) target = 2
    } else if (zoomingIn && !this.manualDepthOverride) {
      if (this.depth === 3 && this.scale >= d3Out) target = 2
      if (target === 2 && this.scale >= d2Out) target = 1
    }

    if (target !== this.depth) {
      this.setDepthPreservingFocal(target, false)
    }
  }

  private setDepthPreservingFocal(nextDepth: TreeDepth, shouldFitAfter: boolean): void {
    const vpRect = this.viewportEl.getBoundingClientRect()
    const focalBefore = this.gridEl.querySelector<HTMLElement>(".kt-focal")
    const beforeCenter = focalBefore
      ? {
          x: focalBefore.getBoundingClientRect().left + focalBefore.getBoundingClientRect().width / 2 - vpRect.left,
          y: focalBefore.getBoundingClientRect().top + focalBefore.getBoundingClientRect().height / 2 - vpRect.top,
        }
      : null

    const prevDepth = this.depth
    this.depth = nextDepth
    this.updateDepthPill()
    this.render(false, true, prevDepth)

    if (shouldFitAfter) {
      this.scheduleEdgesAndFit(true, true)
      return
    }

    if (this.edgeRaf !== null) cancelAnimationFrame(this.edgeRaf)
    this.edgeRaf = requestAnimationFrame(() => {
      this.edgeRaf = null
      this.drawEdges(true)
      const focalAfter = this.gridEl.querySelector<HTMLElement>(".kt-focal")
      if (beforeCenter && focalAfter) {
        const afterRect = focalAfter.getBoundingClientRect()
        const afterX = afterRect.left + afterRect.width / 2 - vpRect.left
        const afterY = afterRect.top + afterRect.height / 2 - vpRect.top
        this.tx += beforeCenter.x - afterX
        this.ty += beforeCenter.y - afterY
        this.applyTransform(false)
      }
    })
  }

  private toggleNodeExpand(nodeId: string): void {
    if (this.expandedNodeIds.has(nodeId)) {
      this.expandedNodeIds.delete(nodeId)
    } else {
      this.expandedNodeIds.add(nodeId)
    }
    this.render(true, false)
  }

  private canExpandItem(item: TreeLaneItem): boolean {
    if (this.mode === "sidebar") return false
    if (item.kind === "folder" && item.targetSlug) {
      const f = this.graph.folders[item.targetSlug]
      return Boolean(f && (f.childFolders.length > 0 || f.noteSlugs.length > 0))
    }
    if (item.kind === "note" && item.targetSlug) {
      const n = this.graph.notes[item.targetSlug]
      if (!n) return false
      return (
        (n.connections?.length ?? 0) > 0 ||
        n.outgoingLinks.length > 0 ||
        n.unresolvedLinks.length > 0
      )
    }
    if (item.kind === "stub" && item.stubId) {
      const st = this.graph.stubs[item.stubId]
      return Boolean(st && st.referencedBy.length > 1)
    }
    return false
  }

  private makeZoomBtn(label: string, aria: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "kt-zoom-btn"
    btn.textContent = label
    btn.setAttribute("aria-label", aria)
    btn.title = aria
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      onClick()
    })
    return btn
  }

  private zoomBy(factor: number): void {
    const vpW = this.viewportEl.clientWidth
    const vpH = this.viewportEl.clientHeight
    const cx = vpW / 2
    const cy = vpH / 2
    const prevScale = this.scale
    const nextScale = Math.max(0.24, Math.min(1.65, this.scale * factor))
    const ratio = nextScale / this.scale
    this.tx = cx - (cx - this.tx) * ratio
    this.ty = cy - (cy - this.ty) * ratio
    this.scale = nextScale
    this.applyTransform(true)
    this.checkSemanticZoomDepth(prevScale)
  }

  private applyTransform(animate: boolean): void {
    this.stageEl.classList.toggle("is-animating", animate)
    this.stageEl.style.transform = `translate3d(${Math.round(this.tx)}px, ${Math.round(this.ty)}px, 0) scale(${this.scale.toFixed(4)})`
  }

  private bindPanZoom(): void {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      const target = e.target as HTMLElement | null
      if (target?.closest("button, a, .kt-node, .kt-expand-btn, .kt-crumb-btn")) return
      this.isDragging = true
      this.dragStartX = e.clientX
      this.dragStartY = e.clientY
      this.dragOrigTx = this.tx
      this.dragOrigTy = this.ty
      this.viewportEl.classList.add("is-dragging")
      this.viewportEl.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!this.isDragging) return
      this.tx = this.dragOrigTx + (e.clientX - this.dragStartX)
      this.ty = this.dragOrigTy + (e.clientY - this.dragStartY)
      this.applyTransform(false)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!this.isDragging) return
      this.isDragging = false
      this.viewportEl.classList.remove("is-dragging")
      if (this.viewportEl.hasPointerCapture?.(e.pointerId)) {
        this.viewportEl.releasePointerCapture(e.pointerId)
      }
    }

    const onWheel = (e: WheelEvent) => {
      if (this.mode === "sidebar" && !e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const rect = this.viewportEl.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const delta = -e.deltaY * 0.00145
      const prevScale = this.scale
      const nextScale = Math.max(0.24, Math.min(1.65, this.scale * (1 + delta)))
      const ratio = nextScale / this.scale
      this.tx = mx - (mx - this.tx) * ratio
      this.ty = my - (my - this.ty) * ratio
      this.scale = nextScale
      this.applyTransform(false)
      this.checkSemanticZoomDepth(prevScale)
    }

    this.viewportEl.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    this.viewportEl.addEventListener("wheel", onWheel, { passive: false })

    this.cleanups.push(() => {
      this.viewportEl.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      this.viewportEl.removeEventListener("wheel", onWheel)
    })
  }

  private getMaxPerLane(isSubjectLane = false): number {
    if (this.mode === "sidebar") return 3
    if (this.mode === "search") return isSubjectLane ? 3 : 4
    return isSubjectLane ? 5 : 6
  }

  private sortItemsBySubject(items: TreeLaneItem[]): TreeLaneItem[] {
    return items
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const aIsStub = a.item.kind === "stub" ? 1 : 0
        const bIsStub = b.item.kind === "stub" ? 1 : 0
        if (aIsStub !== bIsStub) return aIsStub - bIsStub
        const subjCmp = compareSubjects(a.item.subject, b.item.subject)
        if (subjCmp !== 0) return subjCmp
        return a.idx - b.idx
      })
      .map((entry) => entry.item)
  }

  private groupNotesBySubject(
    notes: KGNote[],
    makeItem: (note: KGNote, subject: NoteSubject) => TreeLaneItem,
    keyPrefix: string,
  ): TreeLane[] {
    const buckets = new Map<NoteSubject, TreeLaneItem[]>()
    for (const note of notes) {
      const subject = getNoteSubject(note)
      const list = buckets.get(subject)
      const item = makeItem(note, subject)
      if (list) list.push(item)
      else buckets.set(subject, [item])
    }
    return Array.from(buckets.entries())
      .sort((a, b) => compareSubjects(a[0], b[0]))
      .map(([subject, items]) => {
        const meta = getSubjectMeta(subject)
        return {
          key: `${keyPrefix}:${subject}`,
          label: items.length > 1 ? `${meta.label} · ${items.length}` : meta.label,
          tone: "link" as const,
          subject,
          items,
        }
      })
  }

  private countFolderNotes(folderSlug: string): number {
    const folder = this.graph.folders[folderSlug]
    if (!folder) return 0
    let count = folder.noteSlugs.length
    for (const child of folder.childFolders) {
      count += this.countFolderNotes(child)
    }
    return count
  }

  private buildTreeColumns(): {
    upstreamLanes: TreeLane[]
    lineageChain: KGFolder[]
    downstreamLanes: TreeLane[]
    farUpstreamLanes: TreeLane[]
    level2Downstream: TreeLane[]
    level3Downstream: TreeLane[]
  } {
    const upstreamLanes: TreeLane[] = []
    let lineageChain: KGFolder[] = []
    const downstreamLanes: TreeLane[] = []
    const farUpstreamLanes: TreeLane[] = []
    const level2Downstream: TreeLane[] = []
    const level3Downstream: TreeLane[] = []

    const visitedIds = new Set<string>()
    const markVisited = (kind: "note" | "folder" | "stub", key: string) => {
      visitedIds.add(`${kind}:${key}`)
    }
    const isVisited = (kind: "note" | "folder" | "stub", key: string) =>
      visitedIds.has(`${kind}:${key}`)

    if (this.focus.kind === "note") {
      markVisited("note", this.focus.slug)
      const note = this.graph.notes[this.focus.slug]
      if (!note) {
        return {
          upstreamLanes,
          lineageChain,
          downstreamLanes,
          farUpstreamLanes,
          level2Downstream,
          level3Downstream,
        }
      }

      lineageChain = note.folderSlugs
        .map((s) => this.graph.folders[s])
        .filter((f): f is KGFolder => Boolean(f))
      for (const f of lineageChain) markVisited("folder", f.slug)

      const outgoingSet = new Set(note.outgoingLinks)
      const backlinkSet = new Set(note.backlinks)
      const connections = note.connections ?? []
      const shownSlugs = new Set<string>()
      const shownStubs = new Set<string>()

      const makeCuratedItem = (
        conn: (typeof connections)[number],
        idPrefix: string,
      ): TreeLaneItem | null => {
        if (conn.targetSlug && this.graph.notes[conn.targetSlug]) {
          const target = this.graph.notes[conn.targetSlug]
          if (shownSlugs.has(target.slug)) return null
          shownSlugs.add(target.slug)
          markVisited("note", target.slug)
          return {
            id: `${idPrefix}:${target.slug}`,
            kind: "note",
            title: target.title,
            subtitle: conn.why || target.folderPath[target.folderPath.length - 1] || "Note",
            targetSlug: target.slug,
            edgeKind: conn.role,
            subject: getNoteSubject(target),
            isMutual: backlinkSet.has(target.slug) && conn.role !== "prerequisite",
          }
        }
        if (conn.stubId && this.filters.unavailable) {
          const stub = this.graph.stubs[conn.stubId]
          if (!stub || shownStubs.has(stub.id)) return null
          shownStubs.add(stub.id)
          markVisited("stub", stub.id)
          return {
            id: `${idPrefix}-stub:${stub.id}`,
            kind: "stub",
            title: stub.title,
            subtitle:
              conn.why ||
              (stub.referencedBy.length > 1
                ? `Planned · ${pluralNotes(stub.referencedBy.length)} mention`
                : "Planned First Aid topic"),
            stubId: stub.id,
            edgeKind: conn.role,
            badge: "Planned",
          }
        }
        return null
      }

      // 1. SIDEBAR MINI-TREE: ultra-minimal — top curated/direct live connections only
      if (this.mode === "sidebar") {
        const quickItems: TreeLaneItem[] = []
        for (const conn of connections) {
          if (quickItems.length >= 4) break
          if (!conn.targetSlug || !this.graph.notes[conn.targetSlug]) continue
          const item = makeCuratedItem(conn, "sb-c")
          if (item) {
            item.badge = ROLE_LABELS[conn.role].badge
            quickItems.push(item)
          }
        }
        for (const slug of note.outgoingLinks) {
          if (quickItems.length >= 4) break
          if (shownSlugs.has(slug)) continue
          const target = this.graph.notes[slug]
          if (!target) continue
          shownSlugs.add(slug)
          markVisited("note", slug)
          quickItems.push({
            id: `sb-out:${slug}`,
            kind: "note",
            title: target.title,
            subtitle: target.folderPath[target.folderPath.length - 1] ?? "Linked note",
            targetSlug: slug,
            edgeKind: "link",
            subject: getNoteSubject(target),
            isMutual: backlinkSet.has(slug),
          })
        }
        // Fallback to backlinks or related only if note has very few outgoing connections
        if (quickItems.length < 3) {
          for (const slug of note.backlinks) {
            if (quickItems.length >= 4) break
            if (shownSlugs.has(slug)) continue
            const target = this.graph.notes[slug]
            if (!target) continue
            shownSlugs.add(slug)
            markVisited("note", slug)
            quickItems.push({
              id: `sb-back:${slug}`,
              kind: "note",
              title: target.title,
              subtitle: target.folderPath[target.folderPath.length - 1] ?? "Links here",
              targetSlug: slug,
              edgeKind: "backlink",
              subject: getNoteSubject(target),
            })
          }
        }
        if (quickItems.length === 0) {
          for (const rel of note.related.slice(0, 3)) {
            if (shownSlugs.has(rel.slug)) continue
            const target = this.graph.notes[rel.slug]
            if (!target) continue
            shownSlugs.add(rel.slug)
            markVisited("note", rel.slug)
            quickItems.push({
              id: `sb-rel:${rel.slug}`,
              kind: "note",
              title: target.title,
              subtitle: rel.reasons[0]?.label ?? "Related",
              targetSlug: rel.slug,
              edgeKind: "related",
              subject: getNoteSubject(target),
            })
          }
        }
        if (quickItems.length > 0) {
          downstreamLanes.push({
            key: "sidebar-connections",
            label: "Connections",
            tone: "link",
            items: this.sortItemsBySubject(quickItems),
          })
        }
      } else {
        // 2. FULLSCREEN & SEARCH TREE: Role-grouped right lanes + clean upstream left column

        // A. Curated Prerequisites -> Left Column (Upstream Foundations)
        if (this.filters.links) {
          const prereqConns = connections.filter((c) => c.role === "prerequisite")
          const livePrereqs: TreeLaneItem[] = []
          const plannedPrereqs: TreeLaneItem[] = []
          for (const c of prereqConns) {
            const item = makeCuratedItem(c, "pre")
            if (!item) continue
            if (item.kind === "stub") plannedPrereqs.push(item)
            else livePrereqs.push(item)
          }
          const allPrereqs = [...this.sortItemsBySubject(livePrereqs), ...plannedPrereqs]
          if (allPrereqs.length > 0) {
            upstreamLanes.push({
              key: "role-prerequisite",
              label: ROLE_LABELS.prerequisite.lane,
              tone: "prerequisite",
              items: allPrereqs,
            })
          }
        }

        // B. Curated Study Role Lanes -> Right Column (published sorted by canonical subject order above planned!)
        if (this.filters.links) {
          for (const role of RIGHT_ROLE_ORDER) {
            const roleConns = connections.filter((c) => c.role === role)
            if (roleConns.length === 0) continue
            const liveItems: TreeLaneItem[] = []
            const plannedItems: TreeLaneItem[] = []
            for (const c of roleConns) {
              const item = makeCuratedItem(c, `role-${role}`)
              if (!item) continue
              if (item.kind === "stub") plannedItems.push(item)
              else liveItems.push(item)
            }
            const combined = [...this.sortItemsBySubject(liveItems), ...plannedItems]
            if (combined.length > 0) {
              downstreamLanes.push({
                key: `role-${role}`,
                label: ROLE_LABELS[role].lane,
                tone: role,
                items: combined,
              })
            }
          }
        }

        // C. Remaining Direct Inline Links -> Right Column (deduplicated; sorted by subject; mutual links marked ↔)
        if (this.filters.links && note.outgoingLinks.length > 0) {
          const directItems: TreeLaneItem[] = this.sortItemsBySubject(
            note.outgoingLinks
              .filter((slug) => !shownSlugs.has(slug))
              .map((slug) => this.graph.notes[slug])
              .filter((n): n is KGNote => Boolean(n))
              .map((n) => {
                shownSlugs.add(n.slug)
                markVisited("note", n.slug)
                return {
                  id: `out:${n.slug}`,
                  kind: "note" as const,
                  title: n.title,
                  subtitle: n.folderPath[n.folderPath.length - 1] ?? "Linked note",
                  targetSlug: n.slug,
                  edgeKind: "link" as const,
                  subject: getNoteSubject(n),
                  isMutual: backlinkSet.has(n.slug),
                }
              }),
          )
          if (directItems.length > 0) {
            downstreamLanes.push({
              key: "links",
              label: connections.length > 0 ? "Other Direct Links" : "Direct Links",
              tone: "link",
              items: directItems,
            })
          }
        }

        // D. Strictly One-Way Incoming References -> Left Column (Zero Duplication + Subject-Sorted + Hub Scaling!)
        if (this.filters.links && note.backlinks.length > 0) {
          const oneWayIncoming = note.backlinks
            .filter((slug) => !outgoingSet.has(slug) && !shownSlugs.has(slug))
            .map((slug) => this.graph.notes[slug])
            .filter((n): n is KGNote => Boolean(n))
            // Order cleanly by canonical subject order, then curated mentions, then title
            .sort((a, b) => {
              const subjCmp = compareSubjects(getNoteSubject(a), getNoteSubject(b))
              if (subjCmp !== 0) return subjCmp
              const aCurated = (a.connections ?? []).some((c) => c.targetSlug === note.slug) ? 1 : 0
              const bCurated = (b.connections ?? []).some((c) => c.targetSlug === note.slug) ? 1 : 0
              if (aCurated !== bCurated) return bCurated - aCurated
              return a.title.localeCompare(b.title)
            })

          if (oneWayIncoming.length > 0) {
            const backItems: TreeLaneItem[] = oneWayIncoming.map((n) => {
              shownSlugs.add(n.slug)
              markVisited("note", n.slug)
              const curatedFrom = (n.connections ?? []).find((c) => c.targetSlug === note.slug)
              return {
                id: `back:${n.slug}`,
                kind: "note",
                title: n.title,
                subtitle: curatedFrom?.why || n.folderPath[n.folderPath.length - 1] || "References this",
                targetSlug: n.slug,
                edgeKind: "backlink",
                subject: getNoteSubject(n),
              }
            })

            const cap = this.getMaxPerLane()
            let branchOverflow: TreeLane["branchOverflow"]
            if (backItems.length > cap) {
              const counts = new Map<string, { folderName: string; count: number }>()
              for (const n of oneWayIncoming.slice(cap)) {
                const fSlug = n.parentFolder || n.folderSlugs[0]
                if (!fSlug || !this.graph.folders[fSlug]) continue
                const prev = counts.get(fSlug)
                if (prev) prev.count++
                else counts.set(fSlug, { folderName: this.graph.folders[fSlug].name, count: 1 })
              }
              branchOverflow = Array.from(counts.entries())
                .map(([folderSlug, info]) => ({ folderSlug, ...info }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 4)
            }

            upstreamLanes.push({
              key: "backlinks",
              label:
                backItems.length > cap ? `Mentioned In · ${backItems.length}` : "Mentioned In",
              tone: "backlink",
              items: backItems,
              branchOverflow,
            })
          }
        }

        // E. Cleaned-Up Related to Understand (only high-signal inferred notes, sorted by canonical subject order)
        if (this.filters.related) {
          const relatedItems: TreeLaneItem[] = this.sortItemsBySubject(
            note.related
              .filter((r) => !shownSlugs.has(r.slug))
              .slice(0, 6)
              .map((r) => {
                const target = this.graph.notes[r.slug]
                if (!target) return null
                shownSlugs.add(r.slug)
                markVisited("note", target.slug)
                return {
                  id: `rel:${r.slug}`,
                  kind: "note" as const,
                  title: target.title,
                  subtitle: r.reasons[0]?.label ?? "Related concept",
                  targetSlug: r.slug,
                  edgeKind: "related" as const,
                  subject: getNoteSubject(target),
                }
              })
              .filter((x): x is NonNullable<typeof x> => x !== null),
          )

          if (relatedItems.length > 0) {
            downstreamLanes.push({
              key: "related",
              label: "Related to Understand",
              tone: "related",
              items: relatedItems,
            })
          }
        }

        // F. Remaining Uncategorized Planned Notes (inline wikilinks not yet published or in connections:)
        if (this.filters.unavailable && note.unresolvedLinks.length > 0) {
          const stubItems: TreeLaneItem[] = note.unresolvedLinks
            .filter((id) => !shownStubs.has(id))
            .map((id) => this.graph.stubs[id])
            .filter((s): s is KGStub => Boolean(s))
            .map((s) => {
              shownStubs.add(s.id)
              markVisited("stub", s.id)
              return {
                id: `stub:${s.id}`,
                kind: "stub",
                title: s.title,
                subtitle:
                  s.referencedBy.length > 1
                    ? `${pluralNotes(s.referencedBy.length)} mention this topic`
                    : "Planned First Aid topic",
                stubId: s.id,
                edgeKind: "unavailable",
                badge: "Planned",
              }
            })
          if (stubItems.length > 0) {
            downstreamLanes.push({
              key: "unavailable",
              label: "Planned Notes",
              tone: "unavailable",
              items: stubItems,
            })
          }
        }
      }
    } else if (this.focus.kind === "folder") {
      markVisited("folder", this.focus.slug)
      const folder = this.graph.folders[this.focus.slug]
      if (!folder) {
        return {
          upstreamLanes,
          lineageChain,
          downstreamLanes,
          farUpstreamLanes,
          level2Downstream,
          level3Downstream,
        }
      }

      lineageChain = folder.ancestors
        .map((s) => this.graph.folders[s])
        .filter((f): f is KGFolder => Boolean(f))
      for (const f of lineageChain) markVisited("folder", f.slug)

      if (folder.childFolders.length > 0) {
        const subItems: TreeLaneItem[] = folder.childFolders
          .map((s) => this.graph.folders[s])
          .filter((f): f is KGFolder => Boolean(f))
          .map((f) => {
            markVisited("folder", f.slug)
            return {
              id: `sub:${f.slug}`,
              kind: "folder",
              title: f.name,
              subtitle: pluralNotes(this.countFolderNotes(f.slug)),
              targetSlug: f.slug,
              edgeKind: "branch",
            }
          })
        downstreamLanes.push({ key: "subfolders", label: "Sub-branches", tone: "branch", items: subItems })
      }

      if (folder.noteSlugs.length > 0) {
        const folderNotes = folder.noteSlugs
          .map((s) => this.graph.notes[s])
          .filter((n): n is KGNote => Boolean(n))
        const distinctSubjects = new Set(folderNotes.map((n) => getNoteSubject(n)))

        const makeFolderNoteItem = (n: KGNote, subject: NoteSubject): TreeLaneItem => {
          markVisited("note", n.slug)
          const totalLinks = new Set([...n.outgoingLinks, ...n.backlinks]).size
          return {
            id: `fn:${n.slug}`,
            kind: "note",
            title: n.title,
            subtitle: n.aliases[0]
              ? `aka ${n.aliases[0]}`
              : `${totalLinks} ${totalLinks === 1 ? "connection" : "connections"}`,
            targetSlug: n.slug,
            edgeKind: "link",
            subject,
          }
        }

        if (distinctSubjects.size >= 2) {
          downstreamLanes.push(...this.groupNotesBySubject(folderNotes, makeFolderNoteItem, "fsubj"))
        } else {
          const onlySubject = distinctSubjects.values().next().value as NoteSubject | undefined
          const noteItems = folderNotes.map((n) => makeFolderNoteItem(n, onlySubject ?? getNoteSubject(n)))
          downstreamLanes.push({
            key: "notes",
            label: `Notes in Branch · ${noteItems.length}`,
            tone: "link",
            subject: onlySubject,
            items: noteItems,
          })
        }
      }
    } else if (this.focus.kind === "stub") {
      markVisited("stub", this.focus.id)
      const stub = this.graph.stubs[this.focus.id]
      if (!stub) {
        return {
          upstreamLanes,
          lineageChain,
          downstreamLanes,
          farUpstreamLanes,
          level2Downstream,
          level3Downstream,
        }
      }

      const refItems: TreeLaneItem[] = this.sortItemsBySubject(
        stub.referencedBy
          .map((s) => this.graph.notes[s])
          .filter((n): n is KGNote => Boolean(n))
          .map((n) => {
            markVisited("note", n.slug)
            const curated = (n.connections ?? []).find((c) => c.stubId === stub.id)
            return {
              id: `ref:${n.slug}`,
              kind: "note" as const,
              title: n.title,
              subtitle: curated?.why || n.folderPath[n.folderPath.length - 1] || "References this",
              targetSlug: n.slug,
              edgeKind: curated ? curated.role : ("backlink" as const),
              subject: getNoteSubject(n),
            }
          }),
      )
      if (refItems.length > 0) {
        upstreamLanes.push({ key: "referenced-by", label: "Mentioned In", tone: "backlink", items: refItems })
      }

      const refSet = new Set(stub.referencedBy)
      const bridgeItems: TreeLaneItem[] = []
      const seen = new Set<string>()
      for (const refSlug of stub.referencedBy) {
        const refNote = this.graph.notes[refSlug]
        if (!refNote) continue
        for (const rel of refNote.related) {
          if (refSet.has(rel.slug) || seen.has(rel.slug)) continue
          const target = this.graph.notes[rel.slug]
          if (!target) continue
          seen.add(rel.slug)
          markVisited("note", target.slug)
          bridgeItems.push({
            id: `srel:${target.slug}`,
            kind: "note",
            title: target.title,
            subtitle: `Via ${refNote.title}`,
            targetSlug: target.slug,
            edgeKind: "related",
            subject: getNoteSubject(target),
          })
        }
      }
      if (bridgeItems.length > 0) {
        downstreamLanes.push({
          key: "related",
          label: "Related Published Notes",
          tone: "related",
          items: this.sortItemsBySubject(bridgeItems.slice(0, 6)),
        })
      }
    } else if (this.focus.kind === "query") {
      const branchCounts = new Map<string, number>()
      for (const slug of this.focus.directSlugs) {
        const note = this.graph.notes[slug]
        if (!note) continue
        const topBranch = note.parentFolder || note.folderSlugs[0]
        if (topBranch) branchCounts.set(topBranch, (branchCounts.get(topBranch) ?? 0) + 1)
      }
      const branchItems: TreeLaneItem[] = Array.from(branchCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([fSlug, count]) => {
          const f = this.graph.folders[fSlug]
          if (!f) return null
          markVisited("folder", f.slug)
          return {
            id: `qb:${fSlug}`,
            kind: "folder" as const,
            title: f.name,
            subtitle: `${count} matching ${count === 1 ? "note" : "notes"}`,
            targetSlug: fSlug,
            edgeKind: "lineage" as const,
          }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x))

      if (branchItems.length > 0) {
        upstreamLanes.push({
          key: "query-branches",
          label: "From Branches",
          tone: "lineage",
          items: branchItems,
        })
      }

      const directNotes = this.focus.directSlugs
        .map((s) => this.graph.notes[s])
        .filter((n): n is KGNote => Boolean(n))

      if (directNotes.length > 0) {
        const subjectLanes = this.groupNotesBySubject(
          directNotes,
          (n, subject) => {
            markVisited("note", n.slug)
            return {
              id: `qd:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: n.folderPath[n.folderPath.length - 1] ?? "Match",
              targetSlug: n.slug,
              edgeKind: "link",
              subject,
            }
          },
          "qsubj",
        )
        downstreamLanes.push(...subjectLanes)
      }

      if (this.filters.related && this.focus.relatedItems.length > 0) {
        const relItems: TreeLaneItem[] = this.sortItemsBySubject(
          this.focus.relatedItems
            .map((item) => {
              const target = this.graph.notes[item.slug]
              if (!target) return null
              markVisited("note", target.slug)
              return {
                id: `qr:${target.slug}`,
                kind: "note" as const,
                title: target.title,
                subtitle: item.reasons[0]?.label ?? "Helpful context",
                targetSlug: target.slug,
                edgeKind: "related" as const,
                subject: getNoteSubject(target),
              }
            })
            .filter((x): x is NonNullable<typeof x> => x !== null),
        )
        if (relItems.length > 0) {
          downstreamLanes.push({
            key: "related",
            label: "Related to Understand",
            tone: "related",
            items: relItems,
          })
        }
      }
    } else if (this.focus.kind === "vault") {
      const topItems: TreeLaneItem[] = this.graph.topFolders
        .map((s) => this.graph.folders[s])
        .filter((f): f is KGFolder => Boolean(f))
        .map((f) => {
          markVisited("folder", f.slug)
          return {
            id: `top:${f.slug}`,
            kind: "folder",
            title: f.name,
            subtitle: pluralNotes(this.countFolderNotes(f.slug)),
            targetSlug: f.slug,
            edgeKind: "branch",
          }
        })
      if (topItems.length > 0) {
        downstreamLanes.push({ key: "branches", label: "Study Branches", tone: "branch", items: topItems })
      }
    }

    // ------------------------------------------------------------------------
    // Per-Node Inline Expansion (+) & Semantic Zoom Depth 2 / 3
    // ------------------------------------------------------------------------
    const expandChildrenOf = (
      parents: TreeLaneItem[],
      levelTag: string,
      maxPerParent: number,
      maxTotal: number,
    ): TreeLaneItem[] => {
      const expanded: TreeLaneItem[] = []
      for (const p of parents) {
        if (expanded.length >= maxTotal) break
        let added = 0
        if (p.kind === "folder" && p.targetSlug) {
          const folder = this.graph.folders[p.targetSlug]
          if (!folder) continue
          for (const subSlug of folder.childFolders) {
            if (added >= maxPerParent || expanded.length >= maxTotal) break
            if (isVisited("folder", subSlug)) continue
            const sub = this.graph.folders[subSlug]
            if (!sub) continue
            markVisited("folder", sub.slug)
            expanded.push({
              id: `${levelTag}-f:${sub.slug}`,
              kind: "folder",
              title: sub.name,
              subtitle: `${folder.name} · ${pluralNotes(this.countFolderNotes(sub.slug))}`,
              targetSlug: sub.slug,
              edgeKind: "branch",
              connectNodeId: p.id,
            })
            added++
          }
          for (const noteSlug of folder.noteSlugs) {
            if (added >= maxPerParent || expanded.length >= maxTotal) break
            if (isVisited("note", noteSlug)) continue
            const n = this.graph.notes[noteSlug]
            if (!n) continue
            markVisited("note", n.slug)
            expanded.push({
              id: `${levelTag}-n:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: `In ${folder.name}`,
              targetSlug: n.slug,
              edgeKind: "link",
              subject: getNoteSubject(n),
              connectNodeId: p.id,
            })
            added++
          }
        } else if (p.kind === "note" && p.targetSlug) {
          const n = this.graph.notes[p.targetSlug]
          if (!n) continue
          // Prefer curated connections first for clean clinical chains!
          if (this.filters.links) {
            for (const c of n.connections ?? []) {
              if (added >= maxPerParent || expanded.length >= maxTotal) break
              if (c.targetSlug && !isVisited("note", c.targetSlug)) {
                const tn = this.graph.notes[c.targetSlug]
                if (!tn) continue
                markVisited("note", tn.slug)
                expanded.push({
                  id: `${levelTag}-c:${tn.slug}`,
                  kind: "note",
                  title: tn.title,
                  subtitle: c.why || `${ROLE_LABELS[c.role].badge} · ${n.title}`,
                  targetSlug: tn.slug,
                  edgeKind: c.role,
                  subject: getNoteSubject(tn),
                  connectNodeId: p.id,
                })
                added++
              } else if (c.stubId && this.filters.unavailable && !isVisited("stub", c.stubId)) {
                const st = this.graph.stubs[c.stubId]
                if (!st) continue
                markVisited("stub", st.id)
                expanded.push({
                  id: `${levelTag}-cs:${st.id}`,
                  kind: "stub",
                  title: st.title,
                  subtitle: c.why || "Planned First Aid topic",
                  stubId: st.id,
                  edgeKind: c.role,
                  badge: "Planned",
                  connectNodeId: p.id,
                })
                added++
              }
            }
            for (const outSlug of n.outgoingLinks) {
              if (added >= maxPerParent || expanded.length >= maxTotal) break
              if (isVisited("note", outSlug)) continue
              const tn = this.graph.notes[outSlug]
              if (!tn) continue
              markVisited("note", tn.slug)
              expanded.push({
                id: `${levelTag}-o:${tn.slug}`,
                kind: "note",
                title: tn.title,
                subtitle: `Linked from ${n.title}`,
                targetSlug: tn.slug,
                edgeKind: "link",
                subject: getNoteSubject(tn),
                connectNodeId: p.id,
              })
              added++
            }
          }
          if (this.filters.related) {
            for (const rel of n.related) {
              if (added >= maxPerParent || expanded.length >= maxTotal) break
              if (isVisited("note", rel.slug)) continue
              const tn = this.graph.notes[rel.slug]
              if (!tn) continue
              markVisited("note", tn.slug)
              expanded.push({
                id: `${levelTag}-r:${tn.slug}`,
                kind: "note",
                title: tn.title,
                subtitle: rel.reasons[0]?.label ?? `Related to ${n.title}`,
                targetSlug: tn.slug,
                edgeKind: "related",
                subject: getNoteSubject(tn),
                connectNodeId: p.id,
              })
              added++
            }
          }
          if (this.filters.unavailable) {
            for (const stubId of n.unresolvedLinks) {
              if (added >= maxPerParent || expanded.length >= maxTotal) break
              if (isVisited("stub", stubId)) continue
              const st = this.graph.stubs[stubId]
              if (!st) continue
              markVisited("stub", st.id)
              expanded.push({
                id: `${levelTag}-s:${st.id}`,
                kind: "stub",
                title: st.title,
                subtitle: "Planned First Aid topic",
                stubId: st.id,
                edgeKind: "unavailable",
                badge: "Planned",
                connectNodeId: p.id,
              })
              added++
            }
          }
        } else if (p.kind === "stub" && p.stubId) {
          const st = this.graph.stubs[p.stubId]
          if (!st) continue
          for (const refSlug of st.referencedBy) {
            if (added >= maxPerParent || expanded.length >= maxTotal) break
            if (isVisited("note", refSlug)) continue
            const rn = this.graph.notes[refSlug]
            if (!rn) continue
            markVisited("note", rn.slug)
            expanded.push({
              id: `${levelTag}-sr:${rn.slug}`,
              kind: "note",
              title: rn.title,
              subtitle: `Also mentions ${st.title}`,
              targetSlug: rn.slug,
              edgeKind: "related",
              subject: getNoteSubject(rn),
              connectNodeId: p.id,
            })
            added++
          }
        }
      }
      return expanded
    }

    if (this.mode !== "sidebar") {
      const visibleL1Right: TreeLaneItem[] = downstreamLanes.flatMap((lane) => {
        const cap = this.getMaxPerLane(Boolean(lane.subject))
        return this.expandedLanes.has(lane.key) ? lane.items : lane.items.slice(0, cap)
      })

      // 1. Individually expanded nodes (via + button) get dedicated parent-labeled lanes!
      const manuallyExpanded = visibleL1Right.filter((item) => this.expandedNodeIds.has(item.id))
      for (const parent of manuallyExpanded) {
        const children = expandChildrenOf([parent], `exp-${parent.id}`, 5, 6)
        if (children.length > 0) {
          level2Downstream.push({
            key: `expanded:${parent.id}`,
            label: `From ${parent.title}`,
            tone: parent.edgeKind,
            items: children,
          })
        }
      }

      // 2. Semantic Zoom Depth >= 2
      if (this.depth >= 2) {
        const up2ndHopNotes: TreeLaneItem[] = []
        for (const lane of upstreamLanes) {
          for (const item of lane.items.slice(0, 4)) {
            if (item.kind === "note" && item.targetSlug) {
              const n = this.graph.notes[item.targetSlug]
              if (!n) continue
              for (const bSlug of n.backlinks.slice(0, 2)) {
                if (isVisited("note", bSlug)) continue
                const bn = this.graph.notes[bSlug]
                if (!bn) continue
                markVisited("note", bn.slug)
                up2ndHopNotes.push({
                  id: `up2:${bn.slug}`,
                  kind: "note",
                  title: bn.title,
                  subtitle: `Links to ${n.title}`,
                  targetSlug: bn.slug,
                  edgeKind: "backlink",
                  subject: getNoteSubject(bn),
                  connectNodeId: item.id,
                })
              }
            }
          }
        }
        if (up2ndHopNotes.length > 0) {
          farUpstreamLanes.push({
            key: "far-up-notes",
            label: "Further Upstream",
            tone: "backlink",
            items: up2ndHopNotes.slice(0, 5),
          })
        }

        const remainingParents = visibleL1Right.filter((item) => !this.expandedNodeIds.has(item.id))
        const l2Items = expandChildrenOf(remainingParents, "l2", 3, 10)
        if (l2Items.length > 0) {
          level2Downstream.push({
            key: "l2-deeper",
            label: "Deeper Connections (2nd Hop)",
            tone: "branch",
            items: l2Items,
          })
        }

        if (this.depth >= 3) {
          const allL2Items = level2Downstream.flatMap((l) => l.items)
          const l3Items = expandChildrenOf(allL2Items, "l3", 2, 10)
          if (l3Items.length > 0) {
            level3Downstream.push({
              key: "l3-deepest",
              label: "Deep Subtree (3rd Hop)",
              tone: "related",
              items: l3Items,
            })
          }
        }
      }
    }

    return {
      upstreamLanes,
      lineageChain,
      downstreamLanes,
      farUpstreamLanes,
      level2Downstream,
      level3Downstream,
    }
  }

  private render(shouldFit = true, animate = true, prevDepth?: TreeDepth): void {
    const {
      upstreamLanes,
      lineageChain,
      downstreamLanes,
      farUpstreamLanes,
      level2Downstream,
      level3Downstream,
    } = this.buildTreeColumns()
    const hasLeft = upstreamLanes.length > 0

    this.gridEl.innerHTML = ""
    this.gridEl.classList.toggle("has-left", hasLeft)
    this.gridEl.dataset.depth = String(this.depth)

    let staggerIdx = 0
    const nextDelay = (baseMs: number, stepMs = 24) => {
      const d = baseMs + Math.min(staggerIdx, 12) * stepMs
      staggerIdx++
      return `${d}ms`
    }

    // Optional Far-Left Column (Depth >= 2: Further Upstream)
    if (farUpstreamLanes.length > 0) {
      const farLeftCol = document.createElement("div")
      farLeftCol.className = `kt-col kt-col-far-left${prevDepth && this.depth > prevDepth ? " kt-col-bloom" : ""}`
      for (const lane of farUpstreamLanes) {
        farLeftCol.appendChild(this.renderLane(lane, "far-left", () => nextDelay(65, 20), animate))
      }
      this.gridEl.appendChild(farLeftCol)
    }

    // Left Column (Prerequisites + Strictly One-Way Mentioned In)
    if (hasLeft) {
      const leftCol = document.createElement("div")
      leftCol.className = "kt-col kt-col-left"
      for (const lane of upstreamLanes) {
        leftCol.appendChild(this.renderLane(lane, "left", () => nextDelay(40, 22), animate && !prevDepth))
      }
      this.gridEl.appendChild(leftCol)
    }

    // Center Column (Compact Clickable Breadcrumb Bar + Focal Card)
    const centerCol = document.createElement("div")
    centerCol.className = "kt-col kt-col-center"
    if (lineageChain.length > 0) {
      centerCol.appendChild(this.renderLineageBreadcrumb(lineageChain))
    }
    centerCol.appendChild(this.renderFocalCard(animate && !prevDepth))
    this.gridEl.appendChild(centerCol)

    // Right Column (Curated Role Lanes + Direct Links + Related + Planned)
    const rightCol = document.createElement("div")
    rightCol.className = "kt-col kt-col-right"
    if (downstreamLanes.length === 0) {
      const empty = document.createElement("div")
      empty.className = "kt-empty-downstream"
      const anyFilterOff =
        !this.filters.links || !this.filters.related || !this.filters.unavailable
      empty.textContent = anyFilterOff
        ? "No connections match the active filters"
        : "No linked or related notes yet"
      rightCol.appendChild(empty)
    } else {
      for (const lane of downstreamLanes) {
        rightCol.appendChild(this.renderLane(lane, "right", () => nextDelay(40, 24), animate && !prevDepth))
      }
    }
    this.gridEl.appendChild(rightCol)

    // Optional Level-2 / Expanded Nodes Column
    if (level2Downstream.length > 0) {
      const col2 = document.createElement("div")
      col2.className = `kt-col kt-col-far-right${prevDepth && prevDepth < 2 ? " kt-col-bloom" : ""}`
      for (const lane of level2Downstream) {
        col2.appendChild(
          this.renderLane(
            lane,
            "far-right",
            () => nextDelay(55, 20),
            animate && (!prevDepth || prevDepth < 2),
          ),
        )
      }
      this.gridEl.appendChild(col2)
    }

    // Optional Level-3 Downstream Column (Depth >= 3)
    if (level3Downstream.length > 0) {
      const col3 = document.createElement("div")
      col3.className = `kt-col kt-col-far-right kt-col-level3${prevDepth && prevDepth < 3 ? " kt-col-bloom" : ""}`
      for (const lane of level3Downstream) {
        col3.appendChild(
          this.renderLane(
            lane,
            "far-right",
            () => nextDelay(75, 20),
            animate && (!prevDepth || prevDepth < 3),
          ),
        )
      }
      this.gridEl.appendChild(col3)
    }

    this.renderSubjectBar([
      ...farUpstreamLanes,
      ...upstreamLanes,
      ...downstreamLanes,
      ...level2Downstream,
      ...level3Downstream,
    ])
    this.renderInspector()
    this.scheduleEdgesAndFit(shouldFit, animate)
  }

  private renderSubjectBar(lanes: TreeLane[]): void {
    if (!this.subjectBarEl) return

    const counts = new Map<NoteSubject, number>()
    const seenSlugs = new Set<string>()
    const addNoteSlug = (slug: string | undefined, fallbackSubject?: NoteSubject) => {
      if (!slug || seenSlugs.has(slug)) return
      const note = this.graph.notes[slug]
      const subj = note ? getNoteSubject(note) : fallbackSubject
      if (!subj) return
      seenSlugs.add(slug)
      counts.set(subj, (counts.get(subj) ?? 0) + 1)
    }

    if (this.focus.kind === "note") {
      addNoteSlug(this.focus.slug)
    }
    for (const lane of lanes) {
      for (const item of lane.items) {
        if (item.kind === "note") {
          addNoteSlug(item.targetSlug, item.subject)
        }
      }
    }

    const subjects = Array.from(counts.entries()).sort((a, b) => compareSubjects(a[0], b[0]))
    const showBar =
      subjects.length >= 2 || (this.focus.kind === "query" && subjects.length >= 1)

    if (!showBar) {
      this.activeSubjectFilter = null
      this.subjectBarEl.hidden = true
      this.subjectBarEl.innerHTML = ""
      return
    }

    if (this.activeSubjectFilter && !counts.has(this.activeSubjectFilter)) {
      this.activeSubjectFilter = null
    }

    this.subjectBarEl.hidden = false
    this.subjectBarEl.innerHTML = ""

    for (const [subj, count] of subjects) {
      const meta = getSubjectMeta(subj)
      const isSelected = this.activeSubjectFilter === subj
      const chip = document.createElement("button")
      chip.type = "button"
      chip.className = `kt-subject-chip${isSelected ? " is-active" : ""}`
      chip.dataset.subject = subj
      chip.setAttribute("aria-pressed", String(isSelected))
      chip.title = isSelected
        ? `Showing only ${meta.label} — click to show all subjects`
        : `Highlight ${meta.label} (${pluralNotes(count)})`
      chip.innerHTML = `<span class="kt-subj-dot"></span><span class="kt-subject-chip-label"></span><span class="kt-subject-chip-count">${count}</span>`
      chip.querySelector(".kt-subject-chip-label")!.textContent = meta.shortLabel
      chip.addEventListener("click", (e) => {
        e.stopPropagation()
        this.activeSubjectFilter = this.activeSubjectFilter === subj ? null : subj
        this.applySubjectHighlight()
      })
      this.subjectBarEl.appendChild(chip)
    }

    this.applySubjectHighlight()
  }

  private applySubjectHighlight(): void {
    const active = this.activeSubjectFilter
    if (this.subjectBarEl) {
      this.subjectBarEl.querySelectorAll<HTMLButtonElement>(".kt-subject-chip").forEach((chip) => {
        const match = Boolean(active && chip.dataset.subject === active)
        chip.classList.toggle("is-active", match)
        chip.classList.toggle("is-muted", Boolean(active && !match))
        chip.setAttribute("aria-pressed", String(match))
      })
    }

    const dimmedNodeIds = new Set<string>()
    this.gridEl.querySelectorAll<HTMLElement>(".kt-node").forEach((nodeEl) => {
      const nodeSubj = nodeEl.dataset.subject as NoteSubject | undefined
      const isNote = nodeEl.classList.contains("kt-node-note")
      const isDimmed = Boolean(active && isNote && nodeSubj !== active)
      const isFocused = Boolean(active && isNote && nodeSubj === active)
      nodeEl.classList.toggle("is-subject-dimmed", isDimmed)
      nodeEl.classList.toggle("is-subject-focused", isFocused)
      if (isDimmed && nodeEl.dataset.nodeId) {
        dimmedNodeIds.add(nodeEl.dataset.nodeId)
      }
    })

    this.gridEl.querySelectorAll<HTMLElement>(".kt-lane-subj").forEach((laneEl) => {
      const laneSubj = laneEl.dataset.subject as NoteSubject | undefined
      laneEl.classList.toggle("is-subject-dimmed", Boolean(active && laneSubj !== active))
    })

    this.svgEl.querySelectorAll<SVGPathElement>(".kt-edge").forEach((edge) => {
      const from = edge.dataset.from ?? ""
      const to = edge.dataset.to ?? ""
      const dimmed = Boolean(active && (dimmedNodeIds.has(from) || dimmedNodeIds.has(to)))
      edge.classList.toggle("is-subject-dimmed", dimmed)
    })
  }

  private renderLineageBreadcrumb(lineageChain: KGFolder[]): HTMLElement {
    const bar = document.createElement("nav")
    bar.className = "kt-lineage-bar"
    bar.setAttribute("aria-label", "Curriculum branch path")

    const visibleChain =
      this.mode === "sidebar" && lineageChain.length > 2
        ? lineageChain.slice(-2)
        : lineageChain

    visibleChain.forEach((folder, idx) => {
      const btn = document.createElement("button")
      btn.type = "button"
      btn.className = "kt-crumb-btn"
      btn.title = `Pivot to ${folder.name} (${pluralNotes(this.countFolderNotes(folder.slug))})`
      btn.innerHTML = `<span class="kt-crumb-icon">${ICONS.folder}</span><span class="kt-crumb-text"></span>`
      btn.querySelector(".kt-crumb-text")!.textContent = folder.name

      btn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.setFocus({ kind: "folder", slug: folder.slug }, true)
      })
      btn.addEventListener("dblclick", (e) => {
        e.stopPropagation()
        this.openTarget(folder.slug)
      })
      if (this.mode !== "sidebar") {
        btn.addEventListener("pointerenter", () => {
          this.setHoverPreview({
            kind: "folder",
            title: folder.name,
            badge: "Curriculum Branch",
            excerpt: `${pluralNotes(this.countFolderNotes(folder.slug))} published in ${folder.name}. Click to browse this branch.`,
            openSlug: folder.slug,
          })
        })
        btn.addEventListener("pointerleave", () => this.clearHoverPreviewDeferred())
      }

      bar.appendChild(btn)
      if (idx < visibleChain.length - 1) {
        const sep = document.createElement("span")
        sep.className = "kt-crumb-sep"
        sep.textContent = "›"
        sep.setAttribute("aria-hidden", "true")
        bar.appendChild(sep)
      }
    })

    return bar
  }

  private buildPreviewForItem(item: TreeLaneItem): HoverPreviewData | null {
    if (item.kind === "note" && item.targetSlug) {
      const n = this.graph.notes[item.targetSlug]
      if (!n) return null
      return {
        kind: "note",
        title: n.title,
        badge: n.folderPath[n.folderPath.length - 1] ?? "Note",
        subject: getNoteSubject(n),
        excerpt: n.excerpt || item.subtitle || "Click to focus this note in the tree.",
        headings: n.headings
          .filter((h) => h.depth === 2 && !/^sources$|^quick self-test$/i.test(h.text))
          .slice(0, 3)
          .map((h) => h.text),
        openSlug: n.slug,
      }
    }
    if (item.kind === "folder" && item.targetSlug) {
      const f = this.graph.folders[item.targetSlug]
      if (!f) return null
      return {
        kind: "folder",
        title: f.name,
        badge: "Curriculum Branch",
        excerpt: `${pluralNotes(this.countFolderNotes(f.slug))} published. Click to explore all topics in ${f.name}.`,
        openSlug: f.slug,
      }
    }
    if (item.kind === "stub" && item.stubId) {
      const st = this.graph.stubs[item.stubId]
      return {
        kind: "stub",
        title: st?.title ?? item.title,
        badge: "Planned First Aid Topic",
        excerpt:
          item.subtitle ||
          `Referenced by ${pluralNotes(st?.referencedBy.length ?? 1)} — will auto-link once published.`,
        stubTitle: st?.title ?? item.title,
      }
    }
    return null
  }

  private setHoverPreview(preview: HoverPreviewData | null): void {
    if (this.mode === "sidebar") return
    if (this.hoverResetTimer !== null) {
      window.clearTimeout(this.hoverResetTimer)
      this.hoverResetTimer = null
    }
    this.hoverPreview = preview
    this.renderInspector()
  }

  private clearHoverPreviewDeferred(): void {
    if (this.mode === "sidebar") return
    if (this.hoverResetTimer !== null) window.clearTimeout(this.hoverResetTimer)
    this.hoverResetTimer = window.setTimeout(() => {
      this.hoverResetTimer = null
      this.hoverPreview = null
      this.renderInspector()
    }, 120)
  }

  private bindNodeHover(el: HTMLElement, nodeId: string, item?: TreeLaneItem): void {
    el.addEventListener("pointerenter", () => {
      this.stageEl.classList.add("is-hovering-node")
      this.svgEl.querySelectorAll<SVGPathElement>(".kt-edge").forEach((edge) => {
        const match = edge.dataset.from === nodeId || edge.dataset.to === nodeId
        edge.classList.toggle("is-highlighted", match)
      })
      if (item && this.mode !== "sidebar") {
        this.setHoverPreview(this.buildPreviewForItem(item))
      }
    })
    el.addEventListener("pointerleave", () => {
      this.stageEl.classList.remove("is-hovering-node")
      this.svgEl.querySelectorAll<SVGPathElement>(".kt-edge.is-highlighted").forEach((edge) => {
        edge.classList.remove("is-highlighted")
      })
      if (item && this.mode !== "sidebar") {
        this.clearHoverPreviewDeferred()
      }
    })
  }

  private renderLane(
    lane: TreeLane,
    side: "far-left" | "left" | "right" | "far-right",
    getDelay: () => string,
    animate: boolean,
  ): HTMLElement {
    const laneEl = document.createElement("div")
    laneEl.className = `kt-lane kt-lane-${lane.tone}${lane.subject ? " kt-lane-subj" : ""}`
    if (lane.subject) laneEl.dataset.subject = lane.subject

    const header = document.createElement("div")
    header.className = "kt-lane-label"
    header.innerHTML = `<span class="kt-lane-dot"></span><span class="kt-lane-text"></span>`
    header.querySelector(".kt-lane-text")!.textContent = lane.label
    laneEl.appendChild(header)

    const listEl = document.createElement("div")
    listEl.className = "kt-lane-items"

    const cap =
      side === "far-left" || side === "far-right" ? 10 : this.getMaxPerLane(Boolean(lane.subject))
    const isExpanded = this.expandedLanes.has(lane.key)
    const visible = isExpanded ? lane.items : lane.items.slice(0, cap)
    const hiddenCount = lane.items.length - visible.length

    for (const item of visible) {
      const nodeEl = document.createElement("button")
      nodeEl.type = "button"
      const edgeClass =
        side === "left"
          ? "kt-edge-source-left"
          : side === "right"
            ? "kt-edge-target-right"
            : side === "far-left"
              ? "kt-edge-far-left"
              : "kt-edge-far-right"
      const animClass = animate
        ? side === "left" || side === "far-left"
          ? "kt-anim-in kt-anim-from-right"
          : "kt-anim-in kt-anim-from-left"
        : ""
      const isNodeExpanded = this.expandedNodeIds.has(item.id)
      const showInlineExpand = side === "right" && this.canExpandItem(item)
      const useSubjectAccent = Boolean(
        item.subject &&
          (lane.subject ||
            item.edgeKind === "link" ||
            item.edgeKind === "related" ||
            item.edgeKind === "backlink"),
      )

      nodeEl.className = [
        "kt-node",
        `kt-node-${item.kind}`,
        `kt-tone-${item.edgeKind}`,
        useSubjectAccent ? "kt-has-subj-accent" : "",
        edgeClass,
        animClass,
        isNodeExpanded ? "is-expanded-node" : "",
      ]
        .filter(Boolean)
        .join(" ")
      nodeEl.dataset.nodeId = item.id
      nodeEl.dataset.edgeKind = item.edgeKind
      if (item.subject) {
        nodeEl.dataset.subject = item.subject
        if (lane.subject || item.edgeKind === "link") {
          nodeEl.dataset.edgeSubject = item.subject
        }
      }
      if (item.kind === "stub") nodeEl.dataset.isStub = "true"
      if (item.connectNodeId) nodeEl.dataset.connectNodeId = item.connectNodeId
      if (animate) nodeEl.style.setProperty("--kt-delay", getDelay())

      const iconSvg =
        item.kind === "folder" ? ICONS.folder : item.kind === "stub" ? ICONS.planned : ICONS.note

      const metaPills: string[] = []
      if (item.kind === "note" && item.subject) {
        const sMeta = getSubjectMeta(item.subject)
        metaPills.push(
          `<span class="kt-subj-pill" data-subject="${item.subject}" title="Subject: ${sMeta.label}"><span class="kt-subj-dot"></span>${sMeta.shortLabel}</span>`,
        )
      }
      if (item.isMutual) {
        metaPills.push(`<span class="kt-mutual-pill" title="Mutual bidirectional link">↔</span>`)
      }
      if (item.badge) {
        metaPills.push(
          `<span class="kt-mini-badge${item.kind === "stub" ? " is-planned" : ""}"></span>`,
        )
      }

      nodeEl.innerHTML = `
        <span class="kt-node-icon">${iconSvg}</span>
        <span class="kt-node-body">
          <span class="kt-node-title-row">
            <span class="kt-node-title"></span>
            ${metaPills.join("")}
          </span>
          ${item.subtitle ? '<span class="kt-node-sub"></span>' : ""}
        </span>
        <span class="kt-node-controls">
          ${
            showInlineExpand
              ? `<span class="kt-node-expand${isNodeExpanded ? " is-on" : ""}" role="button" tabindex="-1" title="${isNodeExpanded ? "Collapse branch" : "Expand connections inline"}" aria-label="${isNodeExpanded ? "Collapse" : "Expand"}">${isNodeExpanded ? ICONS.minus : ICONS.plus}</span>`
              : ""
          }
          <span class="kt-node-open" role="button" tabindex="-1" title="${item.kind === "stub" ? "Planned topic (not published yet)" : item.kind === "folder" ? "Open branch page" : "Open note"}">
            ${item.kind === "stub" ? ICONS.planned : ICONS.open}
          </span>
        </span>
      `
      nodeEl.querySelector(".kt-node-title")!.textContent = item.title
      if (item.badge) {
        const badgeEl = nodeEl.querySelector(".kt-mini-badge")
        if (badgeEl) badgeEl.textContent = item.badge
      }
      if (item.subtitle) {
        nodeEl.querySelector(".kt-node-sub")!.textContent = item.subtitle
      }

      this.bindNodeHover(nodeEl, item.id, item)

      const expandTrigger = nodeEl.querySelector<HTMLElement>(".kt-node-expand")
      expandTrigger?.addEventListener("click", (e) => {
        e.stopPropagation()
        this.toggleNodeExpand(item.id)
      })

      const openTrigger = nodeEl.querySelector<HTMLElement>(".kt-node-open")
      openTrigger?.addEventListener("click", (e) => {
        e.stopPropagation()
        if (item.kind === "stub") {
          this.triggerUnavailableFeedback(nodeEl, item.title)
        } else if (item.targetSlug) {
          this.openTarget(item.targetSlug)
        }
      })

      nodeEl.addEventListener("click", (e) => {
        e.stopPropagation()
        if (item.kind === "note" && item.targetSlug) {
          this.setFocus({ kind: "note", slug: item.targetSlug }, true)
        } else if (item.kind === "folder" && item.targetSlug) {
          this.setFocus({ kind: "folder", slug: item.targetSlug }, true)
        } else if (item.kind === "stub" && item.stubId) {
          this.setFocus({ kind: "stub", id: item.stubId }, true)
        }
      })

      nodeEl.addEventListener("dblclick", (e) => {
        e.stopPropagation()
        if (item.kind === "stub") {
          this.triggerUnavailableFeedback(nodeEl, item.title)
        } else if (item.targetSlug) {
          this.openTarget(item.targetSlug)
        }
      })

      listEl.appendChild(nodeEl)
    }

    if (hiddenCount > 0) {
      const overflowWrap = document.createElement("div")
      overflowWrap.className = "kt-overflow-row"

      if (lane.branchOverflow && lane.branchOverflow.length > 0 && this.mode !== "sidebar") {
        for (const bo of lane.branchOverflow) {
          const bChip = document.createElement("button")
          bChip.type = "button"
          bChip.className = "kt-overflow-branch-chip"
          bChip.textContent = `${bo.folderName} (+${bo.count})`
          bChip.title = `Pivot to ${bo.folderName} branch`
          bChip.addEventListener("click", (e) => {
            e.stopPropagation()
            this.setFocus({ kind: "folder", slug: bo.folderSlug }, true)
          })
          overflowWrap.appendChild(bChip)
        }
      }

      const moreBtn = document.createElement("button")
      moreBtn.type = "button"
      moreBtn.className = "kt-expand-btn"
      moreBtn.textContent = `+${hiddenCount} more`
      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.expandedLanes.add(lane.key)
        this.render(true, false)
      })
      overflowWrap.appendChild(moreBtn)
      listEl.appendChild(overflowWrap)
    } else if (isExpanded && lane.items.length > cap) {
      const lessBtn = document.createElement("button")
      lessBtn.type = "button"
      lessBtn.className = "kt-expand-btn"
      lessBtn.textContent = "Show less"
      lessBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.expandedLanes.delete(lane.key)
        this.render(true, false)
      })
      listEl.appendChild(lessBtn)
    }

    laneEl.appendChild(listEl)
    return laneEl
  }

  private renderFocalCard(animate: boolean): HTMLElement {
    const card = document.createElement("div")
    card.className = `kt-focal kt-focal-${this.focus.kind}${animate ? " kt-focal-pop" : ""}`
    card.dataset.nodeId = "focal"

    let icon = ICONS.note
    let badge = "Note"
    let title = ""
    let sub = ""
    let openSlug: string | null = null
    let openLabel = "Open"
    let isStub = false
    let focalSubject: NoteSubject | undefined
    let querySubjects: NoteSubject[] = []

    if (this.focus.kind === "note") {
      const note = this.graph.notes[this.focus.slug]
      icon = ICONS.note
      badge = note?.folderPath[note.folderPath.length - 1] ?? "Note"
      title = note?.title ?? this.focus.slug
      sub = note?.aliases.length ? note.aliases.slice(0, 3).join(" · ") : ""
      openSlug = this.focus.slug
      openLabel = "Open"
      if (note) {
        focalSubject = getNoteSubject(note)
        card.dataset.subject = focalSubject
      }
    } else if (this.focus.kind === "folder") {
      const folder = this.graph.folders[this.focus.slug]
      icon = ICONS.folder
      badge = "Curriculum Branch"
      title = folder?.name ?? this.focus.slug
      sub = `${pluralNotes(this.countFolderNotes(this.focus.slug))} published`
      openSlug = this.focus.slug
      openLabel = "Open Branch"
    } else if (this.focus.kind === "stub") {
      const stub = this.graph.stubs[this.focus.id]
      icon = ICONS.planned
      badge = "Planned First Aid Topic"
      title = stub?.title ?? this.focus.id.slice(5)
      sub = `Referenced by ${pluralNotes(stub?.referencedBy.length ?? 0)}`
      isStub = true
    } else if (this.focus.kind === "query") {
      icon = ICONS.search
      badge = "Search Topic"
      title = this.focus.query
      const subjSet = new Set<NoteSubject>()
      for (const s of this.focus.directSlugs) {
        const n = this.graph.notes[s]
        if (n) subjSet.add(getNoteSubject(n))
      }
      querySubjects = Array.from(subjSet).sort(compareSubjects)
      const subjLabel =
        querySubjects.length === 1 ? "1 subject" : `${querySubjects.length} subjects`
      sub =
        querySubjects.length > 0
          ? `${pluralNotes(this.focus.directSlugs.length)} · ${subjLabel}`
          : `${this.focus.directSlugs.length} direct · ${this.focus.relatedItems.length} related`
    } else {
      icon = ICONS.vault
      badge = "Knowledge Vault"
      title = "All Study Branches"
      sub = `${pluralNotes(Object.keys(this.graph.notes).length)} published`
    }

    const focalSubjectPill = focalSubject
      ? `<span class="kt-subj-pill kt-subj-pill-focal" data-subject="${focalSubject}"><span class="kt-subj-dot"></span>${getSubjectMeta(focalSubject).shortLabel}</span>`
      : ""
    const queryDotsHtml =
      querySubjects.length > 1
        ? `<div class="kt-focal-subj-dots" aria-hidden="true">${querySubjects
            .map(
              (s) =>
                `<span class="kt-subj-dot" data-subject="${s}" title="${getSubjectMeta(s).label}"></span>`,
            )
            .join("")}</div>`
        : ""

    card.innerHTML = `
      <div class="kt-focal-head">
        <span class="kt-focal-icon">${icon}</span>
        <span class="kt-focal-badge"></span>
        ${focalSubjectPill}
      </div>
      <div class="kt-focal-title"></div>
      ${sub ? '<div class="kt-focal-sub"></div>' : ""}
      ${queryDotsHtml}
      <div class="kt-focal-actions"></div>
    `
    card.querySelector(".kt-focal-badge")!.textContent = badge
    card.querySelector(".kt-focal-title")!.textContent = title
    if (sub) card.querySelector(".kt-focal-sub")!.textContent = sub

    const actions = card.querySelector(".kt-focal-actions")!

    if (this.history.length > 0) {
      const backBtn = document.createElement("button")
      backBtn.type = "button"
      backBtn.className = "kt-focal-btn kt-focal-btn-tonal"
      backBtn.innerHTML = `${ICONS.back}<span>Back</span>`
      backBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        const prev = this.history.pop()
        if (prev) {
          this.focus = prev
          this.expandedLanes.clear()
          this.expandedNodeIds.clear()
          this.activeSubjectFilter = null
          this.hoverPreview = null
          this.depth = 1
          this.manualDepthOverride = false
          this.updateDepthPill()
          this.render(true, true)
          this.onFocusChange?.(this.focus)
        }
      })
      actions.appendChild(backBtn)
    }

    if (openSlug) {
      const openBtn = document.createElement("button")
      openBtn.type = "button"
      openBtn.className = "kt-focal-btn kt-focal-btn-primary"
      openBtn.innerHTML = `<span>${openLabel}</span>${ICONS.open}`
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.openTarget(openSlug!)
      })
      actions.appendChild(openBtn)
    } else if (isStub) {
      const plannedBtn = document.createElement("button")
      plannedBtn.type = "button"
      plannedBtn.className = "kt-focal-btn kt-focal-btn-muted"
      plannedBtn.innerHTML = `${ICONS.planned}<span>Planned</span>`
      plannedBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.triggerUnavailableFeedback(card, title)
      })
      actions.appendChild(plannedBtn)
    }

    card.addEventListener("dblclick", (e) => {
      e.stopPropagation()
      if (isStub) {
        this.triggerUnavailableFeedback(card, title)
      } else if (openSlug) {
        this.openTarget(openSlug)
      }
    })

    return card
  }

  private renderInspector(): void {
    if (!this.inspectorEl) return

    this.inspectorEl.innerHTML = ""
    this.inspectorEl.classList.toggle("is-peeking", Boolean(this.hoverPreview))

    // Hover Quick-Peek mode (previews hovered node's High-Yield Snapshot + section headings)
    if (this.hoverPreview) {
      const peek = this.hoverPreview
      const leftWrap = document.createElement("div")
      leftWrap.className = "kt-inspector-main"

      const head = document.createElement("div")
      head.className = "kt-peek-head"
      const peekSubjPill = peek.subject
        ? `<span class="kt-subj-pill" data-subject="${peek.subject}"><span class="kt-subj-dot"></span>${getSubjectMeta(peek.subject).shortLabel}</span>`
        : ""
      head.innerHTML = `<span class="kt-peek-label">Quick Peek</span>${peekSubjPill}<span class="kt-peek-title"></span><span class="kt-peek-badge"></span>`
      head.querySelector(".kt-peek-title")!.textContent = peek.title
      head.querySelector(".kt-peek-badge")!.textContent = peek.badge
      leftWrap.appendChild(head)

      const excerptEl = document.createElement("p")
      excerptEl.className = "kt-inspector-excerpt"
      excerptEl.textContent = peek.excerpt
      leftWrap.appendChild(excerptEl)

      if (peek.headings && peek.headings.length > 0) {
        const chips = document.createElement("div")
        chips.className = "kt-peek-headings"
        for (const h of peek.headings) {
          const pill = document.createElement("span")
          pill.className = "kt-peek-heading-pill"
          pill.textContent = `§ ${h}`
          chips.appendChild(pill)
        }
        leftWrap.appendChild(chips)
      }

      const hintWrap = document.createElement("div")
      hintWrap.className = "kt-inspector-actions"
      const hint = document.createElement("span")
      hint.className = "kt-peek-hint"
      hint.textContent =
        peek.kind === "stub" ? "Click to see bridges" : "Click to focus · ↗ to open"
      hintWrap.appendChild(hint)

      this.inspectorEl.append(leftWrap, hintWrap)
      return
    }

    let excerpt = ""
    let openSlug: string | null = null
    let openCta = "Open Note"
    let stubTitle: string | null = null

    if (this.focus.kind === "note") {
      const note = this.graph.notes[this.focus.slug]
      excerpt = note?.excerpt || "Hover any node to preview its High-Yield Snapshot, or click to focus."
      openSlug = this.focus.slug
      openCta = "Open Note"
    } else if (this.focus.kind === "folder") {
      const folder = this.graph.folders[this.focus.slug]
      excerpt = `Exploring ${folder?.name ?? "branch"} (${pluralNotes(this.countFolderNotes(this.focus.slug))}). Click any note to focus or + to expand.`
      openSlug = this.focus.slug
      openCta = "Open Branch"
    } else if (this.focus.kind === "stub") {
      const stub = this.graph.stubs[this.focus.id]
      stubTitle = stub?.title ?? this.focus.id.slice(5)
      excerpt = `"${stubTitle}" is a planned First Aid topic — showing published notes that link to or bridge through it.`
    } else if (this.focus.kind === "query") {
      excerpt = `Showing branches and related concepts for "${this.focus.query}". Hover a card to preview or click + to expand.`
    } else {
      excerpt = "Click any branch to drill down, or hover a topic to preview its High-Yield Snapshot."
    }

    const leftWrap = document.createElement("div")
    leftWrap.className = "kt-inspector-main"

    if (this.history.length > 0) {
      const trail = document.createElement("div")
      trail.className = "kt-trail"
      const recent = this.history.slice(-3)
      recent.forEach((step, idx) => {
        const pill = document.createElement("button")
        pill.type = "button"
        pill.className = "kt-trail-item"
        pill.textContent = focusLabel(this.graph, step)
        pill.addEventListener("click", () => {
          const cutIndex = this.history.length - recent.length + idx
          const target = this.history[cutIndex]
          this.history = this.history.slice(0, cutIndex)
          this.focus = target
          this.expandedLanes.clear()
          this.expandedNodeIds.clear()
          this.activeSubjectFilter = null
          this.hoverPreview = null
          this.depth = 1
          this.manualDepthOverride = false
          this.updateDepthPill()
          this.render(true, true)
          this.onFocusChange?.(this.focus)
        })
        trail.appendChild(pill)
        const sep = document.createElement("span")
        sep.className = "kt-trail-sep"
        sep.textContent = "›"
        trail.appendChild(sep)
      })
      const curr = document.createElement("span")
      curr.className = "kt-trail-current"
      curr.textContent = focusLabel(this.graph, this.focus)
      trail.appendChild(curr)
      leftWrap.appendChild(trail)
    }

    const excerptEl = document.createElement("p")
    excerptEl.className = "kt-inspector-excerpt"
    excerptEl.textContent = excerpt
    leftWrap.appendChild(excerptEl)

    this.inspectorEl.appendChild(leftWrap)

    const rightWrap = document.createElement("div")
    rightWrap.className = "kt-inspector-actions"

    if (focusKey(this.focus) !== focusKey(this.initialFocus)) {
      const resetBtn = document.createElement("button")
      resetBtn.type = "button"
      resetBtn.className = "kt-inspector-btn kt-inspector-btn-ghost"
      resetBtn.textContent = "Reset"
      resetBtn.addEventListener("click", () => this.setFocus(this.initialFocus, false))
      rightWrap.appendChild(resetBtn)
    }

    if (openSlug) {
      const openBtn = document.createElement("button")
      openBtn.type = "button"
      openBtn.className = "kt-inspector-btn kt-inspector-btn-primary"
      openBtn.innerHTML = `<span>${openCta}</span>${ICONS.open}`
      openBtn.addEventListener("click", () => this.openTarget(openSlug!))
      rightWrap.appendChild(openBtn)
    } else if (stubTitle) {
      const plannedBtn = document.createElement("button")
      plannedBtn.type = "button"
      plannedBtn.className = "kt-inspector-btn kt-inspector-btn-muted"
      plannedBtn.innerHTML = `${ICONS.planned}<span>Planned topic</span>`
      plannedBtn.addEventListener("click", () => showUnavailableNotice(stubTitle!))
      rightWrap.appendChild(plannedBtn)
    }

    this.inspectorEl.appendChild(rightWrap)
  }

  private triggerUnavailableFeedback(el: HTMLElement, title: string): void {
    showUnavailableNotice(title)
    el.classList.remove("is-shaking")
    void el.offsetWidth
    el.classList.add("is-shaking")
  }

  private openTarget(slug: string): void {
    if (this.onOpenNote) {
      this.onOpenNote(slug)
    } else {
      navigateToVaultSlug(slug)
    }
  }

  private scheduleEdgesAndFit(shouldFit: boolean, animateEdges: boolean): void {
    if (this.edgeRaf !== null) cancelAnimationFrame(this.edgeRaf)
    this.edgeRaf = requestAnimationFrame(() => {
      this.edgeRaf = null
      this.drawEdges(animateEdges)
      if (shouldFit) {
        this.fitToView(false)
      }
    })
  }

  private drawEdges(animate: boolean): void {
    const focal = this.gridEl.querySelector<HTMLElement>(".kt-focal")
    if (!focal) return

    const w = this.gridEl.offsetWidth
    const h = this.gridEl.offsetHeight
    if (!w || !h) return

    this.svgEl.setAttribute("width", String(w))
    this.svgEl.setAttribute("height", String(h))
    this.svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`)
    this.svgEl.innerHTML = ""

    const boxById = new Map<
      string,
      { left: number; right: number; top: number; bottom: number; height: number; midY: number }
    >()
    const localBox = (el: HTMLElement) => {
      let x = 0
      let y = 0
      let curr: HTMLElement | null = el
      while (curr && curr !== this.gridEl) {
        x += curr.offsetLeft
        y += curr.offsetTop
        curr = curr.offsetParent as HTMLElement | null
      }
      return {
        left: x,
        right: x + el.offsetWidth,
        top: y,
        bottom: y + el.offsetHeight,
        height: el.offsetHeight,
        midY: y + el.offsetHeight / 2,
      }
    }

    const focalBox = localBox(focal)
    boxById.set("focal", focalBox)
    this.gridEl.querySelectorAll<HTMLElement>("[data-node-id]").forEach((el) => {
      const id = el.dataset.nodeId
      if (id) boxById.set(id, localBox(el))
    })

    let edgeIdx = 0
    const addCurve = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      edgeKind: string,
      fromId: string,
      toId: string,
      isStub = false,
      edgeSubject?: string,
    ) => {
      const dx = Math.max(28, Math.abs(x2 - x1) * 0.52)
      const c1x = x1 < x2 ? x1 + dx : x1 - dx
      const c2x = x1 < x2 ? x2 - dx : x2 + dx
      const path = document.createElementNS(SVG_NS, "path")
      path.setAttribute(
        "d",
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      )
      const isDashed = isStub || edgeKind === "related" || edgeKind === "unavailable"
      const animClass = animate ? (isDashed ? " kt-edge-anim-fade" : " kt-edge-anim-draw") : ""
      path.setAttribute(
        "class",
        `kt-edge kt-edge-${edgeKind}${edgeSubject ? " kt-edge-subj" : ""}${isStub ? " kt-edge-planned" : ""}${animClass}`,
      )
      if (edgeSubject) path.dataset.subject = edgeSubject
      path.dataset.from = fromId
      path.dataset.to = toId

      if (animate) {
        const delayMs = 18 + Math.min(edgeIdx, 14) * 18
        path.style.setProperty("--kt-edge-delay", `${delayMs}ms`)
      }
      edgeIdx++

      this.svgEl.appendChild(path)

      if (animate && !isDashed) {
        try {
          const len = Math.ceil(path.getTotalLength())
          path.style.setProperty("--kt-len", String(len))
        } catch {
          // ignore if SVG isn't laid out yet
        }
      }
    }

    // Helper: distribute anchor points gracefully along focal card vertical edge (eliminates bow-tie pinch)
    const anchorYForIndex = (idx: number, total: number): number => {
      if (total <= 1) return focalBox.midY
      const span = focalBox.height * 0.62
      const startY = focalBox.midY - span / 2
      return startY + (span * idx) / (total - 1)
    }

    // 1. Immediate Left -> Focal (distributed anchors)
    const leftNodes = Array.from(this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-source-left"))
      .map((node) => {
        const id = node.dataset.nodeId ?? ""
        return { node, id, box: boxById.get(id) ?? localBox(node) }
      })
      .sort((a, b) => a.box.midY - b.box.midY)

    leftNodes.forEach((entry, idx) => {
      const targetY = anchorYForIndex(idx, leftNodes.length)
      addCurve(
        entry.box.right,
        entry.box.midY,
        focalBox.left,
        targetY,
        entry.node.dataset.edgeKind ?? "backlink",
        entry.id,
        "focal",
        entry.node.dataset.isStub === "true",
        entry.node.dataset.edgeSubject,
      )
    })

    // 2. Focal -> Immediate Right (distributed anchors)
    const rightNodes = Array.from(this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-target-right"))
      .map((node) => {
        const id = node.dataset.nodeId ?? ""
        return { node, id, box: boxById.get(id) ?? localBox(node) }
      })
      .sort((a, b) => a.box.midY - b.box.midY)

    rightNodes.forEach((entry, idx) => {
      const sourceY = anchorYForIndex(idx, rightNodes.length)
      addCurve(
        focalBox.right,
        sourceY,
        entry.box.left,
        entry.box.midY,
        entry.node.dataset.edgeKind ?? "link",
        "focal",
        entry.id,
        entry.node.dataset.isStub === "true",
        entry.node.dataset.edgeSubject,
      )
    })

    // 3. Far-Left (Depth >= 2 Upstream) -> Immediate Left Anchor
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-far-left").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const targetId = node.dataset.connectNodeId ?? "focal"
      const b = boxById.get(id) ?? localBox(node)
      const targetBox = boxById.get(targetId) ?? focalBox
      addCurve(
        b.right,
        b.midY,
        targetBox.left,
        targetBox.midY,
        node.dataset.edgeKind ?? "backlink",
        id,
        targetId,
        node.dataset.isStub === "true",
        node.dataset.edgeSubject,
      )
    })

    // 4. Parent -> Far-Right (Expanded + nodes, Depth 2 & Depth 3 Downstream)
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-far-right").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const parentId = node.dataset.connectNodeId ?? "focal"
      const b = boxById.get(id) ?? localBox(node)
      const parentBox = boxById.get(parentId) ?? focalBox
      addCurve(
        parentBox.right,
        parentBox.midY,
        b.left,
        b.midY,
        node.dataset.edgeKind ?? "branch",
        parentId,
        id,
        node.dataset.isStub === "true",
        node.dataset.edgeSubject,
      )
    })

    if (this.activeSubjectFilter) {
      this.applySubjectHighlight()
    }
  }
}
