---
title: Hormone Receptors, Second Messengers and Steroid Hormone Mechanism
aliases:
  - Hormone Receptors and Second Messengers
  - Group I and Group II Hormones
  - Steroid Hormone Mechanism of Action
  - GPCR and Signal Transduction
  - Insulin, Glucagon and GH Receptors
date: 2027-01-02
tags:
  - college
  - biochemistry/endocrinology
  - biochemistry/signal-transduction
  - viva
sources:
  - Important Viva Questions (2nd Year MBBS — Biochemistry: Endocrinology & Signaling)
  - Harper's Biochemistry (Ch. 41–42, pp. 438–468)
  - Chatterjea Medical Biochemistry (Ch. 33, pp. 580–585)
  - Guyton Medical Physiology (Ch. 75, pp. 875–886)
  - First Aid 2025 (Biochemistry & Endocrine Signal Transduction, p. 258)
connections:
  - "prerequisite | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Cholesterol supplies the sterol ring precursor for steroid hormones"
  - "related | Pituitary and Thyroid Biochemistry (GH, Prolactin, Thyroid Hormones) | GH uses JAK2-STAT while T3 binds nuclear TR-RXR heterodimers"
  - "related | Adrenal Hormones, Adrenogenital Syndrome and RAAS | Cortisol and aldosterone use cytosolic receptors; catecholamines use GPCRs"
  - "related | Pancreatic and Gonadal Hormones (Insulin, Glucagon, GnRH, Androgens, Estrogen) | Insulin uses RTK, glucagon uses Gs-cAMP, sex steroids act nuclearly"
  - "disease | Blood Glucose Regulation, HbA1c and Diabetes Mellitus | Defective insulin RTK-IRS-1 signaling drives insulin resistance in T2DM"
  - "mechanism | Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism | Tyrosine-derived catecholamines act through adrenergic GPCRs"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **Harper's hormone classification (Group I vs. Group II)**, **receptor types with examples** (intracellular cytoplasmic vs. nuclear receptors; cell-surface **GPCRs**, **insulin receptor tyrosine kinase**, **glucagon receptor**, **growth hormone JAK2–STAT receptor**, and **receptor guanylyl cyclase**), **second messengers** (cAMP, cGMP, $\text{IP}_3$/DAG/$\text{Ca}^{2+}$–calmodulin, kinase cascades, PDE termination, cholera/pertussis toxins), and **steroid hormone biosynthesis precursor (cholesterol)** plus the **step-by-step genomic mechanism of action**.
> **Core Viva Takeaway:** ==Group I (lipophilic)== hormones cross the plasma membrane and act via ==intracellular receptors on DNA (HREs)== (slow onset, prolonged effect), whereas ==Group II (hydrophilic)== hormones bind ==cell-surface receptors== and rely on ==second messengers== (fast onset, short half-life); all steroid hormones derive from ==cholesterol== via rate-limiting ==StAR transport & CYP11A1 (cholesterol desmolase)==.

---

## 1. Classification of Hormones by Mechanism (Harper's Group I vs. Group II)

According to **Harper's Biochemistry (Tables 41–3 & 41–4)**, hormones are classified by their **solubility**, **receptor location**, and **intracellular mediator** into **Group I** and **Group II**.

| Feature | Group I Hormones (Intracellular Receptors) | Group II Hormones (Cell-Surface Receptors) |
| :--- | :--- | :--- |
| **Chemical Types** | ==Steroids== (glucocorticoids, mineralocorticoids, androgens, estrogens, progestins), ==iodothyronines== ($\text{T}_3$, $\text{T}_4$), ==calcitriol== ($1,25(\text{OH})_2\text{D}_3$), ==retinoic acid== | Polypeptides, proteins, glycoproteins, catecholamines |
| **Solubility** | ==Lipophilic== (hydrophobic) — freely diffuse across lipid bilayer | ==Hydrophilic== (water-soluble) — cannot cross lipid bilayer |
| **Plasma Transport Proteins** | ==Yes== (e.g., TBG, CBG, SHBG, albumin) — only free fraction is active | ==No== (circulate free; exceptions: IGF-1 binds IGFBPs, GH binds GHBP) |
| **Plasma Half-Life** | ==Long (hours to days)== due to carrier protein binding | ==Short (minutes)== due to rapid proteolysis/clearance |
| **Receptor Location** | ==Intracellular== (cytoplasmic or nuclear) | ==Plasma membrane== (cell surface) |
| **Intracellular Mediator** | ==Hormone–receptor complex== acting directly as a transcription factor | ==Second messengers== ($\text{cAMP}$, $\text{cGMP}$, $\text{IP}_3$/DAG/$\text{Ca}^{2+}$, kinase/phosphatase cascades) |
| **Onset & Duration** | Slow onset (hours — requires transcription & translation); prolonged duration | Rapid onset (seconds to minutes — covalent phosphorylation); brief duration |

