---
title: Pancreatic and Gonadal Hormones (Insulin, Glucagon, GnRH, Androgens, Estrogen)
aliases:
  - Insulin Synthesis and Metabolic Actions
  - Glucagon and Counter-Regulatory Hormones
  - Diabetogenic Hormones
  - Gonadotropins GnRH FSH and LH
  - Testosterone, DHT and 5-Alpha-Reductase
  - Estrogen, Aromatase and Progesterone
date: 2027-01-02
tags:
  - college
  - biochemistry/endocrinology
  - viva
sources:
  - Important Viva Questions (2nd Year MBBS — Biochemistry: Endocrinology & Signaling)
  - Genitourinary-I AY2025.pdf (Block 1–2 — Gonadotropic Hormones, Androgens, Ovarian Hormones)
  - Harper's Biochemistry (Ch. 41–42, pp. 441–445, 449–450, 453–454, 463–464)
  - Chatterjea Medical Biochemistry (Ch. 33, pp. 587–588, 600–606, 617–624)
  - Guyton Medical Physiology (Ch. 79, 81–82, pp. 931–945, 974–994)
  - First Aid 2025 (Endocrine & Reproductive Physiology, pp. 359–361, 665–668)
connections:
  - "prerequisite | Hormone Receptors, Second Messengers and Steroid Hormone Mechanism | Insulin signals via RTK, glucagon and FSH/LH via Gs-cAMP, sex steroids via nuclear receptors"
  - "prerequisite | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Insulin inhibits beta-oxidation while cholesterol forms testosterone and estradiol"
  - "disease | Blood Glucose Regulation, HbA1c and Diabetes Mellitus | Insulin deficiency or resistance causes hyperglycemia and diabetic ketoacidosis"
  - "compare | Pituitary and Thyroid Biochemistry (GH, Prolactin, Thyroid Hormones) | GH and thyroid hormone are diabetogenic; FSH and LH share alpha-subunit with TSH"
  - "compare | Adrenal Hormones, Adrenogenital Syndrome and RAAS | Cortisol and epinephrine oppose insulin; adrenal zona reticularis supplies female androgens"
  - "related | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Insulin shifts extracellular potassium into cells via Na+/K+-ATPase"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **Insulin** (preproinsulin → proinsulin → insulin + **C-peptide** synthesis, glucose-triggered $\beta$-cell secretion, **RTK / PI3K–Akt & Ras–MAPK** mechanism, exact roles in **glucose, lipid, protein & $\text{K}^+$ metabolism**), **Glucagon** ($\alpha$-cells, $\text{G}_s$–cAMP liver actions in fasting, **Insulin vs. Glucagon** comparison), **Diabetogenic (counter-regulatory) hormones**, **Gonadotropic hormones** (pulsatile **GnRH**, **FSH & LH** formation, storage, unbound plasma transport, sialic-acid half-life, release, cAMP mechanism & male/female actions), **Androgens & Testosterone** ($C_{19}$ androstane structure, Leydig & female synthesis, step-by-step **nuclear AR genomic mechanism**, direct testosterone vs. **5-$\alpha$-reductase → DHT** vs. **aromatase → estradiol**, and hepatic catabolism to **urinary 17-ketosteroids**), and **Ovarian Hormones** (**Estrogen** $E_2/E_1/E_3$ & **Progesterone** $C_{21}$ synthesis, **SHBG/albumin/CBG plasma transport**, nuclear ER/PR mechanisms, metabolic roles including **natriuresis**, and catabolism to **estriol / urinary pregnanediol glucuronide**).
> **Core Viva Takeaway:** ==Insulin== is the sole **anabolic, hypoglycemic** hormone (cleaved from proinsulin with equimolar ==C-peptide==; recruits ==GLUT4==), whereas ==Glucagon== acts primarily on the **liver** via **cAMP** to defend fasting glycemia; ==FSH & LH== share a common ==$\alpha$-subunit== with TSH/hCG and circulate unbound (**FSH $t_{1/2}$ 3–4 h > LH 20–30 min** due to higher sialic acid); ==Testosterone== ($C_{19}$, excreted as **17-ketosteroids**) requires ==5-$\alpha$-reductase== (→ **DHT**) for prostate/external genitalia and ==aromatase== (→ **estradiol**) for bone closure; ==Progesterone== ($C_{21}$, bound ~80% albumin / ~18–20% CBG, excreted as **pregnanediol glucuronide**) opposes aldosterone to promote **natriuresis**.

---

## 1. Insulin

### A. Chemistry, Biosynthesis & Degradation
- **Source:** ==$\beta$-cells== of the pancreatic **islets of Langerhans** (~60–70% of islet mass; gene on chromosome 11).
- **Stepwise Biosynthesis:**
  1. **Preproinsulin (110 AA, RER):** Synthesized on rough ER ribosomes; its N-terminal **signal peptide** is cleaved upon ER entry → forms **proinsulin**.
  2. **Proinsulin (86 AA, ER → Golgi):** Folds so that ==3 disulfide bonds== form accurately (**2 interchain** bonds: A7–B7 and A20–B19; **1 intrachain** bond: A6–A11).
  3. **Proteolytic Cleavage (Secretory Granules):** Prohormone convertases (PC1/3, PC2) and carboxypeptidase E excise the 31-AA **connecting peptide (==C-peptide==)**, yielding mature ==Insulin (51 AA, ~5.8 kDa)==:
     - **A-chain:** **21 amino acids** (N-terminal Gly, C-terminal Asn).
     - **B-chain:** **30 amino acids** (N-terminal Phe, C-terminal Thr).
  4. **Storage & C-Peptide Clinical Pearl ★:** Insulin is stored as zinc-stabilized hexamers and **co-secreted in equimolar (1:1) amounts with C-peptide**. Because exogenous pharmaceutical insulin lacks C-peptide, ==serum C-peptide distinguishes endogenous insulin secretion (↑ in insulinoma / sulfonylurea use) from exogenous insulin injection (↓ C-peptide)==!
