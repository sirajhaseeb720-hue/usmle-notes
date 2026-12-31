import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import siteEnhancementsScript from "./scripts/site-enhancements.inline"

const SiteEnhancements: QuartzComponent = () => null
SiteEnhancements.afterDOMLoaded = siteEnhancementsScript

export default (() => SiteEnhancements) satisfies QuartzComponentConstructor
