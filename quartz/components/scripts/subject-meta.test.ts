import test from "node:test"
import assert from "node:assert/strict"
import {
  classifyNoteSubject,
  compareSubjects,
  getSubjectMeta,
  SUBJECT_ORDER,
} from "./subject-meta"

test("classifyNoteSubject detects fine-grained disciplines inside parent folders", () => {
  assert.equal(
    classifyNoteSubject({
      title: "Eyeball Anatomy, Extraocular Muscles and Ora Serrata",
      tags: ["college", "anatomy/head-and-neck", "anatomy/special-senses"],
      folderPath: ["College", "Anatomy", "Head and Neck"],
    }),
    "anatomy",
  )

  assert.equal(
    classifyNoteSubject({
      title: "Histology of the Eye",
      tags: ["college", "anatomy/head-and-neck", "anatomy/eye", "histology"],
      folderPath: ["College", "Anatomy", "Head and Neck"],
    }),
    "histology",
  )

  assert.equal(
    classifyNoteSubject({
      title: "Development of the Eye",
      tags: ["college", "anatomy/head-and-neck", "embryology"],
      folderPath: ["College", "Anatomy", "Head and Neck"],
    }),
    "embryology",
  )

  assert.equal(
    classifyNoteSubject({
      title: "HMP Shunt, Sorbitol, Fructose and Galactose Metabolism",
      tags: ["college", "biochemistry", "biochemistry/carbohydrates"],
      folderPath: ["College", "Biochemistry", "Carbohydrates and Diabetes"],
    }),
    "biochemistry",
  )

  assert.equal(
    classifyNoteSubject({
      title: "Optics of Vision, Refractive Errors, Accommodation and Aqueous Humor",
      tags: ["college", "physiology/special-senses"],
      folderPath: ["College", "Physiology", "Special Senses"],
    }),
    "physiology",
  )

  assert.equal(
    classifyNoteSubject({
      title: "Biophysics of Vision and Ocular Optics",
      tags: ["college", "biophysics"],
      folderPath: ["College", "Special Senses"],
    }),
    "biophysics",
  )

  // Explicit frontmatter override always wins
  assert.equal(
    classifyNoteSubject({
      frontmatterSubject: "bio physics",
      title: "Optics of Vision",
      tags: ["physiology/special-senses"],
      folderPath: ["College", "Physiology", "Special Senses"],
    }),
    "biophysics",
  )
})

test("compareSubjects enforces canonical study progression order", () => {
  const shuffled = ["biophysics", "biochemistry", "embryology", "physiology", "histology", "anatomy"] as const
  const sorted = [...shuffled].sort(compareSubjects)
  assert.deepEqual(sorted, [
    "anatomy",
    "histology",
    "embryology",
    "biochemistry",
    "physiology",
    "biophysics",
  ])

  // Ensure every entry in SUBJECT_ORDER is strictly ascending
  for (let i = 1; i < SUBJECT_ORDER.length; i++) {
    assert.ok(
      getSubjectMeta(SUBJECT_ORDER[i - 1]).order < getSubjectMeta(SUBJECT_ORDER[i]).order,
      `${SUBJECT_ORDER[i - 1]} should sort before ${SUBJECT_ORDER[i]}`,
    )
  }
})
