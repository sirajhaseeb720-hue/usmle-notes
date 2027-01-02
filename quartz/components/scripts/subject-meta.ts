// ============================================================================
// Canonical Medical Subject / Discipline Taxonomy
// Drives consistent sorting order (Anatomy -> Histology -> Embryology ->
// Biochemistry -> Physiology -> Biophysics -> Pathology -> Pharmacology -> ...)
// and at-a-glance color coding across the Branching Tree and Smart Search.
// ============================================================================

export type NoteSubject =
  | "anatomy"
  | "histology"
  | "embryology"
  | "biochemistry"
  | "physiology"
  | "biophysics"
  | "pathology"
  | "pharmacology"
  | "microbiology"
  | "immunology"
  | "forensic"
  | "community"
  | "clinical"
  | "general"

export interface SubjectMeta {
  key: NoteSubject
  label: string
  shortLabel: string
  /** Canonical study progression order (structure -> micro -> dev -> biochem -> physio -> biophysics -> clinical) */
  order: number
}

export const SUBJECT_ORDER: readonly NoteSubject[] = [
  "anatomy",
  "histology",
  "embryology",
  "biochemistry",
  "physiology",
  "biophysics",
  "pathology",
  "pharmacology",
  "microbiology",
  "immunology",
  "forensic",
  "community",
  "clinical",
  "general",
] as const

export const SUBJECT_META: Record<NoteSubject, SubjectMeta> = {
  anatomy: { key: "anatomy", label: "Anatomy", shortLabel: "Anatomy", order: 1 },
  histology: { key: "histology", label: "Histology", shortLabel: "Histology", order: 2 },
  embryology: { key: "embryology", label: "Embryology", shortLabel: "Embryology", order: 3 },
  biochemistry: { key: "biochemistry", label: "Biochemistry", shortLabel: "Biochem", order: 4 },
  physiology: { key: "physiology", label: "Physiology", shortLabel: "Physiology", order: 5 },
  biophysics: { key: "biophysics", label: "Biophysics", shortLabel: "Biophysics", order: 6 },
  pathology: { key: "pathology", label: "Pathology", shortLabel: "Pathology", order: 7 },
  pharmacology: { key: "pharmacology", label: "Pharmacology", shortLabel: "Pharm", order: 8 },
  microbiology: { key: "microbiology", label: "Microbiology", shortLabel: "Micro", order: 9 },
  immunology: { key: "immunology", label: "Immunology", shortLabel: "Immuno", order: 10 },
  forensic: { key: "forensic", label: "Forensic Medicine", shortLabel: "Forensic", order: 11 },
  community: { key: "community", label: "Community Medicine", shortLabel: "Community", order: 12 },
  clinical: { key: "clinical", label: "Clinical Skills", shortLabel: "Clinical", order: 13 },
  general: { key: "general", label: "General", shortLabel: "General", order: 99 },
}

const SUBJECT_ALIAS_MAP: Record<string, NoteSubject> = {
  anatomy: "anatomy",
  "gross anatomy": "anatomy",
  gross: "anatomy",
  neuroanatomy: "anatomy",
  osteology: "anatomy",
  histology: "histology",
  histo: "histology",
  "microscopic anatomy": "histology",
  embryology: "embryology",
  embryo: "embryology",
  neuroembryology: "embryology",
  development: "embryology",
  biochemistry: "biochemistry",
  biochem: "biochemistry",
  physiology: "physiology",
  physio: "physiology",
  neurophysiology: "physiology",
  biophysics: "biophysics",
  "bio physics": "biophysics",
  "medical physics": "biophysics",
  pathology: "pathology",
  path: "pathology",
  histopathology: "pathology",
  pharmacology: "pharmacology",
  pharm: "pharmacology",
  microbiology: "microbiology",
  micro: "microbiology",
  immunology: "immunology",
  immuno: "immunology",
  forensic: "forensic",
  "forensic medicine": "forensic",
  toxicology: "forensic",
  community: "community",
  "community medicine": "community",
  dch: "community",
  "public health": "community",
  clinical: "clinical",
  "clinical skills": "clinical",
  osce: "clinical",
  general: "general",
}

export function normalizeSubjectKey(raw: unknown): NoteSubject | undefined {
  if (typeof raw !== "string") return undefined
  const norm = raw.trim().toLowerCase().replace(/[_-]+/g, " ")
  if (!norm) return undefined
  return SUBJECT_ALIAS_MAP[norm]
}

