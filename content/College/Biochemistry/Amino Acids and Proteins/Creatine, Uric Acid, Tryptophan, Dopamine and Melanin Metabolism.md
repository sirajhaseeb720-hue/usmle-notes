---
title: Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism
aliases:
  - Creatine and Creatinine
  - Purine Catabolism and Uremia
  - Tryptophan, Serotonin and Melatonin
  - Dopamine and Catecholamine Synthesis
  - Melanin Metabolism
date: 2027-01-02
tags:
  - college
  - biochemistry
  - amino-acids-and-proteins
  - viva
  - creatine
  - uric-acid
  - uremia
  - tryptophan
  - dopamine
  - melanin
sources:
  - Study Guides/Important Viva Questions - Sorted.md
  - Harper's Biochemistry, Ch. 30 (Conversion of Amino Acids to Specialized Products, pp. 275–279) & Ch. 33 (Purine Catabolism, pp. 310–311)
  - Chatterjea Medical Biochemistry, Ch. 15 (Purine Catabolism, pp. 251–254), Ch. 27 (Tyrosine, Melanin, Tryptophan, Creatine, pp. 516–521, 535–538, 543–546) & Ch. 35 (Renal Function Tests, p. 671)
  - First Aid 2025, Biochemistry — Metabolism (pp. 102–103)
connections:
  - "prerequisite | Amino Acid Catabolism, Sulfur Amino Acids and Deamination | SAM methylates guanidinoacetate, norepinephrine, and N-acetylserotonin"
  - "prerequisite | Urea Cycle, Hyperammonemia and Citrullinemia | Arginine supplies the amidino group for renal creatine synthesis"
  - "related | Vitamin B3 (Niacin) and Phosphorus (Phosphate) Metabolism | Tryptophan kynurenine pathway synthesizes endogenous niacin (60:1 ratio)"
  - "related | Adrenal Hormones, Adrenogenital Syndrome and RAAS | Cortisol induces adrenal PNMT converting norepinephrine to epinephrine"
  - "disease | Hartnup Disease | Neutral amino acid transport defect causing tryptophan-deficiency pellagra"
  - "disease | Gout | Hyperuricemia from xanthine oxidase overproduction or renal underexcretion"
  - "disease | Albinism | Tyrosinase deficiency blocking eumelanin and pheomelanin biosynthesis"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Specialized nitrogenous products derive from key amino acids: **creatine/phosphocreatine** (Arg + Gly + Met) buffers muscle ATP and dehydrates non-enzymatically to **creatinine** (clinical GFR marker); **xanthine oxidase** terminates purine catabolism as **uric acid** (retained alongside urea/creatinine in **uremia**); **tryptophan** yields **niacin**, **serotonin**, and **melatonin** (impaired in **Hartnup disease**); and **tyrosine** branches into **dopamine/catecholamines** (via **tyrosine hydroxylase**) and **melanin** (via **tyrosinase**).
>
> - **Covered Viva Objectives:** Creatine vs. creatinine vs. phosphocreatine, 3-organ synthesis, creatinine clearance & causes of high creatinine → Purine catabolism (uric acid cycle), gout, Lesch–Nyhan & uremia → Tryptophan pathways (niacin, serotonin, melatonin, indole), functions & Hartnup disease → Dopamine/catecholamine synthesis & clinical links → Melanin synthesis, hormones, locations, functions, pros/cons & deficiency diseases.

---

## 1. Creatine, Phosphocreatine & Creatinine Metabolism

### A. Exact Comparison: Creatine vs. Phosphocreatine vs. Creatinine