- **Catabolism:** Short plasma half-life (**3–5 minutes**); ~50% cleared on first pass through the **liver** (plus kidneys & placenta) by ==glutathione-insulin transhydrogenase (insulinase)== (reductively cleaves –S–S– bonds using reduced glutathione, GSH) followed by proteolysis.

![[Biochem - Insulin Molecular Structure.webp|460]]
*Primary structure of mature human insulin showing the 21-AA A-chain, 30-AA B-chain, two interchain disulfide bridges (A7–B7, A20–B19), and one intrachain disulfide bridge (A6–A11) (Chatterjea Medical Biochemistry, Fig. 33.7, p. 600).*

### B. Glucose-Stimulated Insulin Secretion (Coupling Mechanism ★)
1. Elevated blood glucose enters $\beta$-cells via insulin-independent ==GLUT2==.
2. ==Glucokinase== (high $K_m$, "glucose sensor") phosphorylates glucose → glucose-6-phosphate → glycolysis & TCA cycle → ==↑ intracellular ATP/ADP ratio==.
3. Elevated ATP **closes ATP-sensitive $\text{K}^+$ channels (==$\text{K}_{\text{ATP}}$==)** *(also the target of **sulfonylureas**!)* → $\text{K}^+$ retention causes **membrane depolarization**.
4. Depolarization opens **voltage-gated $\text{Ca}^{2+}$ channels** → **$\text{Ca}^{2+}$ influx** → triggers **exocytosis** of insulin + C-peptide granules.
- **Other Stimulators:** Amino acids (arginine, leucine), gut incretins (**GLP-1, GIP** — explain why oral glucose releases more insulin than IV glucose!), vagal ACh ($\text{M}_3$), $\beta_2$-adrenergic stimulation. **Inhibitors:** Hypoglycemia, **somatostatin**, $\alpha_2$-adrenergic stimulation (norepinephrine/epinephrine).

### C. Mechanism of Action
- Binds cell-surface ==Insulin Receptor ($\alpha_2\beta_2$ Receptor Tyrosine Kinase)== → $\beta$-subunit autophosphorylation → phosphorylates **IRS-1**:
  - **PI3K / Akt (PKB) arm:** Drives ==GLUT4== vesicle translocation to plasma membrane in **skeletal muscle & adipose tissue**, activates **glycogen synthase** (inhibits GSK-3), activates **PDE3B** (lowers cAMP → inhibits lipolysis), and activates **mTOR** (protein synthesis).
  - **Ras / Raf / MEK / MAPK arm:** Drives mitogenesis, cell growth, and gene transcription.

### D. Exact Role of Insulin in Metabolism ("Fed-State Anabolic Hormone")
| Metabolic Domain | Exact Biochemical Effects of Insulin | Key Regulated Enzymes / Transporters |
| :--- | :--- | :--- |
| **Carbohydrate Metabolism (★)** | • **↑ Peripheral glucose uptake** in skeletal muscle & adipocytes<br/>• **↑ Glycolysis** (glucose oxidation)<br/>• **↑ Glycogenesis** (liver & muscle)<br/>• **↑ HMP Shunt** (supplies NADPH for lipogenesis)<br/>• **↓ Gluconeogenesis** & **↓ Glycogenolysis** | • Recruits ==GLUT4== (muscle/adipose); *liver uses GLUT2*<br/>• **Induces** ==Glucokinase, PFK-1, Pyruvate Kinase== & activates **PDH**<br/>• **Activates** ==Glycogen Synthase== (dephosphorylation via PP-1)<br/>• **Represses** ==PEPCK, Fructose-1,6-bisphosphatase, G6Pase== & inhibits glycogen phosphorylase |
| **Lipid Metabolism** | • **↑ Lipogenesis (FA & TG synthesis)** in liver & adipose<br/>• **↑ Chylomicron/VLDL TG clearance** into adipose<br/>• **↓ Lipolysis** & **↓ $\beta$-oxidation / ketogenesis** (strong antiketogenic hormone!) | • **Activates** ==Acetyl-CoA Carboxylase (ACC)== & **Lipoprotein Lipase (LPL)**<br/>• **Inhibits** ==Hormone-Sensitive Lipase (HSL)== (via PDE3B → ↓ cAMP)<br/>• ↑ Malonyl-CoA inhibits **CPT-I** → blocks mitochondrial $\beta$-oxidation |
| **Protein Metabolism** | • **↑ Amino acid uptake** into muscle & liver<br/>• **↑ Protein synthesis** (ribosomal translation via mTOR)<br/>• **↓ Proteolysis** (prevents muscle wasting) | Positive nitrogen balance; inhibits ubiquitin–proteasome catabolism |
| **Electrolyte (Potassium ★)** | • Drives **$\text{K}^+$ from ECF into cells** (prevents hyperkalemia) | Stimulates membrane ==$\text{Na}^+/\text{K}^+$-ATPase== *(clinical use: IV insulin + dextrose for acute hyperkalemia!)* |

