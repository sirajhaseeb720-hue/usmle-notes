import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const TagBreadcrumbs: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (!slug || !slug.startsWith("tags/")) return null

  const tagPart = slug.slice("tags/".length)
  const isTagsIndex = tagPart === "" || tagPart === "index"
  const homeHref = resolveRelative(slug, "index" as FullSlug)
  const tagsHref = resolveRelative(slug, "tags/index" as FullSlug)

  return (
    <nav class="breadcrumb-container tag-breadcrumbs" aria-label="breadcrumbs">
      <div class="breadcrumb-element">
        <a href={homeHref}>Home</a>
        <p> ❯ </p>
      </div>
      {isTagsIndex ? (
        <div class="breadcrumb-element">
          <span>Tags</span>
        </div>
      ) : (
        <>
          <div class="breadcrumb-element">
            <a href={tagsHref}>Tags</a>
            <p> ❯ </p>
          </div>
          <div class="breadcrumb-element">
            <span>#{tagPart}</span>
          </div>
        </>
      )}
    </nav>
  )
}

export default (() => TagBreadcrumbs) satisfies QuartzComponentConstructor
