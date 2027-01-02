import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import SidebarControls from "./quartz/components/SidebarControls"
import SiteEnhancements from "./quartz/components/SiteEnhancements"
import MobileToc from "./quartz/components/MobileToc"
import TagBreadcrumbs from "./quartz/components/TagBreadcrumbs"
import HomeDashboard from "./quartz/components/HomeDashboard"
import M3Experience from "./quartz/components/M3Experience"
import SmartSearch from "./quartz/components/SmartSearch"
import TreeGraphEnhancer from "./quartz/components/TreeGraphEnhancer"
import { KnowledgeGraph } from "./quartz/plugins/emitters/knowledgeGraph"
import { LazyImages } from "./quartz/plugins/transformers/lazyImages"

const config = await loadQuartzConfig()
config.plugins.transformers.push(LazyImages())
config.plugins.emitters.push(KnowledgeGraph())

// Replace default @quartz-community/search with SmartSearch (related recommendations + branching tree)
componentRegistry.register("@quartz-community/search", SmartSearch, "local")
componentRegistry.register("@quartz-community/search/Search", SmartSearch, "local")
componentRegistry.register("search", SmartSearch, "local")
componentRegistry.register("Search", SmartSearch, "local")
componentRegistry.register("sidebar-controls", SidebarControls, "local")
componentRegistry.register("site-enhancements", SiteEnhancements, "local")
componentRegistry.register("m3-experience", M3Experience, "local")
componentRegistry.register("tree-graph-enhancer", TreeGraphEnhancer, "local")

const baseLayout = await loadQuartzLayout()
const defaultBeforeBody = baseLayout.defaults.beforeBody ?? []
const tagBeforeBody = baseLayout.byPageType?.tag?.beforeBody ?? defaultBeforeBody

export default config
export const layout = await loadQuartzLayout({
  defaults: {
    beforeBody: [HomeDashboard(), ...defaultBeforeBody, MobileToc()],
  },
  byPageType: {
    tag: {
      beforeBody: [TagBreadcrumbs(), ...tagBeforeBody],
    },
  },
})
