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
  readingStyle: "m3-reading-style",
  motionStyle: "m3-motion-style",
  textSize: "m3-text-size",
}

const VALID_READING = new Set(["focus", "balanced", "textbook"])
const VALID_MOTION = new Set(["calm", "tactile", "expressive"])
const VALID_TEXT_SIZE = new Set(["small", "default", "large"])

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

  const savedReading = localStorage.getItem(KEYS.readingStyle)
  root.setAttribute(
    "data-reading-style",
    savedReading && VALID_READING.has(savedReading) ? savedReading : "balanced",
  )

  const savedMotion = localStorage.getItem(KEYS.motionStyle)
  root.setAttribute(
    "data-motion-style",
    savedMotion && VALID_MOTION.has(savedMotion) ? savedMotion : "tactile",
  )

  const savedTextSize = localStorage.getItem(KEYS.textSize)
  root.setAttribute(
    "data-text-size",
    savedTextSize && VALID_TEXT_SIZE.has(savedTextSize) ? savedTextSize : "default",
  )
} catch {
  // Ignore storage errors (e.g. private browsing restrictions)
}
