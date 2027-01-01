import test from "node:test"
import assert from "node:assert/strict"
import { VFile } from "vfile"
import { Root } from "hast"
import {
  buildKnowledgeArtifacts,
  buildKnowledgeGraphData,
  humanizeSlugTitle,
  parseFrontmatterConnections,
} from "./knowledgeGraph"
import { ProcessedContent } from "../vfile"
import { FilePath, FullSlug, SimpleSlug } from "../../util/path"

function makeNote(opts: {
  slug: string
  filePath: string
  title: string
  aliases?: string[]
  tags?: string[]
  links?: string[]
  connections?: unknown
  text?: string
  snapshot?: string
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
      ...(opts.connections ? { connections: opts.connections } : {}),
    },
    links: (opts.links ?? []) as SimpleSlug[],
    text: opts.text ?? "",
    toc: opts.headings ?? [],
  }
  const tree: Root = opts.snapshot
    ? {
        type: "root",
        children: [
          {
            type: "element",
            tagName: "blockquote",
            properties: { dataCallout: "abstract" },
            children: [
              {
                type: "element",
                tagName: "div",
                properties: { className: ["callout-content"] },
                children: [{ type: "text", value: opts.snapshot }],
              },
            ],
          },
        ],
      }
    : { type: "root", children: [] }
  return [tree, file]
}

test("humanizeSlugTitle preserves medical acronyms and capitalization", () => {
  assert.equal(humanizeSlugTitle("infective-endocarditis"), "Infective Endocarditis")
  assert.equal(humanizeSlugTitle("chronic-granulomatous-disease"), "Chronic Granulomatous Disease")
  assert.equal(humanizeSlugTitle("mrsa-pneumonia"), "MRSA Pneumonia")
})

test("parseFrontmatterConnections parses pipe-delimited roles, wikilink wrappers, and deduplicates", () => {
  const parsed = parseFrontmatterConnections([
    "compare | [[Staphylococcus aureus]] | Coagulase positive, golden colonies",
    "drug | Vancomycin | First-line empiric IV therapy",
    "differential | Staphylococcus aureus | Duplicate should be ignored",
    "syndrome | Infective Endocarditis | Subacute prosthetic valve infection",
  ])
  assert.equal(parsed.length, 3)
  assert.deepEqual(parsed[0], {
    role: "compare",
    targetTitle: "Staphylococcus aureus",
    why: "Coagulase positive, golden colonies",
  })
  assert.equal(parsed[1].role, "treatment")
  assert.equal(parsed[2].role, "disease")
})

test("buildKnowledgeGraphData builds folder lineage, curated connections, unresolved stubs, and bridge relatedness", () => {
  const content: ProcessedContent[] = [
    makeNote({
      slug: "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
      filePath: "General Principles/Microbiology/Clinical Bacteriology/Staphylococcus aureus.md",
      title: "Staphylococcus aureus",
      aliases: ["MRSA", "MSSA"],
      tags: ["usmle/step1", "microbiology/bacteria/gram-positive-cocci"],
      links: ["vancomycin", "infective-endocarditis"],
      snapshot:
        "Gram-positive cocci in clusters, catalase positive, coagulase positive; causes abscesses and acute endocarditis.",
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
      connections: [
        "compare | Staphylococcus aureus | Coagulase positive, beta-hemolytic",
        "disease | Infective Endocarditis | Subacute prosthetic valve infection via biofilm",
        "treatment | Vancomycin | First-line empiric IV therapy",
      ],
      text: "Coagulase negative staphylococcus, novobiocin sensitive, prosthetic valve endocarditis biofilms.",
    }),
    makeNote({
      slug: "general-principles/microbiology/parasitology/malaria",
      filePath: "General Principles/Microbiology/Parasitology/Malaria.md",
      title: "Malaria (Plasmodium spp.)",
      tags: ["usmle/step1", "microbiology/parasitology"],
      text: "Clinical manifestations include cyclic fever, presentation with acute chills, diagnosis via blood smear, treatment with chloroquine or artesunate.",
    }),
  ]

  const { graph, searchIndex } = buildKnowledgeArtifacts(content)

  const staph = graph.notes["general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus"]
  assert.ok(staph)
  assert.equal(staph.searchText, undefined, "knowledgeGraph.json omits full searchText to stay slim")
  assert.ok(searchIndex[staph.slug].includes("coagulase positive"), "knowledgeSearch.json retains searchText")
  assert.ok(staph.excerpt.includes("Gram-positive cocci in clusters"), "High-Yield Snapshot preferred as excerpt")
  assert.deepEqual(staph.folderPath, [
    "General Principles",
    "Microbiology",
    "Clinical Bacteriology",
  ])
  assert.deepEqual(staph.aliases, ["MRSA", "MSSA"])
  assert.ok(staph.backlinks.includes("general-principles/microbiology/antimicrobials/cephalosporins"))
  assert.ok(
    staph.backlinks.includes("general-principles/microbiology/clinical-bacteriology/staphylococcus-epidermidis"),
    "curated connection registers backlink on target note",
  )
  assert.ok(staph.unresolvedLinks.includes("stub:vancomycin"))
  assert.ok(staph.unresolvedLinks.includes("stub:infective-endocarditis"))

  // Curated connections resolve live published targets & canonical planned stubs
  const epi = graph.notes["general-principles/microbiology/clinical-bacteriology/staphylococcus-epidermidis"]
  assert.equal(epi.connections.length, 3)
  assert.equal(
    epi.connections[0].targetSlug,
    "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
  )
  assert.equal(epi.connections[0].role, "compare")
  assert.equal(epi.connections[1].stubId, "stub:infective-endocarditis")
  assert.equal(epi.connections[1].role, "disease")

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

  // Medical boilerplate stopwords prevent Malaria from falsely matching S. epidermidis via "manifestations"
  const malariaFalseMatch = epi.related.find(
    (r) => r.slug === "general-principles/microbiology/parasitology/malaria" &&
      r.reasons.every((reason) => reason.type === "shared-terms"),
  )
  assert.equal(malariaFalseMatch, undefined)

  // Backwards-compatible helper still returns graph
  const graphOnly = buildKnowledgeGraphData(content)
  assert.equal(graphOnly.version, 2)
})
