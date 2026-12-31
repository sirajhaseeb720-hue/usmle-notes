type Side = "left" | "right"

const MOBILE_BREAKPOINT = 800
const DESKTOP_BREAKPOINT = 1200
const PAGE_MAX_WIDTH = 1500

const DEFAULTS: Record<Side, number> = {
  left: 320,
  right: 320,
}

const MIN_WIDTHS: Record<Side, number> = {
  left: 220,
  right: 200,
}

const MAX_WIDTH = 560
const TABLET_MAX_LEFT = 340
const MIN_CENTER_DESKTOP = 360
const MIN_CENTER_TABLET = 360

const STORAGE_KEYS: Record<Side, { width: string; collapsed: string }> = {
  left: {
    width: "quartz-sidebar-left-width",
    collapsed: "quartz-sidebar-left-collapsed",
  },
  right: {
    width: "quartz-sidebar-right-width",
    collapsed: "quartz-sidebar-right-collapsed",
  },
}

const CSS_VARS: Record<Side, string> = {
  left: "--left-sidebar-width",
  right: "--right-sidebar-width",
}

const COLLAPSED_ATTRS: Record<Side, string> = {
  left: "data-left-sidebar",
  right: "data-right-sidebar",
}

const IS_MAC =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "")

const PANEL_LEFT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="sidebar-pane-fill" x="3.5" y="3.5" width="5.5" height="17" rx="1.5" stroke="none"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>`

const PANEL_RIGHT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="sidebar-pane-fill" x="15" y="3.5" width="5.5" height="17" rx="1.5" stroke="none"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></svg>`

const HOME_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`

const SEARCH_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`

const TUNE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/></svg>`

const THEME_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`

const storedWidths: Record<Side, number> = {
  left: readStoredWidth("left"),
  right: readStoredWidth("right"),
}

function readStoredWidth(side: Side): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[side].width)
    if (raw) {
      const n = Number(raw)
      if (Number.isFinite(n)) {
        return Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTHS[side], n)))
      }
    }
  } catch {}
  return DEFAULTS[side]
}

function writeStoredWidth(side: Side, width: number) {
  try {
    localStorage.setItem(STORAGE_KEYS[side].width, String(Math.round(width)))
  } catch {}
}

function isCollapsed(side: Side): boolean {
  return document.documentElement.getAttribute(COLLAPSED_ATTRS[side]) === "collapsed"
}

function setCollapsed(side: Side, collapsed: boolean) {
  const root = document.documentElement
  if (collapsed) {
    root.setAttribute(COLLAPSED_ATTRS[side], "collapsed")
  } else {
    root.removeAttribute(COLLAPSED_ATTRS[side])
  }
  try {
    localStorage.setItem(STORAGE_KEYS[side].collapsed, collapsed ? "true" : "false")
  } catch {}
  clampWidthsToViewport()
  syncToggleButtons()
}

function getViewportMode(): "mobile" | "tablet" | "desktop" {
  const w = window.innerWidth
  if (w <= MOBILE_BREAKPOINT) return "mobile"
  if (w <= DESKTOP_BREAKPOINT) return "tablet"
  return "desktop"
}

/** Reliable available grid container width — never uses a mid-transition rect that may overflow. */
function getContainerWidth(mode: "tablet" | "desktop"): number {
  const viewportW = Math.min(
    window.innerWidth,
    document.documentElement.clientWidth || window.innerWidth,
  )
  const bounded = Math.min(viewportW, PAGE_MAX_WIDTH)
  // Tablet #quartz-body has 1rem (16px) left + right padding
  return mode === "tablet" ? Math.max(0, bounded - 32) : bounded
}

function getMaxWidthForSide(side: Side): number {
  const mode = getViewportMode()
  if (mode === "mobile") return DEFAULTS[side]
  const containerWidth = getContainerWidth(mode)

  if (mode === "tablet") {
    const cap = Math.min(TABLET_MAX_LEFT, Math.floor(containerWidth * 0.34))
    return Math.min(
      cap,
      Math.max(MIN_WIDTHS[side], Math.floor(containerWidth - MIN_CENTER_TABLET - 16)),
    )
  }

  const otherSide: Side = side === "left" ? "right" : "left"
  const otherSidebar = document.querySelector(`.sidebar.${otherSide}`)
  const otherVisible = !isCollapsed(otherSide) && sidebarHasContent(otherSidebar)
  const otherWidth = otherVisible ? getAppliedWidth(otherSide) : 0
  const available = Math.floor(containerWidth - otherWidth - MIN_CENTER_DESKTOP - 16)
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTHS[side], available))
}

