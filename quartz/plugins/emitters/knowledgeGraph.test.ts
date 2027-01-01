import test from "node:test"
import assert from "node:assert/strict"
import { VFile } from "vfile"
import { Root } from "hast"
import { buildKnowledgeGraphData, humanizeSlugTitle } from "./knowledgeGraph"
import { ProcessedContent } from "../vfile"
import { FilePath, FullSlug, SimpleSlug } from "../../util/path"

function makeNote(opts: {
  slug: string
  filePath: string
  title: string
  aliases?: string[]
  tags?: string[]
  links?: string[]
  text?: string
  headings?: Array<{ depth: number; text: string; slug: string }>
}): ProcessedContent {
  const file = new VFile({ path: opts.filePath })
  file.data = {
    slug: opts.slug as FullSlug,
    relativePath: opts.filePath as FilePath,
    frontmatter: {
      title: opts.title,
      aliases: opts.aliases ?? [],
      tags: opts.tags ?? [],
    },
    links: (opts.links ?? []) as SimpleSlug[],
    text: opts.text ?? "",
    toc: opts.headings ?? [],
  }
  const tree: Root = { type: "root", children: [] }
  return [tree, file]
}

test("humanizeSlugTitle preserves medical acronyms and capitalization", () => {
  assert.equal(humanizeSlugTitle("infective-endocarditis"), "Infective Endocarditis")
  assert.equal(humanizeSlugTitle("chronic-granulomatous-disease"), "Chronic Granulomatous Disease")
  assert.equal(humanizeSlugTitle("mrsa-pneumonia"), "MRSA Pneumonia")
})

test("buildKnowledgeGraphData builds folder lineage, unresolved stubs, and bridge relatedness", () => {
  const content: ProcessedContent[] = [
    makeNote({
      slug: "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
      filePath: "General Principles/Microbiology/Clinical Bacteriology/Staphylococcus aureus.md",
      title: "Staphylococcus aureus",
      aliases: ["MRSA", "MSSA"],
      tags: ["usmle/step1", "microbiology/bacteria/gram-positive-cocci"],
      links: ["vancomycin", "infective-endocarditis"],
      text: "Gram positive cocci in clusters, catalase positive, coagulase positive, beta-hemolytic, abscess, MRSA.",
    }),
    makeNote({
      slug: "general-principles/microbiology/antimicrobials/cephalosporins",
      filePath: "General Principles/Microbiology/Antimicrobials/Cephalosporins.md",
      title: "Cephalosporins",
      aliases: ["Beta-lactams"],
      tags: ["usmle/step1", "microbiology/antimicrobials"],
      links: [
        "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
        "vancomycin",
        "infective-endocarditis",
      ],
      text: "Beta-lactam antibiotics, ceftaroline covers MRSA, cell wall inhibitors.",
    }),
    makeNote({
      slug: "general-principles/microbiology/clinical-bacteriology/staphylococcus-epidermidis",
      filePath: "General Principles/Microbiology/Clinical Bacteriology/Staphylococcus epidermidis.md",
      title: "Staphylococcus epidermidis",
      tags: ["usmle/step1", "microbiology/bacteria/gram-positive-cocci"],
      links: ["infective-endocarditis", "vancomycin"],
      text: "Coagulase negative staphylococcus, novobiocin sensitive, prosthetic valve endocarditis biofilms.",
    }),
  ]

  const graph = buildKnowledgeGraphData(content)

  const staph = graph.notes["general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus"]
  assert.ok(staph)
  assert.deepEqual(staph.folderPath, [
    "General Principles",
    "Microbiology",
    "Clinical Bacteriology",
  ])
  assert.deepEqual(staph.aliases, ["MRSA", "MSSA"])
  assert.ok(staph.backlinks.includes("general-principles/microbiology/antimicrobials/cephalosporins"))
  assert.ok(staph.unresolvedLinks.includes("stub:vancomycin"))
  assert.ok(staph.unresolvedLinks.includes("stub:infective-endocarditis"))

  // Unresolved stub tracks all referencing published notes
  const vancStub = graph.stubs["stub:vancomycin"]
  assert.ok(vancStub)
  assert.equal(vancStub.title, "Vancomycin")
  assert.equal(vancStub.referencedBy.length, 3)

  // S. epidermidis is related to S. aureus via same branch + shared unresolved bridges
  const epiRel = staph.related.find(
    (r) => r.slug === "general-principles/microbiology/clinical-bacteriology/staphylococcus-epidermidis",
  )
  assert.ok(epiRel)
  assert.ok(epiRel.reasons.some((r) => r.type === "bridge-concept" || r.type === "same-branch"))
})