---

## 2. Glucagon & Diabetogenic (Counter-Regulatory) Hormones

### A. Glucagon: Chemistry, Mechanism & Role in Fasting
- **Source & Chemistry:** Single-chain polypeptide of ==29 amino acids== (~3.5 kDa) secreted by pancreatic **$\alpha$-cells** (~20% of islet mass) in response to **hypoglycemia (fasting)**, **amino acids (protein meal — prevents insulin-induced hypoglycemia!)**, CCK, and sympathetic stimulation; **inhibited** by hyperglycemia, **insulin**, and **somatostatin**.
- **Mechanism:** Binds ==$\text{G}_s$-coupled GPCR → ↑ adenylyl cyclase → ↑ cAMP → activates PKA== → phosphorylates hepatic metabolic enzymes.
  - **Crucial Viva Pearl ★:** Glucagon acts ==almost exclusively on the LIVER== (and modestly on adipose tissue) — ==skeletal muscle LACKS glucagon receptors==! (Muscle glycogenolysis is triggered by **epinephrine**, NOT glucagon.)
- **Biochemical Role in Fasting:**
  1. **↑ Hepatic Glycogenolysis (rapid):** PKA activates phosphorylase kinase → activates **glycogen phosphorylase** while inactivating **glycogen synthase**.
  2. **↑ Hepatic Gluconeogenesis (sustained):** PKA phosphorylates the bifunctional **PFK-2/FBPase-2** enzyme → lowers **fructose-2,6-bisphosphate (F2,6BP)** (switching off PFK-1/glycolysis and turning on FBPase-1/gluconeogenesis), inactivates **pyruvate kinase**, and induces **PEPCK** transcription (via CREB).
  3. **↑ Lipolysis, $\beta$-Oxidation & Ketogenesis:** Activates HSL (↑ FFAs), inhibits **ACC** (↓ malonyl-CoA → removes CPT-I brake → ↑ mitochondrial $\beta$-oxidation → ↑ hepatic **ketone body** synthesis for brain fuel during prolonged fasting).
  4. **↑ Amino Acid Uptake & Urea Cycle:** Promotes hepatic amino acid deamination for gluconeogenesis.

### B. Crisp Side-by-Side Comparison: Insulin vs. Glucagon

| Feature | Insulin | Glucagon |
| :--- | :--- | :--- |
| **Pancreatic Cell & Size** | **$\beta$-cells**; 51 AA (2 chains: A=21, B=30; 3 S–S bonds) | **$\alpha$-cells**; 29 AA (single chain, no S–S bonds) |
| **Primary Metabolic State** | ==Fed (absorptive) state== — **anabolic / storage** | ==Fasting (post-absorptive) state== — **catabolic / mobilizing** |
| **Effect on Blood Glucose** | **Hypoglycemic** (only hormone that lowers blood glucose!) | **Hyperglycemic** (rapidly raises blood glucose) |
| **Receptor & Signaling** | **RTK ($\alpha_2\beta_2$)** → IRS-1 → **PI3K/Akt & Ras/MAPK** (↓ cAMP) | **$\text{G}_s$-GPCR** → **↑ cAMP → PKA** (enzyme phosphorylation) |
| **Primary Target Tissues** | **Liver, skeletal muscle, adipose tissue** | **Liver** (main target) & adipose (*NO receptors on skeletal muscle!*) |
| **Enzyme Covalent State** | Promotes **dephosphorylation** (via PP-1) | Promotes **phosphorylation** (via PKA) |
| **Glycolysis / Glycogenesis** | **↑↑ Stimulated** | **↓↓ Inhibited** |
| **Glycogenolysis / Gluconeogenesis** | **↓↓ Inhibited** | **↑↑ Stimulated** |
| **Lipogenesis / Ketogenesis** | **↑ Lipogenesis**, **↓ Lipolysis**, **↓ Ketogenesis** | **↓ Lipogenesis**, **↑ Lipolysis**, **↑ Ketogenesis** |

### C. Diabetogenic (Counter-Regulatory) Hormones Summary ★
All hormones that **oppose insulin** and **elevate blood glucose** are termed **diabetogenic / counter-regulatory hormones**:

| Hormone | Onset | Primary Hyperglycemic Mechanism |
| :--- | :--- | :--- |
| **1. Glucagon** *(Primary fast defender)* | Rapid (min) | ↑ Hepatic glycogenolysis & gluconeogenesis (via cAMP/PKA); ↓ F2,6BP |
| **2. Epinephrine (Catecholamines)** | Rapid (sec–min) | ↑ **Liver & muscle glycogenolysis** ($\beta_2$/$\alpha_1$), ↑ gluconeogenesis, ↑ lipolysis, **↓ insulin secretion ($\alpha_2$)** |
| **3. Cortisol (Glucocorticoids)** | Slow (hours) | Induces hepatic **PEPCK** (↑ gluconeogenesis from muscle amino acids); **↓ peripheral GLUT4 glucose uptake** (insulin resistance) |
| **4. Growth Hormone (GH)** | Slow (hours) | **Anti-insulin** in muscle/adipose (↓ glucose uptake), ↑ hepatic glucose output, ↑ lipolysis → FFAs worsen insulin resistance |
| **5. Thyroid Hormones ($\text{T}_3/\text{T}_4$)** | Slow | ↑ GI glucose absorption, ↑ hepatic glycogenolysis/gluconeogenesis, ↑ insulin degradation |
| **6. Human Placental Lactogen (hPL / hCS)** | Pregnancy | GH-like anti-insulin resistance in maternal tissues (shunts glucose to fetus → drives **gestational diabetes mellitus**) |

