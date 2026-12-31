import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import sidebarRestoreScript from "./scripts/sidebar-restore.inline"
// @ts-ignore
import sidebarControlsScript from "./scripts/sidebar-controls.inline"

const SidebarControls: QuartzComponent = () => null
SidebarControls.beforeDOMLoaded = sidebarRestoreScript
SidebarControls.afterDOMLoaded = sidebarControlsScript

export default (() => SidebarControls) satisfies QuartzComponentConstructor
