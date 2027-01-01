import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import treeGraphScript from "./scripts/tree-graph.inline"

const TreeGraphEnhancer: QuartzComponent = () => null
TreeGraphEnhancer.afterDOMLoaded = treeGraphScript

export default (() => TreeGraphEnhancer) satisfies QuartzComponentConstructor
