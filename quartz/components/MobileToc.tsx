import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

interface TocEntry {
  depth: number
  text: string
  slug: string
}

const MobileToc: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (fileData.slug === "index") return null
  const toc = (fileData as { toc?: TocEntry[] }).toc
  if (!toc || toc.length === 0) return null

  return (
    <details class="mobile-toc">
      <summary class="mobile-toc-summary">
        <span class="mobile-toc-title">On this page ({toc.length})</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="mobile-toc-chevron"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>
      <ul class="mobile-toc-list">
        {toc.map((entry) => (
          <li key={entry.slug} class={`depth-${entry.depth}`}>
            <a href={`#${entry.slug}`} data-no-popover="true">
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default (() => MobileToc) satisfies QuartzComponentConstructor