### Subclassification of Group I vs. Group II Receptors

| Receptor Family | Subtype / Location | Mechanism / Signaling Pathway | Classic Hormone Examples |
| :--- | :--- | :--- | :--- |
| **Group I — Intracellular** | **Cytoplasmic (Type I Nuclear Receptors)** | Bound to ==HSP90== in cytosol → ligand dissociates HSP → ==homodimerizes== → translocates to nucleus → binds inverted-repeat ==HRE== | ==Glucocorticoids (cortisol)==, ==mineralocorticoids (aldosterone)==, ==androgens (testosterone/DHT)==, ==progesterone== |
| **Group I — Intracellular** | **Nuclear (Type II Nuclear Receptors)** | Already located inside nucleus (often bound to DNA + corepressors like NCoR/SMRT); typically ==heterodimerize with RXR== on direct-repeat HRE | ==Thyroid hormones ($\text{T}_3$/$\text{T}_4$)==, ==calcitriol (vitamin D)==, ==retinoic acid== *(Note: **Estrogen** receptors are predominantly nuclear yet bind DNA as **homodimers**)* |
| **Group II.A — GPCR ($\text{G}_s$ / $\text{G}_i$)** | **7-Transmembrane GPCR** coupled to Adenylyl Cyclase | $\text{G}_s$ stimulates adenylyl cyclase → ==$\uparrow\text{cAMP}$ → PKA==; $\text{G}_i$ inhibits adenylyl cyclase → ==$\downarrow\text{cAMP}$== | **$\text{G}_s$:** ==Glucagon==, TSH, FSH, LH, ACTH, PTH, ADH ($\text{V}_2$), calcitonin, CRH, hCG, $\beta_1/\beta_2$-adrenergic<br/>**$\text{G}_i$:** ==Somatostatin==, $\alpha_2$-adrenergic, dopamine ($\text{D}_2$), muscarinic ($\text{M}_2$) |
| **Group II.B — Guanylyl Cyclase** | **Transmembrane** (ANP/BNP) or **Cytosolic** (NO) | Converts $\text{GTP} \to \text{cGMP}$ → activates ==Protein Kinase G (PKG)== → smooth muscle relaxation / natriuresis | ==ANP==, ==BNP== (membrane-bound GC); ==Nitric oxide (NO)== (soluble/cytosolic GC) |
| **Group II.C — GPCR ($\text{G}_q$)** | **7-Transmembrane GPCR** coupled to Phospholipase C-$\beta$ | Cleaves $\text{PIP}_2 \to$ ==$\text{IP}_3$== ($\uparrow\text{Ca}^{2+}$ from ER) + ==DAG== (activates ==PKC==) | ==GnRH==, ==TRH==, ==oxytocin==, ==ADH ($\text{V}_1$)==, ==Angiotensin II==, $\alpha_1$-adrenergic, gastrin, CCK, $\text{M}_1/\text{M}_3$ ACh |
| **Group II.D — Kinase Cascade** | **Receptor Tyrosine Kinase (RTK)** — *intrinsic* kinase | Ligand induces dimerization/conformational shift → **autophosphorylation** on Tyr residues → downstream adaptor/kinase cascades | ==Insulin==, ==IGF-1==, EGF, PDGF, FGF, NGF |
| **Group II.D — Kinase Cascade** | **Cytokine Receptor Superfamily** — *non-intrinsic* kinase | Dimerization recruits cytosolic ==JAK2== tyrosine kinase → phosphorylates ==STAT== transcription factors | ==Growth hormone (GH)==, ==prolactin==, ==erythropoietin (EPO)==, leptin, thrombopoietin, interferons, IL-2/IL-6 |

---

## 2. Major Cell-Surface Receptor Mechanisms (High-Yield Viva Details)

