// ============================================================================
// Material 3 Expressive Client Experience
// Appearance Popover/Sheet · Mobile Floating Dock · Image Lightbox ·
// Reading Progress · Collapsible H2 Sections · Folder Card Excerpts · Snackbar
// ============================================================================

declare const fetchData: Promise<
  Record<
    string,
    {
      title?: string
      description?: string
      tags?: string[]
      slug?: string
    }
  >
>

type ReadingStyle = "focus" | "balanced" | "textbook"
type MotionStyle = "calm" | "tactile" | "expressive"
type TextSize = "small" | "default" | "large"
type PaletteId =
  | "mono-red"
  | "ocean-ember"
  | "sand-teal"
  | "arctic-signal"
  | "crimson-noir"
  | "royal-orchid"
  | "navy-crimson"
  | "velvet-rose"
  | "charcoal-citrus"

interface PaletteDefinition {
  id: PaletteId
  name: string
  polarity: "light" | "dark"
  swatches: readonly [string, string, string, string]
}

const COLOR_PALETTES: readonly PaletteDefinition[] = [
  {
    id: "mono-red",
    name: "Monochrome Red",
    polarity: "dark",
    swatches: ["#121212", "#262626", "#e5e5e5", "#e62e2e"],
  },
  {
    id: "ocean-ember",
    name: "Ocean Ember",
    polarity: "dark",
    swatches: ["#157a7a", "#0b4352", "#0f1c38", "#fa932c"],
  },
  {
    id: "sand-teal",
    name: "Sand & Ember",
    polarity: "light",
    swatches: ["#efe8dd", "#76abae", "#303841", "#ff5722"],
  },
  {
    id: "arctic-signal",
    name: "Arctic Signal",
    polarity: "light",
    swatches: ["#f5f5f5", "#dff1f1", "#bbd5da", "#ff0000"],
  },
  {
    id: "crimson-noir",
    name: "Crimson Noir",
    polarity: "dark",
    swatches: ["#000000", "#830000", "#bc0202", "#ff0000"],
  },
  {
    id: "royal-orchid",
    name: "Royal Orchid",
    polarity: "dark",
    swatches: ["#290044", "#500071", "#8a2a78", "#eee3b0"],
  },
  {
    id: "navy-crimson",
    name: "Maritime Ruby",
    polarity: "dark",
    swatches: ["#bf092f", "#132440", "#16476a", "#3b9797"],
  },
  {
    id: "velvet-rose",
    name: "Velvet Rose",
    polarity: "dark",
    swatches: ["#f7374f", "#88304e", "#522546", "#2c2c2c"],
  },
  {
    id: "charcoal-citrus",
    name: "Graphite Citrus",
    polarity: "dark",
    swatches: ["#454040", "#605b51", "#d8d365", "#e6f082"],
  },
]

const DEFAULT_PALETTE: PaletteId = "mono-red"

const PREF_KEYS = {
  reading: "m3-reading-style",
  motion: "m3-motion-style",
  textSize: "m3-text-size",
  palette: "m3-color-palette",
}

const READING_DESCRIPTIONS: Record<ReadingStyle, string> = {
  focus: "Compact callouts, higher density, minimal visual chrome.",
  balanced: "Rounded tonal callouts, clean tables & balanced spacing.",
  textbook: "Bold callout banners, prominent section badges & figure cards.",
}

const MOTION_DESCRIPTIONS: Record<MotionStyle, string> = {
  calm: "Crisp standard easing with minimal bounce or shape morphing.",
  tactile: "Gentle M3 spring physics and pill-to-squircle tactile feedback.",
  expressive: "Lively spring overshoot, organic shape accents & richer motion.",
}

const TEXT_SIZE_DESCRIPTIONS: Record<TextSize, string> = {
  small: "Compact 14.7px body scale for dense side-by-side review.",
  default: "Comfortable 16px reading scale optimized for long study sessions.",
  large: "Relaxed 17.6px scale with generous line spacing.",
}