function getAppliedWidth(side: Side): number {
  const raw = document.documentElement.style.getPropertyValue(CSS_VARS[side])
  const parsed = Number.parseFloat(raw)
  return Number.isFinite(parsed) ? parsed : storedWidths[side]
}

function applyWidth(side: Side, width: number, persist: boolean) {
  const maxAllowed = getMaxWidthForSide(side)
  const clamped = Math.round(Math.min(maxAllowed, Math.max(MIN_WIDTHS[side], width)))
  document.documentElement.style.setProperty(CSS_VARS[side], `${clamped}px`)
  if (persist) {
    storedWidths[side] = clamped
    writeStoredWidth(side, clamped)
  }
  updateHandleAria(side, clamped, maxAllowed)
}

function clampWidthsToViewport() {
  const mode = getViewportMode()
  if (mode === "mobile") return

  const containerWidth = getContainerWidth(mode)

  if (mode === "tablet") {
    const maxLeft = getMaxWidthForSide("left")
    const left = Math.round(Math.min(maxLeft, Math.max(MIN_WIDTHS.left, storedWidths.left)))
    document.documentElement.style.setProperty(CSS_VARS.left, `${left}px`)
    updateHandleAria("left", left, maxLeft)
    return
  }

  const leftOpen =
    !isCollapsed("left") && sidebarHasContent(document.querySelector(".sidebar.left"))
  const rightOpen =
    !isCollapsed("right") && sidebarHasContent(document.querySelector(".sidebar.right"))
  let left = storedWidths.left
  let right = storedWidths.right

  if (leftOpen && rightOpen) {
    const maxTotal = Math.max(
      MIN_WIDTHS.left + MIN_WIDTHS.right,
      Math.floor(containerWidth - MIN_CENTER_DESKTOP - 16),
    )
    if (left + right > maxTotal) {
      const overflow = left + right - maxTotal
      const leftShrinkable = Math.max(0, left - MIN_WIDTHS.left)
      const rightShrinkable = Math.max(0, right - MIN_WIDTHS.right)
      const totalShrinkable = leftShrinkable + rightShrinkable
      if (totalShrinkable > 0) {
        left -= Math.round((overflow * leftShrinkable) / totalShrinkable)
        right -= Math.round((overflow * rightShrinkable) / totalShrinkable)
      }
    }
  } else if (leftOpen) {
    const maxLeft = Math.min(
      MAX_WIDTH,
      Math.max(MIN_WIDTHS.left, Math.floor(containerWidth - MIN_CENTER_DESKTOP - 16)),
    )
    left = Math.min(left, maxLeft)
  } else if (rightOpen) {
    const maxRight = Math.min(
      MAX_WIDTH,
      Math.max(MIN_WIDTHS.right, Math.floor(containerWidth - MIN_CENTER_DESKTOP - 16)),
    )
    right = Math.min(right, maxRight)
  }

  left = Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTHS.left, left)))
  right = Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTHS.right, right)))

  document.documentElement.style.setProperty(CSS_VARS.left, `${left}px`)
  document.documentElement.style.setProperty(CSS_VARS.right, `${right}px`)
  updateHandleAria("left", left, getMaxWidthForSide("left"))
  updateHandleAria("right", right, getMaxWidthForSide("right"))
}

function updateHandleAria(side: Side, value: number, max: number) {
  const handle = document.querySelector<HTMLElement>(`.sidebar-resize-handle-${side}`)
  if (!handle) return
  handle.setAttribute("aria-valuemin", String(MIN_WIDTHS[side]))
  handle.setAttribute("aria-valuemax", String(max))
  handle.setAttribute("aria-valuenow", String(value))
}

function syncToggleButtons() {
  const sides: Side[] = ["left", "right"]
  for (const side of sides) {
    const btn = document.querySelector<HTMLButtonElement>(`.sidebar-toggle-${side}`)
    if (!btn) continue
    const collapsed = isCollapsed(side)
    const shortcut =
      side === "left" ? (IS_MAC ? "⌘\\" : "Ctrl+\\") : IS_MAC ? "⌘⇧\\" : "Ctrl+Shift+\\"
    const action = collapsed ? `Show ${side} sidebar` : `Hide ${side} sidebar`
    btn.setAttribute("aria-expanded", String(!collapsed))
    btn.setAttribute("aria-label", action)
    btn.title = `${action} (${shortcut})`
    btn.classList.toggle("is-collapsed", collapsed)
  }
}

function sidebarHasContent(sidebar: Element | null): sidebar is HTMLElement {
  if (!(sidebar instanceof HTMLElement)) return false
  return Array.from(sidebar.children).some(
    (child) => !child.classList.contains("sidebar-resize-handle"),
  )
}

