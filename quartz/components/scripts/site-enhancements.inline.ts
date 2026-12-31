const CLOSE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`

const EXIT_READER_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`

const mobileMql = window.matchMedia("(max-width: 800px)")

function dispatchEscape() {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
}

function hasActiveModal(): boolean {
  return Boolean(
    document.querySelector(
      ".search-container.active, .global-graph-outer.active, #mermaid-container.active",
    ),
  )
}

function closeMobileExplorer() {
  const explorers = document.querySelectorAll<HTMLElement>(".explorer")
  for (const explorer of explorers) {
    explorer.classList.add("collapsed")
    const toggle = explorer.querySelector<HTMLButtonElement>(".mobile-explorer")
    if (toggle) toggle.setAttribute("aria-expanded", "false")
  }
  document.documentElement.classList.remove("mobile-no-scroll", "lock-scroll")
  document.body.classList.remove("mobile-no-scroll", "lock-scroll")
}

function syncExplorerForViewport(isMobile: boolean) {
  const explorers = document.querySelectorAll<HTMLElement>(".explorer")
  if (isMobile) {
    closeMobileExplorer()
  } else {
    document.documentElement.classList.remove("mobile-no-scroll", "lock-scroll")
    document.body.classList.remove("mobile-no-scroll", "lock-scroll")
    for (const explorer of explorers) {
      explorer.classList.remove("collapsed")
      const desktopToggle = explorer.querySelector<HTMLButtonElement>(".desktop-explorer")
      if (desktopToggle) desktopToggle.setAttribute("aria-expanded", "true")
    }
  }
}

function enhanceCollapsibleCallouts(root: Document | Element = document) {
  const titles = root.querySelectorAll<HTMLElement>(".callout.is-collapsible > .callout-title")
  for (const title of titles) {
    const callout = title.parentElement
    if (!callout || title.dataset.a11yEnhanced === "true") continue
    title.dataset.a11yEnhanced = "true"
    title.setAttribute("role", "button")
    title.setAttribute("tabindex", "0")

    const syncExpanded = () => {
      title.setAttribute("aria-expanded", String(!callout.classList.contains("is-collapsed")))
    }
    syncExpanded()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        title.click()
      }
    }
    const onClick = () => {
      queueMicrotask(syncExpanded)
    }

    title.addEventListener("keydown", onKeyDown)
    title.addEventListener("click", onClick)
    if (root === document) {
      window.addCleanup(() => {
        title.removeEventListener("keydown", onKeyDown)
        title.removeEventListener("click", onClick)
      })
    }
  }
}

function setupReaderModeExit(rootEl: HTMLElement): () => void {
  document.querySelectorAll(".reader-mode-exit-pill").forEach((el) => el.remove())

  const pill = document.createElement("button")
  pill.type = "button"
  pill.className = "reader-mode-exit-pill"
  pill.setAttribute("aria-label", "Exit reader mode")
  pill.innerHTML = `${EXIT_READER_ICON}<span>Exit Reader Mode</span>`
  rootEl.appendChild(pill)

  const onClick = () => {
    const toggle = document.querySelector<HTMLButtonElement>(".readermode")
    if (toggle) {
      toggle.click()
    } else {
      document.documentElement.setAttribute("reader-mode", "off")
    }
  }

  pill.addEventListener("click", onClick)
  return () => {
    pill.removeEventListener("click", onClick)
    pill.remove()
  }
}

