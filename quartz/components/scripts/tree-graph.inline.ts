import {
  escapeHtml,
  loadKnowledgeGraph,
  loadKnowledgeSearch,
  navigateToVaultSlug,
  resolveCurrentPageFocus,
  searchKnowledge,
  showUnavailableNotice,
} from "./knowledge-engine"
import { BranchingTreeView } from "./branching-tree"
import { KnowledgeGraphData, NoteSubject, TreeFilterState, TreeFocus } from "./knowledge-types"
import { getNoteSubject, getSubjectMeta } from "./subject-meta"

const MODE_STORAGE_KEY = "kg-graph-mode"

const CLOSE_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
const SEARCH_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
const TREE_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12h4c2 0 2-6 5-6"/><path d="M7.5 12h4c2 0 2 6 5 6"/></svg>`
const NETWORK_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="m8.2 7.2 7.4-.2"/><path d="m6.4 8.5.4 7"/><path d="m9.4 17.5 5.2-.4"/><path d="m8 7.8 7.3 7.4"/></svg>`

type GraphViewMode = "tree" | "network"

function getSavedMode(): GraphViewMode {
  try {
    const v = sessionStorage.getItem(MODE_STORAGE_KEY)
    return v === "network" ? "network" : "tree"
  } catch {
    return "tree"
  }
}

function saveMode(mode: GraphViewMode): void {
  try {
    sessionStorage.setItem(MODE_STORAGE_KEY, mode)
  } catch {
    // ignore storage restrictions
  }
}

function dispatchEscape(): void {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
}

function defaultFilters(): TreeFilterState {
  return { links: true, branch: true, related: true, unavailable: true }
}

function setupTreeGraphEnhancer(): () => void {
  const cleanups: Array<() => void> = []
  let graphData: KnowledgeGraphData | null = null
  let sidebarTree: BranchingTreeView | null = null
  let fullscreenTree: BranchingTreeView | null = null
  let mode: GraphViewMode = getSavedMode()
  let filters: TreeFilterState = defaultFilters()
  let pendingFullscreenFocus: TreeFocus | null = null
  let pendingFromSearch = false

  const graphEl = document.querySelector<HTMLElement>(".graph")
  const graphOuter = graphEl?.querySelector<HTMLElement>(".graph-outer") ?? null
  const freshGlobalOuter = graphEl?.querySelector<HTMLElement>(".global-graph-outer") ?? null

  // Portal .global-graph-outer directly onto document.body safely across same-page re-mounts and SPA nav!
  let globalOuter: HTMLElement | null = null
  let standaloneOuter: HTMLElement | null = null
  let activeModalOuter: HTMLElement

  if (graphEl && graphOuter) {
    if (freshGlobalOuter) {
      // Fresh note page mounted: remove any stale portal from a previous page and portal this one
      document
        .querySelectorAll("body > .global-graph-outer[data-kg-portal='true'], body > .kg-standalone-modal")
        .forEach((el) => el.remove())
      freshGlobalOuter.dataset.kgPortal = "true"
      document.body.appendChild(freshGlobalOuter)
      globalOuter = freshGlobalOuter
    } else {
      // Same-page re-mount (e.g. initial DOMContentLoaded followed by Quartz's initial "nav" event)
      globalOuter = document.querySelector<HTMLElement>(
        "body > .global-graph-outer[data-kg-portal='true']:not(.kg-standalone-modal)",
      )
    }
  } else {
    // Non-note page (Home / Folder / Tag) — remove any stale native graph portal from previous page
    document
      .querySelectorAll("body > .global-graph-outer[data-kg-portal='true']:not(.kg-standalone-modal)")
      .forEach((el) => el.remove())
  }

  const hasNativeGraph = Boolean(graphEl && graphOuter && globalOuter)

  if (globalOuter) {
    activeModalOuter = globalOuter
  } else {
    const existingStandalone = document.querySelector<HTMLElement>("body > .kg-standalone-modal")
    if (existingStandalone) {
      standaloneOuter = existingStandalone
    } else {
      standaloneOuter = document.createElement("div")
      standaloneOuter.className = "global-graph-outer kg-standalone-modal"
      standaloneOuter.dataset.kgPortal = "true"
      document.body.appendChild(standaloneOuter)
    }
    activeModalOuter = standaloneOuter
  }

  // --------------------------------------------------------------------------
  // 1. Sidebar Graph Header Toggle + Sidebar Tree Host
  // --------------------------------------------------------------------------
  let sidebarTreeHost: HTMLElement | null = null
  const sidebarToggleBtns: HTMLButtonElement[] = []

  if (graphEl && graphOuter) {
    graphEl.querySelectorAll(".kg-sidebar-head-wrap, .kg-sidebar-tree-host").forEach((el) => el.remove())

    const h3 = graphEl.querySelector<HTMLElement>(":scope > h3")
    if (h3) {
      const headWrap = document.createElement("div")
      headWrap.className = "kg-sidebar-head-wrap"
      const titleClone = document.createElement("h3")
      titleClone.textContent = h3.textContent || "Graph View"
      h3.style.display = "none"

      const toggle = document.createElement("div")
      toggle.className = "kg-mode-switch kg-mode-switch-compact"
      toggle.setAttribute("role", "tablist")
      toggle.setAttribute("aria-label", "Graph view mode")

      for (const m of ["tree", "network"] as const) {
        const btn = document.createElement("button")
        btn.type = "button"
        btn.role = "tab"
        btn.className = `kg-mode-btn${mode === m ? " is-active" : ""}`
        btn.dataset.graphMode = m
        btn.setAttribute("aria-selected", String(mode === m))
        btn.innerHTML = m === "tree" ? `${TREE_ICON}<span>Tree</span>` : `${NETWORK_ICON}<span>Web</span>`
        btn.addEventListener("click", (e) => {
          e.stopPropagation()
          setGraphMode(m)
        })
        sidebarToggleBtns.push(btn)
        toggle.appendChild(btn)
      }

      headWrap.append(titleClone, toggle)
      graphEl.insertBefore(headWrap, graphOuter)
      cleanups.push(() => {
        headWrap.remove()
        h3.style.display = ""
      })
    }

    sidebarTreeHost = document.createElement("div")
    sidebarTreeHost.className = "kg-sidebar-tree-host"
    graphOuter.appendChild(sidebarTreeHost)
    cleanups.push(() => sidebarTreeHost?.remove())
  }

  // --------------------------------------------------------------------------
  // 2. Fullscreen Modal Shell (Toolbar + Search + Filter Chips + Tree Host)
  // --------------------------------------------------------------------------
  activeModalOuter.querySelectorAll(".kg-fullscreen-shell").forEach((el) => el.remove())

  const fsShell = document.createElement("div")
  fsShell.className = "kg-fullscreen-shell"
  fsShell.innerHTML = `
    <div class="kg-fs-toolbar">
      <div class="kg-fs-search-wrap">
        <span class="kg-fs-search-icon">${SEARCH_ICON}</span>
        <input
          type="text"
          class="kg-fs-search-input"
          placeholder="Jump to note, branch, alias, or concept…"
          aria-label="Jump to topic in branching tree"
          autocomplete="off"
        />
        <div class="kg-fs-dropdown" hidden></div>
      </div>

      <div class="kg-fs-filters" role="group" aria-label="Branch filters">
        <button type="button" class="kg-filter-chip is-on" data-filter="links" aria-pressed="true">Connections</button>
        <button type="button" class="kg-filter-chip is-on" data-filter="related" aria-pressed="true">Related</button>
        <button type="button" class="kg-filter-chip is-on" data-filter="unavailable" aria-pressed="true">Planned</button>
      </div>

      ${
        hasNativeGraph
          ? `<div class="kg-mode-switch" role="tablist" aria-label="Fullscreen graph mode">
              <button type="button" role="tab" class="kg-mode-btn" data-graph-mode="tree">${TREE_ICON}<span>Tree</span></button>
              <button type="button" role="tab" class="kg-mode-btn" data-graph-mode="network">${NETWORK_ICON}<span>Network</span></button>
            </div>`
          : ""
      }

      <button type="button" class="modal-close-btn kg-fs-close-btn" aria-label="Close graph" title="Close (Esc)">
        ${CLOSE_ICON}
      </button>
    </div>
    <div class="kg-fs-body">
      <div class="kg-fullscreen-tree-host"></div>
    </div>
  `

  // Prevent clicks inside fullscreen shell from bubbling to @quartz-community/graph's outside-click closer
  const stopBubble = (e: Event) => e.stopPropagation()
  fsShell.addEventListener("click", stopBubble)
  cleanups.push(() => fsShell.removeEventListener("click", stopBubble))

  activeModalOuter.appendChild(fsShell)
  cleanups.push(() => fsShell.remove())

  const fsTreeHost = fsShell.querySelector<HTMLElement>(".kg-fullscreen-tree-host")!
  const fsSearchInput = fsShell.querySelector<HTMLInputElement>(".kg-fs-search-input")!
  const fsDropdown = fsShell.querySelector<HTMLElement>(".kg-fs-dropdown")!
  const fsCloseBtn = fsShell.querySelector<HTMLButtonElement>(".kg-fs-close-btn")!
  const fsFilterChips = Array.from(fsShell.querySelectorAll<HTMLButtonElement>(".kg-filter-chip"))
  const fsModeBtns = Array.from(fsShell.querySelectorAll<HTMLButtonElement>(".kg-mode-btn"))

  const resetFiltersUI = () => {
    filters = defaultFilters()
    for (const chip of fsFilterChips) {
      chip.classList.add("is-on")
      chip.setAttribute("aria-pressed", "true")
    }
  }

  const closeFullscreen = () => {
    if (standaloneOuter) {
      standaloneOuter.classList.remove("active")
    } else if (globalOuter?.classList.contains("active")) {
      dispatchEscape()
      globalOuter.classList.remove("active")
    }
    fsDropdown.hidden = true
  }

  fsCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    closeFullscreen()
  })

  if (standaloneOuter) {
    const onStandaloneBackdrop = (e: MouseEvent) => {
      if (e.target === standaloneOuter) closeFullscreen()
    }
    const onStandaloneKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && standaloneOuter?.classList.contains("active")) {
        e.preventDefault()
        closeFullscreen()
      }
    }
    standaloneOuter.addEventListener("click", onStandaloneBackdrop)
    document.addEventListener("keydown", onStandaloneKey)
    cleanups.push(() => {
      standaloneOuter?.removeEventListener("click", onStandaloneBackdrop)
      document.removeEventListener("keydown", onStandaloneKey)
    })
  } else if (globalOuter) {
    // Backdrop click on portaled globalOuter closes cleanly
    const onBackdropClick = (e: MouseEvent) => {
      if (e.target === globalOuter) closeFullscreen()
    }
    globalOuter.addEventListener("click", onBackdropClick)
    cleanups.push(() => globalOuter.removeEventListener("click", onBackdropClick))
  }

  const globalGraphContainer =
    globalOuter?.querySelector<HTMLElement>(".global-graph-container, .global-graph-container-deferred") ??
    null

  const isSidebarTreeVisible = (): boolean => {
    if (!sidebarTreeHost || !graphOuter) return false
    if (window.innerWidth <= 1200) return false
    if (document.documentElement.classList.contains("right-sidebar-collapsed")) return false
    return graphOuter.offsetParent !== null
  }

  const syncModeUI = () => {
    const effectiveMode: GraphViewMode = hasNativeGraph ? mode : "tree"
    graphEl?.setAttribute("data-kg-mode", effectiveMode)
    activeModalOuter.setAttribute("data-kg-mode", effectiveMode)

    // Prevent @quartz-community/graph from booting a hidden full-vault PixiJS WebGL + D3
    // simulation while the user is in Tree mode — only enable it when switching to Network mode.
    if (globalGraphContainer) {
      if (effectiveMode === "tree") {
        globalGraphContainer.classList.remove("global-graph-container")
        globalGraphContainer.classList.add("global-graph-container-deferred")
      } else {
        globalGraphContainer.classList.remove("global-graph-container-deferred")
        globalGraphContainer.classList.add("global-graph-container")
      }
    }

    for (const btn of [...sidebarToggleBtns, ...fsModeBtns]) {
      const active = btn.dataset.graphMode === effectiveMode
      btn.classList.toggle("is-active", active)
      btn.setAttribute("aria-selected", String(active))
    }

    const filtersEl = fsShell.querySelector<HTMLElement>(".kg-fs-filters")
    const searchEl = fsShell.querySelector<HTMLElement>(".kg-fs-search-wrap")
    if (filtersEl) filtersEl.hidden = effectiveMode !== "tree"
    if (searchEl) searchEl.hidden = effectiveMode !== "tree"
  }

  const ensureSidebarTree = async () => {
    if (!isSidebarTreeVisible() || !sidebarTreeHost) return
    if (!graphData) graphData = await loadKnowledgeGraph()
    if (!graphData) return
    const focus = resolveCurrentPageFocus(graphData)
    if (!sidebarTree) {
      sidebarTree = new BranchingTreeView({
        container: sidebarTreeHost,
        graph: graphData,
        mode: "sidebar",
        initialFocus: focus,
        onOpenNote: (slug) => navigateToVaultSlug(slug),
      })
    } else {
      sidebarTree.setFocus(focus, false)
    }
    requestAnimationFrame(() => sidebarTree?.fitToView(false))
  }

  const ensureFullscreenTree = async (overrideFocus?: TreeFocus) => {
    if (!graphData) graphData = await loadKnowledgeGraph()
    if (!graphData) return
    const focus = overrideFocus ?? pendingFullscreenFocus ?? resolveCurrentPageFocus(graphData)
    pendingFullscreenFocus = null

    if (!fullscreenTree) {
      fullscreenTree = new BranchingTreeView({
        container: fsTreeHost,
        graph: graphData,
        mode: "fullscreen",
        initialFocus: focus,
        filters,
        onOpenNote: (slug) => {
          closeFullscreen()
          navigateToVaultSlug(slug)
        },
      })
    } else {
      fullscreenTree.setFilters(filters)
      fullscreenTree.setFocus(focus, false)
    }
    requestAnimationFrame(() => fullscreenTree?.fitToView(false))
  }

  const setGraphMode = (next: GraphViewMode) => {
    mode = next
    saveMode(next)
    syncModeUI()
    if (next === "tree") {
      void ensureSidebarTree()
      if (activeModalOuter.classList.contains("active")) {
        void ensureFullscreenTree()
      }
    } else {
      requestAnimationFrame(() => {
        document.dispatchEvent(new CustomEvent("render") as unknown as CustomEventMap["render"])
        window.dispatchEvent(new Event("resize"))
      })
    }
  }

  for (const btn of fsModeBtns) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      const m = btn.dataset.graphMode === "network" ? "network" : "tree"
      setGraphMode(m)
    })
  }

  for (const chip of fsFilterChips) {
    chip.addEventListener("click", (e) => {
      e.stopPropagation()
      const key = chip.dataset.filter as keyof TreeFilterState | undefined
      if (!key) return
      filters = { ...filters, [key]: !filters[key] }
      chip.classList.toggle("is-on", filters[key])
      chip.setAttribute("aria-pressed", String(filters[key]))
      fullscreenTree?.setFilters(filters)
    })
  }

  const renderJumpDropdown = (query: string) => {
    if (!graphData || !query.trim()) {
      fsDropdown.hidden = true
      fsDropdown.innerHTML = ""
      return
    }
    const res = searchKnowledge(graphData, query)
    const items: Array<{
      label: string
      sub: string
      focus: TreeFocus
      isStub?: boolean
      subject?: NoteSubject
    }> = []

    if (res.recommendedRoot.kind === "query" && res.directMatches.length >= 2) {
      items.push({
        label: `All "${query.trim()}" notes by subject`,
        sub: `${res.directMatches.length} matching notes grouped by discipline`,
        focus: res.recommendedRoot,
      })
    }

    for (const f of res.matchingFolders.slice(0, 2)) {
      items.push({
        label: f.name,
        sub: "Curriculum Branch",
        focus: { kind: "folder", slug: f.slug },
      })
    }
    for (const m of res.directMatches.slice(0, 5)) {
      const n = graphData.notes[m.slug]
      if (!n) continue
      items.push({
        label: n.title,
        sub: m.matchedAlias ? `aka ${m.matchedAlias}` : n.folderPath.join(" › ") || "Note",
        focus: { kind: "note", slug: n.slug },
        subject: getNoteSubject(n),
      })
    }
    const qLow = query.trim().toLowerCase()
    for (const stub of Object.values(graphData.stubs)) {
      if (items.length >= 8) break
      if (stub.title.toLowerCase().includes(qLow)) {
        items.push({
          label: stub.title,
          sub: `Planned topic · ${stub.referencedBy.length} refs`,
          focus: { kind: "stub", id: stub.id },
          isStub: true,
        })
      }
    }

    if (items.length === 0) {
      fsDropdown.innerHTML = `<div class="kg-fs-drop-empty">No matching topics</div>`
      fsDropdown.hidden = false
      return
    }

    fsDropdown.innerHTML = ""
    for (const item of items) {
      const row = document.createElement("button")
      row.type = "button"
      row.className = `kg-fs-drop-item${item.isStub ? " is-stub" : ""}`
      const subjPill = item.subject
        ? `<span class="kt-subj-pill" data-subject="${item.subject}"><span class="kt-subj-dot"></span>${escapeHtml(getSubjectMeta(item.subject).shortLabel)}</span>`
        : ""
      row.innerHTML = `<span class="kg-fs-drop-top"><span class="kg-fs-drop-title">${escapeHtml(item.label)}</span>${subjPill}</span><span class="kg-fs-drop-sub">${escapeHtml(item.sub)}</span>`
      row.addEventListener("click", (e) => {
        e.stopPropagation()
        fsDropdown.hidden = true
        fsSearchInput.value = item.label
        void ensureFullscreenTree(item.focus)
        if (item.isStub) {
          showUnavailableNotice(item.label)
        }
      })
      fsDropdown.appendChild(row)
    }
    fsDropdown.hidden = false
  }

  fsSearchInput.addEventListener("focus", () => {
    if (graphData) void loadKnowledgeSearch(graphData)
  })
  fsSearchInput.addEventListener("input", () => {
    if (graphData) {
      void loadKnowledgeSearch(graphData).then(() => {
        if (document.activeElement === fsSearchInput && fsSearchInput.value.trim()) {
          renderJumpDropdown(fsSearchInput.value)
        }
      })
    }
    renderJumpDropdown(fsSearchInput.value)
  })
  fsSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && graphData && fsSearchInput.value.trim()) {
      e.preventDefault()
      const res = searchKnowledge(graphData, fsSearchInput.value)
      fsDropdown.hidden = true
      void ensureFullscreenTree(res.recommendedRoot)
    } else if (e.key === "Escape") {
      if (!fsDropdown.hidden) {
        e.stopPropagation()
        fsDropdown.hidden = true
      }
    }
  })
  fsSearchInput.addEventListener("blur", () => {
    window.setTimeout(() => {
      fsDropdown.hidden = true
    }, 180)
  })

  // Watch .global-graph-outer becoming active (from clicking .global-graph-icon or Cmd/Ctrl+G)
  if (globalOuter) {
    let wasActive = globalOuter.classList.contains("active")
    const observer = new MutationObserver(() => {
      const isNowActive = globalOuter.classList.contains("active")
      if (isNowActive && !wasActive) {
        resetFiltersUI()
        if (!pendingFromSearch) {
          fsSearchInput.value = ""
          fsDropdown.hidden = true
        }
        pendingFromSearch = false
        syncModeUI()
        if (mode === "tree") {
          void ensureFullscreenTree()
        }
      }
      wasActive = isNowActive
    })
    observer.observe(globalOuter, { attributes: true, attributeFilter: ["class"] })
    cleanups.push(() => observer.disconnect())
  }

  // Listen for handoff from SmartSearch ("Fullscreen" button)
  const onOpenKnowledgeTree = (evt: Event) => {
    const detail = (evt as CustomEvent<{ focus?: TreeFocus; query?: string }>).detail
    pendingFullscreenFocus = detail?.focus ?? null
    pendingFromSearch = true
    resetFiltersUI()
    fsSearchInput.value = detail?.query ?? ""
    fsDropdown.hidden = true

    mode = "tree"
    saveMode("tree")
    syncModeUI()

    if (globalOuter) {
      if (!globalOuter.classList.contains("active")) {
        const trigger = graphEl?.querySelector<HTMLButtonElement>(".global-graph-icon")
        if (trigger) {
          trigger.click()
        }
        // Guarantee active class even if plugin listener wasn't bound
        if (!globalOuter.classList.contains("active")) {
          globalOuter.classList.add("active")
        }
      }
      void ensureFullscreenTree(pendingFullscreenFocus ?? undefined)
    } else if (standaloneOuter) {
      standaloneOuter.classList.add("active")
      void ensureFullscreenTree(pendingFullscreenFocus ?? undefined)
    }
  }
  document.addEventListener("open-knowledge-tree", onOpenKnowledgeTree)
  cleanups.push(() => document.removeEventListener("open-knowledge-tree", onOpenKnowledgeTree))

  syncModeUI()
  if (hasNativeGraph && mode === "tree") {
    void ensureSidebarTree()
    // Lazily mount sidebar tree if the user later expands a collapsed right sidebar or resizes to desktop
    const onSidebarReveal = () => {
      if (mode === "tree" && !sidebarTree && isSidebarTreeVisible()) {
        void ensureSidebarTree()
      }
    }
    window.addEventListener("resize", onSidebarReveal, { passive: true })
    const rootObserver = new MutationObserver(onSidebarReveal)
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    cleanups.push(() => {
      window.removeEventListener("resize", onSidebarReveal)
      rootObserver.disconnect()
    })
  }

  return () => {
    sidebarTree?.destroy()
    sidebarTree = null
    fullscreenTree?.destroy()
    fullscreenTree = null
    for (const fn of cleanups) fn()
  }
}

let activeCleanup: (() => void) | null = null

function mountTreeGraphEnhancer() {
  activeCleanup?.()
  activeCleanup = setupTreeGraphEnhancer()
}

document.addEventListener("nav", () => {
  mountTreeGraphEnhancer()
})

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountTreeGraphEnhancer, { once: true })
} else {
  mountTreeGraphEnhancer()
}
