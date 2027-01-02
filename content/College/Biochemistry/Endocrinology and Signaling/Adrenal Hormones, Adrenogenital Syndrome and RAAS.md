---
title: Adrenal Hormones, Adrenogenital Syndrome and RAAS
aliases:
  - Adrenal Cortex and Medulla Biochemistry
  - Cortisol Synthesis and Functions
  - Aldosterone and Mineralocorticoids
  - Adrenogenital Syndrome and CAH
  - 21-Alpha-Hydroxylase Deficiency
  - Renin-Angiotensin-Aldosterone System (RAAS)
date: 2027-01-02
tags:
  - college
  - biochemistry/endocrinology
  - viva
sources:
  - Important Viva Questions (2nd Year MBBS — Biochemistry: Endocrinology & Signaling)
  - Harper's Biochemistry (Ch. 41–42, pp. 440–443, 446–447, 451, 465)
  - Chatterjea Medical Biochemistry (Ch. 33, pp. 607–617)
  - Guyton Medical Physiology (Ch. 19 & 78, pp. 225–227, 913–929)
  - First Aid 2025 (Endocrine Physiology & Pathology, pp. 354–355, 369–371)
connections:
  - "prerequisite | Hormone Receptors, Second Messengers and Steroid Hormone Mechanism | Cortisol and aldosterone use cytosolic receptors; catecholamines use GPCRs"
  - "prerequisite | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | LDL-derived cholesterol is the universal precursor of adrenal steroids"
  - "related | Pituitary and Thyroid Biochemistry (GH, Prolactin, Thyroid Hormones) | Anterior pituitary ACTH drives cortisol and androgen synthesis via cAMP"
  - "related | Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism | Adrenal medulla converts tyrosine to dopamine, norepinephrine, and epinephrine"
  - "disease | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Aldosterone excess causes hypokalemic metabolic alkalosis; deficiency causes hyperkalemic acidosis"
  - "disease | Blood Glucose Regulation, HbA1c and Diabetes Mellitus | Cortisol and epinephrine are counter-regulatory diabetogenic hormones"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **adrenal cortex zonation & cholesterol precursor**, **glucocorticoids/cortisol** (site, enzymatic synthesis, HPA regulation, intracellular GR mechanism, **carbohydrate/protein/lipid/anti-inflammatory functions**, Cushing's vs. Addison's), **mineralocorticoids/aldosterone** (synthesis, regulation, renal mechanism, Conn's syndrome), **adrenal medullary catecholamines** (tyrosine → **PNMT** epinephrine pathway, $\alpha/\beta$ actions, **VMA/metanephrines**, pheochromocytoma), **Adrenogenital Syndrome / Congenital Adrenal Hyperplasia (CAH)** with deep focus on ==21-$\alpha$-hydroxylase deficiency== vs. $11\beta$- and $17\alpha$-hydroxylase deficiencies, and the complete **Renin–Angiotensin–Aldosterone System (RAAS)**.
> **Core Viva Takeaway:** Remember **GFR = Salt, Sugar, Sex** (all derived from ==cholesterol → pregnenolone via StAR & CYP11A1==); ==cortisol== induces ==PEPCK== (gluconeogenesis) and ==PNMT== (adrenal epinephrine synthesis); ==21-$\alpha$-hydroxylase deficiency== (90–95% of CAH) presents with **↓ cortisol, ↓ aldosterone (salt-wasting)**, **↑↑ 17-OH-progesterone**, and **virilization in XX females**; **RAAS** defends BP and ECF volume via **Angiotensin II** & **Aldosterone**.

---

## 1. Adrenal Cortex Zonation & Steroid Precursor

The adrenal gland consists of two functionally distinct endocrine organs: the mesoderm-derived **adrenal cortex** (steroids) and neural-crest-derived **adrenal medulla** (catecholamines).

| Cortical Zone (Outer → Inner) | Mnemonic ("GFR — Deeper = Sweeter") | Major Hormone Class & Primary Product | Primary Regulator | Zone-Specific Key Enzyme(s) |
| :--- | :---: | :--- | :--- | :--- |
| **Zona Glomerulosa** (~15%) | **G — Salt** | ==Mineralocorticoids== (**Aldosterone**) | **Angiotensin II**, **↑ Serum $\text{K}^+$** *(minor ACTH)* | ==Aldosterone synthase (18-hydroxylase)==; **lacks 17$\alpha$-hydroxylase** |
| **Zona Fasciculata** (~75%) | **F — Sugar** | ==Glucocorticoids== (**Cortisol** — 95% of activity) | **ACTH** (via cAMP) | **17$\alpha$-hydroxylase**, **21$\alpha$-hydroxylase**, **11$\beta$-hydroxylase** |
| **Zona Reticularis** (~10%) | **R — Sex** | ==Adrenal Androgens== (**DHEA**, **DHEA-S**, **Androstenedione**) | **ACTH** (via cAMP) | **P450c17 (17$\alpha$-hydroxylase + 17,20-lyase)** |

- **Common Precursor:** ==Cholesterol== (~80% imported via **LDL receptors**, ~20% *de novo* from acetyl-CoA, stored as cholesteryl esters).
- **Rate-Limiting Step (All 3 Zones):** ==StAR protein== transports free cholesterol to the inner mitochondrial membrane → ==Cholesterol side-chain cleavage enzyme / desmolase (P450scc / CYP11A1)== cleaves cholesterol ($C_{27}$) $\longrightarrow$ ==Pregnenolone ($C_{21}$)== + isocaproaldehyde (requires $\text{O}_2$ & $\text{NADPH}$).

| Glucocorticoid Biosynthesis Pathway (Chatterjea) | Renin–Angiotensin–Aldosterone System (Chatterjea) |
| :---: | :---: |
| ![[Biochem - Adrenal Glucocorticoid Synthesis.webp\|410]] | ![[Biochem - Renin Angiotensin Aldosterone System.webp\|430]] |
| *Sequential hydroxylation of pregnenolone/progesterone at C17, C21, and C11 (requiring NADPH and molecular O2) to synthesize cortisol (Chatterjea Medical Biochemistry, Fig. 33.9, p. 608).* | *Cleavage of hepatic angiotensinogen by renal renin to Angiotensin I and pulmonary ACE conversion to Angiotensin II, stimulating zona glomerulosa aldosterone secretion with negative feedback (Chatterjea Medical Biochemistry, Fig. 33.12, p. 615).* |

---

## 2. Glucocorticoids (Cortisol)

### A. Secretion Site, Synthesis & HPA Axis Regulation
- **Site:** ==Zona fasciculata== of adrenal cortex.
- **Enzymatic Pathway (Sequential Hydroxylations — "17 → 21 → 11"):**
  $$\text{Cholesterol} \xrightarrow{\text{CYP11A1}} \text{Pregnenolone} \xrightarrow{\text{17}\alpha\text{-hydroxylase}} \text{17-OH-Pregnenolone} \xrightarrow{3\beta\text{-HSD}} \text{17-OH-Progesterone} \xrightarrow{\text{21}\alpha\text{-hydroxylase}} \text{11-Deoxycortisol} \xrightarrow{11\beta\text{-hydroxylase}} \mathbf{Cortisol}$$
  *(All three hydroxylases are cytochrome P450 monooxygenases requiring ==NADPH + $\text{O}_2$==; $17\alpha$- and $21\alpha$-hydroxylase reside in the **smooth ER**, while $11\beta$-hydroxylase is **mitochondrial**.)*
- **Plasma Transport:** ~75% bound to ==Cortisol-Binding Globulin (CBG / Transcortin)==, ~15% to albumin, ~5–10% free (active).
- **Regulation (HPA Axis & Circadian Rhythm):** Hypothalamic **CRH** → anterior pituitary **ACTH** (cleaved from **POMC**, acts via $\text{G}_s$–cAMP to activate cholesterol esterase, StAR, CYP11A1 & HMP shunt for NADPH) → **cortisol** → exerts negative feedback on hypothalamus & pituitary. **Diurnal variation:** Peaks early morning (~6–8 AM), nadir around midnight. Markedly stimulated by **stress** (trauma, infection, surgery, hypoglycemia).

### B. Mechanism of Action
- Lipophilic cortisol diffuses into cells → binds cytosolic ==Glucocorticoid Receptor (GR)== → dissociates **HSP90** → homodimerizes → translocates to nucleus → binds ==Glucocorticoid Response Element (GRE)== on DNA → modulates transcription.
- **Anti-Inflammatory Molecular Mechanisms (Harper's Fig. 42–10):**
  1. Induces ==Lipocortin-1 (Annexin-1)== → inhibits **Phospholipase $\text{A}_2$ ($\text{PLA}_2$)** → blocks arachidonic acid release → **↓ prostaglandins & ↓ leukotrienes**.
  2. Inhibits ==NF-$\kappa$B== (increases $\text{I}\kappa\text{B}$ synthesis, competes for coactivators, and directly binds p65 subunit) → shuts down pro-inflammatory cytokines (IL-1, IL-2, IL-6, TNF-$\alpha$).

### C. Metabolic & Physiological Functions (Viva Core ★)
- **1. Carbohydrate Metabolism (Anti-Insulin / Diabetogenic ★):**
  - ==Markedly stimulates hepatic gluconeogenesis==: induces transcription of rate-limiting gluconeogenic enzymes — especially ==PEPCK== (phosphoenolpyruvate carboxykinase), pyruvate carboxylase, fructose-1,6-bisphosphatase, and glucose-6-phosphatase — while mobilizing amino acids from muscle as gluconeogenic substrates.
  - ==Increases hepatic glycogen deposition==: activates protein phosphatase-1 & induces **glycogen synthase** (so liver stores glycogen even while raising blood glucose).
  - ==Decreases peripheral glucose uptake== in skeletal muscle and adipose tissue (impairs GLUT4 translocation → **insulin resistance / steroid-induced hyperglycemia**).
- **2. Protein Metabolism (Catabolic in Extrahepatic Tissues):** Stimulates proteolysis and inhibits protein synthesis in skeletal muscle, skin, and bone matrix (supplies amino acids to liver) → excess causes **proximal muscle wasting, thin skin, purple abdominal striae, poor wound healing, and osteoporosis**.
- **3. Lipid Metabolism:** Permissive for lipolysis in extremities (↑ plasma FFAs & glycerol), yet compensatory hyperinsulinemia drives **lipogenesis & central fat redistribution** in excess (**truncal obesity, moon facies, buffalo hump**).
- **4. Cardiovascular (Permissive Effect):** Upregulates vascular **$\alpha_1$-adrenergic receptors**, maintaining catecholamine sensitivity and **blood pressure** (cortisol deficiency causes refractory hypotension!).
- **5. Immune / Hematologic:** Anti-inflammatory & immunosuppressive; causes **neutrophilia** (demargination from vessel walls — ↓ L-selectin/integrins), **eosinopenia**, and **lymphopenia**.

### D. Clinical Disorders: Cushing's Syndrome vs. Addison's Disease
- **Cushing's Syndrome (Cortisol Excess):** Most common cause = **exogenous corticosteroids**; endogenous causes = ACTH-secreting pituitary adenoma (**Cushing's disease**), ectopic ACTH (small-cell lung cancer), or adrenal adenoma. Features: central obesity, moon face, buffalo hump, purple striae, hypertension, hyperglycemia/diabetes, osteoporosis, proximal myopathy.
- **Addison's Disease (Primary Adrenal Insufficiency):** Autoimmune destruction (developed nations) or TB (developing nations) of all 3 zones → **↓ cortisol & ↓ aldosterone**, **↑↑ ACTH** (↑ POMC → ↑ $\alpha$-MSH → ==hyperpigmentation of palmar creases, buccal mucosa & scars==), hypotension, hypoglycemia, **hyponatremia, hyperkalemia, metabolic acidosis**.

---

## 3. Mineralocorticoids (Aldosterone)

- **Site & Synthesis:** Exclusively in ==zona glomerulosa== (the only zone containing ==aldosterone synthase [18-hydroxylase / 18-hydroxydehydrogenase]==; lacks $17\alpha$-hydroxylase):
  $$\text{Cholesterol} \to \text{Pregnenolone} \to \text{Progesterone} \xrightarrow{21\alpha\text{-OH}} \text{11-Deoxycorticosterone (DOC)} \xrightarrow{11\beta\text{-OH}} \text{Corticosterone} \xrightarrow{\text{Aldosterone synthase}} \mathbf{Aldosterone}$$
- **Primary Regulators:** (1) ==Angiotensin II== (via $\text{G}_q$–$\text{IP}_3/\text{Ca}^{2+}$), (2) ==Elevated serum $\text{K}^+$== (direct depolarization of glomerulosa cells), (3) Minor permissive role of ACTH; inhibited by **ANP**.
- **Renal Mechanism of Action:** Binds intracellular ==Mineralocorticoid Receptor (MR)== in **cortical collecting duct** (Note: renal tubular cells express ==$11\beta$-HSD2==, which converts cortisol → inactive cortisone so cortisol cannot hijack MR!):
  - **Principal Cells:** Induces synthesis of apical ==ENaC== ($\text{Na}^+$ channels), apical **ROMK** ($\text{K}^+$ channels), and basolateral ==$\text{Na}^+/\text{K}^+$-ATPase== → ==$\text{Na}^+$ & water reabsorption== (↑ ECF volume & BP) + ==$\text{K}^+$ excretion==.
  - **$\alpha$-Intercalated Cells:** Stimulates apical ==$\text{H}^+$-ATPase== → ==$\text{H}^+$ excretion== (generates new $\text{HCO}_3^-$).
- **Clinical — Conn's Syndrome (Primary Hyperaldosteronism):** Zona glomerulosa adenoma or bilateral hyperplasia → ==hypertension==, ==hypokalemia== (muscle weakness/paralysis), ==metabolic alkalosis==, **↑↑ aldosterone**, **↓↓ plasma renin activity** (high aldosterone:renin ratio); **no peripheral edema** (due to "aldosterone escape" via ANP & pressure natriuresis). Tx: Surgery or ==spironolactone / eplerenone== (MR antagonists).

---

## 4. Adrenal Medullary Hormones (Catecholamines)

- **Site:** ==Chromaffin cells== of the **adrenal medulla** (modified postganglionic sympathetic neurons innervated by cholinergic preganglionic fibers releasing ACh on nicotinic receptors). Secretes **~80% Epinephrine** and **~20% Norepinephrine**.
- **Biosynthesis Pathway (from L-Tyrosine):**
  $$\text{L-Tyrosine} \xrightarrow[\text{BH}_4\text{ (Rate-Limiting ★)}]{\text{Tyrosine hydroxylase}} \text{L-DOPA} \xrightarrow[\text{PLP (Vit B}_6\text{)}]{\text{DOPA decarboxylase}} \text{Dopamine} \xrightarrow[\text{Vit C, Cu}^{2+}]{\text{Dopamine }\beta\text{-hydroxylase}} \text{Norepinephrine} \xrightarrow[\text{SAM, Cortisol ★}]{\text{PNMT}} \mathbf{Epinephrine}$$
  - **High-Yield Anatomical-Biochemical Pearl ★:** ==PNMT (Phenylethanolamine-N-Methyltransferase)== uses **S-adenosylmethionine (SAM)** as methyl donor and is ==uniquely induced by high local concentrations of cortisol== draining directly from the adrenal cortex into the medulla via the **intra-adrenal portal venous system** (100× systemic cortisol concentration)!
- **Metabolic & CVS Actions ("Fight-or-Flight" via GPCRs):**
  - **Carbohydrates:** Stimulates **liver & skeletal muscle glycogenolysis** ($\beta_2$–cAMP & $\alpha_1$–$\text{Ca}^{2+}$), ↑ hepatic **gluconeogenesis**, inhibits insulin ($\alpha_2$) & stimulates glucagon ($\beta_2$) → ==marked hyperglycemia==.
  - **Lipids:** Activates adipose **hormone-sensitive lipase** ($\beta_1/\beta_3$–cAMP) → ↑ plasma FFAs & glycerol.
  - **Cardiovascular:** $\beta_1$ → ↑ heart rate, contractility, renin release; $\alpha_1$ → arteriolar vasoconstriction (↑ TPR); $\beta_2$ → skeletal muscle vasodilation & bronchodilation.
- **Catabolism:** Inactivated by ==COMT== (catechol-O-methyltransferase) and ==MAO== (monoamine oxidase) into **metanephrine / normetanephrine** and final urinary end-product ==VMA (Vanillylmandelic Acid)==.
- **Clinical — Pheochromocytoma:** Chromaffin cell tumor secreting episodic catecholamines → **classic triad:** episodic **headache**, **diaphoresis (sweating)**, and **palpitations/tachycardia** with paroxysmal severe **hypertension**. **Diagnosis:** ↑ plasma free **metanephrines** & 24-hr urinary **metanephrines + VMA**. **Pre-op rule:** Always give ==$\alpha$-blocker (phenoxybenzamine) BEFORE $\beta$-blocker== to prevent unopposed $\alpha_1$ hypertensive crisis!

---

## 5. Adrenogenital Syndrome (Congenital Adrenal Hyperplasia — CAH)

**CAH (Adrenogenital Syndrome)** comprises autosomal recessive enzyme defects in adrenal steroidogenesis that impair **cortisol** synthesis → loss of negative feedback → **↑↑ ACTH** → ==bilateral adrenal cortical hyperplasia== and shunting of accumulated precursors into unaffected pathways.

```mermaid
flowchart TD
    C["Cholesterol"] --> P["Pregnenolone"]
    P -->|"3-beta-HSD"| Prog["Progesterone"]
    P -->|"17-alpha-Hydroxylase"| P17["17-OH-Pregnenolone"]
    Prog -->|"17-alpha-Hydroxylase"| Prog17["17-OH-Progesterone (ELEVATED in 21-OH def!)"]
    Prog -->|"21-alpha-Hydroxylase (BLOCKED in 90-95% CAH)"| DOC["11-Deoxycorticosterone (Mineralocorticoid activity)"]
    DOC -->|"11-beta-Hydroxylase"| Cortico["Corticosterone"] -->|"Aldosterone Synthase"| Aldo["Aldosterone"]
    Prog17 -->|"21-alpha-Hydroxylase (BLOCKED)"| DeoxyC["11-Deoxycortisol"]
    DeoxyC -->|"11-beta-Hydroxylase"| Cort["Cortisol (LOW -> HIGH ACTH!)"]
    P17 -->|"17,20-Lyase"| DHEA["DHEA -> Androstenedione -> Testosterone (SHUNTED -> VIRILIZATION!)"]
    Prog17 -->|"17,20-Lyase"| DHEA
```

### A. 21-$\alpha$-Hydroxylase Deficiency (~90–95% of All CAH Cases ★)
- **Biochemical Block:** Blocks conversion of **progesterone → 11-deoxycorticosterone** (mineralocorticoid pathway) AND **17-OH-progesterone → 11-deoxycortisol** (glucocorticoid pathway).
- **Hormonal Cascade:**
  - ==↓↓ Cortisol== → loss of pituitary feedback → ==↑↑ ACTH== → bilateral adrenal hyperplasia.
  - ==↓↓ Aldosterone== → renal $\text{Na}^+$ wasting & $\text{K}^+/\text{H}^+$ retention.
  - **Precursor Shunting:** Accumulated 17-OH-progesterone & pregnenolone shunt heavily into the intact **adrenal androgen pathway** → ==↑↑ DHEA, androstenedione, and testosterone==.
- **Diagnostic Lab Markers ★:** ==Markedly elevated serum 17-hydroxyprogesterone (17-OHP)== (used in newborn screening!) + ==↑↑ urinary 17-ketosteroids== + ↑ plasma renin activity.
- **Clinical Presentation:**
  - **Classic Salt-Wasting Form (infancy — medical emergency):** Vomiting, dehydration, hypotension/shock, ==hyponatremia ($\downarrow\text{Na}^+$)==, ==hyperkalemia ($\uparrow\text{K}^+$)==, ==metabolic acidosis==, and hypoglycemia within first 1–3 weeks of life.
  - **Virilization:** **46,XX females** present at birth with ==ambiguous genitalia== (clitoromegaly, labial fusion) but normal internal uterus/ovaries; **46,XY males** appear normal at birth and develop **precocious pseudopuberty** (early pubic hair, penile enlargement, rapid growth with premature epiphyseal closure).
- **Treatment:** Lifelong ==hydrocortisone== (replaces cortisol & suppresses ACTH/androgens) + ==fludrocortisone== (replaces aldosterone in salt-wasting form).

### B. Comparison of the Three Classic CAH Enzyme Deficiencies (Viva Table ★)

| Feature | 21-$\alpha$-Hydroxylase Deficiency *(Most Common — 90–95%)* | 11-$\beta$-Hydroxylase Deficiency (~5%) | 17-$\alpha$-Hydroxylase Deficiency *(Rare)* |
| :--- | :---: | :---: | :---: |
| **Cortisol & ACTH** | ↓ Cortisol → **↑↑ ACTH** | ↓ Cortisol → **↑↑ ACTH** | ↓ Cortisol → **↑↑ ACTH** |
| **Mineralocorticoid Effect & BP ★** | **↓ Aldosterone & ↓ DOC** → ==Hypotension / Salt-Wasting== | **↓ Aldosterone** BUT ==↑↑ 11-DOC (mineralocorticoid!)== → ==Hypertension== | ==↑↑ 11-DOC & Corticosterone== → ==Hypertension== |
| **Serum $\text{K}^+$ & pH** | ==Hyperkalemia== + metabolic acidosis | ==Hypokalemia== + metabolic alkalosis | ==Hypokalemia== + metabolic alkalosis |
| **Androgens / Sex Steroids** | **↑↑ Androgens** | **↑↑ Androgens** | **↓↓ Androgens & Estrogens** |
| **Genital / Pubertal Phenotype** | **XX:** Ambiguous genitalia / virilization<br/>**XY:** Precocious puberty | **XX:** Ambiguous genitalia / virilization<br/>**XY:** Precocious puberty | **XY:** Ambiguous/female external genitalia (undervirilized)<br/>**XX:** Primary amenorrhea, lack of secondary sexual features |
| **Key Diagnostic Steroid** | ==↑↑ 17-OH-Progesterone== | ==↑↑ 11-Deoxycortisol & 11-DOC== | ↑ Pregnenolone, ↑ Progesterone, ↑ 11-DOC |

---

## 6. Renin–Angiotensin–Aldosterone System (RAAS)

### A. Three Physiological Triggers for JGA Renin Release
**Renin** (an aspartyl protease) is secreted by **juxtaglomerular (JG) granular cells** of the renal afferent arteriole in response to:
1. **↓ Renal Perfusion Pressure (Baroreceptor mechanism):** Drop in afferent arteriolar stretch (hemorrhage, dehydration, renal artery stenosis).
2. **↓ NaCl Delivery to Macula Densa (Chemoreceptor mechanism):** Sensed via apical NKCC2 cotransporter → macula densa releases **prostaglandins ($\text{PGE}_2/\text{PGI}_2$)** stimulating JG cells.
3. **Sympathetic Stimulation (==$\beta_1$-Adrenergic Receptors==):** Renal sympathetic nerves activate JG $\beta_1$ receptors (cAMP) during hypotension or upright posture.

### B. Complete RAAS Biochemical Cascade & Five Actions of Angiotensin II
1. **Hepatic Angiotensinogen** ($\alpha_2$-globulin, ~452 AA) $\xrightarrow{\text{Renin (Rate-Limiting)}}$ **Angiotensin I** (inactive decapeptide, 10 AA).
2. **Angiotensin I** $\xrightarrow{\text{ACE (Pulmonary capillary endothelium)}}$ ==Angiotensin II== (potent active octapeptide, 8 AA). *(ACE also degrades vasodilatory **bradykinin** — explaining the dry cough of ACE inhibitors!)*
3. **Five Physiological Actions of Angiotensin II (via $\text{AT}_1$ $\text{G}_q$-GPCRs):**
   - **1. Systemic Arteriolar Vasoconstriction:** Potently increases total peripheral resistance (**↑ TPR** → rapid rise in **BP**).
   - **2. Preferential Efferent Glomerular Arteriole Constriction:** Preserves glomerular capillary hydrostatic pressure and ==maintains GFR== during renal hypoperfusion.
   - **3. Stimulates Aldosterone Secretion:** Acts on adrenal **zona glomerulosa** → $\text{Na}^+$ & water retention + $\text{K}^+/\text{H}^+$ excretion → expands ECF volume.
   - **4. Stimulates Hypothalamic Thirst & Posterior Pituitary ADH:** Increases free-water intake & collecting duct aquaporin-2 water reabsorption.
   - **5. Direct Renal PCT $\text{Na}^+$ Reabsorption:** Stimulates proximal tubular $\text{Na}^+/\text{H}^+$ exchanger (NHE3) → retains $\text{Na}^+$, $\text{HCO}_3^-$, and water (**contraction alkalosis**).
4. **Inactivation:** Angiotensin II is cleaved by aminopeptidases to **Angiotensin III** (heptapeptide, stimulates aldosterone) and inactivated by **angiotensinases**.

### C. Major Pharmacological Targets of RAAS
| Drug Class | Example | Site of Action | Key Clinical Note |
| :--- | :--- | :--- | :--- |
| **Direct Renin Inhibitor** | Aliskiren | Blocks renin cleavage of angiotensinogen | ↓ Ang I, ↓ Ang II, ↓ Aldosterone |
| **ACE Inhibitors** | Captopril, Enalapril, Lisinopril | Blocks pulmonary ACE | ↓ Ang II; ↑ bradykinin (**dry cough**, angioedema); dilates efferent arteriole (renoprotective in DM) |
| **ARBs ($\text{AT}_1$ Blockers)** | Losartan, Valsartan | Blocks $\text{AT}_1$ receptors | Same benefits as ACEi **without cough/angioedema** (no bradykinin accumulation) |
| **MR Antagonists** | Spironolactone, Eplerenone | Blocks collecting duct aldosterone receptor | Potassium-sparing diuretic; first-line medical therapy for **Conn's syndrome** |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Name the three zones of the adrenal cortex, their hormones, and the universal precursor + rate-limiting enzyme.**
>    - **A:** Outer → inner (**GFR: Salt, Sugar, Sex**): **Zona glomerulosa** (aldosterone), **zona fasciculata** (cortisol), **zona reticularis** (adrenal androgens: DHEA/androstenedione). Universal precursor is **cholesterol**; rate-limiting steps are **StAR** mitochondrial transport and **CYP11A1 (cholesterol desmolase)** forming **pregnenolone**.
> 2. **Q: How does cortisol affect carbohydrate metabolism, and why is it called a diabetogenic hormone?**
>    - **A:** Cortisol **raises blood glucose** by strongly inducing hepatic **gluconeogenesis** (upregulates **PEPCK** & mobilizes muscle amino acids) and **inhibiting peripheral glucose uptake** (insulin resistance in muscle/adipose), while simultaneously increasing **hepatic glycogen synthesis** via glycogen synthase activation.
> 3. **Q: Why does epinephrine synthesis occur almost exclusively in the adrenal medulla and not in peripheral sympathetic nerves?**
>    - **A:** Conversion of norepinephrine to epinephrine requires **PNMT (phenylethanolamine-N-methyltransferase)**, whose expression is **induced by high local cortisol concentrations** delivered directly from the adrenal cortex via the intra-adrenal portal venous system.
> 4. **Q: What are the classic lab findings and clinical features of 21-$\alpha$-hydroxylase deficiency?**
>    - **A:** It is the commonest form of CAH (90–95%), causing **↓ cortisol, ↓ aldosterone, ↑↑ ACTH**, **↑↑ 17-hydroxyprogesterone** (key diagnostic marker), and **↑ urinary 17-ketosteroids**. Clinically presents with **salt-wasting crisis** (hyponatremia, hyperkalemia, hypotension, acidosis) and **ambiguous genitalia/virilization in 46,XX females** (or precocious puberty in males).
> 5. **Q: How do you differentiate 11-$\beta$-hydroxylase deficiency from 21-$\alpha$-hydroxylase deficiency clinically?**
>    - **A:** Both cause **virilization** in XX females, but **21-$\alpha$-hydroxylase deficiency causes hypotension & hyperkalemia** (salt-wasting), whereas **11-$\beta$-hydroxylase deficiency causes hypertension & hypokalemia** because accumulated **11-deoxycorticosterone (11-DOC)** acts as a potent mineralocorticoid!
> 6. **Q: What are the 3 triggers for renal renin release, and where is angiotensinogen made?**
>    - **A:** **Angiotensinogen** is an $\alpha_2$-globulin made in the **liver**. **Renin** is released by renal JG cells in response to: (1) **↓ afferent arteriolar BP**, (2) **↓ NaCl at macula densa**, and (3) **$\beta_1$-sympathetic stimulation**.
> 7. **Q: How does Angiotensin II preserve GFR during hypotension, and why do ACE inhibitors cause a dry cough?**
>    - **A:** Angiotensin II preferentially constricts the **efferent glomerular arteriole**, maintaining glomerular filtration pressure (GFR). **ACE** also degrades **bradykinin**, so ACE inhibitors elevate bradykinin levels, triggering dry cough and angioedema.
> 8. **Q: What urinary metabolites are measured to diagnose pheochromocytoma?**
>    - **A:** Catecholamines are metabolized by **COMT and MAO** into **metanephrines / normetanephrines** and **vanillylmandelic acid (VMA)**, which are markedly elevated in plasma and 24-hour urine.