---

## 3. Gonadotropic Hormones (GnRH, FSH & LH)

### A. GnRH (Gonadotropin-Releasing Hormone)
- **Chemistry & Source:** Hypothalamic **decapeptide (10 AA)** synthesized in the **arcuate nucleus** and delivered via the hypophyseal portal veins to anterior pituitary **gonadotrophs**.
- **Mechanism:** Binds gonadotroph ==$\text{G}_q$-GPCR → PLC-$\beta$ → $\text{IP}_3/\text{Ca}^{2+}$ & DAG/PKC== → stimulates FSH & LH release.
- **Pulsatile vs. Continuous Regulation (High-Yield Viva Pearl ★):**
  - ==Tonic pulsatile secretion== (every 60–90 min; faster pulses favor **LH**, slower pulses favor **FSH**) is **mandatory** to stimulate gonadotropin secretion (physiological puberty & fertility).
  - ==Continuous (non-pulsatile) administration== of GnRH agonists (e.g., **leuprolide**) causes GnRH receptor **desensitization & downregulation** → suppresses LH/FSH & sex steroids (used clinically in prostate cancer, endometriosis, precocious puberty!).

### B. FSH & LH: Formation, Storage, Transport, Release, Mechanism & Actions
- **Structure:** Anterior pituitary ==glycoprotein $\alpha\beta$ heterodimers== (~16% carbohydrate: hexoses, hexosamines, and terminal **sialic acid**):
  - **Identical $\alpha$-subunit (92 AA):** Shared by ==TSH, FSH, LH, and hCG==!
  - **Unique $\beta$-subunit:** Confers **biological and receptor specificity** (FSH-$\beta$ = 118 AA; LH-$\beta$ = 112 AA).
- **Formation, Storage, Release & Plasma Transport (GU-I Core LOs ★):**
  1. **Formation (RER → Golgi):** The $\alpha$- and $\beta$-subunits are translated from **separate genes/mRNAs** on the **rough ER (RER)** of anterior pituitary **gonadotrophs**, fold with intrachain disulfide bonds, assemble non-covalently into $\alpha\beta$ heterodimers, and undergo **N-linked glycosylation & terminal sialylation** in the **Golgi apparatus** *(essential for full biological activity and plasma stability)*.
  2. **Storage:** Packaged and stored inside **membrane-bound secretory granules** within anterior pituitary **gonadotrophs** (basophilic cells), allowing an immediate surge upon stimulation.
  3. **Release:** **Pulsatile hypothalamic GnRH** binds gonadotroph $\text{G}_q$-GPCRs → PLC-$\beta$ → **$\text{IP}_3$/$\text{Ca}^{2+}$** and DAG/PKC → triggers **$\text{Ca}^{2+}$-dependent exocytosis** of FSH/LH granules into hypophyseal portal sinusoids *(high-frequency GnRH pulses favor **LH**; low-frequency pulses favor **FSH**)*.
  4. **Transport & Plasma Half-Life:** Because FSH and LH are **water-soluble glycoproteins**, they **circulate unbound (free)** in plasma (requiring no transport carrier protein).
     - ==FSH plasma $t_{1/2} \approx 3\text{–}4\text{ hours}$== vs. ==LH plasma $t_{1/2} \approx 20\text{–}30\text{ minutes}$==.
     - **Biochemical Reason (Viva Gold!):** **FSH** carries a substantially **higher terminal sialic acid content** on its oligosaccharide chains than LH, which masks galactose residues from hepatic asialoglycoprotein receptors and markedly slows metabolic clearance!
- **Mechanism of Action:** Both bind gonadal cell-surface ==$\text{G}_s$-coupled GPCRs → ↑ adenylyl cyclase → ↑ cAMP → PKA== → phosphorylate StAR, steroidogenic enzymes, and transcription factors (CREB).

| Hormone | Target & Actions in MALES | Target & Actions in FEMALES |
| :--- | :--- | :--- |
| **LH** *(ICSH in males)* | Acts on testicular ==Leydig (interstitial) cells== → stimulates StAR & cholesterol desmolase → ==testosterone synthesis== | • Acts on ovarian ==theca interna cells== → synthesizes **androstenedione & testosterone** (substrates for granulosa cells)<br/>• Mid-cycle ==LH Surge== (triggered by sustained high estradiol positive feedback) → causes **ovulation**, completion of meiosis I, and **luteinization** (forms **corpus luteum** secreting progesterone & estradiol) |
| **FSH** | Acts on testicular ==Sertoli cells== → stimulates ==spermatogenesis== (with high local testosterone), ==Androgen-Binding Protein (ABP)== (maintains high tubular testosterone), **aromatase**, and ==Inhibin B== (negative feedback selectively on FSH) | Acts on ovarian ==granulosa cells== → promotes **follicular growth & maturation**, induces ==aromatase (CYP19A1)== (converting theca androgens → **17$\beta$-estradiol**), upregulates LH receptors, and secretes **Inhibin B** |

