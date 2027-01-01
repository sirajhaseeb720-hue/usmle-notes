import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
// @ts-ignore
import smartSearchScript from "./scripts/smart-search.inline"

export interface SmartSearchOptions {
  enablePreview?: boolean
}

const defaultOptions: SmartSearchOptions = {
  enablePreview: true,
}

export default ((userOpts?: Partial<SmartSearchOptions>) => {
  const opts = { ...defaultOptions, ...userOpts }

  const SmartSearch: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    return (
      <div
        class={classNames(displayClass, "search", "smart-search")}
        data-quartz-plugin="search"
        data-quartz-component="Search"
      >
        <button class="search-button" aria-label="Search" aria-expanded="false" type="button">
          <svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.9 19.7">
            <title>Search</title>
            <g class="search-path" fill="none">
              <path stroke-linecap="square" d="M18.5 18.3l-5.4-5.4" />
              <circle cx="8" cy="8" r="7" />
            </g>
          </svg>
          <p>Search</p>
        </button>

        <div
          class="search-container mod-dim ks-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search notes and explore knowledge tree"
        >
          <div class="ks-dialog" data-preview={String(opts.enablePreview)}>
            <div class="ks-header">
              <div class="ks-input-wrap">
                <svg
                  class="ks-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  autocomplete="off"
                  class="search-bar ks-input"
                  name="search"
                  type="text"
                  aria-label="Search notes, aliases, or tags"
                  placeholder="Search notes, aliases (MRSA, CN V), or #tags…"
                />
                <button
                  type="button"
                  class="ks-clear-btn"
                  aria-label="Clear search"
                  title="Clear"
                  hidden
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                class="modal-close-btn ks-close-btn"
                aria-label="Close search"
                title="Close (Esc)"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div class="ks-mobile-tabs" role="tablist" aria-label="Search view mode">
              <button
                type="button"
                role="tab"
                class="ks-mobile-tab is-active"
                data-mobile-tab="results"
                aria-selected="true"
              >
                Results
              </button>
              <button
                type="button"
                role="tab"
                class="ks-mobile-tab"
                data-mobile-tab="tree"
                aria-selected="false"
              >
                Tree
              </button>
              <button
                type="button"
                role="tab"
                class="ks-mobile-tab"
                data-mobile-tab="preview"
                aria-selected="false"
              >
                Preview
              </button>
            </div>

            <div class="ks-body" data-mobile-pane="results">
              <div class="ks-left-pane">
                <div class="ks-results-scroll" role="listbox" aria-label="Search results" />
              </div>

              <div class="ks-right-pane">
                <div class="ks-right-toolbar">
                  <div class="ks-seg-group" role="tablist" aria-label="Right pane mode">
                    <button
                      type="button"
                      role="tab"
                      class="ks-seg-btn is-active"
                      data-right-mode="tree"
                      aria-selected="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="5" cy="12" r="2.5" />
                        <circle cx="19" cy="6" r="2.5" />
                        <circle cx="19" cy="18" r="2.5" />
                        <path d="M7.5 12h4c2 0 2-6 5-6" />
                        <path d="M7.5 12h4c2 0 2 6 5 6" />
                      </svg>
                      <span>Branching Tree</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      class="ks-seg-btn"
                      data-right-mode="preview"
                      aria-selected="false"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                      </svg>
                      <span>Note Preview</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    class="ks-expand-graph-btn"
                    title="Open in fullscreen Branching Tree"
                    aria-label="Open in fullscreen Branching Tree"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                    <span>Fullscreen</span>
                  </button>
                </div>

                <div class="ks-right-stage">
                  <div class="ks-tree-host" />
                  <div class="ks-preview-host search-preview" hidden>
                    <div class="ks-preview-inner preview-inner" />
                  </div>
                </div>
              </div>
            </div>

            <div class="ks-footer-hints">
              <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
              <span><kbd>Enter</kbd> Open note</span>
              <span>Scroll/zoom out on tree for deeper branches · Click to pivot · Double-click to open</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  SmartSearch.afterDOMLoaded = smartSearchScript
  return SmartSearch
}) satisfies QuartzComponentConstructor