| Property | Creatine | Phosphocreatine (Creatine-P) | Creatinine |
| :--- | :--- | :--- | :--- |
| **Chemical Nature** | Open-chain guanidino-acetic acid derivative (*methylguanidinoacetate*) | High-energy phosphorylated creatine (`Creatine~P`; phosphagen) | **Cyclic anhydride** of creatine (formed by loss of $H_2O$ or $P_i$) |
| **Primary Location** | Synthesized in **kidney + liver**; stored in **muscle (98%)** & brain (1.3%) | **80% of muscle creatine** exists as phosphocreatine | Formed in muscle; rapidly diffuses into blood $\rightarrow$ **urine** |
| **Biochemical Function** | Precursor for phosphocreatine energy store | ==Immediate high-energy phosphate buffer== regenerating ATP during rapid muscle contraction (**Löhmann reaction**) | **Metabolic waste product** (no physiological function); **clinical GFR marker** |
| **Blood / Plasma Level** | Whole blood: 2–7 mg/dL; Plasma: <1 mg/dL | Intracellular only (negligible in plasma) | Normal serum: ==0.6–1.2 mg/dL== (Chatterjea whole blood: 1.0–2.0 mg/dL) |
| **Urinary Excretion** | Normally **absent** in adult male urine *(presence = creatinuria: children, pregnancy, myopathies, hyperthyroidism)* | Absent | **1.0–2.0 g/day** (males 1.5–2.0 g/day; females 0.8–1.5 g/day) — **constant**, proportional to muscle mass, independent of diet |

---

### B. Three-Organ Creatine Synthesis Cycle
Creatine biosynthesis requires **three amino acids**: ==Arginine==, ==Glycine==, and ==Methionine (as SAM)==.

```mermaid
flowchart LR
    subgraph KID["1. Kidney (Rate-Limiting)"]
        AG["Arginine + Glycine"] -->|"AGAT (Transamidinase)"| GAA["Guanidinoacetate + Ornithine"]
    end
    subgraph LIV["2. Liver"]
        GAA -->|"GAMT (+SAM -> SAH)"| Cr["Creatine"]
    end
    subgraph MUS["3. Skeletal Muscle and Brain"]
        Cr <-->|"Creatine Kinase (ATP <-> ADP)"| PCr["Phosphocreatine (Energy Buffer)"]
        PCr -->|"Spontaneous non-enzymatic irreversible (-Pi)"| Crn["Creatinine (Ring Anhydride)"]
        Cr -->|"Spontaneous non-enzymatic irreversible (-H2O)"| Crn
    end
    Crn -->|"Glomerular Filtration"| Urine["Urine Excretion"]
```

1. **Step 1 — Kidney (Rate-Limiting, Feedback-Inhibited by Creatine):**
   - **Arginine + Glycine** $\xrightarrow{\text{Arginine:glycine amidinotransferase (AGAT)}}$ **Guanidinoacetate (glycocyamine)** + Ornithine.
2. **Step 2 — Liver (Transmethylation):**
   - **Guanidinoacetate + SAM** $\xrightarrow{\text{Guanidinoacetate methyltransferase (GAMT)}}$ **Creatine** + SAH.
3. **Step 3 — Skeletal Muscle & Brain (Phosphorylation & Spontaneous Breakdown):**
   - **Creatine + ATP** $\xrightleftharpoons{\text{Creatine Kinase (CK)}}$ **Phosphocreatine + ADP** *(Löhmann reaction — rapidly buffers ATP during first seconds of contraction)*.
   - **Irreversible, non-enzymatic dehydration/dephosphorylation** converts ~2% of total body creatine (~120 g) daily into ==creatinine==.
   - *Lab Estimation:* **Jaffe's reaction** (creatinine + alkaline picrate $\rightarrow$ orange-red tautomer).

---

### C. Creatinine Clearance & Causes of Elevated Serum Creatinine
- **Endogenous Creatinine Clearance ($C_{Cr}$):** Estimates **Glomerular Filtration Rate (GFR)** because creatinine is produced at a steady rate proportional to muscle mass, freely filtered at the glomerulus, and **not reabsorbed** *(slight ~10% tubular secretion modestly overestimates true GFR in advanced CKD)*.
  $$C_{Cr}\ (\text{mL/min}) = \frac{U \times V}{P}$$
  - $U$ = urine creatinine (mg/dL), $V$ = urine flow rate (mL/min), $P$ = plasma/serum creatinine (mg/dL).
  - **Normal $C_{Cr}$:** ==90–120 mL/min== (Chatterjea: 95–105 mL/min).
  - **Cockcroft–Gault Equation:**
    $$C_{Cr} = \frac{(140 - \text{Age}) \times \text{Weight (kg)}}{72 \times \text{Serum Cr (mg/dL)}} \times (0.85 \text{ if female})$$