### A. G-Protein Coupled Receptors (GPCRs) & Glucagon Receptor
- **Structure:** Single polypeptide with ==7 transmembrane $\alpha$-helical domains== (serpentine receptor), extracellular N-terminus (ligand-binding), and intracellular C-terminus + 3rd cytoplasmic loop (G-protein coupling).
- **Heterotrimeric G-Protein ($\alpha\beta\gamma$):**
  1. **Resting state:** $\text{G}_\alpha$ binds ==GDP== and stays complexed with $\beta\gamma$.
  2. **Activation:** Hormone binds GPCR → receptor acts as a GEF, causing $\text{G}_\alpha$ to release GDP and bind ==GTP== → ==$\text{G}_\alpha\text{-GTP}$ dissociates from $\beta\gamma$==.
  3. **Effector Action:**
     - **$\text{G}_s$ (e.g., Glucagon Receptor):** $\alpha_s\text{-GTP}$ activates membrane-bound ==adenylyl cyclase== → converts $\text{ATP} \to \text{cAMP} + \text{PP}_i$. Four molecules of $\text{cAMP}$ bind the two regulatory ($R_2$) subunits of inactive ==Protein Kinase A ($R_2C_2$)== → releases two active catalytic ($C$) subunits:
       $$4\,\text{cAMP} + R_2C_2 \rightleftharpoons R_2(\text{cAMP})_4 + 2C\text{ (active)}$$
     - In hepatocytes, **glucagon** acts exclusively through ==$\text{G}_s$-GPCR → $\uparrow\text{cAMP}$ → PKA==, phosphorylating key metabolic enzymes (activates glycogen phosphorylase kinase & PFK-2/FBPase-2 phosphatase domain; inhibits glycogen synthase & pyruvate kinase) to raise blood glucose.
     - **$\text{G}_i$:** $\alpha_i\text{-GTP}$ inhibits adenylyl cyclase → $\downarrow\text{cAMP}$.
     - **$\text{G}_q$:** $\alpha_q\text{-GTP}$ activates ==phospholipase C-$\beta$ (PLC-$\beta$)== → hydrolyzes membrane ==$\text{PIP}_2$== (phosphatidylinositol 4,5-bisphosphate) into ==$\text{IP}_3$== (water-soluble; opens ER $\text{Ca}^{2+}$ channels → $\uparrow$ cytosolic $\text{Ca}^{2+}$ → binds ==calmodulin==) and ==DAG== (membrane-bound; activates ==Protein Kinase C [PKC]== alongside $\text{Ca}^{2+}$).
  4. **Termination:** Intrinsic ==GTPase activity== of $\text{G}_\alpha$ hydrolyzes $\text{GTP} \to \text{GDP} + P_i$ → $\text{G}_\alpha\text{-GDP}$ reassociates with $\beta\gamma$. Intracellular $\text{cAMP}$ is degraded to inactive $5'\text{-AMP}$ by ==phosphodiesterase (PDE)== (inhibited by ==caffeine, theophylline==; activated by insulin).

| GPCR & cAMP Signal Transduction (Chatterjea) | Steroid Hormone Nuclear Mechanism (Chatterjea) |
| :---: | :---: |
| ![[Biochem - G-Protein and cAMP Pathway.webp\|360]] | ![[Biochem - Steroid Hormone Nuclear Mechanism.webp\|440]] |
| *Heterotrimeric G-protein activation of adenylyl cyclase converting ATP into cAMP + PPi (Chatterjea Medical Biochemistry, Fig. 33.2, p. 583).* | *Lipophilic steroid diffusion across the plasma membrane, intracellular receptor binding, nuclear chromatin interaction, and mRNA/protein synthesis (Chatterjea Medical Biochemistry, Fig. 33.1, p. 582).* |

