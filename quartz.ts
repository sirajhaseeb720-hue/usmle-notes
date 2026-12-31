import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import SidebarControls from "./quartz/components/SidebarControls"
import SiteEnhancements from "./quartz/components/SiteEnhancements"
import MobileToc from "./quartz/components/MobileToc"
import TagBreadcrumbs from "./quartz/components/TagBreadcrumbs"
import HomeDashboard from "./quartz/components/HomeDashboard"
import M3Experience from "./quartz/components/M3Experience"

const config = await loadQuartzConfig()
componentRegistry.register("sidebar-controls", SidebarControls, "local")
componentRegistry.register("site-enhancements", SiteEnhancements, "local")
componentRegistry.register("m3-experience", M3Experience, "local")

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
