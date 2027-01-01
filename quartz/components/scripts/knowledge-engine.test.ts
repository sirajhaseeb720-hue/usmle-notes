import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { hydrateGraphSearchText, searchKnowledge } from "./knowledge-engine"
import { KnowledgeGraphData, KnowledgeSearchIndex } from "./knowledge-types"

const kgPath = path.resolve("public/static/knowledgeGraph.json")
const ksPath = path.resolve("public/static/knowledgeSearch.json")

test("searchKnowledge resolves aliases, related recommendations, fuzzy typos, and smart auto-rooting", () => {
  assert.ok(fs.existsSync(kgPath), "public/static/knowledgeGraph.json should exist after build")
  assert.ok(fs.existsSync(ksPath), "public/static/knowledgeSearch.json should exist after build")
  const graph = JSON.parse(fs.readFileSync(kgPath, "utf8")) as KnowledgeGraphData
  const searchIndex = JSON.parse(fs.readFileSync(ksPath, "utf8")) as KnowledgeSearchIndex

  // Verify knowledgeGraph.json stays slim without inline body searchText
  for (const note of Object.values(graph.notes)) {
    assert.equal(note.searchText, undefined, `knowledgeGraph.json should omit searchText for ${note.slug}`)
  }

  hydrateGraphSearchText(graph, searchIndex)

  // 1. Alias query ("MRSA") strongly hits Staphylococcus aureus and recommends related notes
  const mrsa = searchKnowledge(graph, "MRSA")
  assert.equal(
    mrsa.directMatches[0]?.slug,
    "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
  )
  assert.equal(mrsa.directMatches[0]?.matchedAlias, "MRSA")
  assert.equal(mrsa.recommendedRoot.kind, "note")
  if (mrsa.recommendedRoot.kind === "note") {
    assert.equal(
      mrsa.recommendedRoot.slug,
      "general-principles/microbiology/clinical-bacteriology/staphylococcus-aureus",
    )
  }
  assert.ok(mrsa.relatedMatches.length >= 2, "MRSA search should surface related notes")

  // 2. Broad multi-note concept query ("poisoning") auto-roots on virtual Query Topic node
  const poisoning = searchKnowledge(graph, "poisoning")
  assert.ok(poisoning.directMatches.length >= 2)
  assert.equal(poisoning.recommendedRoot.kind, "query")

  // 3. Exact folder branch query ("Microbiology") auto-roots on folder node
  const micro = searchKnowledge(graph, "Microbiology")
  assert.equal(micro.recommendedRoot.kind, "folder")
  if (micro.recommendedRoot.kind === "folder") {
    assert.equal(micro.recommendedRoot.slug, "general-principles/microbiology")
  }

  // 4. Typo-tolerant fuzzy search ("cephalospirin" -> Cephalosporins)
  const fuzzy = searchKnowledge(graph, "cephalospirin")
  assert.equal(
    fuzzy.directMatches[0]?.slug,
    "general-principles/microbiology/antimicrobials/cephalosporins",
  )

  // 5. Tag search ("#osce") matches both Wound Dressing and Gastric Lavage
  const osce = searchKnowledge(graph, "#osce")
  const osceSlugs = osce.directMatches.map((m) => m.slug)
  assert.ok(osceSlugs.includes("clinical-skills/wound-dressing"))
  assert.ok(osceSlugs.includes("forensic-medicine/gastric-lavage"))

  // 6. Unresolved stub concept ("vancomycin") surfaces notes that reference [[Vancomycin]]
  const vanc = searchKnowledge(graph, "vancomycin")
  assert.ok(vanc.directMatches.length >= 2)

  // 7. Short-token query ("CN V") should only match Trigeminal Nerve (not every note containing 'v')
  const cnv = searchKnowledge(graph, "CN V")
  assert.equal(cnv.directMatches.length, 1)
  assert.equal(
    cnv.directMatches[0]?.slug,
    "organ-systems/neurology-and-special-senses/anatomy-and-physiology/trigeminal-nerve-(cn-v)",
  )

  // 8. Clean text decoding: zero raw HTML entities (&amp;, &gt;) or broken-embed messages
  for (const note of Object.values(graph.notes)) {
    assert.ok(!note.excerpt.includes("&amp;"), `raw &amp; found in excerpt of ${note.slug}`)
    const searchText = note.searchText ?? ""
    assert.ok(!searchText.includes("&amp;"), `raw &amp; found in searchText of ${note.slug}`)
    assert.ok(
      !/could not be found/i.test(searchText),
      `broken embed text found in ${note.slug}`,
    )
  }
})