export interface SubjectClassificationInput {
  frontmatterSubject?: unknown
  title: string
  tags: string[]
  folderPath: string[]
}

/**
 * Classifies a note into its primary medical subject/discipline.
 * Checks explicit frontmatter override first, then fine-grained sub-disciplines
 * (Histology, Embryology, Biophysics) before broader parent folders (Anatomy, Physiology)
 * so notes like "Histology of the Eye" or "Development of the Eye" inside an Anatomy folder
 * are unmistakably tagged and color-coded as Histology / Embryology.
 */
export function classifyNoteSubject(input: SubjectClassificationInput): NoteSubject {
  const explicit = normalizeSubjectKey(input.frontmatterSubject)
  if (explicit) return explicit

  const tags = input.tags.map((t) => t.toLowerCase())
  const title = input.title.toLowerCase()
  const folder = input.folderPath.join(" / ").toLowerCase()
  const hasTag = (re: RegExp) => tags.some((t) => re.test(t))

  // 1. Fine-grained anatomical / physics sub-disciplines first
  if (
    hasTag(/(^|\/)histolog/) ||
    /\bhistolog|\bmicroscopic anatomy\b/.test(title) ||
    /\bhistolog/.test(folder)
  ) {
    return "histology"
  }
  if (
    hasTag(/(^|\/)embryo/) ||
    /\bembryolog|\bneuroembryolog|\bdevelopment of\b|\bdevelopment\b/.test(title) ||
    /\bembryo/.test(folder)
  ) {
    return "embryology"
  }
  if (
    hasTag(/(^|\/)bio-?physics/) ||
    /\bbio[\s-]?physics\b/.test(title) ||
    /\bbio[\s-]?physics\b/.test(folder)
  ) {
    return "biophysics"
  }

  // 2. Core preclinical & para-clinical disciplines
  if (hasTag(/(^|\/)biochem/) || /\bbiochem/.test(folder) || /\bbiochem/.test(title)) {
    return "biochemistry"
  }
  if (hasTag(/(^|\/)physio/) || /\bphysio/.test(folder) || /\bphysio/.test(title)) {
    return "physiology"
  }
  if (hasTag(/(^|\/)patholog/) || /\bpatholog/.test(folder) || /\bpatholog/.test(title)) {
    return "pathology"
  }
  if (hasTag(/(^|\/)pharm/) || /\bpharm/.test(folder) || /\bpharm/.test(title)) {
    return "pharmacology"
  }
  if (hasTag(/(^|\/)micro/) || /\bmicrobiolog/.test(folder) || /\bmicrobiolog/.test(title)) {
    return "microbiology"
  }
  if (hasTag(/(^|\/)immun/) || /\bimmunolog/.test(folder) || /\bimmunolog/.test(title)) {
    return "immunology"
  }
  if (hasTag(/(^|\/)forensic/) || /\bforensic/.test(folder) || /\bforensic/.test(title)) {
    return "forensic"
  }
  if (
    hasTag(/(^|\/)(dch|community)/) ||
    /\b(dch|community medicine)\b/.test(folder)
  ) {
    return "community"
  }
  if (
    hasTag(/(^|\/)(clinical-skills|osce)/) ||
    /\bclinical skills\b/.test(folder)
  ) {
    return "clinical"
  }
  if (hasTag(/(^|\/)anatomy/) || /\banatomy\b/.test(folder) || /\banatomy\b/.test(title)) {
    return "anatomy"
  }

  return "general"
}

export function getSubjectMeta(subject: NoteSubject | undefined): SubjectMeta {
  return SUBJECT_META[subject ?? "general"] ?? SUBJECT_META.general
}

export function getSubjectOrder(subject: NoteSubject | undefined): number {
  return getSubjectMeta(subject).order
}

export function getNoteSubject(note: {
  subject?: NoteSubject
  title: string
  tags: string[]
  folderPath: string[]
}): NoteSubject {
  if (note.subject && SUBJECT_META[note.subject]) return note.subject
  return classifyNoteSubject({
    title: note.title,
    tags: note.tags,
    folderPath: note.folderPath,
  })
}

export function compareSubjects(a: NoteSubject | undefined, b: NoteSubject | undefined): number {
  return getSubjectOrder(a) - getSubjectOrder(b)
}