function createResizeHandle(side: Side, sidebar: HTMLElement): () => void {
  sidebar.querySelectorAll(`.sidebar-resize-handle-${side}`).forEach((el) => el.remove())

  const handle = document.createElement("div")
  handle.className = `sidebar-resize-handle sidebar-resize-handle-${side}`
  handle.setAttribute("role", "separator")
  handle.setAttribute("aria-orientation", "vertical")
  handle.setAttribute("aria-label", `Resize ${side} sidebar`)
  handle.setAttribute("tabindex", "0")
  handle.title = "Drag to resize · Double-click or press Enter to reset"
  sidebar.appendChild(handle)

  let dragging = false
  let activePointerId: number | null = null
  let startX = 0
  let startWidth = DEFAULTS[side]

  const stopDrag = () => {
    if (!dragging) return
    dragging = false
    window.removeEventListener("pointermove", onPointerMove)
    window.removeEventListener("pointerup", stopDrag)
    window.removeEventListener("pointercancel", stopDrag)
    if (activePointerId !== null && handle.hasPointerCapture(activePointerId)) {
      try {
        handle.releasePointerCapture(activePointerId)
      } catch {}
    }
    activePointerId = null
    document.documentElement.removeAttribute("data-sidebar-resizing")
    const finalWidth = getAppliedWidth(side)
    storedWidths[side] = Math.round(finalWidth)
    writeStoredWidth(side, finalWidth)
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || isCollapsed(side)) return
    const mode = getViewportMode()
    if (mode === "mobile" || (mode === "tablet" && side === "right")) return

    e.preventDefault()
    dragging = true
    activePointerId = e.pointerId
    startX = e.clientX
    startWidth = sidebar.getBoundingClientRect().width || getAppliedWidth(side)
    document.documentElement.setAttribute("data-sidebar-resizing", side)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", stopDrag)
    window.addEventListener("pointercancel", stopDrag)
    try {
      handle.setPointerCapture(e.pointerId)
    } catch {}
  }

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return
    const delta = side === "left" ? e.clientX - startX : startX - e.clientX
    applyWidth(side, startWidth + delta, false)
  }

  const onDoubleClick = (e: MouseEvent) => {
    e.preventDefault()
    applyWidth(side, DEFAULTS[side], true)
  }

  // WAI-ARIA separator keyboard contract:
  // ArrowLeft/ArrowRight adjust width, Home jumps to min, End jumps to max, Enter resets to default.
  const onKeyDown = (e: KeyboardEvent) => {
    if (isCollapsed(side)) return
    const step = e.shiftKey ? 48 : 16
    const current = getAppliedWidth(side)

    if (e.key === "ArrowLeft") {
      e.preventDefault()
      applyWidth(side, side === "left" ? current - step : current + step, true)
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      applyWidth(side, side === "left" ? current + step : current - step, true)
    } else if (e.key === "Home") {
      e.preventDefault()
      applyWidth(side, MIN_WIDTHS[side], true)
    } else if (e.key === "End") {
      e.preventDefault()
      applyWidth(side, getMaxWidthForSide(side), true)
    } else if (e.key === "Enter") {
      e.preventDefault()
      applyWidth(side, DEFAULTS[side], true)
    }
  }

  handle.addEventListener("pointerdown", onPointerDown)
  handle.addEventListener("pointermove", onPointerMove)
  handle.addEventListener("pointerup", stopDrag)
  handle.addEventListener("pointercancel", stopDrag)
  handle.addEventListener("dblclick", onDoubleClick)
  handle.addEventListener("keydown", onKeyDown)

  return () => {
    stopDrag()
    handle.removeEventListener("pointerdown", onPointerDown)
    handle.removeEventListener("pointermove", onPointerMove)
    handle.removeEventListener("pointerup", stopDrag)
    handle.removeEventListener("pointercancel", stopDrag)
    handle.removeEventListener("dblclick", onDoubleClick)
    handle.removeEventListener("keydown", onKeyDown)
    handle.remove()
  }
}

function createToggleButton(side: Side, container: HTMLElement): () => void {
  document.querySelectorAll(`.sidebar-toggle-${side}`).forEach((el) => el.remove())

  const button = document.createElement("button")
  button.type = "button"
  button.className = `sidebar-toggle-btn sidebar-toggle-${side}`
  button.innerHTML = side === "left" ? PANEL_LEFT_ICON : PANEL_RIGHT_ICON
  container.appendChild(button)

  const onClick = () => {
    setCollapsed(side, !isCollapsed(side))
  }

  button.addEventListener("click", onClick)
  return () => {
    button.removeEventListener("click", onClick)
    button.remove()
  }
}