- **Causes of High Blood Creatinine:**
  1. **Pre-renal (↓ renal perfusion):** Severe dehydration, hemorrhage/shock, congestive heart failure, sepsis, renal artery stenosis.
  2. **Intrinsic Renal (↓ nephron GFR):** Acute kidney injury (ATN, acute glomerulonephritis), chronic kidney disease (CKD), diabetic/hypertensive nephropathy, nephrotoxins (aminoglycosides, NSAIDs, contrast).
  3. **Post-renal (urinary tract obstruction):** Benign prostatic hyperplasia (BPH), bilateral renal calculi, urethral stricture, pelvic/bladder tumors.
  4. **Non-Renal / Muscular & Drug Causes:** **Rhabdomyolysis** / crush injury, very high skeletal muscle mass, vigorous exercise, high cooked meat intake, or drugs blocking tubular creatinine secretion (cimetidine, trimethoprim).

---

## 2. Uric Acid Cycle (Purine Catabolism) & Uremia

### A. Purine Degradation Pathway
Unlike pyrimidines (which degrade to water-soluble $\beta$-alanine and $\beta$-aminoisobutyrate), humans degrade purine nucleotides in the liver and intestinal mucosa to poorly soluble ==uric acid== because humans **lack the peroxisomal enzyme uricase** (which converts uric acid $\rightarrow$ water-soluble allantoin in non-primate mammals).