---

## 4. Androgens & Testosterone

### A. Chemical Structure ($C_{19}$ Androstane Nucleus) & Synthesis
- **Chemical Structure:** All human androgens are ==$C_{19}$ steroids== built on the **androstane** cyclopentanoperhydrophenanthrene nucleus bearing angular methyl groups at **C10 and C13**. Active **testosterone** possesses a **3-keto group (=O at C3)**, a **$\Delta^4$ double bond (C4=C5)**, and a **$17\beta$-hydroxyl group (–OH at C17)**.

| $C_{19}$ Androgen | Key Structural Features | Primary Source & Potency |
| :--- | :--- | :--- |
| **DHEA (Dehydroepiandrosterone)** | $\Delta^5$ double bond, $3\beta$-OH, **17-keto** | Adrenal **zona reticularis** (circulates mostly as DHEA-S); weak androgen |
| **Androstenedione** | $\Delta^4$ double bond, **3,17-diketo** | Testes, adrenal cortex, ovarian theca; **immediate precursor of testosterone** |
| **==Testosterone==** | $\Delta^4$ double bond, **3-keto**, **$17\beta$-OH** | Testicular **Leydig cells** (~95% in males); principal circulating male androgen |
| **==$5\alpha$-Dihydrotestosterone (DHT)==** | **Saturated C4–C5 single bond** (reduced by $5\alpha$-reductase), 3-keto, $17\beta$-OH | Peripheral target tissues (prostate, skin, external genitalia); **3–5× more potent than T**; *cannot be aromatized to estrogen!* |

- **Males (~95% Testicular):** Synthesized in ==Leydig cells== from **cholesterol** via StAR & CYP11A1 (rate-limiting step in mitochondria) → pregnenolone → translocated to smooth ER via the **$\Delta^5$ pathway** (pregnenolone → 17-OH-pregnenolone → DHEA → $\Delta^5$-androstenediol → **testosterone**) or **$\Delta^4$ pathway** (via progesterone → 17-OH-progesterone → androstenedione → **testosterone** via **17$\beta$-hydroxysteroid dehydrogenase**). Only ~5% derives from adrenal cortex.
- **Females (Viva Favorite ★):** Normal women synthesize low levels of androgens from **three sources**:
  1. **~50% Peripheral conversion** (skin, liver, adipose converting androstenedione/DHEA → testosterone).
  2. **~25% Ovarian ==theca interna cells==** (androstenedione & testosterone — most is aromatized to estradiol by granulosa cells).
  3. **~25% Adrenal ==zona reticularis==** (DHEA, DHEA-S, androstenedione — responsible for female pubic/axillary hair!).
- **Plasma Transport:** ~60% bound to ==SHBG (Sex Hormone-Binding Globulin)== *(higher affinity for T/DHT than for estradiol!)*, ~38% to albumin, ~2% free (biologically active).

### B. Nuclear Androgen Receptor (AR) Genomic Mechanism & Hepatic Catabolism
- **Step-by-Step Intracellular Mechanism of Action (GU-I Core LO ★):**
  1. **Passive Diffusion:** Free lipophilic **testosterone** dissociates from SHBG/albumin and diffuses across the target cell plasma membrane.
  2. **Target Activation (where applicable):** In DHT-dependent tissues (prostate, external genitalia, hair follicles), cytosolic/ER **$5\alpha$-reductase** (NADPH-dependent) converts testosterone → **DHT** (which binds AR with higher affinity and slower dissociation).
  3. **Cytoplasmic Receptor Binding & HSP Release:** Testosterone or DHT binds the ligand-binding domain of the **cytoplasmic Androgen Receptor (AR)** → triggers a conformational change that **releases inhibitory heat-shock protein chaperones (HSP90/HSP70)**.
  4. **Dimerization & Nuclear Translocation:** Activated hormone–AR complexes **homodimerize** and **translocate into the nucleus** through nuclear pores.
  5. **DNA Binding & Gene Transcription:** The AR homodimer binds specific palindromic **==Androgen Response Elements (AREs)==** in DNA promoter/enhancer regions and recruits transcriptional coactivators (e.g., SRC-1, histone acetyltransferases) → activates **RNA polymerase II** → **mRNA transcription**.
  6. **Anabolic Protein Synthesis:** Exported mRNAs are translated on ribosomes into **structural muscle proteins, accessory sex gland enzymes** (e.g., seminal vesicle aldose reductase for fructose synthesis), and **erythropoietic/growth factors**, producing **positive nitrogen balance** (↓ hepatic urea cycle / arginine synthetase activity & ↑ muscle creatine retention).
- **Hepatic Catabolism & Urinary Excretion as ==17-Ketosteroids== (*Chatterjea p. 618*):**
  - Circulating androgens are inactivated in the **liver** by reduction of ring A and oxidation of the **$17\beta$-OH group → 17-keto (=O)** group, forming **==androsterone==** and **==etiocholanolone==** (plus adrenal DHEA derivatives).
  - These metabolites are conjugated with **glucuronic acid or sulfate** (water-soluble) and excreted in urine as **==neutral 17-ketosteroids (17-oxosteroids)==**.
  - **Normal 24-h Urinary 17-Ketosteroids:** **Males = 9–24 mg/day** *(~1/3 testicular, ~2/3 adrenal)*; **Females = 5–17 mg/day** *(almost entirely adrenal cortex — rises sharply in congenital adrenal hyperplasia & virilizing adrenal tumors!)*.

