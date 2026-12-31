import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import m3ExperienceScript from "./scripts/m3-experience.inline"

const M3Experience: QuartzComponent = () => null
M3Experience.afterDOMLoaded = m3ExperienceScript

export default (() => M3Experience) satisfies QuartzComponentConstructor