/** Compact floating utility buttons (Home, Search, Theme) shown when the left sidebar is collapsed. */
function createCollapsedUtilities(container: HTMLElement): () => void {
  document.querySelectorAll(".sidebar-collapsed-utils").forEach((el) => el.remove())

  const bar = document.createElement("div")
  bar.className = "sidebar-collapsed-utils"
  bar.setAttribute("role", "toolbar")
  bar.setAttribute("aria-label", "Quick navigation")

  const homeHref =
    document.querySelector<HTMLAnchorElement>(".page-title a")?.getAttribute("href") || "/"
  const homeLink = document.createElement("a")
  homeLink.className = "sidebar-util-btn"
  homeLink.href = homeHref
  homeLink.setAttribute("aria-label", "Home")
  homeLink.title = "Home"
  homeLink.innerHTML = HOME_ICON
  bar.appendChild(homeLink)

  const searchBtn = document.createElement("button")
  searchBtn.type = "button"
  searchBtn.className = "sidebar-util-btn"
  searchBtn.setAttribute("aria-label", "Search")
  searchBtn.title = IS_MAC ? "Search (⌘K)" : "Search (Ctrl+K)"
  searchBtn.innerHTML = SEARCH_ICON
  const onSearchClick = () => {
    document.querySelector<HTMLButtonElement>(".search-button")?.click()
  }
  searchBtn.addEventListener("click", onSearchClick)
  bar.appendChild(searchBtn)

  const tuneBtn = document.createElement("button")
  tuneBtn.type = "button"
  tuneBtn.className = "sidebar-util-btn m3-tune-trigger"
  tuneBtn.setAttribute("aria-label", "Display & feel settings")
  tuneBtn.setAttribute("aria-expanded", "false")
  tuneBtn.title = "Display & feel"
  tuneBtn.innerHTML = TUNE_ICON
  const onTuneClick = (e: MouseEvent) => {
    e.stopPropagation()
    document.dispatchEvent(new CustomEvent("m3:toggle-appearance", { detail: { anchor: tuneBtn } }))
  }
  tuneBtn.addEventListener("click", onTuneClick)
  bar.appendChild(tuneBtn)

  const themeBtn = document.createElement("button")
  themeBtn.type = "button"
  themeBtn.className = "sidebar-util-btn"
  themeBtn.setAttribute("aria-label", "Toggle theme")
  themeBtn.title = "Toggle light / dark mode"
  themeBtn.innerHTML = THEME_ICON
  const onThemeClick = () => {
    document.querySelector<HTMLButtonElement>(".darkmode")?.click()
  }
  themeBtn.addEventListener("click", onThemeClick)
  bar.appendChild(themeBtn)

  container.appendChild(bar)

  return () => {
    searchBtn.removeEventListener("click", onSearchClick)
    tuneBtn.removeEventListener("click", onTuneClick)
    themeBtn.removeEventListener("click", onThemeClick)
    bar.remove()
  }
}

function setupSidebars() {
  document
    .querySelectorAll(".sidebar-toggle-btn, .sidebar-collapsed-utils")
    .forEach((el) => el.remove())

  const rootEl = document.getElementById("quartz-root")
  if (!rootEl) return

  const frame = rootEl.getAttribute("data-frame")
  if (frame === "full-width" || frame === "minimal") return

  const cleanups: Array<() => void> = []
  const sides: Side[] = ["left", "right"]

  for (const side of sides) {
    const sidebar = document.querySelector(`.sidebar.${side}`)
    if (!sidebarHasContent(sidebar)) continue
    cleanups.push(createResizeHandle(side, sidebar))
    cleanups.push(createToggleButton(side, rootEl))
    if (side === "left") {
      cleanups.push(createCollapsedUtilities(rootEl))
    }
  }

  clampWidthsToViewport()
  syncToggleButtons()

  window.addCleanup(() => {
    for (const fn of cleanups) fn()
  })
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable
}

function onGlobalKeyDown(e: KeyboardEvent) {
  if (e.key !== "\\" || !(e.metaKey || e.ctrlKey) || e.altKey) return
  if (isEditableTarget(e.target)) return
  if (document.documentElement.getAttribute("reader-mode") === "on") return

  const mode = getViewportMode()
  if (mode === "mobile") return

  const side: Side = e.shiftKey ? "right" : "left"
  if (mode === "tablet" && side === "right") return

  const sidebar = document.querySelector(`.sidebar.${side}`)
  if (!sidebarHasContent(sidebar)) return

  e.preventDefault()
  setCollapsed(side, !isCollapsed(side))
}

window.addEventListener("keydown", onGlobalKeyDown)
window.addEventListener("resize", clampWidthsToViewport, { passive: true })
document.addEventListener("nav", setupSidebars)