### C. Direct vs. Indirect Actions of Testosterone (5-$\alpha$-Reductase & Aromatase ★)
Testosterone acts as both a **direct hormone** (via intracellular androgen receptor, AR) and a **prohormone** converted in target tissues by two pivotal enzymes:

```mermaid
flowchart LR
    T["Testosterone (Leydig Cells)"] -->|"Direct via Androgen Receptor (AR)"| D["Wolffian Ducts (epididymis, vas deferens, seminal vesicles), Spermatogenesis, Muscle/Bone Anabolism, Voice Deepening, Erythropoiesis"]
    T -->|"5-alpha-Reductase (NADPH)"| DHT["Dihydrotestosterone (DHT — 3-5x more potent!)"]
    DHT -->|"High-affinity AR"| E["External Male Genitalia (penis, scrotum), Prostate Growth (BPH), Facial/Body Hair, Sebum/Acne, Male-Pattern Baldness"]
    T -->|"Aromatase (CYP19A1)"| E2["17-beta-Estradiol (E2)"]
    E2 -->|"Estrogen Receptor (ER)"| F["Epiphyseal Plate Closure, Bone Mineral Density, Libido and Feedback"]
```

| Enzyme / Active Form | Key Physiological Functions | Clinical & Pharmacological Links |
| :--- | :--- | :--- |
| **Testosterone (Direct)** | • **Fetus:** Differentiates internal **Wolffian (mesonephric) ducts** (epididymis, vas deferens, seminal vesicles, ejaculatory duct)<br/>• **Puberty/Adult:** **Spermatogenesis** (synergistic with FSH), **skeletal muscle anabolism** (positive $\text{N}_2$ balance), bone mass, laryngeal growth (deep voice), **erythropoiesis** (↑ erythropoietin), seminal vesicle fructose secretion | **Androgen Insensitivity Syndrome (AIS — 46,XY):** Defective AR → female external phenotype, blind vaginal pouch, absent uterus/Wolffian ducts, ↑ testosterone/LH |
| **5-$\alpha$-Reductase → ==DHT==** *(NADPH-dependent; 3–5× more potent than T)* | • **Fetus:** Differentiates **external male genitalia** (penis, scrotum, penile urethra) and **prostate** from urogenital sinus/tubercle<br/>• **Adult:** **Prostate growth**, male facial/body hair, sebaceous gland activity (acne), temporal hair recession (male-pattern baldness) | • **5-$\alpha$-Reductase Deficiency (AR):** 46,XY infants born with **ambiguous/female external genitalia** & internal testes/Wolffian ducts; virilize at puberty when ↑ testosterone surge occurs<br/>• **Finasteride / Dutasteride** (5-$\alpha$-reductase inhibitors): treat **BPH** & androgenetic alopecia |
| **Aromatase (CYP19A1) → ==Estradiol ($E_2$)==** | • **Epiphyseal plate closure** (terminates linear growth in BOTH males and females!)<br/>• Maintains **bone mineral density** (prevents osteoporosis in men), CNS sexual behavior, feedback | • **Aromatase deficiency:** Tall stature (unfused epiphyses), osteoporosis in males<br/>• **Obesity / Liver cirrhosis:** ↑ peripheral adipose aromatization → **gynecomastia** in men<br/>• **Anastrozole / Letrozole** (aromatase inhibitors): treat ER+ breast cancer |

---

## 5. Ovarian Hormones: Estrogen & Progesterone

### A. Forms of Estrogen ($C_{18}$ Steroids with Aromatic Ring A)
| Estrogen Form | Relative Potency | Primary Physiological Source & Clinical Role |
| :--- | :---: | :--- |
| **17$\beta$-Estradiol ($E_2$)** | ==Most potent (100%)== | Principal estrogen of **reproductive-age non-pregnant women** (ovarian granulosa cells) |
| **Estrone ($E_1$)** | Moderate (~10%) | Principal estrogen in **postmenopausal women** (peripheral **adipose aromatization** of adrenal androstenedione; excess in obesity increases endometrial cancer risk) |
| **Estriol ($E_3$)** | Weak (~1%) | Principal estrogen of **pregnancy** (synthesized by **placenta** from fetal adrenal 16$\alpha$-OH-DHEA-S; marker of fetoplacental well-being in quad screen) |

### B. Synthesis ("Two-Cell, Two-Gonadotropin" Model)
1. **LH** stimulates **theca interna cells** (which express CYP17 but *lack aromatase*) to convert cholesterol → **androstenedione & testosterone**.
2. Androgens diffuse across the basement membrane into **granulosa cells**.
3. **FSH** induces ==Aromatase (CYP19A1)== in **granulosa cells** (requires NADPH + $\text{O}_2$), converting **androstenedione → estrone ($E_1$)** and **testosterone → 17$\beta$-estradiol ($E_2$)** (removing the C19 methyl group to aromatize ring A).

![[Biochem - Estrogen Biosynthesis Pathway.webp|460]]
*Steroidogenic conversion of cholesterol via DHEA, androstenedione, and testosterone through aromatase to estrone (E1), 17β-estradiol (E2), and 16α-hydroxylated estriol (E3) (Chatterjea Medical Biochemistry, Fig. 33.13, p. 620).*

