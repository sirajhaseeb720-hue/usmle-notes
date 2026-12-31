const DEFAULT_LEFT_WIDTH = 320
const DEFAULT_RIGHT_WIDTH = 320
const MIN_LEFT_WIDTH = 220
const MIN_RIGHT_WIDTH = 200
const MAX_SIDEBAR_WIDTH = 560

const KEYS = {
  leftWidth: "quartz-sidebar-left-width",
  rightWidth: "quartz-sidebar-right-width",
  leftCollapsed: "quartz-sidebar-left-collapsed",
  rightCollapsed: "quartz-sidebar-right-collapsed",
}

function parseWidth(raw: string | null, min: number, max: number, fallback: number): number {
  if (!raw) return fallback
  const n = Number(raw)
  if (!Number.isFinite(n)) return fallback
  return Math.round(Math.min(max, Math.max(min, n)))
}

try {
  const root = document.documentElement
  const leftWidth = parseWidth(
    localStorage.getItem(KEYS.leftWidth),
    MIN_LEFT_WIDTH,
    MAX_SIDEBAR_WIDTH,
    DEFAULT_LEFT_WIDTH,
  )
  const rightWidth = parseWidth(
    localStorage.getItem(KEYS.rightWidth),
    MIN_RIGHT_WIDTH,
    MAX_SIDEBAR_WIDTH,
    DEFAULT_RIGHT_WIDTH,
  )

  root.style.setProperty("--left-sidebar-width", `${leftWidth}px`)
  root.style.setProperty("--right-sidebar-width", `${rightWidth}px`)

  if (localStorage.getItem(KEYS.leftCollapsed) === "true") {
    root.setAttribute("data-left-sidebar", "collapsed")
  }
  if (localStorage.getItem(KEYS.rightCollapsed) === "true") {
    root.setAttribute("data-right-sidebar", "collapsed")
  }
} catch {
  // Ignore storage errors (e.g. private browsing restrictions)
}
