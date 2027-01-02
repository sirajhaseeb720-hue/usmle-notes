import {
  escapeHtml,
  getSuggestedTopics,
  highlightTextHtml,
  loadKnowledgeGraph,
  loadKnowledgeSearch,
  navigateToVaultSlug,
  resolveCurrentPageFocus,
  resolveNoteUrl,
  searchKnowledge,
  showUnavailableNotice,
} from "./knowledge-engine"
import { BranchingTreeView } from "./branching-tree"
import { KnowledgeGraphData, NoteSubject, TreeFocus } from "./knowledge-types"
import { getNoteSubject, getSubjectMeta } from "./subject-meta"

const OPEN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`
const SPARKLE_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`
const LOCK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`

interface FlatResultEntry {
  kind: "note" | "stub"
  slug?: string
  stubId?: string
  title: string
  hash?: string
  el: HTMLElement
}

const previewCache = new Map<string, string>()

async function fetchNotePreviewHtml(slug: string, tokens: string[]): Promise<string> {
  const url = resolveNoteUrl(slug)
  const key = url.pathname
  let rawHtml = previewCache.get(key)

  if (!rawHtml) {
    const res = await fetch(url.toString())
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const html = await res.text()
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, "text/html")
    const article = doc.querySelector("article")
    if (!article) return `<p class="ks-preview-empty">Preview unavailable for this page.</p>`

    article.querySelectorAll<HTMLImageElement>("img[src]").forEach((img) => {
      const src = img.getAttribute("src")
      if (src && !src.startsWith("http") && !src.startsWith("data:")) {
        img.src = new URL(src, url).toString()
      }
    })
    article.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
      const href = a.getAttribute("href")
      if (href && !href.startsWith("#") && !href.startsWith("http")) {
        a.href = new URL(href, url).toString()
      }
    })
    rawHtml = article.innerHTML
    previewCache.set(key, rawHtml)
  }

  if (tokens.length === 0) return rawHtml

  const wrapper = document.createElement("div")
  wrapper.innerHTML = rawHtml
  const validTokens = Array.from(new Set(tokens.filter((t) => t.length >= 2)))
  if (validTokens.length > 0) {
    const pattern = validTokens
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|")
    const re = new RegExp(`(${pattern})`, "gi")
    const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT)
    const textNodes: Text[] = []
    let curr = walker.nextNode()
    while (curr) {
      const parentTag = curr.parentElement?.tagName
      if (
        parentTag &&
        !["SCRIPT", "STYLE", "CODE", "PRE", "SVG"].includes(parentTag) &&
        !curr.parentElement?.closest(".mermaid, .katex") &&
        curr.nodeValue &&
        re.test(curr.nodeValue)
      ) {
        re.lastIndex = 0
        textNodes.push(curr as Text)
      }
      curr = walker.nextNode()
    }
    for (const tn of textNodes.slice(0, 60)) {
      const span = document.createElement("span")
      span.innerHTML = escapeHtml(tn.nodeValue ?? "").replace(re, '<mark class="ks-mark">$1</mark>')
      tn.replaceWith(span)
    }
  }
  return wrapper.innerHTML
}

function setupSmartSearch(): () => void {
  const searchEls = Array.from(document.querySelectorAll<HTMLElement>(".smart-search"))
  if (searchEls.length === 0) return () => {}

  const cleanups: Array<() => void> = []

  const primary = searchEls[0]
  const freshInDom = primary.querySelector<HTMLElement>(".search-container.ks-modal-backdrop")
  let container: HTMLElement | null = null

  if (freshInDom) {
    // Replace any stale portaled backdrop from a previous SPA page with the fresh one
    document
      .querySelectorAll("body > .ks-modal-backdrop[data-ks-portal='true']")
      .forEach((el) => el.remove())
    freshInDom.dataset.ksPortal = "true"
    document.body.appendChild(freshInDom)
    container = freshInDom
  } else {
    // Same-page re-mount (e.g. initial DOMContentLoaded followed by Quartz's initial "nav" event)
    container = document.querySelector<HTMLElement>(
      "body > .ks-modal-backdrop[data-ks-portal='true']",
    )
  }
  if (!container) return () => {}

  // Remove any duplicate modal containers from secondary .smart-search instances
  for (let i = 1; i < searchEls.length; i++) {
    searchEls[i].querySelectorAll(".ks-modal-backdrop").forEach((el) => el.remove())
  }

  const input = container.querySelector<HTMLInputElement>(".ks-input")
  const clearBtn = container.querySelector<HTMLButtonElement>(".ks-clear-btn")
  const closeBtn = container.querySelector<HTMLButtonElement>(".ks-close-btn")
  const resultsScroll = container.querySelector<HTMLElement>(".ks-results-scroll")
  const bodyEl = container.querySelector<HTMLElement>(".ks-body")
  const treeHost = container.querySelector<HTMLElement>(".ks-tree-host")
  const previewHost = container.querySelector<HTMLElement>(".ks-preview-host")
  const previewInner = container.querySelector<HTMLElement>(".ks-preview-inner")
  const expandGraphBtn = container.querySelector<HTMLButtonElement>(".ks-expand-graph-btn")
  const segBtns = Array.from(container.querySelectorAll<HTMLButtonElement>(".ks-seg-btn"))
  const mobileTabs = Array.from(container.querySelectorAll<HTMLButtonElement>(".ks-mobile-tab"))

  if (!input || !resultsScroll || !bodyEl || !treeHost || !previewHost || !previewInner) {
    return () => {
      for (const fn of cleanups) fn()
    }
  }

  let graphData: KnowledgeGraphData | null = null
  let treeView: BranchingTreeView | null = null
  let rightMode: "tree" | "preview" = "tree"
  let flatEntries: FlatResultEntry[] = []
  let activeIndex = -1
  let currentTokens: string[] = []
  let currentTreeFocus: TreeFocus = { kind: "vault" }
  let activePreviewSlug: string | null = null
  let previewReqId = 0

  const setRightMode = (mode: "tree" | "preview") => {
    rightMode = mode
    for (const btn of segBtns) {
      const isActive = btn.dataset.rightMode === mode
      btn.classList.toggle("is-active", isActive)
      btn.setAttribute("aria-selected", String(isActive))
    }
    treeHost.hidden = mode !== "tree"
    previewHost.hidden = mode !== "preview"
    if (mode === "tree") {
      requestAnimationFrame(() => treeView?.fitToView(false))
    } else if (activePreviewSlug) {
      void renderPreview(activePreviewSlug, currentTokens)
    } else {
      previewInner.innerHTML = `<div class="ks-preview-empty">Select a note to preview its contents.</div>`
    }
  }

  const setMobilePane = (pane: "results" | "tree" | "preview") => {
    bodyEl.dataset.mobilePane = pane === "results" ? "results" : "right"
    for (const tab of mobileTabs) {
      const isActive = tab.dataset.mobileTab === pane
      tab.classList.toggle("is-active", isActive)
      tab.setAttribute("aria-selected", String(isActive))
    }
    if (pane === "tree") {
      setRightMode("tree")
      requestAnimationFrame(() => treeView?.fitToView(false))
    } else if (pane === "preview") {
      setRightMode("preview")
    }
  }

  const syncListSelectionForSlug = (slug: string) => {
    const matchIdx = flatEntries.findIndex((e) => e.kind === "note" && e.slug === slug)
    if (matchIdx !== -1) {
      activeIndex = matchIdx
      flatEntries.forEach((entry, i) => {
        entry.el.classList.toggle("is-active", i === matchIdx)
        entry.el.setAttribute("aria-selected", String(i === matchIdx))
      })
      flatEntries[matchIdx].el.scrollIntoView({ block: "nearest" })
    }
  }

  const ensureTree = (focus: TreeFocus) => {
    if (!graphData) return
    currentTreeFocus = focus
    if (!treeView) {
      treeView = new BranchingTreeView({
        container: treeHost,
        graph: graphData,
        mode: "search",
        initialFocus: focus,
        onFocusChange: (next) => {
          currentTreeFocus = next
          if (next.kind === "note") {
            activePreviewSlug = next.slug
            syncListSelectionForSlug(next.slug)
            if (rightMode === "preview") void renderPreview(next.slug, currentTokens)
          }
        },
        onOpenNote: (slug) => {
          closeModal()
          navigateToVaultSlug(slug)
        },
      })
    } else {
      treeView.setFocus(focus, false)
    }
  }

  const showZeroResultsTreeState = (queryText: string) => {
    treeView?.destroy()
    treeView = null
    activePreviewSlug = null
    currentTreeFocus = { kind: "vault" }
    treeHost.innerHTML = `
      <div class="ks-tree-empty">
        <div class="ks-tree-empty-title">No matching branches for “${escapeHtml(queryText)}”</div>
        <p class="ks-tree-empty-sub">Clear your query or explore the full study vault tree.</p>
        <button type="button" class="ks-tree-empty-btn">Explore Full Vault</button>
      </div>
    `
    treeHost.querySelector<HTMLButtonElement>(".ks-tree-empty-btn")?.addEventListener("click", () => {
      input.value = ""
      updateClearBtn()
      renderEmptyState()
      input.focus()
    })
    previewInner.innerHTML = `<div class="ks-preview-empty">No matching note to preview.</div>`
  }

  const renderPreview = async (slug: string, tokens: string[], hash?: string) => {
    const req = ++previewReqId
    previewInner.innerHTML = `<div class="ks-preview-loading">Loading preview…</div>`
    try {
      const html = await fetchNotePreviewHtml(slug, tokens)
      if (req !== previewReqId) return
      const note = graphData?.notes[slug]
      const headerHtml = note
        ? `<div class="ks-preview-head">
            <div class="ks-preview-meta">
              <div class="ks-preview-crumb">${escapeHtml(note.folderPath.join(" › ") || "Note Vault")}</div>
              <h2 class="ks-preview-title">${escapeHtml(note.title)}</h2>
            </div>
            <button type="button" class="ks-preview-open-btn" data-open-slug="${escapeHtml(slug)}">Open Note ${OPEN_ICON}</button>
           </div>`
        : ""
      previewInner.innerHTML = `${headerHtml}<article class="ks-preview-article">${html}</article>`
      previewInner.dataset.mermaidRendered = "false"
      if (previewInner.querySelector(".mermaid")) {
        previewInner.dataset.mermaidRendered = "true"
        document.dispatchEvent(new CustomEvent("popover", { detail: { element: previewInner } }))
      }
      previewInner.querySelector<HTMLButtonElement>(".ks-preview-open-btn")?.addEventListener("click", () => {
        closeModal()
        navigateToVaultSlug(slug, hash)
      })
      const targetEl =
        (hash ? previewInner.querySelector(`[id="${CSS.escape(hash)}"]`) : null) ??
        previewInner.querySelector(".ks-mark")
      if (targetEl instanceof HTMLElement) {
        targetEl.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior })
      } else {
        previewHost.scrollTop = 0
      }
    } catch {
      if (req !== previewReqId) return
      previewInner.innerHTML = `<div class="ks-preview-empty">Could not load preview for this note.</div>`
    }
  }

  const setActiveEntry = (idx: number, syncTree = true) => {
    if (flatEntries.length === 0) {
      activeIndex = -1
      return
    }
    const bounded = ((idx % flatEntries.length) + flatEntries.length) % flatEntries.length
    activeIndex = bounded
    flatEntries.forEach((entry, i) => {
      entry.el.classList.toggle("is-active", i === bounded)
      entry.el.setAttribute("aria-selected", String(i === bounded))
    })
    const active = flatEntries[bounded]
    active.el.scrollIntoView({ block: "nearest" })

    if (active.kind === "note" && active.slug) {
      activePreviewSlug = active.slug
      if (syncTree) ensureTree({ kind: "note", slug: active.slug })
      if (rightMode === "preview") void renderPreview(active.slug, currentTokens, active.hash)
    } else if (active.kind === "stub" && active.stubId) {
      if (syncTree) ensureTree({ kind: "stub", id: active.stubId })
    }
  }

  const createNoteCard = (opts: {
    slug: string
    titleHtml: string
    branch: string
    subject?: NoteSubject
    snippetHtml?: string
    badge?: string
    reasons?: Array<{ type: string; label: string }>
    hash?: string
    isRelated?: boolean
  }): HTMLElement => {
    const card = document.createElement("div")
    card.className = `ks-card${opts.isRelated ? " ks-card-related" : ""}`
    if (opts.subject) card.dataset.subject = opts.subject
    card.setAttribute("role", "option")
    card.setAttribute("tabindex", "-1")

    const reasonsHtml = opts.reasons?.length
      ? `<div class="ks-reason-row">${opts.reasons
          .map((r) => `<span class="ks-reason-pill ks-reason-${escapeHtml(r.type)}">${escapeHtml(r.label)}</span>`)
          .join("")}</div>`
      : ""

    const subjectHtml = opts.subject
      ? `<span class="kt-subj-pill" data-subject="${opts.subject}"><span class="kt-subj-dot"></span>${escapeHtml(getSubjectMeta(opts.subject).shortLabel)}</span>`
      : ""
    const badgeHtml = opts.badge ? `<span class="ks-match-pill">${escapeHtml(opts.badge)}</span>` : ""

    card.innerHTML = `
      <div class="ks-card-main">
        <div class="ks-card-top">
          <div class="ks-card-title">${opts.titleHtml}</div>
          ${subjectHtml}
          ${badgeHtml}
        </div>
        ${opts.branch ? `<div class="ks-card-branch">${escapeHtml(opts.branch)}</div>` : ""}
        ${reasonsHtml}
        ${opts.snippetHtml ? `<p class="ks-card-snippet">${opts.snippetHtml}</p>` : ""}
      </div>
      <button type="button" class="ks-card-open" title="Open note" aria-label="Open note">${OPEN_ICON}</button>
    `

    card.querySelector<HTMLButtonElement>(".ks-card-open")?.addEventListener("click", (e) => {
      e.stopPropagation()
      closeModal()
      navigateToVaultSlug(opts.slug, opts.hash)
    })

    return card
  }

  const renderEmptyState = () => {
    if (!graphData) return
    flatEntries = []
    activeIndex = -1
    currentTokens = []
    resultsScroll.innerHTML = ""

    const pageFocus = resolveCurrentPageFocus(graphData)

    const suggestions = getSuggestedTopics(graphData)
    if (suggestions.length > 0) {
      const quickSection = document.createElement("div")
      quickSection.className = "ks-section ks-quick-section"
      quickSection.innerHTML = `<div class="ks-section-head"><span>Try Searching</span></div>`
      const chips = document.createElement("div")
      chips.className = "ks-chip-row"
      for (const topic of suggestions) {
        const chip = document.createElement("button")
        chip.type = "button"
        chip.className = "ks-suggest-chip"
        chip.textContent = topic
        chip.addEventListener("click", () => {
          input.value = topic
          updateClearBtn()
          runQuery(topic)
          input.focus()
        })
        chips.appendChild(chip)
      }
      quickSection.appendChild(chips)
      resultsScroll.appendChild(quickSection)
    }

    if (pageFocus.kind === "note") {
      const note = graphData.notes[pageFocus.slug]
      if (note && note.related.length > 0) {
        const sec = document.createElement("div")
        sec.className = "ks-section"
        sec.innerHTML = `<div class="ks-section-head ks-section-related">${SPARKLE_ICON}<span>Related to ${escapeHtml(note.title)}</span></div>`
        for (const rel of note.related.slice(0, 6)) {
          const target = graphData.notes[rel.slug]
          if (!target) continue
          const card = createNoteCard({
            slug: target.slug,
            titleHtml: escapeHtml(target.title),
            branch: target.folderPath.join(" › "),
            subject: getNoteSubject(target),
            reasons: rel.reasons,
            isRelated: true,
          })
          const entryIdx = flatEntries.length
          flatEntries.push({ kind: "note", slug: target.slug, title: target.title, el: card })
          card.addEventListener("click", () => setActiveEntry(entryIdx, true))
          card.addEventListener("dblclick", () => {
            closeModal()
            navigateToVaultSlug(target.slug)
          })
          sec.appendChild(card)
        }
        resultsScroll.appendChild(sec)
      }
      activePreviewSlug = pageFocus.slug
      ensureTree(pageFocus)
    } else {
      const sec = document.createElement("div")
      sec.className = "ks-section"
      sec.innerHTML = `<div class="ks-section-head"><span>All Notes</span><span class="ks-section-count">${Object.keys(graphData.notes).length}</span></div>`
      const sorted = Object.values(graphData.notes).sort((a, b) => a.title.localeCompare(b.title))
      for (const note of sorted.slice(0, 12)) {
        const card = createNoteCard({
          slug: note.slug,
          titleHtml: escapeHtml(note.title),
          branch: note.folderPath.join(" › "),
          subject: getNoteSubject(note),
          snippetHtml: escapeHtml(note.excerpt),
        })
        const entryIdx = flatEntries.length
        flatEntries.push({ kind: "note", slug: note.slug, title: note.title, el: card })
        card.addEventListener("click", () => setActiveEntry(entryIdx, true))
        card.addEventListener("dblclick", () => {
          closeModal()
          navigateToVaultSlug(note.slug)
        })
        sec.appendChild(card)
      }
      resultsScroll.appendChild(sec)
      if (sorted[0]) activePreviewSlug = sorted[0].slug
      ensureTree(pageFocus)
    }
  }

  const runQuery = (raw: string) => {
    if (!graphData) return
    const trimmed = raw.trim()
    if (!trimmed) {
      renderEmptyState()
      return
    }

    const fallbackFocus = resolveCurrentPageFocus(graphData)
    const res = searchKnowledge(graphData, trimmed, fallbackFocus)
    currentTokens = res.tokens
    flatEntries = []
    activeIndex = -1
    resultsScroll.innerHTML = ""

    // Check matching unpublished stubs (e.g., searching "vancomycin" or "endocarditis")
    const qLower = trimmed.toLowerCase()
    const matchedStubs = Object.values(graphData.stubs).filter(
      (s) =>
        s.title.toLowerCase().includes(qLower) ||
        (res.tokens.length > 0 && res.tokens.every((t) => s.title.toLowerCase().includes(t))),
    )
    const isDirectStubSearch =
      matchedStubs.length > 0 &&
      !res.directMatches.some((m) => m.matchKind === "title" || m.matchKind === "alias")

    const appendStubSection = () => {
      if (matchedStubs.length === 0) return
      const sec = document.createElement("div")
      sec.className = "ks-section"
      sec.innerHTML = `<div class="ks-section-head ks-section-stub">${LOCK_ICON}<span>Unpublished Topic Referenced</span></div>`
      for (const stub of matchedStubs.slice(0, 3)) {
        const card = document.createElement("div")
        card.className = "ks-card ks-card-stub"
        card.setAttribute("role", "option")
        card.setAttribute("tabindex", "-1")
        card.innerHTML = `
          <div class="ks-card-main">
            <div class="ks-card-top">
              <div class="ks-card-title">${highlightTextHtml(stub.title, res.tokens)}</div>
              <span class="ks-stub-pill">Unavailable for now</span>
            </div>
            <div class="ks-card-branch">Mentioned in ${stub.referencedBy.map((s) => graphData!.notes[s]?.title ?? s).join(", ")}</div>
          </div>
          <button type="button" class="ks-card-open ks-card-open-stub" title="Unavailable for now" aria-label="Unavailable for now">${LOCK_ICON}</button>
        `
        const entryIdx = flatEntries.length
        flatEntries.push({ kind: "stub", stubId: stub.id, title: stub.title, el: card })
        card.addEventListener("click", () => setActiveEntry(entryIdx, true))
        card.addEventListener("dblclick", () => showUnavailableNotice(stub.title))
        card.querySelector(".ks-card-open")?.addEventListener("click", (e) => {
          e.stopPropagation()
          showUnavailableNotice(stub.title)
        })
        sec.appendChild(card)
      }
      resultsScroll.appendChild(sec)
    }

    // Surface unpublished stub card right at the top when the user directly searched an unpublished topic!
    if (isDirectStubSearch) {
      appendStubSection()
    }

    // 1. Direct Matches
    if (res.directMatches.length > 0) {
      const sec = document.createElement("div")
      sec.className = "ks-section"
      sec.innerHTML = `<div class="ks-section-head"><span>Direct Matches</span><span class="ks-section-count">${res.directMatches.length}</span></div>`

      for (const m of res.directMatches) {
        const note = graphData.notes[m.slug]
        if (!note) continue
        let badge: string | undefined
        if (m.matchedAlias) badge = `aka ${m.matchedAlias}`
        else if (m.matchedHeading) badge = `§ ${m.matchedHeading.text}`
        else if (m.matchedTag) badge = `#${m.matchedTag.split("/").pop()}`

        const card = createNoteCard({
          slug: note.slug,
          titleHtml: highlightTextHtml(note.title, res.tokens),
          branch: note.folderPath.join(" › "),
          subject: getNoteSubject(note),
          snippetHtml: m.snippet,
          badge,
          hash: m.matchedHeading?.slug,
        })
        const entryIdx = flatEntries.length
        flatEntries.push({
          kind: "note",
          slug: note.slug,
          title: note.title,
          hash: m.matchedHeading?.slug,
          el: card,
        })
        card.addEventListener("click", () => setActiveEntry(entryIdx, true))
        card.addEventListener("dblclick", () => {
          closeModal()
          navigateToVaultSlug(note.slug, m.matchedHeading?.slug)
        })
        sec.appendChild(card)
      }
      resultsScroll.appendChild(sec)
    }

    // 2. Related & Helpful to Understand
    if (res.relatedMatches.length > 0) {
      const sec = document.createElement("div")
      sec.className = "ks-section ks-section-related-wrap"
      sec.innerHTML = `<div class="ks-section-head ks-section-related">${SPARKLE_ICON}<span>Related to Understand</span><span class="ks-section-count">${res.relatedMatches.length}</span></div>`

      for (const rel of res.relatedMatches) {
        const note = graphData.notes[rel.slug]
        if (!note) continue
        const card = createNoteCard({
          slug: note.slug,
          titleHtml: escapeHtml(note.title),
          branch: note.folderPath.join(" › "),
          subject: getNoteSubject(note),
          reasons: rel.reasons,
          isRelated: true,
        })
        const entryIdx = flatEntries.length
        flatEntries.push({ kind: "note", slug: note.slug, title: note.title, el: card })
        card.addEventListener("click", () => setActiveEntry(entryIdx, true))
        card.addEventListener("dblclick", () => {
          closeModal()
          navigateToVaultSlug(note.slug)
        })
        sec.appendChild(card)
      }
      resultsScroll.appendChild(sec)
    }

    if (!isDirectStubSearch) {
      appendStubSection()
    }

    if (flatEntries.length === 0 && res.matchingFolders.length === 0) {
      resultsScroll.innerHTML = `
        <div class="ks-empty-state">
          <div class="ks-empty-title">No matching notes for “${escapeHtml(trimmed)}”</div>
          <p class="ks-empty-sub">Try a medical alias (e.g. MRSA, CN V), a broader topic (e.g. poisoning, microbiology), or a #tag.</p>
        </div>
      `
      showZeroResultsTreeState(trimmed)
      return
    }

    // Smart auto-rooting: if directly searching an unpublished stub, root on the stub!
    const rootFocus: TreeFocus =
      isDirectStubSearch && matchedStubs[0]
        ? { kind: "stub", id: matchedStubs[0].id }
        : res.recommendedRoot

    ensureTree(rootFocus)
    if (flatEntries.length > 0) {
      setActiveEntry(0, false)
      const firstNote = flatEntries.find((e) => e.kind === "note" && e.slug)
      if (firstNote?.slug) {
        activePreviewSlug = firstNote.slug
        if (rightMode === "preview") {
          void renderPreview(firstNote.slug, currentTokens, firstNote.hash)
        }
      }
    }
  }

  const updateClearBtn = () => {
    if (clearBtn) clearBtn.hidden = input.value.length === 0
  }

  const openModal = async (prefill = "") => {
    container.classList.add("active")
    document.querySelectorAll(".search-button").forEach((b) => b.setAttribute("aria-expanded", "true"))
    setMobilePane("results")
    if (prefill) {
      input.value = prefill
    }
    updateClearBtn()
    input.focus()
    input.select()

    if (!graphData) {
      resultsScroll.innerHTML = `<div class="ks-preview-loading">Loading knowledge index…</div>`
      const [g] = await Promise.all([loadKnowledgeGraph(), loadKnowledgeSearch()])
      graphData = g
    } else {
      // Ensure lazy search text is hydrated if graph was loaded earlier by sidebar tree
      void loadKnowledgeSearch(graphData).then(() => {
        if (container.classList.contains("active") && input.value.trim()) {
          runQuery(input.value)
        }
      })
    }
    if (!graphData) {
      resultsScroll.innerHTML = `<div class="ks-empty-state"><div class="ks-empty-title">Knowledge index unavailable</div></div>`
      return
    }
    if (input.value.trim()) {
      runQuery(input.value)
    } else {
      renderEmptyState()
    }
    requestAnimationFrame(() => treeView?.fitToView(false))
  }

  const closeModal = () => {
    container.classList.remove("active")
    document.querySelectorAll(".search-button").forEach((b) => b.setAttribute("aria-expanded", "false"))
  }

  for (const sEl of searchEls) {
    const btn = sEl.querySelector<HTMLButtonElement>(".search-button")
    if (!btn) continue
    const onBtnClick = () => void openModal()
    btn.addEventListener("click", onBtnClick)
    cleanups.push(() => btn.removeEventListener("click", onBtnClick))
  }

  const onBackdropClick = (e: MouseEvent) => {
    if (e.target === container) closeModal()
  }
  container.addEventListener("click", onBackdropClick)
  cleanups.push(() => container.removeEventListener("click", onBackdropClick))

  const onCloseClick = (e: MouseEvent) => {
    e.stopPropagation()
    closeModal()
  }
  closeBtn?.addEventListener("click", onCloseClick)
  cleanups.push(() => closeBtn?.removeEventListener("click", onCloseClick))

  const onClearClick = () => {
    input.value = ""
    updateClearBtn()
    renderEmptyState()
    input.focus()
  }
  clearBtn?.addEventListener("click", onClearClick)
  cleanups.push(() => clearBtn?.removeEventListener("click", onClearClick))

  let inputTimer: number | null = null
  const onInput = () => {
    updateClearBtn()
    if (inputTimer !== null) window.clearTimeout(inputTimer)
    inputTimer = window.setTimeout(() => {
      inputTimer = null
      runQuery(input.value)
    }, 60)
  }
  input.addEventListener("input", onInput)
  cleanups.push(() => {
    input.removeEventListener("input", onInput)
    if (inputTimer !== null) window.clearTimeout(inputTimer)
  })

  for (const btn of segBtns) {
    const onSeg = () => {
      const m = btn.dataset.rightMode === "preview" ? "preview" : "tree"
      setRightMode(m)
    }
    btn.addEventListener("click", onSeg)
    cleanups.push(() => btn.removeEventListener("click", onSeg))
  }

  for (const tab of mobileTabs) {
    const onTab = () => {
      const p = (tab.dataset.mobileTab as "results" | "tree" | "preview") ?? "results"
      setMobilePane(p)
    }
    tab.addEventListener("click", onTab)
    cleanups.push(() => tab.removeEventListener("click", onTab))
  }

  // Expand to Fullscreen Tree Graph (defer past current click bubble so Graph's outside-click handler doesn't cancel it!)
  const onExpandGraph = (e: MouseEvent) => {
    e.stopPropagation()
    const focusToHandOff = currentTreeFocus
    const queryText = input.value.trim()
    closeModal()
    window.setTimeout(() => {
      document.dispatchEvent(
        new CustomEvent("open-knowledge-tree", {
          detail: { focus: focusToHandOff, query: queryText },
        }),
      )
    }, 0)
  }
  expandGraphBtn?.addEventListener("click", onExpandGraph)
  cleanups.push(() => expandGraphBtn?.removeEventListener("click", onExpandGraph))

  const onKeyDown = (e: KeyboardEvent) => {
    const isActive = container.classList.contains("active")
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault()
      if (isActive) {
        closeModal()
      } else {
        void openModal(e.shiftKey ? "#" : "")
      }
      return
    }
    if (!isActive) return

    if (e.key === "Escape") {
      e.preventDefault()
      closeModal()
      return
    }
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveEntry(activeIndex + 1, true)
      return
    }
    if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveEntry(activeIndex <= 0 ? flatEntries.length - 1 : activeIndex - 1, true)
      return
    }
    if (e.key === "Enter" && document.activeElement === input) {
      const chosen = flatEntries[activeIndex] ?? flatEntries[0]
      if (!chosen) return
      e.preventDefault()
      if (chosen.kind === "stub") {
        showUnavailableNotice(chosen.title)
      } else if (chosen.slug) {
        closeModal()
        navigateToVaultSlug(chosen.slug, chosen.hash)
      }
    }
  }
  document.addEventListener("keydown", onKeyDown)
  cleanups.push(() => document.removeEventListener("keydown", onKeyDown))

  return () => {
    treeView?.destroy()
    treeView = null
    for (const fn of cleanups) fn()
  }
}

let activeCleanup: (() => void) | null = null

function mountSmartSearch() {
  activeCleanup?.()
  activeCleanup = setupSmartSearch()
}

document.addEventListener("nav", () => {
  mountSmartSearch()
})

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountSmartSearch, { once: true })
} else {
  mountSmartSearch()
}