### C. Plasma Transport, Mechanism of Action & Functions of Estrogen
- **Plasma Transport (Compare Estrogen vs. Progesterone ★):**
  - **Estrogen ($E_2$):** Circulates **~60% bound to ==SHBG==** *(binds SHBG ~5× less avidly than testosterone/DHT)*, **~38% loosely bound to albumin**, and **~2% free** (biologically active).
  - **Progesterone:** Circulates **~80% bound to ==albumin==**, **~18–20% bound to ==CBG (corticosteroid-binding globulin / transcortin)==** *(negligible affinity for SHBG!)*, and **~2% free** (biologically active).
- **Mechanism:** Diffuses into target cell nucleus → binds **Estrogen Receptors (ER$\alpha$ / ER$\beta$)** → dissociates HSP → **homodimerizes** → binds ==Estrogen Response Element (ERE)== on DNA → recruits coactivators (SRC-1/CBP) → alters gene transcription.
- **Hepatic Catabolism & Excretion of Estrogens:** Oxidized in the liver to **catechol estrogens** (2-OH / 4-OH estrogens methylated by COMT) and **$16\alpha$-hydroxylated** from estrone → **estriol ($E_3$)** → conjugated as **glucuronides and sulfates** for renal (urine) and biliary excretion (undergoing enterohepatic circulation).
- **Physiological & Biochemical Functions:**
  1. **Reproductive Tract:** Drives **proliferative phase** of endometrium (mitosis of glands/stroma), increases thin watery spinnbarkeit cervical mucus (sperm-friendly), thickens vaginal epithelium (glycogen deposition → acidic pH), promotes **uterine myometrial growth & oxytocin receptor expression**, and stimulates **mammary ductal system** proliferation.
  2. **Secondary Sexual Characteristics:** Female body contour (pelvic/hip fat deposition), breast development, smooth skin.
  3. **Bone Metabolism (★):** ==Inhibits osteoclast apoptosis-escape / bone resorption== (suppresses RANKL & IL-6; induces osteoclast apoptosis) and mediates **epiphyseal plate closure** → estrogen drop at menopause causes ==postmenopausal osteoporosis==.
  4. **Lipid Profile (Cardioprotective):** ==Increases HDL and decreases LDL== (upregulates hepatic LDL receptors) — explains lower premenopausal CAD risk *(note: slightly ↑ triglycerides)*.
  5. **Hepatic Protein Synthesis:** Induces liver synthesis of binding globulins (**↑ TBG, ↑ CBG, ↑ SHBG**), **angiotensinogen**, and **clotting factors** (II, VII, IX, X, fibrinogen → explains hypercoagulability/DVT risk of combined OCPs & pregnancy!).
  6. **Feedback on HPG Axis:** Low/moderate $E_2$ causes **negative feedback** on LH/FSH; **sustained high $E_2$ (>200 pg/mL for ~48 h)** switches to ==positive feedback== → triggers the mid-cycle **LH surge** (ovulation).

### D. Progesterone ($C_{21}$ Pregnane Steroid): Biosynthesis, Catabolism & Metabolic Roles
- **Chemistry & Source:** Chemically **4-pregnene-3,20-dione** (==$C_{21}$ pregnane steroid== with angular methyls at C10/C13 and keto groups at C3 & C20). Secreted by the ==corpus luteum== (luteal phase & first ~8–10 weeks of pregnancy, rescued by hCG) and ==placenta== (after ~10 weeks until term — produces 30–40× more progesterone using maternal LDL cholesterol).
- **Biosynthesis Pathway (2 Enzymatic Steps from Cholesterol):**
  $$\text{Cholesterol} \xrightarrow[\text{mitochondria (rate-limiting)}]{\text{StAR + CYP11A1 (Desmolase)}} \text{Pregnenolone} \xrightarrow[\text{smooth ER}]{\text{3}\beta\text{-HSD + }\Delta^{5,4}\text{-isomerase}} \text{Progesterone}$$