> [!warning] Bacterial Toxin Viva Favorites (Harper's Ch. 42)
> - **Cholera toxin** (*Vibrio cholerae*): Catalyzes **ADP-ribosylation of $\text{G}_{\alpha s}$**, inhibiting its intrinsic GTPase → ==locks $\text{G}_s$ permanently ON== → persistent $\uparrow\uparrow\text{cAMP}$ in enterocytes → CFTR $\text{Cl}^-$ & water efflux → profuse watery ("rice-water") diarrhea.
> - **Pertussis toxin** (*Bordetella pertussis*): Catalyzes **ADP-ribosylation of $\text{G}_{\alpha i}$**, preventing $\alpha_i$ from dissociating from $\beta\gamma$ → ==locks $\text{G}_i$ permanently OFF== → unopposed $\text{G}_s$ activity → $\uparrow\text{cAMP}$ (impairs lymphocyte chemokine signaling → lymphocytosis; respiratory epithelial toxicity).

### B. Insulin Receptor (Receptor Tyrosine Kinase — RTK)
- **Structure:** Synthesized as a single pro-receptor (chromosome 19), cleaved into a ==pre-formed $\alpha_2\beta_2$ heterotetramer== linked by ==disulfide (–S–S–) bonds==:
  - **Two $\alpha$-subunits (135 kDa each):** Entirely **extracellular**, cysteine-rich domain; ==bind insulin==.
  - **Two $\beta$-subunits (95 kDa each):** **Transmembrane** signal transducers; intracellular C-terminal domain possesses ==intrinsic tyrosine kinase activity== and ATP-binding sites.
- **Signaling Cascade (Two Divergent Arms):**
  1. Insulin binds extracellular $\alpha$-subunits → conformational change activates $\beta$-subunit tyrosine kinase → ==trans-autophosphorylation== of Tyr residues on the $\beta$-subunits.
  2. Phosphorylated receptor phosphorylates docking adaptor proteins ==Insulin Receptor Substrates (IRS-1 to IRS-4)== on tyrosine residues.
  3. **Metabolic Arm (==PI3K / Akt [PKB] Pathway==):** Phospho-IRS-1 binds SH2 domain of **PI3-kinase** → converts $\text{PIP}_2 \to \text{PIP}_3$ → activates **PDK1** → phosphorylates **Akt (PKB)** →
     - Stimulates translocation of ==GLUT4== vesicles to plasma membrane (skeletal muscle & adipose tissue).
     - Phosphorylates & inhibits **GSK-3** → activates ==glycogen synthase== (↑ glycogenesis).
     - Activates **PDE3B** → lowers cAMP → inhibits hormone-sensitive lipase (↓ lipolysis).
     - Activates **mTOR** → stimulates protein synthesis.
  4. **Mitogenic / Growth Arm (==Ras / Raf / MEK / MAPK [ERK] Pathway==):** Phospho-IRS-1 recruits **Grb2–SOS** → exchanges GDP for GTP on **Ras** → activates **Raf → MEK → MAPK (ERK)** → translocates to nucleus → activates transcription factors (Elk-1, Fos, Jun) driving cell proliferation and gene expression.

### C. Growth Hormone (GH) Receptor (Cytokine Receptor / JAK2–STAT)
- **Structure:** Single-pass transmembrane receptor belonging to the **Class I Cytokine Receptor Superfamily**; ==lacks intrinsic tyrosine kinase activity==.
- **Mechanism:**
  1. A single bivalent **GH** molecule binds **two GH receptor monomers**, causing ==receptor dimerization==.
  2. Dimerization juxtaposes two receptor-associated cytosolic tyrosine kinases called ==JAK2 (Janus Kinase 2)== → cross-phosphorylation (activation) of JAK2.
  3. Activated JAK2 phosphorylates tyrosine residues on the cytoplasmic tail of the GH receptor, creating SH2 docking sites.
  4. Cytosolic ==STAT (Signal Transducer and Activator of Transcription)== proteins (especially STAT5b) bind these phosphotyrosines and are phosphorylated by JAK2.
  5. Phosphorylated STATs **dimerize**, translocate to the **nucleus**, and bind specific DNA response elements to induce target genes — most notably hepatic ==IGF-1 (Somatomedin C)==! *(Also activates secondary MAPK and PI3K arms.)*

```mermaid
flowchart LR
    subgraph GPCR["GPCR (Glucagon / Gs)"]
        G1["Glucagon binds 7-TM GPCR"] --> G2["Gs-alpha exchanges GDP for GTP"]
        G2 --> G3["Adenylyl Cyclase converts ATP to cAMP"]
        G3 --> G4["PKA (R2C2) releases active C subunits"]
    end
    subgraph RTK["Insulin Receptor (alpha2-beta2 RTK)"]
        I1["Insulin binds alpha-subunits"] --> I2["beta-subunit autophosphorylation"]
        I2 --> I3["IRS-1 phosphorylation"]
        I3 --> I4["PI3K / Akt: GLUT4 and Glycogenesis"]
        I3 --> I5["Ras / MAPK: Cell Growth"]
    end
    subgraph JAK["GH Receptor (Cytokine Superfamily)"]
        J1["GH dimerizes two GH receptors"] --> J2["Cytosolic JAK2 cross-phosphorylates"]
        J2 --> J3["STAT phosphorylation and dimerization"]
        J3 --> J4["Nuclear transcription of IGF-1"]
    end
```

---

## 3. Comprehensive Second Messenger Comparison Table

| Second Messenger | Generating Enzyme (Substrate) | Downstream Effector / Target | Termination / Degradation | Clinical & Pharmacologic Links |
| :--- | :--- | :--- | :--- | :--- |
| **cAMP** ($3',5'$-cyclic AMP) | ==Adenylyl cyclase== (from $\text{ATP}$) — stimulated by $\text{G}_s$, inhibited by $\text{G}_i$ | ==Protein Kinase A (PKA)== → phosphorylates Ser/Thr residues on enzymes & **CREB** transcription factor | ==Phosphodiesterase (PDE)== converts $\text{cAMP} \to 5'\text{-AMP}$ | **Cholera toxin** ($\text{G}_s$ ON), **Pertussis toxin** ($\text{G}_i$ OFF); **caffeine/theophylline** inhibit PDE; **McCune-Albright syndrome** (activating $\text{G}_s$ mutation) |
| **cGMP** ($3',5'$-cyclic GMP) | ==Guanylyl cyclase== (from $\text{GTP}$): **membrane-bound** (ANP/BNP) or **cytosolic/soluble** (NO) | ==Protein Kinase G (PKG)== → phosphorylates myosin light-chain phosphatase → ==smooth muscle vasodilation== & natriuresis | ==PDE-5== converts $\text{cGMP} \to 5'\text{-GMP}$ | **Nitroglycerin / sodium nitroprusside** release NO → $\uparrow\text{cGMP}$; **sildenafil** inhibits PDE-5 → prolongs vasodilation |
| **$\text{IP}_3$** (Inositol 1,4,5-trisphosphate) | ==Phospholipase C-$\beta$ (PLC-$\beta$)== hydrolyzes membrane $\text{PIP}_2$ (via $\text{G}_q$) | Binds $\text{IP}_3$-gated $\text{Ca}^{2+}$ channels on **endoplasmic reticulum** → releases stored $\text{Ca}^{2+}$ into cytosol | Dephosphorylation by inositol phosphatases (inhibited by ==lithium==) | **Lithium** inhibits inositol monophosphatase → depletes $\text{PIP}_2$ recycling (bipolar disorder) |
| **DAG** (1,2-Diacylglycerol) | ==PLC-$\beta$== hydrolyzes $\text{PIP}_2$ (remains anchored in plasma membrane) | Activates ==Protein Kinase C (PKC)== (requires $\text{Ca}^{2+}$ & phosphatidylserine) → phosphorylates Ser/Thr targets | Phosphorylated by DAG kinase to phosphatidic acid, or cleaved to **arachidonic acid** | **Phorbol esters** (tumor promoters) mimic DAG and persistently activate PKC |
| **$\text{Ca}^{2+}$ / Calmodulin** | ER release (via $\text{IP}_3$) or plasma membrane $\text{Ca}^{2+}$ channels | 4 $\text{Ca}^{2+}$ ions bind ==calmodulin== (17 kDa, homologous to troponin C) → activates ==CaM-kinases==, ==MLCK==, phosphorylase kinase, NOS | $\text{Ca}^{2+}$-ATPase (SERCA & PMCA) pumps $\text{Ca}^{2+}$ back into ER / ECF | Mediates smooth muscle contraction (vascular tone), hepatic glycogenolysis ($\alpha_1$), exocytosis |
| **Kinase / Phosphatase Cascades** | Intrinsic RTK (**Insulin**, IGF-1) or associated ==JAK2== (**GH**, Prolactin) | **IRS-1 → PI3K/Akt & Ras/MAPK**; **JAK2 → STAT** dimers | Protein tyrosine phosphatases (**PTP1B**), **SOCS** proteins, receptor internalization | **Laron dwarfism** (GH receptor defect); **T2DM** (post-receptor IRS-1/PI3K resistance); **Polycythemia vera** (JAK2 V617F mutation) |

---

## 4. Steroid Hormone Precursor & Genomic Mechanism of Action

### A. Steroid Precursor & Rate-Limiting Biosynthesis Step
- **Universal Precursor:** ==Cholesterol== (27-carbon sterol containing the **cyclopentanoperhydrophenanthrene** four-ring nucleus: rings A, B, C, D). ~80% is imported from circulating **LDL** via receptor-mediated endocytosis; ~20% is synthesized *de novo* from acetyl-CoA and stored as cholesteryl esters in lipid droplets.
- **Rate-Limiting Steps of All Steroidogenesis** *(identical in adrenal cortex, testes, ovaries, and placenta)*:
  1. **Mitochondrial Transport:** ==StAR (Steroidogenic Acute Regulatory) protein== transfers free cholesterol from the outer to the inner mitochondrial membrane (upregulated by ACTH in adrenals and LH in gonads).
  2. **Side-Chain Cleavage:** ==Cholesterol side-chain cleavage enzyme / Cholesterol desmolase (P450scc / CYP11A1)== on the inner mitochondrial membrane (requires $\text{O}_2$ and $\text{NADPH}$) cleaves a 6-carbon fragment (isocaproaldehyde) from cholesterol ($C_{27}$) to produce ==Pregnenolone ($C_{21}$)== — the common steroid intermediate.
- **Carbon Skeleton Classification (Harper's Fig. 41–3):**
  - **$C_{21}$ (Pregnane group):** Progesterone, cortisol, aldosterone.
  - **$C_{19}$ (Androstane group):** Testosterone, DHT, DHEA, androstenedione.
  - **$C_{18}$ (Estrane group):** Estradiol ($E_2$), estrone ($E_1$), estriol ($E_3$) — lose the C19 methyl group during aromatization of ring A.

### B. Step-by-Step Genomic Mechanism of Steroid Hormone Action
All intracellular steroid receptors belong to the **nuclear receptor superfamily** and share four conserved domains: **N-terminal AF-1 transactivation domain**, central **DNA-binding domain (DBD) with two zinc-finger motifs**, flexible **hinge region**, and C-terminal **ligand-binding domain (LBD + AF-2)**.

1. **Simple Diffusion:** Free (unbound) lipophilic steroid hormone dissociates from its plasma carrier protein (e.g., CBG, SHBG) and **diffuses passively across the target cell's plasma membrane**.
2. **Intracellular Receptor Binding:** Inside the cytoplasm (for GR, MR, AR, PR) or nucleus (for ER, TR, VDR), the steroid binds the C-terminal **LBD** of its specific receptor.
3. **HSP90 Dissociation & Activation:** In the unbound state, cytoplasmic receptors are held inactive by chaperone complexes containing ==Heat Shock Protein 90 (HSP90)== (plus HSP70/immunophilins) that mask the nuclear localization signal. Ligand binding triggers a conformational change that **dissociates HSP90**.
4. **Dimerization & Nuclear Translocation:** Two activated hormone–receptor complexes form a ==homodimer== (Type I steroids; whereas TR/VDR/RAR form ==RXR heterodimers==) and translocate through nuclear pores into the nucleus.
5. **DNA Binding at HRE:** Using its **two zinc-finger motifs** in the DBD, the receptor dimer binds to a specific enhancer DNA sequence called the ==Hormone Response Element (HRE)== (e.g., GRE for glucocorticoids, ERE for estrogens) located upstream of target gene promoters.
6. **Coregulator Recruitment & Chromatin Remodeling:** Ligand-bound receptors displace **corepressors** (NCoR, SMRT — which recruit histone deacetylases) and recruit **coactivators** (==p160/SRC-1== and ==CBP/p300== — which possess ==histone acetyltransferase [HAT]== activity to open chromatin) plus the Mediator complex.
7. **Transcription & New Protein Synthesis:** **RNA Polymerase II** is activated (or repressed for negative HREs) → alters transcription of specific ==mRNA== → exported to cytoplasm → **ribosomal translation** into new enzymes, structural proteins, or ion channels → sustained physiological response (hours to days).

```mermaid
flowchart TD
    A["Free lipophilic steroid crosses plasma membrane"] --> B["Binds intracellular receptor LBD"]
    B --> C["Conformational change dissociates HSP90"]
    C --> D["Receptor homodimerization and nuclear translocation"]
    D --> E["Zinc-finger DBD binds specific HRE on DNA"]
    E --> F["Recruits coactivators (SRC-1, CBP/p300 with HAT activity)"]
    F --> G["RNA Polymerase II transcribes target mRNA"]
    G --> H["Ribosomal translation produces new proteins (slow onset, long duration)"]
```

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: How does Harper's classify hormones by mechanism, and what is the major difference in plasma half-life between the two groups?**
>    - **A:** **Group I** (lipophilic: steroids, $\text{T}_3/\text{T}_4$, calcitriol, retinoic acid) bind **intracellular receptors**, travel bound to plasma carrier proteins, and have a **long half-life (hours–days)**. **Group II** (hydrophilic: peptides, proteins, catecholamines) bind **cell-surface receptors**, act via **second messengers**, circulate mostly free, and have a **short half-life (minutes)**.
> 2. **Q: Name one classic hormone example for each second messenger system: $\text{G}_s$ (cAMP), $\text{G}_i$ (↓cAMP), $\text{G}_q$ ($\text{IP}_3$/DAG), cGMP, RTK, and JAK–STAT.**
>    - **A:** **$\text{G}_s$:** Glucagon (also TSH, ACTH, PTH, FSH, LH); **$\text{G}_i$:** Somatostatin (also $\alpha_2$, $\text{D}_2$); **$\text{G}_q$:** GnRH / TRH / Angiotensin II / oxytocin; **cGMP:** ANP, BNP, Nitric Oxide; **RTK:** Insulin (and IGF-1); **JAK–STAT:** Growth hormone and Prolactin.
> 3. **Q: What is the subunit structure of the insulin receptor, and what are its two major intracellular pathways?**
>    - **A:** It is a disulfide-linked **$\alpha_2\beta_2$ heterotetramer** with intrinsic **tyrosine kinase** activity. Extracellular $\alpha$-subunits bind insulin; transmembrane $\beta$-subunits autophosphorylate and phosphorylate **IRS-1**, activating: (1) **PI3K/Akt** (metabolic: GLUT4 translocation, glycogenesis, ↓ lipolysis) and (2) **Ras/MAPK** (mitogenic: cell growth & gene expression).
> 4. **Q: How does the growth hormone receptor differ from the insulin receptor despite both using tyrosine phosphorylation?**
>    - **A:** The insulin receptor has **intrinsic** tyrosine kinase activity on its $\beta$-subunits, whereas the GH receptor (a cytokine receptor) has **no intrinsic kinase activity** — ligand-induced dimerization recruits cytosolic **JAK2** tyrosine kinase, which phosphorylates **STAT** transcription factors.
> 5. **Q: How do cholera toxin and pertussis toxin disrupt GPCR signaling?**
>    - **A:** **Cholera toxin** ADP-ribosylates $\text{G}_{\alpha s}$, disabling its GTPase so adenylyl cyclase is **permanently activated** ($\uparrow\uparrow\text{cAMP}$ → secretory diarrhea). **Pertussis toxin** ADP-ribosylates $\text{G}_{\alpha i}$, locking it **inactive** so $\text{G}_s$ runs unopposed ($\uparrow\text{cAMP}$).
> 6. **Q: What is the common precursor and rate-limiting enzyme for all steroid hormones?**
>    - **A:** Precursor is **cholesterol** (cyclopentanoperhydrophenanthrene ring). Rate-limiting steps are mitochondrial transport by **StAR protein** and cleavage of cholesterol to **pregnenolone** by **cholesterol side-chain cleavage enzyme / desmolase (P450scc / CYP11A1)**.
> 7. **Q: What is the role of HSP90 and zinc fingers in steroid hormone action?**
>    - **A:** **HSP90** keeps unliganded cytoplasmic steroid receptors inactive until hormone binding dissociates it; **two zinc-finger motifs** in the receptor's central DNA-binding domain recognize and bind the specific **Hormone Response Element (HRE)** on DNA.
> 8. **Q: Why do steroid hormones act more slowly than epinephrine or glucagon, yet produce longer-lasting effects?**
>    - **A:** Epinephrine and glucagon rapidly modify **pre-existing enzymes** via cAMP/PKA phosphorylation within seconds, whereas steroid hormones must alter **DNA transcription and *de novo* mRNA/protein synthesis**, taking hours to begin and persisting until the newly synthesized proteins degrade.