function setupModalCloseButtons(): () => void {
  const cleanups: Array<() => void> = []

  // Search modal close button
  for (const prompt of document.querySelectorAll<HTMLElement>(".search-prompt")) {
    prompt.querySelectorAll(".search-close-btn").forEach((el) => el.remove())
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "modal-close-btn search-close-btn"
    btn.setAttribute("aria-label", "Close search")
    btn.title = "Close (Esc)"
    btn.innerHTML = CLOSE_ICON
    const onClick = (e: MouseEvent) => {
      e.stopPropagation()
      dispatchEscape()
    }
    btn.addEventListener("click", onClick)
    prompt.appendChild(btn)
    cleanups.push(() => {
      btn.removeEventListener("click", onClick)
      btn.remove()
    })
  }

  // Global Graph modal close button + hint (mounted on .global-graph-outer so PixiJS canvas init doesn't wipe them)
  for (const graphOuter of document.querySelectorAll<HTMLElement>(".global-graph-outer")) {
    graphOuter.querySelectorAll(".graph-close-btn, .global-graph-hint").forEach((el) => el.remove())

    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "modal-close-btn graph-close-btn"
    btn.setAttribute("aria-label", "Close global graph")
    btn.title = "Close (Esc)"
    btn.innerHTML = CLOSE_ICON
    const onClick = (e: MouseEvent) => {
      e.stopPropagation()
      dispatchEscape()
    }
    btn.addEventListener("click", onClick)
    graphOuter.appendChild(btn)

    const hint = document.createElement("div")
    hint.className = "global-graph-hint"
    hint.textContent = "Drag to pan · Scroll to zoom · Esc to close"
    graphOuter.appendChild(hint)

    cleanups.push(() => {
      btn.removeEventListener("click", onClick)
      btn.remove()
      hint.remove()
    })
  }

  // Mermaid lightbox close button
  for (const space of document.querySelectorAll<HTMLElement>(".mermaid-diagram #mermaid-space")) {
    space.querySelectorAll(".mermaid-close-btn").forEach((el) => el.remove())
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "modal-close-btn mermaid-close-btn"
    btn.setAttribute("aria-label", "Close diagram")
    btn.title = "Close (Esc)"
    btn.innerHTML = CLOSE_ICON
    const onClick = (e: MouseEvent) => {
      e.stopPropagation()
      dispatchEscape()
      const container = space.closest("#mermaid-container")
      if (container?.classList.contains("active")) {
        container.classList.remove("active")
      }
    }
    btn.addEventListener("click", onClick)
    space.appendChild(btn)
    cleanups.push(() => {
      btn.removeEventListener("click", onClick)
      btn.remove()
    })
  }

  // Mobile Explorer header + close button
  for (const explorer of document.querySelectorAll<HTMLElement>(".explorer")) {
    const content = explorer.querySelector<HTMLElement>(".explorer-content")
    if (!content) continue
    content.querySelectorAll(".mobile-explorer-header").forEach((el) => el.remove())

    const header = document.createElement("div")
    header.className = "mobile-explorer-header"
    const title = document.createElement("span")
    title.className = "mobile-explorer-title"
    title.textContent = "Explorer"
    const closeBtn = document.createElement("button")
    closeBtn.type = "button"
    closeBtn.className = "modal-close-btn mobile-explorer-close"
    closeBtn.setAttribute("aria-label", "Close explorer")
    closeBtn.title = "Close (Esc)"
    closeBtn.innerHTML = CLOSE_ICON

    const onClose = (e: MouseEvent) => {
      e.stopPropagation()
      const toggle = explorer.querySelector<HTMLButtonElement>(".mobile-explorer")
      if (toggle && !explorer.classList.contains("collapsed")) {
        toggle.click()
      } else {
        closeMobileExplorer()
      }
    }
    closeBtn.addEventListener("click", onClose)
    header.append(title, closeBtn)
    content.prepend(header)

    cleanups.push(() => {
      closeBtn.removeEventListener("click", onClose)
      header.remove()
    })
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupSearchMermaidRendering(): () => void {
  const cleanups: Array<() => void> = []
  for (const preview of document.querySelectorAll<HTMLElement>(".search-preview")) {
    const observer = new MutationObserver(() => {
      const inner = preview.querySelector<HTMLElement>(".preview-inner")
      if (!inner || inner.dataset.mermaidRendered === "true") return
      if (inner.querySelector(".mermaid")) {
        inner.dataset.mermaidRendered = "true"
        document.dispatchEvent(new CustomEvent("popover", { detail: { element: inner } }))
      }
    })
    observer.observe(preview, { childList: true, subtree: true })
    cleanups.push(() => observer.disconnect())
  }
  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupTableScrollCues(): () => void {
  const cleanups: Array<() => void> = []

  for (const container of document.querySelectorAll<HTMLElement>(".table-container")) {
    const update = () => {
      const maxScroll = container.scrollWidth - container.clientWidth
      const scrollable = maxScroll > 2
      if (scrollable) {
        container.setAttribute("data-scrollable", "true")
        container.setAttribute("data-scroll-left", container.scrollLeft > 4 ? "true" : "false")
        container.setAttribute(
          "data-scroll-right",
          container.scrollLeft < maxScroll - 4 ? "true" : "false",
        )
      } else {
        container.removeAttribute("data-scrollable")
        container.removeAttribute("data-scroll-left")
        container.removeAttribute("data-scroll-right")
      }
    }

    update()
    container.addEventListener("scroll", update, { passive: true })

    let ro: ResizeObserver | undefined
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update)
      ro.observe(container)
      const table = container.querySelector("table")
      if (table) ro.observe(table)
    }

    cleanups.push(() => {
      container.removeEventListener("scroll", update)
      ro?.disconnect()
    })
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupOverflowFadeFix(): () => void {
  const cleanups: Array<() => void> = []

  for (const list of document.querySelectorAll<HTMLElement>("ul.overflow, ol.overflow")) {
    const update = () => {
      // Only show bottom fade mask when content meaningfully overflows (beyond the 8px .overflow-end
      // sentinel) AND the list viewport is tall enough that fading won't ghost a single visible item.
      const scrollable = list.scrollHeight > list.clientHeight + 10 && list.clientHeight >= 72
      if (scrollable) {
        list.setAttribute("data-scrollable", "true")
      } else {
        list.removeAttribute("data-scrollable")
        list.classList.remove("gradient-active")
      }
    }

    update()
    // Re-check after initial paint / async Explorer & Backlinks hydration
    const timer = window.setTimeout(update, 150)

    let ro: ResizeObserver | undefined
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update)
      ro.observe(list)
    }

    cleanups.push(() => {
      window.clearTimeout(timer)
      ro?.disconnect()
    })
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupBrokenLinks(): () => void {
  const cleanups: Array<() => void> = []

  for (const link of document.querySelectorAll<HTMLAnchorElement>("a.internal.broken")) {
    const rawHref = link.getAttribute("href")
    if (rawHref) {
      link.dataset.unpublishedHref = rawHref
      link.removeAttribute("href")
    }
    link.setAttribute("role", "link")
    link.setAttribute("title", "Note not yet published")
    link.setAttribute("aria-disabled", "true")
    link.setAttribute("tabindex", "-1")
    link.dataset.routerIgnore = "true"
    link.dataset.noPopover = "true"

    const onClick = (e: MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
    }
    link.addEventListener("click", onClick)
    cleanups.push(() => link.removeEventListener("click", onClick))
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupNotFoundSearchButton(): () => void {
  const cleanups: Array<() => void> = []
  for (const btn of document.querySelectorAll<HTMLButtonElement>(".not-found-search-btn")) {
    const onClick = () => {
      document.querySelector<HTMLButtonElement>(".search-button")?.click()
    }
    btn.addEventListener("click", onClick)
    cleanups.push(() => btn.removeEventListener("click", onClick))
  }
  return () => {
    for (const fn of cleanups) fn()
  }
}

function setupSiteEnhancements() {
  const rootEl = document.getElementById("quartz-root")
  const cleanups: Array<() => void> = []

  if (mobileMql.matches) {
    closeMobileExplorer()
  }

  if (rootEl) {
    cleanups.push(setupReaderModeExit(rootEl))
  }
  cleanups.push(setupModalCloseButtons())
  cleanups.push(setupSearchMermaidRendering())
  cleanups.push(setupTableScrollCues())
  cleanups.push(setupOverflowFadeFix())
  cleanups.push(setupBrokenLinks())
  cleanups.push(setupNotFoundSearchButton())
  enhanceCollapsibleCallouts(document)

  window.addCleanup(() => {
    for (const fn of cleanups) fn()
  })
}

mobileMql.addEventListener("change", (e) => {
  syncExplorerForViewport(e.matches)
})

document.addEventListener("readermodechange", (e) => {
  if (e.detail?.mode === "on") {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    if (mobileMql.matches) {
      closeMobileExplorer()
    }
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return
  if (hasActiveModal()) return

  if (mobileMql.matches) {
    const openExplorer = document.querySelector<HTMLElement>(".explorer:not(.collapsed)")
    if (openExplorer) {
      e.preventDefault()
      const toggle = openExplorer.querySelector<HTMLButtonElement>(".mobile-explorer")
      if (toggle) toggle.click()
      else closeMobileExplorer()
      return
    }
  }

  if (document.documentElement.getAttribute("reader-mode") === "on") {
    e.preventDefault()
    const toggle = document.querySelector<HTMLButtonElement>(".readermode")
    if (toggle) toggle.click()
    else document.documentElement.setAttribute("reader-mode", "off")
  }
})

document.addEventListener("nav", setupSiteEnhancements)
document.addEventListener("render", () => enhanceCollapsibleCallouts(document))
document.addEventListener("popover", (e) => {
  if (e.detail?.element) enhanceCollapsibleCallouts(e.detail.element)
})
