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
  palette: "m3-color-palette",
}

const VALID_READING = new Set(["focus", "balanced", "textbook"])
const VALID_MOTION = new Set(["calm", "tactile", "expressive"])
const VALID_TEXT_SIZE = new Set(["small", "default", "large"])
const VALID_PALETTES = new Set([
  "mono-red",
  "ocean-ember",
  "sand-teal",
  "arctic-signal",
  "crimson-noir",
  "royal-orchid",
  "navy-crimson",
  "velvet-rose",
  "charcoal-citrus",
])
const LIGHT_PALETTES = new Set(["sand-teal", "arctic-signal"])
const PALETTE_THEME_COLORS: Record<string, string> = {
  "mono-red": "#0a0a0a",
  "ocean-ember": "#091225",
  "sand-teal": "#efe8dd",
  "arctic-signal": "#f5f5f5",
  "crimson-noir": "#000000",
  "royal-orchid": "#1b002e",
  "navy-crimson": "#0c172b",
  "velvet-rose": "#201e22",
  "charcoal-citrus": "#353131",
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

  const savedPalette = localStorage.getItem(KEYS.palette)
  const activePalette =
    savedPalette && VALID_PALETTES.has(savedPalette) ? savedPalette : "mono-red"
  const palettePolarity = LIGHT_PALETTES.has(activePalette) ? "light" : "dark"
  root.setAttribute("data-palette", activePalette)
  root.setAttribute("saved-theme", palettePolarity)
  localStorage.setItem("theme", palettePolarity)

  const themeColor = PALETTE_THEME_COLORS[activePalette] ?? "#0a0a0a"
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (themeMeta) themeMeta.setAttribute("content", themeColor)
  const appleBarMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="apple-mobile-web-app-status-bar-style"]',
  )
  if (appleBarMeta) {
    appleBarMeta.setAttribute(
      "content",
      palettePolarity === "light" ? "default" : "black-translucent",
    )
  }
} catch {
  // Ignore storage errors (e.g. private browsing restrictions)
}