const ICONS = {
  tune: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  toc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>`,
  reader: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  zoomIn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`,
  zoomOut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/></svg>`,
  foldAll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
}

const IS_MAC =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "")

const m3MobileQuery = window.matchMedia("(max-width: 800px)")

function isArticlePage(): boolean {
  const slug = document.body?.dataset?.slug ?? ""
  if (!slug || slug === "index" || slug === "404") return false
  if (slug.endsWith("/index") || slug === "tags" || slug.startsWith("tags/")) return false
  return Boolean(document.querySelector("main.center > article"))
}

// ============================================================================
// 1. M3 Snackbar / Toast
// ============================================================================

let snackbarTimer: number | null = null

function showSnackbar(message: string) {
  let snackbar = document.getElementById("m3-snackbar")
  if (!snackbar) {
    snackbar = document.createElement("div")
    snackbar.id = "m3-snackbar"
    snackbar.className = "m3-snackbar"
    snackbar.setAttribute("role", "status")
    snackbar.setAttribute("aria-live", "polite")
    document.body.appendChild(snackbar)
  }

  snackbar.textContent = message
  snackbar.classList.remove("is-visible")
  // Force reflow so rapid consecutive toasts restart their entrance cleanly
  void snackbar.offsetWidth
  snackbar.classList.add("is-visible")

  if (snackbarTimer !== null) {
    window.clearTimeout(snackbarTimer)
  }
  snackbarTimer = window.setTimeout(() => {
    snackbar?.classList.remove("is-visible")
    snackbarTimer = null
  }, 2400)
}

// ============================================================================
// 2. Preference Helpers
// ============================================================================

function findPalette(id: string | null | undefined): PaletteDefinition {
  return COLOR_PALETTES.find((p) => p.id === id) ?? COLOR_PALETTES[0]
}

function getPalette(): PaletteId {
  const attr = document.documentElement.getAttribute("data-palette")
  if (attr && COLOR_PALETTES.some((p) => p.id === attr)) {
    return attr as PaletteId
  }
  try {
    const saved = localStorage.getItem(PREF_KEYS.palette)
    if (saved && COLOR_PALETTES.some((p) => p.id === saved)) {
      return saved as PaletteId
    }
  } catch {}
  return DEFAULT_PALETTE
}

function setPalette(id: PaletteId, announce = true) {
  const palette = findPalette(id)
  const root = document.documentElement
  root.setAttribute("data-palette", palette.id)
  root.setAttribute("saved-theme", palette.polarity)
  try {
    localStorage.setItem(PREF_KEYS.palette, palette.id)
    localStorage.setItem("theme", palette.polarity)
  } catch {}
  document.dispatchEvent(
    new CustomEvent("themechange", {
      detail: { theme: palette.polarity, palette: palette.id },
    }),
  )
  syncAppearanceSheetState()
  if (announce) {
    showSnackbar(`Palette: ${palette.name}`)
  }
}

function getReadingStyle(): ReadingStyle {
  const v = document.documentElement.getAttribute("data-reading-style")
  return v === "focus" || v === "textbook" ? v : "balanced"
}

function getMotionStyle(): MotionStyle {
  const v = document.documentElement.getAttribute("data-motion-style")
  return v === "calm" || v === "expressive" ? v : "tactile"
}

function getTextSize(): TextSize {
  const v = document.documentElement.getAttribute("data-text-size")
  return v === "small" || v === "large" ? v : "default"
}

function setPreference(
  kind: "reading" | "motion" | "textSize",
  value: string,
  announce = true,
) {
  const root = document.documentElement
  if (kind === "reading") {
    root.setAttribute("data-reading-style", value)
    try {
      localStorage.setItem(PREF_KEYS.reading, value)
    } catch {}
    if (announce) {
      showSnackbar(`Reading style: ${value[0].toUpperCase() + value.slice(1)}`)
    }
  } else if (kind === "motion") {
    root.setAttribute("data-motion-style", value)
    try {
      localStorage.setItem(PREF_KEYS.motion, value)
    } catch {}
    if (announce) {
      showSnackbar(`Motion & shapes: ${value[0].toUpperCase() + value.slice(1)}`)
    }
  } else {
    root.setAttribute("data-text-size", value)
    try {
      localStorage.setItem(PREF_KEYS.textSize, value)
    } catch {}
    if (announce) {
      showSnackbar(`Text size: ${value[0].toUpperCase() + value.slice(1)}`)
    }
  }
  syncAppearanceSheetState()
}

// ============================================================================
// 3. M3 Appearance Popover (Desktop) / Bottom Sheet (Mobile)
// ============================================================================

let appearanceOpen = false
let appearanceAnchor: HTMLElement | null = null

function ensureAppearanceSheet(): HTMLElement {
  let backdrop = document.getElementById("m3-appearance-backdrop")
  if (backdrop) return backdrop

  backdrop = document.createElement("div")
  backdrop.id = "m3-appearance-backdrop"
  backdrop.className = "m3-appearance-backdrop"
  backdrop.setAttribute("aria-hidden", "true")

  const sheet = document.createElement("div")
  sheet.id = "m3-appearance-sheet"
  sheet.className = "m3-appearance-sheet"
  sheet.setAttribute("role", "dialog")
  sheet.setAttribute("aria-modal", "true")
  sheet.setAttribute("aria-labelledby", "m3-appearance-title")

  const paletteCardsHtml = COLOR_PALETTES.map(
    (p) => `
          <button type="button" class="m3-palette-card" role="radio" data-palette-id="${p.id}" aria-checked="false" aria-label="${p.name}">
            <span class="m3-palette-swatches" aria-hidden="true">${p.swatches.map((hex) => `<span class="m3-palette-swatch" style="background-color:${hex}"></span>`).join("")}</span>
            <span class="m3-palette-meta"><span class="m3-palette-name">${p.name}</span><span class="m3-palette-check">${ICONS.check}</span></span>
          </button>`,
  ).join("")

  sheet.innerHTML = `
    <div class="m3-sheet-handle" aria-hidden="true"><span></span></div>
    <div class="m3-sheet-header">
      <div class="m3-sheet-title-group">
        <span class="m3-sheet-title-icon">${ICONS.palette}</span>
        <h2 id="m3-appearance-title" class="m3-sheet-title">Themes &amp; Display</h2>
      </div>
      <button type="button" class="m3-icon-close-btn m3-appearance-close" aria-label="Close themes and display settings">
        ${ICONS.close}
      </button>
    </div>

    <div class="m3-sheet-body">
      <div class="m3-pref-group">
        <div class="m3-pref-label-row">
          <span class="m3-pref-label">Color Palette</span>
        </div>
        <div class="m3-palette-grid" role="radiogroup" aria-label="Color Palette" data-pref-group="palette">
          ${paletteCardsHtml}
        </div>
      </div>

      <div class="m3-pref-group">
        <div class="m3-pref-label-row">
          <span class="m3-pref-label">Reading Style</span>
        </div>
        <div class="m3-segmented-group" role="radiogroup" aria-label="Reading Style" data-pref-group="reading">
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="focus"><span class="m3-seg-check">${ICONS.check}</span><span>Focus</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="balanced"><span class="m3-seg-check">${ICONS.check}</span><span>Balanced</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="textbook"><span class="m3-seg-check">${ICONS.check}</span><span>Textbook</span></button>
        </div>
        <p class="m3-pref-caption" data-pref-caption="reading"></p>
      </div>

      <div class="m3-pref-group">
        <div class="m3-pref-label-row">
          <span class="m3-pref-label">Motion &amp; Shapes</span>
        </div>
        <div class="m3-segmented-group" role="radiogroup" aria-label="Motion and Shapes" data-pref-group="motion">
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="calm"><span class="m3-seg-check">${ICONS.check}</span><span>Calm</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="tactile"><span class="m3-seg-check">${ICONS.check}</span><span>Tactile</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="expressive"><span class="m3-seg-check">${ICONS.check}</span><span>Expressive</span></button>
        </div>
        <p class="m3-pref-caption" data-pref-caption="motion"></p>
      </div>

      <div class="m3-pref-group">
        <div class="m3-pref-label-row">
          <span class="m3-pref-label">Text Size</span>
        </div>
        <div class="m3-segmented-group" role="radiogroup" aria-label="Text Size" data-pref-group="textSize">
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="small"><span class="m3-seg-check">${ICONS.check}</span><span>Small</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="default"><span class="m3-seg-check">${ICONS.check}</span><span>Default</span></button>
          <button type="button" class="m3-seg-btn" role="radio" data-pref-value="large"><span class="m3-seg-check">${ICONS.check}</span><span>Large</span></button>
        </div>
        <p class="m3-pref-caption" data-pref-caption="textSize"></p>
      </div>
    </div>
  `

  backdrop.appendChild(sheet)
  document.body.appendChild(backdrop)

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeAppearanceSheet()
  })

  sheet.querySelector(".m3-appearance-close")?.addEventListener("click", () => {
    closeAppearanceSheet()
  })

  sheet.querySelectorAll<HTMLButtonElement>(".m3-palette-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.paletteId as PaletteId | undefined
      if (id) setPalette(id, true)
    })
  })

  sheet.querySelectorAll<HTMLElement>(".m3-segmented-group").forEach((group) => {
    const kind = group.dataset.prefGroup as "reading" | "motion" | "textSize"
    group.querySelectorAll<HTMLButtonElement>(".m3-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.prefValue
        if (val) setPreference(kind, val, true)
      })
    })
  })

  syncAppearanceSheetState()
  return backdrop
}

function syncAppearanceSheetState() {
  const sheet = document.getElementById("m3-appearance-sheet")
  if (!sheet) return

  const activePalette = getPalette()
  sheet.querySelectorAll<HTMLButtonElement>(".m3-palette-card").forEach((btn) => {
    const selected = btn.dataset.paletteId === activePalette
    btn.classList.toggle("is-selected", selected)
    btn.setAttribute("aria-checked", String(selected))
  })

  const current: Record<"reading" | "motion" | "textSize", string> = {
    reading: getReadingStyle(),
    motion: getMotionStyle(),
    textSize: getTextSize(),
  }

  for (const kind of ["reading", "motion", "textSize"] as const) {
    const group = sheet.querySelector<HTMLElement>(`[data-pref-group="${kind}"]`)
    if (!group) continue
    group.querySelectorAll<HTMLButtonElement>(".m3-seg-btn").forEach((btn) => {
      const selected = btn.dataset.prefValue === current[kind]
      btn.classList.toggle("is-selected", selected)
      btn.setAttribute("aria-checked", String(selected))
    })

    const caption = sheet.querySelector<HTMLElement>(`[data-pref-caption="${kind}"]`)
    if (caption) {
      if (kind === "reading") caption.textContent = READING_DESCRIPTIONS[current.reading as ReadingStyle]
      else if (kind === "motion") caption.textContent = MOTION_DESCRIPTIONS[current.motion as MotionStyle]
      else caption.textContent = TEXT_SIZE_DESCRIPTIONS[current.textSize as TextSize]
    }
  }
}

function positionAppearancePopover(anchor: HTMLElement | null) {
  const sheet = document.getElementById("m3-appearance-sheet")
  if (!sheet) return

  if (m3MobileQuery.matches) {
    sheet.style.removeProperty("top")
    sheet.style.removeProperty("left")
    sheet.style.removeProperty("right")
    return
  }

  const sheetWidth = 368
  const sheetHeight = sheet.offsetHeight || 520
  const pad = 16

  if (anchor && anchor.isConnected) {
    const rect = anchor.getBoundingClientRect()
    let left = rect.left
    if (left + sheetWidth > window.innerWidth - pad) {
      left = Math.max(pad, window.innerWidth - sheetWidth - pad)
    }
    if (left < pad) left = pad

    let top = rect.bottom + 10
    if (top + sheetHeight > window.innerHeight - pad) {
      const aboveTop = rect.top - sheetHeight - 10
      top = aboveTop >= pad ? aboveTop : Math.max(pad, window.innerHeight - sheetHeight - pad)
    }

    sheet.style.left = `${Math.round(left)}px`
    sheet.style.top = `${Math.round(top)}px`
    sheet.style.right = "auto"
  } else {
    sheet.style.left = `${pad}px`
    sheet.style.top = `${Math.max(pad, Math.min(72, window.innerHeight - sheetHeight - pad))}px`
    sheet.style.right = "auto"
  }
}

function openAppearanceSheet(anchor: HTMLElement | null) {
  closeMobileTocSheet()
  const backdrop = ensureAppearanceSheet()
  appearanceAnchor = anchor
  appearanceOpen = true
  syncAppearanceSheetState()
  backdrop.classList.add("is-open")
  backdrop.setAttribute("aria-hidden", "false")
  document.body.classList.add("m3-sheet-open")
  positionAppearancePopover(anchor)
  document.querySelectorAll<HTMLElement>(".m3-tune-trigger").forEach((el) => {
    el.setAttribute("aria-expanded", "true")
    el.classList.add("is-active")
  })
}

function closeAppearanceSheet(restoreFocus = false) {
  const backdrop = document.getElementById("m3-appearance-backdrop")
  if (!backdrop || !appearanceOpen) return
  appearanceOpen = false
  backdrop.classList.remove("is-open")
  backdrop.setAttribute("aria-hidden", "true")
  document.body.classList.remove("m3-sheet-open")
  document.querySelectorAll<HTMLElement>(".m3-tune-trigger").forEach((el) => {
    el.setAttribute("aria-expanded", "false")
    el.classList.remove("is-active")
  })
  if (restoreFocus && appearanceAnchor?.isConnected) {
    appearanceAnchor.focus()
  }
}

function toggleAppearanceSheet(anchor: HTMLElement | null) {
  if (appearanceOpen) {
    closeAppearanceSheet(false)
  } else {
    openAppearanceSheet(anchor)
  }
}

function setupSidebarTuneButton(): () => void {
  const leftSidebar = document.querySelector<HTMLElement>(".sidebar.left")
  const toolbar = leftSidebar?.querySelector<HTMLElement>(".flex-component")
  if (!toolbar) return () => {}

  toolbar.querySelectorAll(".m3-tune-slot").forEach((el) => el.remove())

  const slot = document.createElement("div")
  slot.className = "m3-tune-slot"
  slot.style.cssText =
    "flex-grow: 0; flex-shrink: 1; flex-basis: auto; order: 0; align-self: center; justify-self: center;"

  const btn = document.createElement("button")
  btn.type = "button"
  btn.className = "m3-tune-btn m3-tune-trigger"
  btn.setAttribute("aria-label", "Themes & display settings")
  btn.setAttribute("aria-expanded", "false")
  btn.setAttribute("aria-controls", "m3-appearance-sheet")
  btn.title = "Color palettes & display"
  btn.innerHTML = ICONS.palette

  const onClick = (e: MouseEvent) => {
    e.stopPropagation()
    toggleAppearanceSheet(btn)
  }
  btn.addEventListener("click", onClick)
  slot.appendChild(btn)
  toolbar.appendChild(slot)

  return () => {
    btn.removeEventListener("click", onClick)
    slot.remove()
  }
}

// ============================================================================
// 4. M3 Mobile TOC Bottom Sheet & Floating Bottom Toolbar (<= 800px)
// ============================================================================

let mobileTocOpen = false

function closeMobileTocSheet() {
  const backdrop = document.getElementById("m3-toc-sheet-backdrop")
  if (!backdrop || !mobileTocOpen) return
  mobileTocOpen = false
  backdrop.classList.remove("is-open")
  backdrop.setAttribute("aria-hidden", "true")
  document.body.classList.remove("m3-toc-open")
}

function openMobileTocSheet() {
  closeAppearanceSheet(false)
  const sourceLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".mobile-toc .mobile-toc-list a"),
  )
  if (sourceLinks.length === 0) return

  let backdrop = document.getElementById("m3-toc-sheet-backdrop")
  if (!backdrop) {
    backdrop = document.createElement("div")
    backdrop.id = "m3-toc-sheet-backdrop"
    backdrop.className = "m3-toc-sheet-backdrop"
    backdrop.setAttribute("aria-hidden", "true")
    document.body.appendChild(backdrop)

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeMobileTocSheet()
    })
  }

  backdrop.innerHTML = ""
  const sheet = document.createElement("div")
  sheet.className = "m3-toc-sheet"
  sheet.setAttribute("role", "dialog")
  sheet.setAttribute("aria-modal", "true")
  sheet.setAttribute("aria-label", "On this page")

  const handle = document.createElement("div")
  handle.className = "m3-sheet-handle"
  handle.setAttribute("aria-hidden", "true")
  handle.innerHTML = "<span></span>"

  const header = document.createElement("div")
  header.className = "m3-sheet-header"
  header.innerHTML = `
    <div class="m3-sheet-title-group">
      <span class="m3-sheet-title-icon">${ICONS.toc}</span>
      <h2 class="m3-sheet-title">On this page (${sourceLinks.length})</h2>
    </div>
  `
  const closeBtn = document.createElement("button")
  closeBtn.type = "button"
  closeBtn.className = "m3-icon-close-btn"
  closeBtn.setAttribute("aria-label", "Close table of contents")
  closeBtn.innerHTML = ICONS.close
  closeBtn.addEventListener("click", () => closeMobileTocSheet())
  header.appendChild(closeBtn)

  const list = document.createElement("ul")
  list.className = "m3-toc-sheet-list"

  for (const srcLink of sourceLinks) {
    const li = document.createElement("li")
    const srcLi = srcLink.parentElement
    if (srcLi?.className) li.className = srcLi.className

    const a = document.createElement("a")
    a.href = srcLink.getAttribute("href") || "#"
    a.textContent = srcLink.textContent || ""
    a.dataset.noPopover = "true"
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href")
      if (href && href.startsWith("#")) {
        e.preventDefault()
        closeMobileTocSheet()
        const id = decodeURIComponent(href.slice(1))
        expandSectionContainingId(id)
        const target = document.getElementById(id)
        if (target) {
          history.replaceState(null, "", href)
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    })
    li.appendChild(a)
    list.appendChild(li)
  }

  sheet.append(handle, header, list)
  backdrop.appendChild(sheet)

  mobileTocOpen = true
  backdrop.classList.add("is-open")
  backdrop.setAttribute("aria-hidden", "false")
  document.body.classList.add("m3-toc-open")
}

function setupMobileFloatingDock(): () => void {
  document.querySelectorAll(".m3-mobile-dock").forEach((el) => el.remove())

  const dock = document.createElement("nav")
  dock.className = "m3-mobile-dock"
  dock.setAttribute("aria-label", "Quick navigation controls")

  const cleanups: Array<() => void> = []

  const addButton = (opts: {
    icon: string
    label: string
    className?: string
    onClick: (btn: HTMLButtonElement, e: MouseEvent) => void
  }) => {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = `m3-dock-btn${opts.className ? ` ${opts.className}` : ""}`
    btn.setAttribute("aria-label", opts.label)
    btn.title = opts.label
    btn.innerHTML = opts.icon
    const handler = (e: MouseEvent) => opts.onClick(btn, e)
    btn.addEventListener("click", handler)
    cleanups.push(() => btn.removeEventListener("click", handler))
    dock.appendChild(btn)
    return btn
  }

  // 1. Explorer Drawer
  addButton({
    icon: ICONS.menu,
    label: "Browse notes",
    onClick: () => {
      closeAppearanceSheet(false)
      closeMobileTocSheet()
      document.querySelector<HTMLButtonElement>(".explorer .mobile-explorer")?.click()
    },
  })

  // 2. Search (primary pill highlight in dock)
  addButton({
    icon: ICONS.search,
    label: "Search notes",
    className: "m3-dock-btn-primary",
    onClick: () => {
      closeAppearanceSheet(false)
      closeMobileTocSheet()
      document.querySelector<HTMLButtonElement>(".search-button")?.click()
    },
  })

  // 3. TOC Bottom Sheet (only on pages with headings)
  if (document.querySelector(".mobile-toc .mobile-toc-list a")) {
    addButton({
      icon: ICONS.toc,
      label: "On this page",
      onClick: () => {
        if (mobileTocOpen) closeMobileTocSheet()
        else openMobileTocSheet()
      },
    })
  }

  // 4. Palettes / Display
  addButton({
    icon: ICONS.palette,
    label: "Themes & display",
    className: "m3-tune-trigger",
    onClick: (btn, e) => {
      e.stopPropagation()
      toggleAppearanceSheet(btn)
    },
  })

  // 5. Reader Mode (when available on page)
  if (document.querySelector(".readermode")) {
    addButton({
      icon: ICONS.reader,
      label: "Reader mode",
      onClick: () => {
        closeAppearanceSheet(false)
        closeMobileTocSheet()
        document.querySelector<HTMLButtonElement>(".readermode")?.click()
      },
    })
  }

  document.body.appendChild(dock)

  // Scroll-direction auto-hide on mobile
  let lastY = window.scrollY
  let ticking = false
  const onScroll = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(() => {
      ticking = false
      if (!m3MobileQuery.matches) {
        dock.classList.remove("is-hidden")
        return
      }
      const y = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const nearTop = y < 56
      const nearBottom = maxScroll - y < 72

      if (nearTop || nearBottom || appearanceOpen || mobileTocOpen) {
        dock.classList.remove("is-hidden")
      } else if (y - lastY > 14 && y > 100) {
        dock.classList.add("is-hidden")
      } else if (lastY - y > 10) {
        dock.classList.remove("is-hidden")
      }
      lastY = y
    })
  }

  window.addEventListener("scroll", onScroll, { passive: true })
  cleanups.push(() => window.removeEventListener("scroll", onScroll))

  return () => {
    for (const fn of cleanups) fn()
    dock.remove()
  }
}

// ============================================================================
// 5. M3 Linear Reading Progress Bar
// ============================================================================

function setupReadingProgress(): () => void {
  document.querySelectorAll(".m3-reading-progress").forEach((el) => el.remove())
  if (!isArticlePage()) return () => {}

  const center = document.querySelector<HTMLElement>("main.center")
  if (!center) return () => {}

  const track = document.createElement("div")
  track.className = "m3-reading-progress"
  track.setAttribute("aria-hidden", "true")
  const fill = document.createElement("div")
  fill.className = "m3-reading-progress-fill"
  track.appendChild(fill)
  center.prepend(track)

  let rafId: number | null = null

  const update = () => {
    rafId = null
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    if (maxScroll < 140) {
      track.classList.remove("is-visible")
      fill.style.transform = "scaleX(0)"
      return
    }
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    track.classList.toggle("is-visible", window.scrollY > 24)
    fill.style.transform = `scaleX(${ratio})`
  }

  const schedule = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(update)
    }
  }

  update()
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule, { passive: true })

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    track.remove()
  }
}

// ============================================================================
// 6. Click-to-Zoom M3 Image Lightbox
// ============================================================================

let lightboxOpen = false
let lightboxTrigger: HTMLElement | null = null

function closeImageLightbox(restoreFocus = true) {
  const overlay = document.getElementById("m3-image-lightbox")
  if (!overlay || !lightboxOpen) return
  lightboxOpen = false
  overlay.classList.remove("is-open")
  overlay.setAttribute("aria-hidden", "true")
  document.body.classList.remove("m3-lightbox-open")
  if (restoreFocus && lightboxTrigger?.isConnected) {
    lightboxTrigger.focus()
  }
}

function extractImageCaption(img: HTMLImageElement): string {
  const embed = img.closest(".image-embed")
  const parent = embed?.parentElement ?? img.parentElement

  // Check sibling <em> right after <span class="image-embed"> (skipping <br>)
  let node: Node | null = (embed ?? img).nextSibling
  while (node) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement
      if (el.tagName === "BR") {
        node = node.nextSibling
        continue
      }
      if (el.tagName === "EM" || el.tagName === "FIGCAPTION") {
        const text = el.textContent?.trim()
        if (text) return text
      }
      break
    }
    if (node.nodeType === Node.TEXT_NODE && !node.textContent?.trim()) {
      node = node.nextSibling
      continue
    }
    break
  }

  const figcap = parent?.querySelector("figcaption")?.textContent?.trim()
  if (figcap) return figcap

  const alt = img.getAttribute("alt")?.trim() ?? ""
  // Skip bare filename alts like "Sketchy - Cephalosporins.png"
  if (alt && !/\.(png|jpe?g|webp|gif|svg)$/i.test(alt)) return alt
  return alt.replace(/\.(png|jpe?g|webp|gif|svg)$/i, "")
}

function openImageLightbox(img: HTMLImageElement) {
  let overlay = document.getElementById("m3-image-lightbox")
  if (!overlay) {
    overlay = document.createElement("div")
    overlay.id = "m3-image-lightbox"
    overlay.className = "m3-lightbox"
    overlay.setAttribute("role", "dialog")
    overlay.setAttribute("aria-modal", "true")
    overlay.setAttribute("aria-label", "Image viewer")
    overlay.setAttribute("aria-hidden", "true")
    overlay.innerHTML = `
      <div class="m3-lightbox-surface">
        <div class="m3-lightbox-toolbar">
          <button type="button" class="m3-lightbox-zoom-btn" aria-label="Toggle zoom">
            ${ICONS.zoomIn}
            <span>Zoom</span>
          </button>
          <button type="button" class="m3-icon-close-btn m3-lightbox-close" aria-label="Close image viewer">
            ${ICONS.close}
          </button>
        </div>
        <div class="m3-lightbox-stage">
          <img class="m3-lightbox-img" alt="" />
        </div>
        <div class="m3-lightbox-footer">
          <p class="m3-lightbox-caption"></p>
          <span class="m3-lightbox-hint">Click image to zoom · Esc to close</span>
        </div>
      </div>
    `
    document.body.appendChild(overlay)

    const stage = overlay.querySelector<HTMLElement>(".m3-lightbox-stage")!
    const lbImg = overlay.querySelector<HTMLImageElement>(".m3-lightbox-img")!
    const zoomBtn = overlay.querySelector<HTMLButtonElement>(".m3-lightbox-zoom-btn")!

    const toggleZoom = () => {
      const zoomed = stage.classList.toggle("is-zoomed")
      zoomBtn.innerHTML = zoomed
        ? `${ICONS.zoomOut}<span>Fit</span>`
        : `${ICONS.zoomIn}<span>Zoom</span>`
    }

    lbImg.addEventListener("click", (e) => {
      e.stopPropagation()
      toggleZoom()
    })
    zoomBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      toggleZoom()
    })
    overlay.querySelector(".m3-lightbox-close")?.addEventListener("click", () => {
      closeImageLightbox(true)
    })
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeImageLightbox(true)
    })
  }

  const stage = overlay.querySelector<HTMLElement>(".m3-lightbox-stage")!
  const lbImg = overlay.querySelector<HTMLImageElement>(".m3-lightbox-img")!
  const captionEl = overlay.querySelector<HTMLElement>(".m3-lightbox-caption")!
  const zoomBtn = overlay.querySelector<HTMLButtonElement>(".m3-lightbox-zoom-btn")!

  stage.classList.remove("is-zoomed")
  zoomBtn.innerHTML = `${ICONS.zoomIn}<span>Zoom</span>`
  lbImg.src = img.currentSrc || img.src
  lbImg.alt = img.alt || ""

  const caption = extractImageCaption(img)
  captionEl.textContent = caption
  captionEl.style.display = caption ? "" : "none"

  lightboxTrigger = img
  lightboxOpen = true
  overlay.classList.add("is-open")
  overlay.setAttribute("aria-hidden", "false")
  document.body.classList.add("m3-lightbox-open")
  overlay.querySelector<HTMLButtonElement>(".m3-lightbox-close")?.focus()
}

function setupImageLightbox(): () => void {
  const cleanups: Array<() => void> = []
  const images = document.querySelectorAll<HTMLImageElement>("main.center article img")

  for (const img of images) {
    if (img.closest("a:not(.internal), .mermaid-diagram")) continue
    const wAttr = Number(img.getAttribute("width") || 0)
    if (wAttr > 0 && wAttr < 48) continue

    img.classList.add("m3-zoomable-img")
    img.setAttribute("tabindex", "0")
    img.setAttribute("role", "button")
    img.setAttribute("aria-label", img.alt ? `Inspect image: ${img.alt}` : "Inspect image fullscreen")
    img.title = "Click to inspect fullscreen"

    const onClick = (e: MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      openImageLightbox(img)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        openImageLightbox(img)
      }
    }

    img.addEventListener("click", onClick)
    img.addEventListener("keydown", onKeyDown)
    cleanups.push(() => {
      img.removeEventListener("click", onClick)
      img.removeEventListener("keydown", onKeyDown)
    })
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

// ============================================================================
// 7. Collapsible H2 Sections (Active Recall Studying)
// ============================================================================

interface CollapsibleSection {
  wrapper: HTMLElement
  headingEl: HTMLElement
  bodyEl: HTMLElement
  toggleBtn: HTMLButtonElement
  setCollapsed: (collapsed: boolean) => void
  isCollapsed: () => boolean
}

let activeSections: CollapsibleSection[] = []

function expandSectionContainingId(id: string) {
  if (!id) return
  const target = document.getElementById(id)
  if (!target) return

  for (const sec of activeSections) {
    if (sec.headingEl === target || sec.headingEl.contains(target) || sec.bodyEl.contains(target)) {
      if (sec.isCollapsed()) {
        sec.setCollapsed(false)
      }
    }
  }
}

function setupCollapsibleH2Sections(): () => void {
  activeSections = []
  if (!isArticlePage()) return () => {}

  const container = document.querySelector<HTMLElement>(
    "main.center > article > .markdown-preview-view",
  )
  if (!container) return () => {}

  const children = Array.from(container.children) as HTMLElement[]
  const h2Blocks = children.filter(
    (el) => el.classList.contains("el-h2") && Boolean(el.querySelector(":scope > h2")),
  )
  if (h2Blocks.length === 0) return () => {}

  const cleanups: Array<() => void> = []
  const sections: CollapsibleSection[] = []

  for (let idx = 0; idx < h2Blocks.length; idx++) {
    const h2Block = h2Blocks[idx]
    const h2 = h2Block.querySelector<HTMLElement>(":scope > h2")
    if (!h2 || h2Block.dataset.m3Collapsible === "true") continue

    // Gather siblings belonging to this H2 section until next .el-h2
    // (or an .el-hr immediately before the next .el-h2 so dividers remain visible)
    const bodyNodes: HTMLElement[] = []
    let cursor = h2Block.nextElementSibling as HTMLElement | null
    while (cursor) {
      if (cursor.classList.contains("el-h2")) break
      if (
        cursor.classList.contains("el-hr") &&
        cursor.nextElementSibling?.classList.contains("el-h2")
      ) {
        break
      }
      bodyNodes.push(cursor)
      cursor = cursor.nextElementSibling as HTMLElement | null
    }

    if (bodyNodes.length === 0) continue

    h2Block.dataset.m3Collapsible = "true"
    h2Block.classList.add("m3-h2-block")

    const bodyEl = document.createElement("div")
    bodyEl.className = "m3-section-body"
    const bodyInner = document.createElement("div")
    bodyInner.className = "m3-section-body-inner"
    bodyEl.appendChild(bodyInner)

    h2Block.after(bodyEl)
    for (const node of bodyNodes) {
      bodyInner.appendChild(node)
    }

    const sectionId = `m3-sec-${idx}`
    bodyEl.id = sectionId

    // Wrap heading title content into a dedicated flex-grow span so mobile headings never push the chevron onto a blank line
    if (!h2.querySelector(":scope > .m3-h2-text")) {
      const textSpan = document.createElement("span")
      textSpan.className = "m3-h2-text"
      const toMove: ChildNode[] = []
      for (const child of Array.from(h2.childNodes)) {
        if (child.nodeType === Node.ELEMENT_NODE) {
          const el = child as HTMLElement
          if (
            el.classList.contains("heading-collapse-indicator") ||
            el.matches('a[role="anchor"]') ||
            el.classList.contains("m3-h2-toggle")
          ) {
            continue
          }
        }
        toMove.push(child)
      }
      for (const node of toMove) {
        textSpan.appendChild(node)
      }
      h2.prepend(textSpan)
    }

    const toggleBtn = document.createElement("button")
    toggleBtn.type = "button"
    toggleBtn.className = "m3-h2-toggle"
    toggleBtn.setAttribute("aria-expanded", "true")
    toggleBtn.setAttribute("aria-controls", sectionId)
    toggleBtn.setAttribute(
      "aria-label",
      `Toggle section: ${(h2.querySelector(".m3-h2-text")?.textContent || h2.textContent || "").trim()}`,
    )
    toggleBtn.title = "Collapse / expand section"
    toggleBtn.innerHTML = ICONS.chevron

    h2.appendChild(toggleBtn)

    const setCollapsed = (collapsed: boolean) => {
      h2Block.classList.toggle("is-collapsed", collapsed)
      bodyEl.classList.toggle("is-collapsed", collapsed)
      toggleBtn.setAttribute("aria-expanded", String(!collapsed))
      syncFoldAllButton()
    }

    const isCollapsed = () => bodyEl.classList.contains("is-collapsed")

    const onToggleClick = (e: MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setCollapsed(!isCollapsed())
    }

    toggleBtn.addEventListener("click", onToggleClick)
    cleanups.push(() => toggleBtn.removeEventListener("click", onToggleClick))

    sections.push({
      wrapper: h2Block,
      headingEl: h2,
      bodyEl,
      toggleBtn,
      setCollapsed,
      isCollapsed,
    })
  }

  activeSections = sections

  // Add compact "Collapse all / Expand all" pill button when >= 2 collapsible sections exist
  let foldAllBtn: HTMLButtonElement | null = null
  const syncFoldAllButton = () => {
    if (!foldAllBtn || sections.length === 0) return
    const allCollapsed = sections.every((s) => s.isCollapsed())
    foldAllBtn.dataset.state = allCollapsed ? "collapsed" : "expanded"
    foldAllBtn.innerHTML = `${ICONS.foldAll}<span>${allCollapsed ? "Expand all sections" : "Collapse all sections"}</span>`
  }

  if (sections.length >= 2) {
    document.querySelectorAll(".m3-sections-toolbar").forEach((el) => el.remove())
    const bar = document.createElement("div")
    bar.className = "m3-sections-toolbar"

    foldAllBtn = document.createElement("button")
    foldAllBtn.type = "button"
    foldAllBtn.className = "m3-fold-all-btn"
    syncFoldAllButton()

    const onFoldAll = () => {
      const shouldCollapse = !sections.every((s) => s.isCollapsed())
      for (const s of sections) s.setCollapsed(shouldCollapse)
      showSnackbar(shouldCollapse ? "Collapsed all sections" : "Expanded all sections")
    }

    foldAllBtn.addEventListener("click", onFoldAll)
    bar.appendChild(foldAllBtn)

    const meta = document.querySelector(".page-header .content-meta")
    const pageHeaderInner = document.querySelector(".page-header > .popover-hint")
    if (meta && meta.parentElement) {
      meta.after(bar)
    } else if (pageHeaderInner) {
      pageHeaderInner.appendChild(bar)
    }

    cleanups.push(() => {
      foldAllBtn?.removeEventListener("click", onFoldAll)
      bar.remove()
    })
  }

  // Auto-expand when clicking any desktop/mobile TOC link or hash anchor
  const onDocClick = (e: MouseEvent) => {
    const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    const raw = link.getAttribute("href")
    if (!raw || raw.length <= 1) return
    expandSectionContainingId(decodeURIComponent(raw.slice(1)))
  }
  const onHashChange = () => {
    if (window.location.hash.length > 1) {
      expandSectionContainingId(decodeURIComponent(window.location.hash.slice(1)))
    }
  }

  document.addEventListener("click", onDocClick, true)
  window.addEventListener("hashchange", onHashChange)
  cleanups.push(() => {
    document.removeEventListener("click", onDocClick, true)
    window.removeEventListener("hashchange", onHashChange)
  })

  if (window.location.hash.length > 1) {
    expandSectionContainingId(decodeURIComponent(window.location.hash.slice(1)))
  }

  return () => {
    for (const fn of cleanups) fn()
    activeSections = []
  }
}

// ============================================================================
// 8. Single-Active Desktop TOC Scrollspy + Auto-Scroll Into View
// ============================================================================

function setupActiveTocTracking(): () => void {
  const tocList = document.querySelector<HTMLElement>(".sidebar.right .toc ul.toc-content")
  if (!tocList) return () => {}

  const links = Array.from(tocList.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
  if (links.length === 0) return () => {}

  const headings: Array<{ link: HTMLAnchorElement; heading: HTMLElement }> = []
  for (const link of links) {
    const raw = link.getAttribute("href")
    if (!raw || raw.length <= 1) continue
    const el = document.getElementById(decodeURIComponent(raw.slice(1)))
    if (el) headings.push({ link, heading: el })
  }
  if (headings.length === 0) return () => {}

  let currentActive: HTMLAnchorElement | null = null
  let rafId: number | null = null

  const updateActive = () => {
    rafId = null
    const threshold = Math.min(180, window.innerHeight * 0.25)
    let chosen: HTMLAnchorElement = headings[0].link

    for (const item of headings) {
      const rect = item.heading.getBoundingClientRect()
      if (rect.height === 0 && rect.width === 0) continue
      if (rect.top <= threshold) {
        chosen = item.link
      } else {
        break
      }
    }

    // If scrolled right to the bottom of the page, highlight the final heading
    const nearBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24
    if (nearBottom) {
      chosen = headings[headings.length - 1].link
    }

    if (chosen === currentActive) return
    currentActive?.classList.remove("m3-toc-active")
    chosen.classList.add("m3-toc-active")
    currentActive = chosen

    // Keep the active TOC item comfortably inside the scrollable TOC viewport
    const listRect = tocList.getBoundingClientRect()
    const itemRect = chosen.getBoundingClientRect()
    if (itemRect.top < listRect.top + 16 || itemRect.bottom > listRect.bottom - 16) {
      const targetScroll =
        chosen.offsetTop - tocList.clientHeight / 2 + chosen.offsetHeight / 2
      tocList.scrollTo({
        top: Math.max(0, targetScroll),
        behavior: "smooth",
      })
    }
  }

  const schedule = () => {
    if (rafId === null) rafId = window.requestAnimationFrame(updateActive)
  }

  updateActive()
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule, { passive: true })

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    currentActive?.classList.remove("m3-toc-active")
  }
}

// ============================================================================
// 9. Mermaid Expand Modal Fallback (for rehype-obsidian <div class="mermaid">)
// ============================================================================

function setupMermaidExpandFallback(): () => void {
  const cleanups: Array<() => void> = []

  for (const diagram of document.querySelectorAll<HTMLElement>(".mermaid-diagram")) {
    const expandBtn = diagram.querySelector<HTMLButtonElement>(".expand-button")
    const popup = diagram.querySelector<HTMLElement>("#mermaid-container")
    if (!expandBtn || !popup) continue

    const closePopup = () => {
      popup.classList.remove("active")
    }

    const onExpandClick = () => {
      window.setTimeout(() => {
        if (popup.classList.contains("active")) return
        const svg = diagram.querySelector<SVGElement>(".mermaid svg")
        const content = popup.querySelector<HTMLElement>(".mermaid-content")
        if (!svg || !content) return
        content.innerHTML = ""
        const clone = svg.cloneNode(true) as SVGElement
        clone.removeAttribute("style")
        clone.style.maxWidth = "100%"
        clone.style.maxHeight = "100%"
        clone.style.width = "auto"
        clone.style.height = "auto"
        content.appendChild(clone)
        popup.classList.add("active")
      }, 20)
    }

    const onBackdropClick = (e: MouseEvent) => {
      if (e.target === popup) closePopup()
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && popup.classList.contains("active")) {
        closePopup()
      }
    }

    expandBtn.addEventListener("click", onExpandClick)
    popup.addEventListener("click", onBackdropClick)
    document.addEventListener("keydown", onKeyDown)
    cleanups.push(() => {
      expandBtn.removeEventListener("click", onExpandClick)
      popup.removeEventListener("click", onBackdropClick)
      document.removeEventListener("keydown", onKeyDown)
    })
  }

  return () => {
    for (const fn of cleanups) fn()
  }
}

// ============================================================================
// 10. Home Hero Search, Platform Shortcuts, Folder Excerpts & Copy Feedback
// ============================================================================

function setupHomeAndFolderPolish(): () => void {
  const cleanups: Array<() => void> = []

  // Wire hero search pill
  for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-m3-open-search]")) {
    const onClick = () => {
      document.querySelector<HTMLButtonElement>(".search-button")?.click()
    }
    btn.addEventListener("click", onClick)
    cleanups.push(() => btn.removeEventListener("click", onClick))
  }

  // Adapt Mac shortcut glyphs on Windows/Linux
  if (!IS_MAC) {
    document.querySelectorAll<HTMLElement>(".m3-kbd-chip, .m3-shortcut-item kbd").forEach((el) => {
      if (el.textContent) {
        el.textContent = el.textContent
          .replace("⌘⇧\\", "Ctrl+Shift+\\")
          .replace("⌘\\", "Ctrl+\\")
          .replace("⌘K", "Ctrl+K")
      }
    })
  }

  // Enhance Search button in left sidebar with subtle shortcut chip
  for (const searchBtn of document.querySelectorAll<HTMLButtonElement>(".sidebar.left .search-button")) {
    if (!searchBtn.querySelector(".m3-search-kbd")) {
      const kbd = document.createElement("kbd")
      kbd.className = "m3-search-kbd"
      kbd.textContent = IS_MAC ? "⌘K" : "Ctrl K"
      searchBtn.appendChild(kbd)
    }
  }

  // Enrich Folder & Tag page cards with clean 2-line description excerpts from contentIndex
  const listingItems = Array.from(
    document.querySelectorAll<HTMLElement>(".page-listing ul.section-ul > li.section-li"),
  )
  if (listingItems.length > 0 && typeof fetchData !== "undefined") {
    let cancelled = false
    fetchData
      .then((index) => {
        if (cancelled || !index) return
        for (const li of listingItems) {
          const descBox = li.querySelector<HTMLElement>(".section > .desc")
          const link = descBox?.querySelector<HTMLAnchorElement>("a")
          if (!descBox || !link || descBox.querySelector(".m3-card-excerpt")) continue

          try {
            const url = new URL(link.href, window.location.href)
            let slug = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, "")
            const basePath = (document.body.dataset.basepath || "").replace(/^\/+|\/+$/g, "")
            if (basePath && slug.startsWith(basePath + "/")) {
              slug = slug.slice(basePath.length + 1)
            }
            const entry =
              index[slug] ??
              index[slug.toLowerCase()] ??
              index[`${slug}/index`] ??
              index[`${slug.toLowerCase()}/index`]

            const rawDesc = entry?.description?.trim()
            if (rawDesc) {
              const p = document.createElement("p")
              p.className = "m3-card-excerpt"
              p.textContent = rawDesc
              descBox.appendChild(p)
            }
          } catch {}
        }
      })
      .catch(() => {})

    cleanups.push(() => {
      cancelled = true
    })
  }

  // Copy heading link & code copy feedback via M3 Snackbar
  const onCopyInteraction = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    const anchor = target.closest<HTMLAnchorElement>('article a[role="anchor"][href^="#"]')
    if (anchor) {
      const hash = anchor.getAttribute("href") || ""
      const fullUrl = `${window.location.origin}${window.location.pathname}${hash}`
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(fullUrl).then(() => showSnackbar("Section link copied")).catch(() => {})
      }
      return
    }

    const copyCodeBtn = target.closest<HTMLButtonElement>(".clipboard-button")
    if (copyCodeBtn) {
      showSnackbar("Copied to clipboard")
    }
  }

  document.addEventListener("click", onCopyInteraction)
  cleanups.push(() => document.removeEventListener("click", onCopyInteraction))

  return () => {
    for (const fn of cleanups) fn()
  }
}

// ============================================================================
// Lifecycle & Global Listeners
// ============================================================================

function setupM3Experience() {
  const activePalette = findPalette(getPalette())
  if (document.documentElement.getAttribute("data-palette") !== activePalette.id) {
    document.documentElement.setAttribute("data-palette", activePalette.id)
  }
  if (document.documentElement.getAttribute("saved-theme") !== activePalette.polarity) {
    document.documentElement.setAttribute("saved-theme", activePalette.polarity)
  }

  closeAppearanceSheet(false)
  closeMobileTocSheet()
  closeImageLightbox(false)

  const cleanups: Array<() => void> = []
  cleanups.push(setupSidebarTuneButton())
  cleanups.push(setupMobileFloatingDock())
  cleanups.push(setupReadingProgress())
  cleanups.push(setupImageLightbox())
  cleanups.push(setupCollapsibleH2Sections())
  cleanups.push(setupActiveTocTracking())
  cleanups.push(setupMermaidExpandFallback())
  cleanups.push(setupHomeAndFolderPolish())

  window.addCleanup(() => {
    for (const fn of cleanups) fn()
  })
}

document.addEventListener("m3:toggle-appearance", (e) => {
  const detail = (e as CustomEvent<{ anchor?: HTMLElement }>).detail
  toggleAppearanceSheet(detail?.anchor ?? null)
})

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return
  if (lightboxOpen) {
    e.preventDefault()
    e.stopPropagation()
    closeImageLightbox(true)
    return
  }
  if (appearanceOpen) {
    e.preventDefault()
    e.stopPropagation()
    closeAppearanceSheet(true)
    return
  }
  if (mobileTocOpen) {
    e.preventDefault()
    e.stopPropagation()
    closeMobileTocSheet()
  }
})

window.addEventListener(
  "resize",
  () => {
    if (appearanceOpen) positionAppearancePopover(appearanceAnchor)
  },
  { passive: true },
)

document.addEventListener("nav", setupM3Experience)