- **Mechanism of Action:** Free hormone diffuses into target cells → binds intracellular **Progesterone Receptors (PR-A / PR-B)** *(estrogen priming is required first to induce PR expression!)* → HSP release → dimerization → binds **PRE** on DNA → regulates transcription.
- **Hepatic Catabolism & Excretion:** Rapidly inactivated in the liver by ring-A and C20 reduction to **pregnanediol**, conjugated with glucuronic acid, and excreted in urine as ==urinary pregnanediol glucuronide== *(classic biochemical index of luteal phase ovulation and placental function!)*.
- **Reproductive & Metabolic Roles (GU-I Core LO ★):**
  - **Endometrium & Pregnancy Maintenance:** Converts estrogen-primed endometrium into the **secretory phase** (coiled glycogen-rich glands, spiral arteries) for **implantation**; **decreases myometrial contractility** (uterine quiescence) and thickens cervical mucus into a protective plug.
  - **Mammary Glands:** Promotes **alveolar/lobular** differentiation (while inhibiting prolactin-driven milk secretion until postpartum progesterone withdrawal).
  - **Carbohydrate Metabolism (Mildly Diabetogenic):** Exerts a **mildly anti-insulin / diabetogenic effect** in pregnancy (reduces peripheral insulin sensitivity alongside hPL & cortisol, preserving maternal glucose for fetal transfer) and promotes **endometrial epithelial glycogen & lipid deposition**.
  - **Thermogenic Effect:** Stimulates the hypothalamic thermoregulatory center and slightly increases BMR, raising basal body temperature by **~0.3–0.5°C** after ovulation.
  - **Electrolyte Metabolism (==Aldosterone Antagonism → Natriuresis==):** In humans, progesterone **competitively antagonizes aldosterone at renal distal tubular mineralocorticoid receptors**, promoting **$\text{Na}^+$ and water excretion (natriuresis)** *(which triggers a compensatory physiological rise in plasma aldosterone during the luteal phase and pregnancy!)*.

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: How is insulin synthesized from preproinsulin, and what is the clinical utility of measuring C-peptide?**
>    - **A:** RER **preproinsulin** loses its signal peptide → **proinsulin** (forms 2 interchain + 1 intrachain disulfide bonds) → cleaved in Golgi/granules into mature **insulin** (A-chain 21 AA + B-chain 30 AA) + equimolar **C-peptide**. Because exogenous insulin contains no C-peptide, **high C-peptide** confirms **endogenous** hyperinsulinemia (e.g., insulinoma), whereas **low C-peptide** indicates **exogenous** insulin injection.
> 2. **Q: Explain how blood glucose triggers insulin release from pancreatic $\beta$-cells.**
>    - **A:** Glucose enters via **GLUT2** → phosphorylated by **glucokinase** → metabolized to **↑ ATP** → **closes $\text{K}_{\text{ATP}}$ channels** → membrane **depolarization** → opens voltage-gated **$\text{Ca}^{2+}$ channels** → $\text{Ca}^{2+}$ influx triggers **exocytosis** of insulin granules.
> 3. **Q: Why does glucagon NOT cause glycogenolysis in skeletal muscle?**
>    - **A:** **Skeletal muscle lacks glucagon receptors!** Glucagon acts via $\text{G}_s$–cAMP primarily on the **liver** (glycogenolysis, gluconeogenesis, ketogenesis) to maintain blood glucose during fasting; muscle glycogenolysis is activated by **epinephrine** (via $\beta_2$–cAMP) and $\text{Ca}^{2+}$ during contraction.
> 4. **Q: Name the major diabetogenic (counter-regulatory) hormones.**
>    - **A:** **Glucagon**, **epinephrine**, **cortisol**, and **growth hormone** (the big four), plus **thyroid hormones ($\text{T}_3/\text{T}_4$)** and **human placental lactogen (hPL)** in pregnancy.
> 5. **Q: How does pulsatile GnRH differ clinically from continuous GnRH agonist therapy, and what structural feature do FSH and LH share with TSH and hCG?**
>    - **A:** **Pulsatile GnRH** stimulates pituitary FSH/LH release, whereas **continuous GnRH** causes receptor **downregulation/desensitization** (suppressing sex steroids — used in prostate cancer/endometriosis). **FSH, LH, TSH, and hCG** are glycoproteins sharing an **identical $\alpha$-subunit** with **unique $\beta$-subunits** that determine specificity.
> 6. **Q: Where do females synthesize androgens, and what happens to ovarian theca androgens?**
>    - **A:** Females produce androgens from **peripheral conversion (~50%)**, **ovarian theca interna cells (~25%)**, and **adrenal zona reticularis (~25%)**. Theca interna androgens diffuse to **granulosa cells**, where FSH-induced **aromatase** converts them into **estradiol ($E_2$)** and **estrone ($E_1$)** (2-cell, 2-gonadotropin model).
> 7. **Q: Differentiate the direct functions of testosterone from the indirect functions mediated by 5-$\alpha$-reductase (DHT) and aromatase (estradiol).**
>    - **A:** **Testosterone directly** drives internal Wolffian duct differentiation, spermatogenesis, muscle/bone anabolism, and voice deepening. **DHT** (via **5-$\alpha$-reductase**, 3–5× more potent) drives external male genitalia differentiation, **prostate growth (BPH)**, facial/body hair, and male-pattern baldness. **Estradiol** (via **aromatase**) causes **epiphyseal plate closure** and preserves bone density.
> 8. **Q: Why does menopause predispose women to both osteoporosis and increased cardiovascular risk?**
>    - **A:** **Estrogen ($E_2$)** inhibits osteoclast-mediated bone resorption and maintains a favorable lipid profile (**↑ HDL, ↓ LDL**). Loss of ovarian $E_2$ at menopause removes osteoclast inhibition (accelerating bone loss → **osteoporosis**) and removes the cardioprotective HDL/LDL benefit.
> 9. **Q: Why does FSH have a much longer plasma half-life than LH despite both circulating unbound?**
>    - **A:** Both FSH and LH are water-soluble glycoproteins that circulate **unbound** in plasma, but **FSH ($t_{1/2} \approx 3\text{–}4\text{ h}$)** has a significantly **higher terminal sialic acid content** than **LH ($t_{1/2} \approx 20\text{–}30\text{ min}$)**, protecting it from rapid hepatic clearance.
> 10. **Q: Name the major urinary excretion metabolites of androgens and progesterone, and state progesterone's unique renal electrolyte effect.**
>    - **A:** **Androgens** are catabolized in the liver and excreted as conjugated **17-ketosteroids** (**androsterone** and **etiocholanolone**); **progesterone** is excreted as **urinary pregnanediol glucuronide**. In the kidney, progesterone **antagonizes aldosterone receptors**, causing **natriuresis** (with compensatory ↑ aldosterone).
