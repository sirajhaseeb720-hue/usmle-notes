import {
  KGFolder,
  KGNote,
  KGStub,
  KnowledgeGraphData,
  TreeFilterState,
  TreeFocus,
} from "./knowledge-types"
import { navigateToVaultSlug, showUnavailableNotice } from "./knowledge-engine"

const SVG_NS = "http://www.w3.org/2000/svg"

const ICONS = {
  note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
  stub: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  vault: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="M12 12 4 7"/><path d="M12 12l8-5"/><path d="M12 17 5 13"/><path d="M12 17l7-4"/></svg>`,
  open: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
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

type EdgeTone = "lineage" | "backlink" | "link" | "branch" | "related" | "unavailable"

interface TreeLaneItem {
  id: string
  kind: "note" | "folder" | "stub"
  title: string
  subtitle?: string
  targetSlug?: string
  stubId?: string
  edgeKind: EdgeTone
  /** ID of the parent/connected DOM node this item links from (or to, for upstream) */
  connectNodeId?: string
}

interface TreeLane {
  key: string
  label: string
  tone: EdgeTone
  items: TreeLaneItem[]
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
  private onFocusChange?: (focus: TreeFocus) => void
  private onOpenNote?: (slug: string) => void

  private rootEl: HTMLDivElement
  private viewportEl: HTMLDivElement
  private stageEl: HTMLDivElement
  private svgEl: SVGSVGElement
  private gridEl: HTMLDivElement
  private inspectorEl: HTMLDivElement | null = null
  private depthPillBtn: HTMLButtonElement | null = null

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

    // Floating depth indicator + zoom controls for search & fullscreen modes
    if (this.mode !== "sidebar") {
      this.depthPillBtn = document.createElement("button")
      this.depthPillBtn.type = "button"
      this.depthPillBtn.className = "kt-depth-pill"
      this.depthPillBtn.title = "Zoom out to reveal deeper branches up & down (or click to cycle depth)"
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

    const padX = this.mode === "sidebar" ? 12 : vpW < 520 ? 14 : 32
    const padTop = this.mode === "sidebar" ? 36 : 26
    const padBottom = this.mode === "sidebar" ? 12 : 48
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
        ? "Depth 1 · Zoom out for more"
        : this.depth === 2
          ? "Depth 2 · Extended"
          : "Depth 3 · Deep tree"
    this.depthPillBtn.innerHTML = `${ICONS.layers}<span>${label}</span>`
    this.depthPillBtn.dataset.depth = String(this.depth)
  }

  private checkSemanticZoomDepth(prevScale: number): void {
    if (this.mode === "sidebar") return
    // Compute thresholds relative to viewport size so smaller screens don't accidentally jump at fit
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

    // Preserve focal card visual anchor on screen while new outer columns bloom cleanly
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
      if (target?.closest("button, a, .kt-node, .kt-expand-btn")) return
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

  private getMaxPerLane(): number {
    if (this.mode === "sidebar") return 2
    if (this.mode === "search") return 4
    return 6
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

      if (this.filters.links && note.backlinks.length > 0) {
        const items: TreeLaneItem[] = note.backlinks
          .map((slug) => this.graph.notes[slug])
          .filter((n): n is KGNote => Boolean(n))
          .map((n) => {
            markVisited("note", n.slug)
            return {
              id: `back:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: n.folderPath[n.folderPath.length - 1] ?? "Note",
              targetSlug: n.slug,
              edgeKind: "backlink",
            }
          })
        if (items.length > 0) {
          upstreamLanes.push({ key: "backlinks", label: "Links Here", tone: "backlink", items })
        }
      }

      const shownRightSlugs = new Set<string>()

      if (this.filters.links && note.outgoingLinks.length > 0) {
        const items: TreeLaneItem[] = note.outgoingLinks
          .map((slug) => this.graph.notes[slug])
          .filter((n): n is KGNote => Boolean(n))
          .map((n) => {
            shownRightSlugs.add(n.slug)
            markVisited("note", n.slug)
            return {
              id: `out:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: n.folderPath[n.folderPath.length - 1] ?? "Linked note",
              targetSlug: n.slug,
              edgeKind: "link",
            }
          })
        if (items.length > 0) {
          downstreamLanes.push({ key: "links", label: "Direct Links", tone: "link", items })
        }
      }

      if (this.filters.branch && note.parentFolder && this.graph.folders[note.parentFolder]) {
        const parent = this.graph.folders[note.parentFolder]
        const siblingItems: TreeLaneItem[] = parent.noteSlugs
          .filter((s) => s !== note.slug && !shownRightSlugs.has(s))
          .map((s) => this.graph.notes[s])
          .filter((n): n is KGNote => Boolean(n))
          .map((n) => {
            shownRightSlugs.add(n.slug)
            markVisited("note", n.slug)
            return {
              id: `sib:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: `In ${parent.name}`,
              targetSlug: n.slug,
              edgeKind: "branch",
            }
          })
        if (siblingItems.length > 0) {
          downstreamLanes.push({
            key: "branch",
            label: `Same Branch · ${parent.name}`,
            tone: "branch",
            items: siblingItems,
          })
        }
      }

      if (this.filters.related) {
        const backlinkSet = new Set(note.backlinks)
        const relatedItems: TreeLaneItem[] = note.related
          .filter((r) => !shownRightSlugs.has(r.slug) && !backlinkSet.has(r.slug))
          .map((r) => {
            const target = this.graph.notes[r.slug]
            if (!target) return null
            shownRightSlugs.add(r.slug)
            markVisited("note", target.slug)
            return {
              id: `rel:${r.slug}`,
              kind: "note" as const,
              title: target.title,
              subtitle: r.reasons[0]?.label ?? "Related concept",
              targetSlug: r.slug,
              edgeKind: "related" as const,
            }
          })
          .filter((x): x is NonNullable<typeof x> => x !== null)

        if (relatedItems.length > 0) {
          downstreamLanes.push({
            key: "related",
            label: "Related to Understand",
            tone: "related",
            items: relatedItems,
          })
        }
      }

      if (this.filters.unavailable && note.unresolvedLinks.length > 0) {
        const stubItems: TreeLaneItem[] = note.unresolvedLinks
          .map((id) => this.graph.stubs[id])
          .filter((s): s is KGStub => Boolean(s))
          .map((s) => {
            markVisited("stub", s.id)
            return {
              id: `stub:${s.id}`,
              kind: "stub",
              title: s.title,
              subtitle:
                s.referencedBy.length > 1
                  ? `Unavailable · ${pluralNotes(s.referencedBy.length)} mention`
                  : "Unavailable for now",
              stubId: s.id,
              edgeKind: "unavailable",
            }
          })
        if (stubItems.length > 0) {
          downstreamLanes.push({
            key: "unavailable",
            label: "Unavailable Links",
            tone: "unavailable",
            items: stubItems,
          })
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
        const noteItems: TreeLaneItem[] = folder.noteSlugs
          .map((s) => this.graph.notes[s])
          .filter((n): n is KGNote => Boolean(n))
          .map((n) => {
            markVisited("note", n.slug)
            const totalLinks = n.outgoingLinks.length + n.backlinks.length
            return {
              id: `fn:${n.slug}`,
              kind: "note",
              title: n.title,
              subtitle: n.aliases[0]
                ? `aka ${n.aliases[0]}`
                : `${totalLinks} ${totalLinks === 1 ? "link" : "links"}`,
              targetSlug: n.slug,
              edgeKind: "link",
            }
          })
        downstreamLanes.push({ key: "notes", label: "Notes in Branch", tone: "link", items: noteItems })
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

      const refItems: TreeLaneItem[] = stub.referencedBy
        .map((s) => this.graph.notes[s])
        .filter((n): n is KGNote => Boolean(n))
        .map((n) => {
          markVisited("note", n.slug)
          return {
            id: `ref:${n.slug}`,
            kind: "note",
            title: n.title,
            subtitle: n.folderPath[n.folderPath.length - 1] ?? "References this",
            targetSlug: n.slug,
            edgeKind: "backlink",
          }
        })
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
          })
        }
      }
      if (bridgeItems.length > 0) {
        downstreamLanes.push({
          key: "related",
          label: "Related Published Notes",
          tone: "related",
          items: bridgeItems.slice(0, 6),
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

      const directItems: TreeLaneItem[] = this.focus.directSlugs
        .map((s) => this.graph.notes[s])
        .filter((n): n is KGNote => Boolean(n))
        .map((n) => {
          markVisited("note", n.slug)
          return {
            id: `qd:${n.slug}`,
            kind: "note",
            title: n.title,
            subtitle: n.folderPath[n.folderPath.length - 1] ?? "Match",
            targetSlug: n.slug,
            edgeKind: "link",
          }
        })
      if (directItems.length > 0) {
        downstreamLanes.push({
          key: "direct",
          label: "Matching Notes",
          tone: "link",
          items: directItems,
        })
      }

      if (this.filters.related && this.focus.relatedItems.length > 0) {
        const relItems: TreeLaneItem[] = this.focus.relatedItems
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
            }
          })
          .filter((x): x is NonNullable<typeof x> => x !== null)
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
        downstreamLanes.push({ key: "branches", label: "Vault Branches", tone: "branch", items: topItems })
      }
    }

    // ------------------------------------------------------------------------
    // Semantic Zoom Expansion: Depth 2 & Depth 3 (Further UP & Further DOWN!)
    // ------------------------------------------------------------------------
    if (this.mode !== "sidebar" && this.depth >= 2) {
      // A. FURTHER UP (Far-Left): Sibling curriculum branches + 2nd-hop upstream backlinks
      const upSiblingItems: TreeLaneItem[] = []
      const up2ndHopNotes: TreeLaneItem[] = []

      // Look at grandparent / parent folders in lineage chain to expose neighboring branches!
      for (let i = lineageChain.length - 1; i >= 0; i--) {
        const ancestor = lineageChain[i]
        const anchorId = `lineage:${ancestor.slug}`
        for (const childSlug of ancestor.childFolders) {
          if (isVisited("folder", childSlug)) continue
          const child = this.graph.folders[childSlug]
          if (!child) continue
          markVisited("folder", child.slug)
          upSiblingItems.push({
            id: `up-sib:${child.slug}`,
            kind: "folder",
            title: child.name,
            subtitle: `Under ${ancestor.name} · ${pluralNotes(this.countFolderNotes(child.slug))}`,
            targetSlug: child.slug,
            edgeKind: "lineage",
            connectNodeId: anchorId,
          })
        }
      }

      // If at Depth 3, also show sibling top-level vault disciplines feeding the root ancestor
      if (this.depth >= 3 && lineageChain.length > 0) {
        const rootAnchor = `lineage:${lineageChain[0].slug}`
        for (const topSlug of this.graph.topFolders) {
          if (isVisited("folder", topSlug)) continue
          const topF = this.graph.folders[topSlug]
          if (!topF) continue
          markVisited("folder", topF.slug)
          upSiblingItems.push({
            id: `up-top:${topF.slug}`,
            kind: "folder",
            title: topF.name,
            subtitle: `Discipline · ${pluralNotes(this.countFolderNotes(topF.slug))}`,
            targetSlug: topF.slug,
            edgeKind: "lineage",
            connectNodeId: rootAnchor,
          })
        }
      }

      // 2nd-hop backlinks into our Level-1 backlinks (or parent folders of query branches)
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
                connectNodeId: item.id,
              })
            }
          } else if (item.kind === "folder" && item.targetSlug) {
            const f = this.graph.folders[item.targetSlug]
            if (f?.parentSlug && !isVisited("folder", f.parentSlug)) {
              const pf = this.graph.folders[f.parentSlug]
              if (pf) {
                markVisited("folder", pf.slug)
                upSiblingItems.push({
                  id: `up-parent:${pf.slug}`,
                  kind: "folder",
                  title: pf.name,
                  subtitle: `Parent branch · ${pluralNotes(this.countFolderNotes(pf.slug))}`,
                  targetSlug: pf.slug,
                  edgeKind: "lineage",
                  connectNodeId: item.id,
                })
              }
            }
          }
        }
      }

      if (upSiblingItems.length > 0) {
        farUpstreamLanes.push({
          key: "far-up-branches",
          label: "Wider Branches",
          tone: "lineage",
          items: upSiblingItems.slice(0, 6),
        })
      }
      if (up2ndHopNotes.length > 0) {
        farUpstreamLanes.push({
          key: "far-up-notes",
          label: "Further Upstream",
          tone: "backlink",
          items: up2ndHopNotes.slice(0, 4),
        })
      }

      // B. FURTHER DOWN (Level-2 Far-Right Column)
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
                connectNodeId: p.id,
              })
              added++
            }
          } else if (p.kind === "note" && p.targetSlug) {
            const n = this.graph.notes[p.targetSlug]
            if (!n) continue
            if (this.filters.links) {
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
                  subtitle: "Unavailable for now",
                  stubId: st.id,
                  edgeKind: "unavailable",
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
                connectNodeId: p.id,
              })
              added++
            }
          }
        }
        return expanded
      }

      const cap = this.getMaxPerLane()
      const visibleL1Right: TreeLaneItem[] = downstreamLanes.flatMap((lane) =>
        this.expandedLanes.has(lane.key) ? lane.items : lane.items.slice(0, cap),
      )

      const l2Items = expandChildrenOf(visibleL1Right, "l2", 3, 10)
      if (l2Items.length > 0) {
        level2Downstream.push({
          key: "l2-deeper",
          label: "Deeper Branches (2nd Hop)",
          tone: "branch",
          items: l2Items,
        })
      }

      // C. EVEN FURTHER DOWN (Level-3 Column at Depth 3!)
      if (this.depth >= 3 && l2Items.length > 0) {
        const l3Items = expandChildrenOf(l2Items, "l3", 3, 10)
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
    const hasLeft = lineageChain.length > 0 || upstreamLanes.length > 0

    this.gridEl.innerHTML = ""
    this.gridEl.classList.toggle("has-left", hasLeft)
    this.gridEl.dataset.depth = String(this.depth)

    let staggerIdx = 0
    const nextDelay = (baseMs: number, stepMs = 26) => {
      const d = baseMs + Math.min(staggerIdx, 12) * stepMs
      staggerIdx++
      return `${d}ms`
    }

    // Optional Far-Left Column (Depth >= 2: Further Upstream)
    if (farUpstreamLanes.length > 0) {
      const farLeftCol = document.createElement("div")
      farLeftCol.className = `kt-col kt-col-far-left${prevDepth && this.depth > prevDepth ? " kt-col-bloom" : ""}`
      for (const lane of farUpstreamLanes) {
        farLeftCol.appendChild(this.renderLane(lane, "far-left", () => nextDelay(70, 22), animate))
      }
      this.gridEl.appendChild(farLeftCol)
    }

    // Left Column (Immediate Upstream)
    if (hasLeft) {
      const leftCol = document.createElement("div")
      leftCol.className = "kt-col kt-col-left"

      if (lineageChain.length > 0) {
        const lineageLane = document.createElement("div")
        lineageLane.className = "kt-lane kt-lane-lineage"
        const header = document.createElement("div")
        header.className = "kt-lane-label"
        header.textContent = "From Branch"
        lineageLane.appendChild(header)

        const chainEl = document.createElement("div")
        chainEl.className = "kt-lineage-chain"

        lineageChain.forEach((folder, idx) => {
          const isImmediateParent = idx === lineageChain.length - 1
          const nodeId = `lineage:${folder.slug}`
          const btn = document.createElement("button")
          btn.type = "button"
          btn.className = [
            "kt-node",
            "kt-node-folder",
            "kt-node-lineage",
            isImmediateParent ? "kt-edge-source-left" : "",
            animate && !prevDepth ? "kt-anim-in kt-anim-from-right" : "",
          ]
            .filter(Boolean)
            .join(" ")
          btn.dataset.nodeId = nodeId
          btn.dataset.edgeKind = "lineage"
          if (animate && !prevDepth) btn.style.setProperty("--kt-delay", nextDelay(35, 24))
          btn.title = `Pivot to ${folder.name} branch`
          btn.innerHTML = `<span class="kt-node-icon">${ICONS.folder}</span><span class="kt-node-body"><span class="kt-node-title"></span><span class="kt-node-sub"></span></span>`
          btn.querySelector(".kt-node-title")!.textContent = folder.name
          btn.querySelector(".kt-node-sub")!.textContent = pluralNotes(this.countFolderNotes(folder.slug))

          this.bindNodeHover(btn, nodeId)
          btn.addEventListener("click", (e) => {
            e.stopPropagation()
            this.setFocus({ kind: "folder", slug: folder.slug }, true)
          })
          btn.addEventListener("dblclick", (e) => {
            e.stopPropagation()
            this.openTarget(folder.slug)
          })

          chainEl.appendChild(btn)
          if (!isImmediateParent) {
            const sep = document.createElement("span")
            sep.className = "kt-lineage-arrow"
            sep.textContent = "›"
            sep.setAttribute("aria-hidden", "true")
            chainEl.appendChild(sep)
          }
        })

        lineageLane.appendChild(chainEl)
        leftCol.appendChild(lineageLane)
      }

      for (const lane of upstreamLanes) {
        leftCol.appendChild(this.renderLane(lane, "left", () => nextDelay(45, 24), animate && !prevDepth))
      }

      this.gridEl.appendChild(leftCol)
    }

    // Center Column (Focal Node)
    const centerCol = document.createElement("div")
    centerCol.className = "kt-col kt-col-center"
    centerCol.appendChild(this.renderFocalCard(animate && !prevDepth))
    this.gridEl.appendChild(centerCol)

    // Right Column (Immediate Downstream)
    const rightCol = document.createElement("div")
    rightCol.className = "kt-col kt-col-right"
    if (downstreamLanes.length === 0) {
      const empty = document.createElement("div")
      empty.className = "kt-empty-downstream"
      const anyFilterOff =
        !this.filters.links || !this.filters.branch || !this.filters.related || !this.filters.unavailable
      empty.textContent = anyFilterOff
        ? "No branches match the active filters"
        : "No linked or related notes yet"
      rightCol.appendChild(empty)
    } else {
      for (const lane of downstreamLanes) {
        rightCol.appendChild(this.renderLane(lane, "right", () => nextDelay(45, 26), animate && !prevDepth))
      }
    }
    this.gridEl.appendChild(rightCol)

    // Optional Level-2 Downstream Column (Depth >= 2)
    if (level2Downstream.length > 0) {
      const col2 = document.createElement("div")
      col2.className = `kt-col kt-col-far-right${prevDepth && prevDepth < 2 ? " kt-col-bloom" : ""}`
      for (const lane of level2Downstream) {
        col2.appendChild(
          this.renderLane(
            lane,
            "far-right",
            () => nextDelay(60, 22),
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
            () => nextDelay(80, 22),
            animate && (!prevDepth || prevDepth < 3),
          ),
        )
      }
      this.gridEl.appendChild(col3)
    }

    this.renderInspector()
    this.scheduleEdgesAndFit(shouldFit, animate)
  }

  private bindNodeHover(el: HTMLElement, nodeId: string): void {
    el.addEventListener("pointerenter", () => {
      this.stageEl.classList.add("is-hovering-node")
      this.svgEl.querySelectorAll<SVGPathElement>(".kt-edge").forEach((edge) => {
        const match = edge.dataset.from === nodeId || edge.dataset.to === nodeId
        edge.classList.toggle("is-highlighted", match)
      })
    })
    el.addEventListener("pointerleave", () => {
      this.stageEl.classList.remove("is-hovering-node")
      this.svgEl.querySelectorAll<SVGPathElement>(".kt-edge.is-highlighted").forEach((edge) => {
        edge.classList.remove("is-highlighted")
      })
    })
  }

  private renderLane(
    lane: TreeLane,
    side: "far-left" | "left" | "right" | "far-right",
    getDelay: () => string,
    animate: boolean,
  ): HTMLElement {
    const laneEl = document.createElement("div")
    laneEl.className = `kt-lane kt-lane-${lane.tone}`

    const header = document.createElement("div")
    header.className = "kt-lane-label"
    header.innerHTML = `<span class="kt-lane-dot"></span><span class="kt-lane-text"></span>`
    header.querySelector(".kt-lane-text")!.textContent = lane.label
    laneEl.appendChild(header)

    const listEl = document.createElement("div")
    listEl.className = "kt-lane-items"

    const cap = side === "far-left" || side === "far-right" ? 10 : this.getMaxPerLane()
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

      nodeEl.className = [
        "kt-node",
        `kt-node-${item.kind}`,
        `kt-tone-${item.edgeKind}`,
        edgeClass,
        animClass,
      ]
        .filter(Boolean)
        .join(" ")
      nodeEl.dataset.nodeId = item.id
      nodeEl.dataset.edgeKind = item.edgeKind
      if (item.connectNodeId) nodeEl.dataset.connectNodeId = item.connectNodeId
      if (animate) nodeEl.style.setProperty("--kt-delay", getDelay())

      const iconSvg =
        item.kind === "folder" ? ICONS.folder : item.kind === "stub" ? ICONS.stub : ICONS.note

      nodeEl.innerHTML = `
        <span class="kt-node-icon">${iconSvg}</span>
        <span class="kt-node-body">
          <span class="kt-node-title"></span>
          ${item.subtitle ? '<span class="kt-node-sub"></span>' : ""}
        </span>
        <span class="kt-node-open" role="button" tabindex="-1" title="${item.kind === "stub" ? "Unavailable for now" : item.kind === "folder" ? "Open branch" : "Open note"}">
          ${item.kind === "stub" ? ICONS.lock : ICONS.open}
        </span>
      `
      nodeEl.querySelector(".kt-node-title")!.textContent = item.title
      if (item.subtitle) {
        nodeEl.querySelector(".kt-node-sub")!.textContent = item.subtitle
      }

      this.bindNodeHover(nodeEl, item.id)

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
      const moreBtn = document.createElement("button")
      moreBtn.type = "button"
      moreBtn.className = "kt-expand-btn"
      moreBtn.textContent = `+${hiddenCount} more`
      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.expandedLanes.add(lane.key)
        this.render(true, false)
      })
      listEl.appendChild(moreBtn)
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

    if (this.focus.kind === "note") {
      const note = this.graph.notes[this.focus.slug]
      icon = ICONS.note
      badge = note?.folderPath[note.folderPath.length - 1] ?? "Note"
      title = note?.title ?? this.focus.slug
      sub = note?.aliases.length ? note.aliases.slice(0, 3).join(" · ") : ""
      openSlug = this.focus.slug
      openLabel = "Open"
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
      icon = ICONS.stub
      badge = "Unavailable for now"
      title = stub?.title ?? this.focus.id.slice(5)
      sub = `Referenced by ${pluralNotes(stub?.referencedBy.length ?? 0)}`
      isStub = true
    } else if (this.focus.kind === "query") {
      icon = ICONS.search
      badge = "Search Topic"
      title = this.focus.query
      sub = `${this.focus.directSlugs.length} direct · ${this.focus.relatedItems.length} related`
    } else {
      icon = ICONS.vault
      badge = "Knowledge Vault"
      title = "All Study Branches"
      sub = `${pluralNotes(Object.keys(this.graph.notes).length)} published`
    }

    card.innerHTML = `
      <div class="kt-focal-head">
        <span class="kt-focal-icon">${icon}</span>
        <span class="kt-focal-badge"></span>
      </div>
      <div class="kt-focal-title"></div>
      ${sub ? '<div class="kt-focal-sub"></div>' : ""}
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
      const unavailBtn = document.createElement("button")
      unavailBtn.type = "button"
      unavailBtn.className = "kt-focal-btn kt-focal-btn-muted"
      unavailBtn.innerHTML = `${ICONS.lock}<span>Unavailable</span>`
      unavailBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.triggerUnavailableFeedback(card, title)
      })
      actions.appendChild(unavailBtn)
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

    let excerpt = ""
    let openSlug: string | null = null
    let openCta = "Open Note"
    let stubTitle: string | null = null

    if (this.focus.kind === "note") {
      const note = this.graph.notes[this.focus.slug]
      excerpt = note?.excerpt || "Click any branch node to pivot, or open this note directly."
      openSlug = this.focus.slug
      openCta = "Open Note"
    } else if (this.focus.kind === "folder") {
      const folder = this.graph.folders[this.focus.slug]
      excerpt = `Exploring ${folder?.name ?? "branch"} (${pluralNotes(this.countFolderNotes(this.focus.slug))}). Zoom out to expand sub-branches or click a note to pivot.`
      openSlug = this.focus.slug
      openCta = "Open Branch"
    } else if (this.focus.kind === "stub") {
      const stub = this.graph.stubs[this.focus.id]
      stubTitle = stub?.title ?? this.focus.id.slice(5)
      excerpt = `"${stubTitle}" hasn't been published yet — showing published notes that link to or bridge through it.`
    } else if (this.focus.kind === "query") {
      excerpt = `Showing branches and related concepts for "${this.focus.query}". Zoom out for deeper hops or click any node to focus its lineage.`
    } else {
      excerpt = "Zoom out to unfurl deeper curriculum levels, or click any branch to drill down."
    }

    this.inspectorEl.innerHTML = ""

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
      const unavailBtn = document.createElement("button")
      unavailBtn.type = "button"
      unavailBtn.className = "kt-inspector-btn kt-inspector-btn-muted"
      unavailBtn.innerHTML = `${ICONS.lock}<span>Unavailable for now</span>`
      unavailBtn.addEventListener("click", () => showUnavailableNotice(stubTitle!))
      rightWrap.appendChild(unavailBtn)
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

    // Use offsetLeft/offsetTop/offsetWidth/offsetHeight relative to gridEl so layout coordinates
    // are 100% immune to CSS transform animations (scale/translate spring pop-in) on frame 0!
    const boxById = new Map<string, { left: number; right: number; midY: number }>()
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
    ) => {
      const dx = Math.max(26, Math.abs(x2 - x1) * 0.5)
      const c1x = x1 < x2 ? x1 + dx : x1 - dx
      const c2x = x1 < x2 ? x2 - dx : x2 + dx
      const path = document.createElementNS(SVG_NS, "path")
      path.setAttribute(
        "d",
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      )
      const isDashed = edgeKind === "related" || edgeKind === "unavailable"
      const animClass = animate ? (isDashed ? " kt-edge-anim-fade" : " kt-edge-anim-draw") : ""
      path.setAttribute("class", `kt-edge kt-edge-${edgeKind}${animClass}`)
      path.dataset.from = fromId
      path.dataset.to = toId

      if (animate) {
        const delayMs = 20 + Math.min(edgeIdx, 14) * 20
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

    // 1. Immediate Left -> Focal
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-source-left").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const b = boxById.get(id) ?? localBox(node)
      addCurve(b.right, b.midY, focalBox.left, focalBox.midY, node.dataset.edgeKind ?? "lineage", id, "focal")
    })

    // 2. Focal -> Immediate Right
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-target-right").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const b = boxById.get(id) ?? localBox(node)
      addCurve(focalBox.right, focalBox.midY, b.left, b.midY, node.dataset.edgeKind ?? "link", "focal", id)
    })

    // 3. Far-Left (Depth >= 2 Upstream) -> Immediate Left Anchor
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-far-left").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const targetId = node.dataset.connectNodeId ?? "focal"
      const b = boxById.get(id) ?? localBox(node)
      const targetBox = boxById.get(targetId) ?? focalBox
      addCurve(b.right, b.midY, targetBox.left, targetBox.midY, node.dataset.edgeKind ?? "lineage", id, targetId)
    })

    // 4. Parent -> Far-Right (Depth 2 & Depth 3 Downstream)
    this.gridEl.querySelectorAll<HTMLElement>(".kt-edge-far-right").forEach((node) => {
      const id = node.dataset.nodeId ?? ""
      const parentId = node.dataset.connectNodeId ?? "focal"
      const b = boxById.get(id) ?? localBox(node)
      const parentBox = boxById.get(parentId) ?? focalBox
      addCurve(parentBox.right, parentBox.midY, b.left, b.midY, node.dataset.edgeKind ?? "branch", parentId, id)
    })
  }
}