- **AMP Branch:** $\text{AMP} \xrightarrow{5'\text{-nucleotidase}} \text{Adenosine} \xrightarrow{\text{Adenosine deaminase (ADA)}} \text{Inosine} \xrightarrow{\text{PNP}} \text{Hypoxanthine}$ *(or AMP $\rightarrow$ IMP $\rightarrow$ Inosine)*.
- **GMP Branch:** $\text{GMP} \xrightarrow{5'\text{-nucleotidase}} \text{Guanosine} \xrightarrow{\text{PNP}} \text{Guanine} \xrightarrow{\text{Guanase}} \text{Xanthine}$.
- **Final Common Oxidation by ==Xanthine Oxidase== (Molybdenum & FAD flavoprotein):**
  $$\text{Hypoxanthine} \xrightarrow{\text{Xanthine oxidase } (O_2 \rightarrow H_2O_2)} \text{Xanthine} \xrightarrow{\text{Xanthine oxidase } (O_2 \rightarrow H_2O_2)} \text{Uric Acid}$$

![[Biochem - Purine Catabolism Uric Acid.webp|420]]
*Figure 1: Catabolism of purine nucleosides (adenosine and guanosine) to uric acid via xanthine oxidase. Source: Chatterjea Medical Biochemistry, Fig. 15.5 (p. 253).*

- **Normal Serum Uric Acid:**
  - **Males:** ==3.5–7.0 mg/dL== | **Females:** ==2.5–6.0 mg/dL==
  - Body miscible pool $\approx$ 1,130 mg; daily turnover $\approx$ 500–600 mg (excreted mainly by kidney via filtration + tubular secretion, ~25% in bile/gut).
- **Key Clinical Disorders of Purine Catabolism:**
  - **Hyperuricemia & Gout:** Serum urate exceeds solubility (~6.8 mg/dL) $\rightarrow$ deposition of **needle-shaped, negatively birefringent monosodium urate crystals** in joints (classic **podagra** — 1st MTP joint) and soft tissues (**tophi**). Causes: **underexcretion** (~90% — renal failure, thiazides, lactic acidosis, alcohol) or **overproduction** (~10% — PRPP synthetase overactivity, high-purine diet, tumor lysis/leukemia, von Gierke disease).
    - *Drugs:* **Allopurinol** (hypoxanthine analog; suicide inhibitor of **xanthine oxidase**) & **Febuxostat** (non-purine xanthine oxidase inhibitor) reduce urate production; **probenecid** enhances renal urate excretion; **colchicine / NSAIDs** treat acute flares.
  - **Lesch–Nyhan Syndrome:** **X-linked recessive** deficiency of the purine salvage enzyme ==HGPRT== (hypoxanthine-guanine phosphoribosyltransferase) $\rightarrow$ failed salvage of hypoxanthine/guanine + accumulated **PRPP** drives *de novo* purine synthesis $\rightarrow$ severe **hyperuricemia/gout** ("orange sand" urate crystals in diapers), **self-mutilation** (lip/finger biting), **intellectual disability**, and **dystonia/aggression**.
  - **SCID (ADA deficiency):** Adenosine deaminase deficiency accumulates **dATP** $\rightarrow$ inhibits ribonucleotide reductase $\rightarrow$ toxic to T and B lymphocytes.

---

### B. Uremia vs. Azotemia
- **Azotemia:** Purely **biochemical** elevation of non-protein nitrogenous compounds (urea/BUN and creatinine) in blood without overt clinical symptoms.
- **Uremia ("Urine in the Blood"):** The **clinical syndrome of advanced renal failure** caused by systemic retention of urea, creatinine, uric acid, guanidines, and middle-molecule **uremic toxins**, coupled with loss of renal endocrine and acid-base functions.

| Aspect | Key Hallmarks of Uremia |
| :--- | :--- |
| **Biochemical Profile** | **↑↑ Blood urea/BUN**, **↑↑ Serum creatinine**, **↑ Uric acid**; **High-anion-gap metabolic acidosis** (retained $SO_4^{2-}$, $PO_4^{3-}$, organic acids); **Hyperkalemia**; **Hyperphosphatemia** & **Hypocalcemia** (↓ 1$\alpha$-hydroxylase $\rightarrow$ ↓ calcitriol $\rightarrow$ secondary hyperparathyroidism); **Normocytic anemia** (↓ erythropoietin) |
| **Classic Clinical Features** | ==Uremic frost== (urea crystals precipitating on skin via sweat), ==uremic fibrinous pericarditis== (friction rub), ==uremic encephalopathy== (asterixis, confusion, seizures, coma), **qualitative platelet dysfunction** (↑ bleeding time despite normal count), severe pruritus, anorexia/nausea/vomiting, Kussmaul respiration, peripheral neuropathy |
| **Management** | **Hemodialysis / peritoneal dialysis** (removes uremic toxins & excess $K^+$), protein/potassium/phosphate restriction, erythropoietin, calcitriol, and renal transplantation |

---

## 3. Tryptophan Metabolism, Serotonin, Melatonin & Hartnup Disease

L-Tryptophan is an **essential**, **both glucogenic and ketogenic** aromatic amino acid with three major metabolic pathways:

```mermaid
flowchart TD
    Trp["L-Tryptophan (Essential)"] -->|"1. Tryptophan dioxygenase (Fe-porphyrin)"| Kyn["N-Formylkynurenine -> Kynurenine -> 3-OH-Kynurenine"]
    Kyn -->|"Kynureninase (Vit B6 / PLP)"| Niac["Quinolinate -> Niacin -> NAD+ / NADP+ (60 mg Trp = 1 mg Niacin)"]
    Kyn -.->|"Vit B6 Deficiency"| Xan["Xanthurenic Acid (Urinary B6-deficiency marker)"]
    Trp -->|"2. Tryptophan hydroxylase (BH4)"| HTP["5-Hydroxytryptophan (5-HTP)"]
    HTP -->|"Aromatic L-AA decarboxylase (Vit B6 / PLP)"| Ser["Serotonin (5-HT)"]
    Ser -->|"MAO (Catabolism)"| HIAA["5-HIAA (Elevated in Carcinoid)"]
    Ser -->|"N-Acetyltransferase (Pineal, Dark) + HIOMT (SAM)"| Mel["Melatonin"]
    Trp -->|"3. Gut Bacteria"| Ind["Indole and Skatole -> Liver -> Urinary Indican"]
```

### A. Three Metabolic Pathways of Tryptophan
1. **Kynurenine–Niacin (Major Catabolic) Pathway (~95% of Trp):**
   - Initiated in the liver by **tryptophan 2,3-dioxygenase (tryptophan pyrrolase)** (Fe-porphyrin enzyme; induced by **cortisol** and tryptophan; feedback-inhibited by NADPH).
   - **3-Hydroxykynurenine** is cleaved by ==kynureninase (requires Vitamin $B_6$ / PLP)== to 3-hydroxyanthranilate + alanine (glucogenic) $\rightarrow$ **quinolinate** $\rightarrow$ **$NAD^+$ / $NADP^+$** (plus acetoacetyl-CoA $\rightarrow$ ketogenic).
   - **Conversion Ratio:** ==60 mg of dietary tryptophan = 1 mg of niacin== (explains why maize-based diets deficient in tryptophan cause **pellagra**).
   - *Vit $B_6$ Deficiency Marker:* Blocked kynureninase shunts 3-OH-kynurenine to ==xanthurenic acid== excreted in urine (diagnostic on a 2 g tryptophan loading test).
2. **Serotonin–Melatonin Pathway (~1% normally; up to 60% in carcinoid tumors):**
   - **Step 1:** Tryptophan $\xrightarrow{\text{Tryptophan hydroxylase } (BH_4,\ O_2)}$ **5-Hydroxytryptophan (5-HTP)**.
   - **Step 2:** 5-HTP $\xrightarrow{\text{Aromatic L-amino acid decarboxylase (PLP)}}$ ==Serotonin (5-Hydroxytryptamine, 5-HT)== (synthesized locally in CNS raphe nuclei and GI enterochromaffin/argentaffin cells; stored in platelets; **cannot cross BBB**).
   - **Serotonin Catabolism:** Degraded by **monoamine oxidase (MAO)** to ==5-hydroxyindoleacetic acid (5-HIAA)== (normal urine ~7 mg/day; surges up to **400 mg/day** in **carcinoid syndrome** — causing cutaneous flushing, diarrhea, bronchospasm, right-sided heart valve fibrosis, and **secondary pellagra** from tryptophan steal).
   - **Pineal Melatonin Synthesis:** Serotonin $\xrightarrow{\text{Serotonin N-acetyltransferase (rate-limiting, dark-stimulated)}}$ **N-acetylserotonin** $\xrightarrow{\text{HIOMT (+SAM)}}$ ==Melatonin==.
3. **Intestinal Bacterial Putrefaction Pathway:**
   - Unabsorbed tryptophan in the colon is degraded by bacteria to **indole** and **skatole** (imparting fecal odor). Absorbed indole is oxidized to indoxyl and conjugated with sulfate in the liver to form **indican (potassium indoxyl sulfate)** excreted in urine (markedly elevated in Hartnup disease & malabsorption).

---

### B. Physiological Functions of Serotonin & Melatonin

| Hormone / Neurotransmitter | Major Physiological Functions |
| :--- | :--- |
| **Serotonin (5-HT)** | **CNS:** Regulates **mood** (deficiency $\rightarrow$ depression; SSRIs boost synaptic 5-HT), **sleep-wake cycle**, **appetite/satiety**, pain modulation, and emesis. **Peripheral:** Potent **vasoconstrictor**, stimulates **GI smooth muscle peristalsis**, and promotes **platelet aggregation** during hemostasis. |
| **Melatonin** | **Master circadian rhythm hormone** (induces sleepiness; **inhibited by light** via retinohypothalamic tract $\rightarrow$ SCN $\rightarrow$ superior cervical ganglion $\rightarrow$ pineal gland); **antioxidant / free-radical scavenger**; **antigonadotropic** (modulates GnRH & seasonal reproduction). |

---

### C. Hartnup Disease
- **Inheritance & Defect:** ==Autosomal recessive== mutation in ==SLC6A19 ($B^0AT1$)== encoding the **neutral amino acid transporter** in the **proximal renal tubule** and **small intestinal enterocytes**.
- **Pathophysiology:** Impaired gut absorption and renal reabsorption of neutral amino acids (especially **tryptophan**) $\rightarrow$ **neutral aminoaciduria** (5–10× normal) + systemic **tryptophan deficiency** $\rightarrow$ impaired endogenous **niacin ($NAD^+$)** and **serotonin** synthesis + bacterial conversion of unabsorbed gut tryptophan into urinary **indican** & indoleacetic acid.
- **Classic Clinical Triad:**
  1. ==Pellagra-like photosensitive skin rash== (erythematous, scaly dermatitis on sun-exposed areas)
  2. **Intermittent cerebellar ataxia** & neuropsychiatric symptoms (irritability, emotional lability)
  3. **Neutral aminoaciduria** (normal plasma amino acids or low Trp; diagnostic on urine chromatography)
- **Treatment:** ==Oral nicotinamide (niacin)== (rapidly reverses rash and ataxia) + **high-protein diet** (dipeptides/tripeptides are still absorbed normally via PepT1!).

---

## 4. Dopamine & Catecholamine Synthesis Pathway

Catecholamines (**dopamine, norepinephrine, epinephrine**) are synthesized from **L-tyrosine** (which itself is formed from essential **L-phenylalanine** by hepatic **phenylalanine hydroxylase** using **$BH_4$**).

```mermaid
flowchart LR
    Phe["L-Phenylalanine"] -->|"Phe hydroxylase (BH4)"| Tyr["L-Tyrosine"]
    Tyr -->|"Tyrosine hydroxylase (RATE-LIMITING, BH4, Fe2+)"| DOPA["L-DOPA"]
    DOPA -->|"DOPA decarboxylase (Vit B6 / PLP)"| DA["DOPAMINE"]
    DA -->|"Dopamine beta-hydroxylase (Vit C, Cu2+)"| NE["Norepinephrine"]
    NE -->|"PNMT (SAM, Cortisol-induced in adrenal medulla)"| Epi["Epinephrine"]
    DA -->|"MAO + COMT"| HVA["HVA (Urinary)"]
    NE -->|"MAO + COMT"| VMA["VMA (Urinary)"]
    Epi -->|"MAO + COMT"| VMA
```

- **Key Enzyme Cofactors (Favorite Viva Question!):**
  1. ==Tyrosine hydroxylase== (**rate-limiting step** of catecholamine synthesis; feedback-inhibited by catecholamines): requires ==$BH_4$ (tetrahydrobiopterin)==, $Fe^{2+}$, and $O_2$.
  2. ==Aromatic L-amino acid (DOPA) decarboxylase== (cytosolic): requires ==PLP (Vitamin $B_6$)== $\rightarrow$ forms **Dopamine**.
  3. ==Dopamine $\beta$-hydroxylase== (inside synaptic/chromaffin vesicles): requires ==Vitamin C (ascorbate)== and ==$Cu^{2+}$== $\rightarrow$ forms **Norepinephrine**.
  4. ==Phenylethanolamine N-methyltransferase (PNMT)== (adrenal medulla cytosol): requires ==SAM== and is transcriptionally **induced by cortisol** flowing from the adrenal cortex $\rightarrow$ forms **Epinephrine**.
- **Catabolism (MAO + COMT):**
  - **Dopamine** $\rightarrow$ ==Homovanillic acid (HVA)== (urinary marker).
  - **Norepinephrine / Epinephrine** $\rightarrow$ Normetanephrine / Metanephrine $\rightarrow$ ==Vanillylmandelic acid (VMA)== (elevated in **pheochromocytoma** and **neuroblastoma**).
- **Clinical Correlations of Dopamine:**
  - **Parkinson's Disease:** Degeneration of dopaminergic neurons in the **substantia nigra pars compacta** $\rightarrow$ bradykinesia, cogwheel rigidity, resting tremor, postural instability. Treated with **L-DOPA + carbidopa** (L-DOPA crosses BBB; carbidopa inhibits peripheral DOPA decarboxylase).
  - **Schizophrenia:** Hyperactivity of **mesolimbic dopamine ($D_2$) pathway** $\rightarrow$ positive psychotic symptoms (treated with $D_2$-receptor antagonists).
  - **Prolactin Inhibition:** **Tuberoinfundibular dopamine** acts as Prolactin-Inhibiting Factor (PIF) on anterior pituitary lactotrophs $\rightarrow$ $D_2$ agonists (**bromocriptine, cabergoline**) treat prolactinoma, whereas $D_2$ blockers cause **hyperprolactinemia / galactorrhea**.

---

## 5. Melanin Metabolism

### A. Biosynthesis Pathway (Inside Melanosomes)
Melanin is a complex heteropolymer synthesized from **L-tyrosine** inside specialized membrane-bound organelles called ==melanosomes== within **melanocytes** (neural crest–derived cells).

1. **Dual Rate-Limiting Oxidations by ==Tyrosinase==:**
   - **Tyrosinase** is a ==copper ($Cu^{2+}$)-containing== phenol monooxygenase (distinct from neuronal tyrosine hydroxylase!).
   - Catalyzes **both** initial steps: $\text{L-Tyrosine} \xrightarrow{\text{Tyrosinase}} \text{L-DOPA} \xrightarrow{\text{Tyrosinase}} \text{Dopaquinone}$.
2. **Branching into Two Pigment Types:**
   - **Eumelanin (Black–Brown, insoluble, sulfur-free):** Dopaquinone spontaneously cyclizes $\rightarrow$ leucodopachrome $\rightarrow$ **dopachrome** (red) $\rightarrow$ **5,6-dihydroxyindole** $\rightarrow$ indole-5,6-quinone $\rightarrow$ polymerizes to **eumelanin**.
   - **Pheomelanin (Yellow–Red, sulfur-containing) & Trichochromes:** Dopaquinone reacts with **cysteine / glutathione** $\rightarrow$ cysteinyldopa $\rightarrow$ benzothiazine intermediates $\rightarrow$ **pheomelanin** (abundant in red hair).

![[Biochem - Melanin Synthesis.webp|420]]
*Figure 2: Biosynthetic pathways of eumelanins (non-sulfur) and pheomelanins/trichochromes (sulfur-containing) from tyrosine via copper-dependent tyrosinase. Source: Chatterjea Medical Biochemistry, Fig. 27.8 (p. 518).*

---

### B. Hormonal Regulation & Anatomical Locations
- **Hormones Involved:**
  - ==$\alpha$-Melanocyte-Stimulating Hormone ($\alpha$-MSH)==: Cleaved from **POMC** (pro-opiomelanocortin); binds **MC1R** on melanocytes $\rightarrow$ $\uparrow$ cAMP $\rightarrow$ stimulates **tyrosinase** expression and shifts synthesis toward dark **eumelanin**.
  - ==ACTH==: Shares the same N-terminal 13-amino-acid sequence as $\alpha$-MSH $\rightarrow$ excess ACTH causes diffuse mucocutaneous hyperpigmentation in **Addison's disease** (primary adrenal insufficiency) and **Nelson's syndrome**.
  - **Estrogen & Progesterone:** Stimulate melanogenesis during pregnancy (**melasma / chloasma**, **linea nigra**, darkening of areolae).
- **Normal Locations of Melanin:**
  1. **Skin:** **Stratum basale** of epidermis (melanocytes transfer melanosomes via dendritic processes to surrounding keratinocytes, forming protective supranuclear "umbrellas").
  2. **Hair follicles:** Determines hair color (eumelanin vs. pheomelanin ratio).
  3. **Eye:** **Iris** (eye color), **choroid**, and **retinal pigment epithelium (RPE)** (absorbs stray light to sharpen visual acuity).
  4. **CNS (Neuromelanin):** **Substantia nigra** (midbrain) and **locus coeruleus** (pons) — derived from catecholamine oxidation.
  5. **Inner ear:** Stria vascularis of the cochlea (ion homeostasis).

---

### C. Functions — Good vs. Bad Aspects of Melanin

| Good (Protective) Aspects | Bad (Clinical / Pathologic) Aspects |
| :--- | :--- |
| **UV Photoprotection:** Absorbs & scatters UV-A/UV-B rays, preventing **DNA pyrimidine dimers** and sharply reducing risk of **skin cancers** (BCC, SCC, melanoma) | **Impaired Vitamin D Synthesis:** High epidermal melanin filters UV-B needed to convert 7-dehydrocholesterol $\rightarrow$ cholecalciferol, predisposing dark-skinned individuals in low-sunlight regions to **rickets / osteomalacia** |
| **Free-Radical Scavenging:** Quenches UV-generated reactive oxygen species (ROS) and protects dermal **folate** from photolysis (preventing neural tube defects) | **Hyperpigmentation Disorders:** Excess localized or diffuse deposition causes **melasma (chloasma)**, **Addisonian hyperpigmentation**, post-inflammatory hyperpigmentation, and ephelides/lentigines |
| **Ocular & Thermal Protection:** RPE/choroid melanin prevents light scatter for crisp vision; aids thermoregulation | **Malignant Melanoma:** Malignant transformation of melanocytes produces one of the most aggressive, rapidly metastasizing cutaneous cancers |

---

### D. Melanin Deficiency / Hypopigmentation Diseases

| Disorder | Pathophysiology / Biochemical Defect | Clinical Features |
| :--- | :--- | :--- |
| **Albinism (Oculocutaneous Albinism — OCA)** | **Autosomal recessive** deficiency of ==tyrosinase== (OCA1 — *tyrosinase-negative* vs. *tyrosinase-positive* forms with defective melanosome transport/maturation). **Normal melanocyte number**, absent/reduced melanin synthesis. | White/pale hair, milky-white skin, translucent pink/blue irides, **photophobia**, **nystagmus**, foveal hypoplasia, **high risk of skin cancer** *(Ocular albinism affects eyes only; X-linked or AR)* |
| **Vitiligo** | Acquired **autoimmune destruction of melanocytes** (loss of melanocytes rather than enzyme defect) | Sharply demarcated chalk-white depigmented macules/patches (often symmetric on face, hands, genitalia); associated with autoimmune thyroiditis, T1DM, pernicious anemia |
| **Phenylketonuria (PKU)** | AR deficiency of **phenylalanine hydroxylase (PAH)** $\rightarrow$ massive phenylalanine buildup **competitively inhibits tyrosinase** + ↓ tyrosine availability | Fair skin, blond hair, blue eyes (hypopigmentation), intellectual disability, **musty/mousy urine odor** (phenylacetate) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Name the three amino acids and three organs involved in creatine and phosphocreatine metabolism.**
>    **A:** Amino acids: **Arginine, Glycine, and Methionine (SAM)**. Organs: **Kidney** (AGAT — rate-limiting, forms guanidinoacetate) $\rightarrow$ **Liver** (GAMT + SAM $\rightarrow$ creatine) $\rightarrow$ **Muscle/Brain** (Creatine Kinase $\rightarrow$ phosphocreatine; spontaneous dehydration $\rightarrow$ creatinine).
> 2. **Q: Why is endogenous creatinine clearance used to estimate GFR, and what is its normal value?**
>    **A:** Creatinine is produced at a steady rate proportional to muscle mass, freely filtered at the glomerulus, and neither metabolized nor reabsorbed by renal tubules. $C_{Cr} = (U \times V)/P$; normal is **90–120 mL/min**.
> 3. **Q: Which enzyme catalyzes the final two steps of purine catabolism, what cofactors does it need, and which drug inhibits it?**
>    **A:** **Xanthine oxidase** (requires **molybdenum and FAD**) oxidizes **hypoxanthine $\rightarrow$ xanthine $\rightarrow$ uric acid**. It is inhibited by **allopurinol** (and febuxostat) in gout.
> 4. **Q: Differentiate azotemia from uremia.**
>    **A:** **Azotemia** is a purely biochemical elevation of blood urea (BUN) and creatinine, whereas **uremia** is the symptomatic **clinical syndrome** of renal failure characterized by uremic frost, pericarditis, encephalopathy, platelet dysfunction, metabolic acidosis, and electrolyte derangements.
> 5. **Q: What is the quantitative relationship between tryptophan and niacin, and what urinary metabolite rises in Vitamin $B_6$ deficiency?**
>    **A:** **60 mg of tryptophan yields 1 mg of niacin** via the kynurenine pathway. Because kynureninase requires PLP (Vit $B_6$), $B_6$ deficiency causes urinary excretion of **xanthurenic acid**.
> 6. **Q: What is the molecular defect in Hartnup disease, and why do patients develop a pellagra-like rash?**
>    **A:** Autosomal recessive defect in **SLC6A19**, the neutral amino acid transporter in renal PCT and small intestine. Malabsorption and urinary loss of **tryptophan** deplete endogenous **niacin ($NAD^+$)** synthesis, causing a photosensitive **pellagra-like rash** and cerebellar ataxia (treated with oral **nicotinamide** + high-protein diet).
> 7. **Q: Name the rate-limiting enzyme of dopamine synthesis, its cofactors, and the end urinary metabolite of dopamine.**
>    **A:** **Tyrosine hydroxylase** (requires **$BH_4$, $Fe^{2+}$, $O_2$**) converts tyrosine $\rightarrow$ L-DOPA, followed by PLP-dependent DOPA decarboxylase $\rightarrow$ dopamine. Dopamine is degraded by MAO and COMT to **homovanillic acid (HVA)**.
> 8. **Q: How does tyrosinase differ from tyrosine hydroxylase, and how do albinism and vitiligo differ microscopically?**
>    **A:** **Tyrosinase** (melanosomes) is a **$Cu^{2+}$-dependent** enzyme converting tyrosine $\rightarrow$ DOPA $\rightarrow$ dopaquinone for **melanin**; **tyrosine hydroxylase** (neurons/adrenal) is a **$BH_4/Fe^{2+}$-dependent** enzyme for **catecholamines**. In **albinism**, melanocyte **count is normal** (enzyme defect); in **vitiligo**, melanocytes are **autoimmunely destroyed** (absent).
