import { Root } from "hast"
import { visit } from "unist-util-visit"
import { QuartzTransformerPlugin } from "../types"

/**
 * Adds native browser lazy-loading and async decoding to all article images
 * so long medical notes with many anatomical/biochemistry diagrams do not
 * download and decode dozens of bitmaps eagerly on mobile devices.
 */
export const LazyImages: QuartzTransformerPlugin = () => ({
  name: "LazyImages",
  htmlPlugins() {
    return [
      () => (tree: Root) => {
        visit(tree, "element", (node) => {
          if (node.tagName !== "img") return
          node.properties = node.properties ?? {}
          if (!node.properties.loading) {
            node.properties.loading = "lazy"
          }
          if (!node.properties.decoding) {
            node.properties.decoding = "async"
          }
        })
      },
    ]
  },
})
