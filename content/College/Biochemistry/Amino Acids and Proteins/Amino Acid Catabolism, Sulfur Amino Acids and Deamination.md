---
title: Amino Acid Catabolism, Sulfur Amino Acids and Deamination
aliases:
  - Sulfur Amino Acids
  - Deamination and Transdeamination
  - Cystinuria and Hypercystinuria
date: 2027-01-02
tags:
  - college
  - biochemistry
  - amino-acids-and-proteins
  - viva
  - sulfur-amino-acids
  - deamination
  - cystinuria
sources:
  - Study Guides/Important Viva Questions - Sorted.md
  - Harper's Biochemistry, Ch. 28 (Catabolism of Proteins & Amino Acid Nitrogen, pp. 250–254) & Ch. 29–30 (pp. 263, 275)
  - Chatterjea Medical Biochemistry, Ch. 27 (Metabolism of Proteins and Amino Acids, pp. 491–496, 522–528)
  - First Aid 2025, Biochemistry — Metabolism (pp. 104, 638)
connections:
  - "related | Urea Cycle, Hyperammonemia and Citrullinemia | Free ammonia from transdeamination enters the hepatic urea cycle"
  - "related | Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism | SAM methylates guanidinoacetate, norepinephrine, and N-acetylserotonin"
  - "prerequisite | Intestinal Digestion, Absorption, Malabsorption and ALT | ALT transaminates alanine and links amino acid nitrogen flux"
  - "compare | Homocystinuria | Overflow sulfur aminoaciduria with CBS defect versus renal COLA defect"
  - "mechanism | Glutathione | Cysteine thiol group powers cellular antioxidant defense and detoxification"
  - "diagnosis | Cyanide-Nitroprusside Test | Screening test turning magenta-red in cystinuria and homocystinuria"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Sulfur-containing amino acids** (**methionine**, **cysteine**, **cystine**) fuel biological methylation via **SAM**, redox defense via **glutathione**, and bile salt conjugation via **taurine**; meanwhile, **transdeamination** (transamination coupled to mitochondrial **glutamate dehydrogenase**) is the major route for removing amino acid nitrogen, and defective proximal tubular/intestinal dibasic amino acid transport causes **cystinuria** (COLA loss and hexagonal stones).
>
> - **Covered Viva Objectives:** Sulfur-containing amino acids (methionine, cysteine, cystine, homocysteine, taurine) & transsulfuration → Transamination, oxidative/non-oxidative deamination & transdeamination (GDH regulation, L-/D-amino acid oxidases) → Hypercystinuria (cystinuria) vs. cystinosis & brief homocystinuria correlation.

---

## 1. Sulfur-Containing Amino Acids

Three primary amino acids supply sulfur to the human body: **L-Methionine**, **L-Cysteine**, and **L-Cystine** (minor non-protein sulfur sources include the vitamins thiamine [$B_1$], biotin, and lipoic acid).

| Feature | L-Methionine | L-Cysteine | L-Cystine |
| :--- | :--- | :--- | :--- |
| **Nutritional Status** | **Essential** amino acid | **Non-essential** (conditionally essential if methionine is scarce) | **Non-essential** (spares methionine requirement) |
| **Sulfur Functional Group** | **Thioether** (`–S–CH3`) | Free **thiol / sulfhydryl** (`–SH`) | **Disulfide bond** (`–S–S–`) linking **two cysteine** molecules |
| **Interconversion** | Irreversibly donates sulfur to form cysteine | Reversibly oxidized $\rightleftharpoons$ cystine via NADH-dependent **cystine reductase** | Oxidized dimer; low water solubility in acidic urine |
| **Glucogenic / Ketogenic** | **Glucogenic** ($\rightarrow$ propionyl-CoA $\rightarrow$ succinyl-CoA) | **Glucogenic** ($\rightarrow$ pyruvate) | **Glucogenic** (via reduction to cysteine $\rightarrow$ pyruvate) |
| **Key Specialized Roles** | Precursor of ==S-adenosylmethionine (SAM)== (universal methyl donor) & polyamines | ==Glutathione (GSH)==, **taurine**, **CoA** (mercaptoethanolamine), protein disulfide bridges | Structural stability of **keratin** (hair, nails, skin), **insulin**, **vasopressin** |

> [!tip] Viva Pearl — Why Cysteine "Spares" Methionine
> Methionine cannot be synthesized from cysteine in humans, so methionine is strictly essential. However, dietary **cysteine** (or cystine) reduces the dietary requirement for methionine by up to ~50% because methionine no longer needs to be diverted into the transsulfuration pathway to synthesize cysteine.

---

### A. Activation of Methionine & Transmethylation (SAM)
Before methionine participates in methylation or catabolism, hepatic **methionine adenosyltransferase (MAT)** condenses it with **ATP** (releasing $PP_i + P_i$, requiring $Mg^{2+}$) to form ==S-adenosylmethionine (SAM / "active methionine")==.

- The sulfonium methyl group (`–S⁺–CH3`) of SAM is a high-energy methyl donor for **transmethylation reactions**:
  - Guanidinoacetate $\rightarrow$ **Creatine** (liver GAMT)
  - Norepinephrine $\rightarrow$ **Epinephrine** (adrenal medulla PNMT)
  - N-acetylserotonin $\rightarrow$ **Melatonin** (pineal gland)
  - Phosphatidylethanolamine $\rightarrow$ **Phosphatidylcholine (lecithin)**
  - Nicotinamide $\rightarrow$ N-methylnicotinamide; DNA/RNA/histone methylation; carnitine & polyamine (spermidine/spermine) synthesis.
- After donating its methyl group, SAM becomes **S-adenosylhomocysteine (SAH)**, which is hydrolyzed to **adenosine + L-homocysteine**.

---

### B. Transsulfuration & Remethylation Pathway

L-Homocysteine sits at a critical metabolic branch point between **remethylation** (regenerating methionine) and **transsulfuration** (synthesizing cysteine):

```mermaid
flowchart TD
    Met["L-Methionine"] -->|"MAT + ATP"| SAM["S-Adenosylmethionine (SAM)"]
    SAM -->|"Methyltransferase (Transmethylation)"| SAH["S-Adenosylhomocysteine (SAH)"]
    SAH -->|"SAH hydrolase (-Adenosine)"| Hcy["L-Homocysteine"]
    Hcy -->|"Methionine synthase (Vit B12 + N5-methyl-THF)"| Met
    Hcy -->|"Cystathionine beta-synthase (CBS, Vit B6/PLP) + Serine"| Cysta["Cystathionine"]
    Cysta -->|"Cystathionine gamma-lyase (Vit B6/PLP)"| Cys["L-Cysteine + alpha-Ketobutyrate"]
    Cys -->|"Catabolism"| Pyr["Pyruvate (Glucogenic) + SO4(2-)"]
    Cys -->|"Biosynthesis"| Prod["Glutathione, Taurine, CoA-SH, Cystine"]
```

1. **Remethylation (Salvage to Methionine):** Catalyzed by **methionine synthase** (*homocysteine methyltransferase*), requiring ==Vitamin $B_{12}$ (methylcobalamin)== and ==$N^5$-methyl-tetrahydrofolate (Folate)== generated by **MTHFR** ($N^5,N^{10}$-methylene-THF reductase).
2. **Transsulfuration (Synthesis of Cysteine):**
   - **Step 1:** Homocysteine + **Serine** $\xrightarrow{\text{Cystathionine }\beta\text{-synthase (CBS), PLP (Vit }B_6\text{)}}$ **Cystathionine**.
   - **Step 2:** Cystathionine $\xrightarrow{\text{Cystathionine }\gamma\text{-lyase, PLP (Vit }B_6\text{)}}$ **L-Cysteine** + $\alpha$-ketobutyrate + $NH_4^+$.
   - *Key Viva Fact:* In cysteine synthesis, the **sulfur atom comes from methionine**, while the **carbon skeleton and amino group come from serine**.
   - $\alpha$-Ketobutyrate is oxidatively decarboxylated to **propionyl-CoA** $\rightarrow$ methylmalonyl-CoA $\rightarrow$ **succinyl-CoA** (glucogenic).

![[Biochem - Sulfur Amino Acids Metabolism.webp|420]]
*Figure 1: Overview of methionine, homocysteine, cysteine, and cystine metabolism, showing sites of metabolic blocks in cystinosis (1) and homocystinuria (2). Source: Chatterjea Medical Biochemistry, Fig. 27.11 (p. 528).*

---

### C. Metabolic Products of Cysteine & Key Intermediates
- **Glutathione (GSH):** Non-ribosomal cytosolic tripeptide (**$\gamma$-L-glutamyl-L-cysteinyl-glycine**) synthesized in two ATP-dependent steps. Its active `–SH` group (from cysteine) reduces $H_2O_2$ and lipid peroxides via selenium-dependent **glutathione peroxidase**, protects RBC membranes & lens proteins, maintains enzyme `–SH` groups, and conjugates xenobiotics (mercapturic acid detoxification).
- **Taurine:** Derived from cysteine via oxidation to cysteine sulfinic acid $\rightarrow$ hypotaurine $\rightarrow$ **taurine**. Conjugates with cholic acid in the liver to form the bile salt **taurocholic acid** and acts as an inhibitory neuromodulator/osmolyte.
- **Coenzyme A (CoA-SH):** Decarboxylation of cysteine provides **mercaptoethanolamine ($\beta$-mercaptoethylamine)**, the reactive thiol tail of CoA.
- **Sulfate ($SO_4^{2-}$) Pool:** Cysteine oxidation supplies virtually all urinary inorganic sulfate and **PAPS** ("active sulfate" for sulfation of GAGs, steroids, and detoxification). *Methionine does not enter the sulfate pool directly.*

---

### D. Clinical Correlation: Homocystinuria (Brief Viva Note)
- **Classical Homocystinuria (Type 1):** Autosomal recessive deficiency of ==cystathionine $\beta$-synthase (CBS)== (incidence ~1:60,000); rarer forms involve **methionine synthase** (Type 2) or **MTHFR** (Type 3).
- **Biochemistry:** Accumulation of homocysteine (oxidized to **homocystine** in urine — "overflow" aminoaciduria) and methionine; **cysteine becomes nutritionally essential**. Urine gives a positive ==cyanide-nitroprusside test==.
- **Clinical Features:** **Marfanoid habitus** (tall, arachnodactyly, kyphoscoliosis, premature osteoporosis with codfish vertebrae), ==downward and inward lens subluxation (ectopia lentis)== (contrast Marfan syndrome: *upward and outward*), **intellectual disability**, and life-threatening **arterial/venous thromboembolism** (MI, stroke, DVT — even in young adults).
- **Treatment:** High-dose **Vitamin $B_6$** (pyridoxine-responsive cases), **folate** and **Vitamin $B_{12}$**, **methionine-restricted** diet supplemented with **cysteine** (and betaine to boost remethylation).

---

## 2. Amino Acid Deamination Reactions & Enzymes

Removal of the $\alpha$-amino group (`–NH2`) as free ammonia ($NH_3 / NH_4^+$) is the obligatory first step in amino acid catabolism so the remaining carbon skeleton can enter the TCA cycle, gluconeogenesis, or ketogenesis.

### A. Transamination (Funneling Nitrogen to Glutamate)
- **Definition:** Reversible transfer of an $\alpha$-amino group from an $\alpha$-amino acid to an $\alpha$-keto acid (most commonly ==$\alpha$-ketoglutarate==), forming a new $\alpha$-keto acid and **L-glutamate**.
- **Enzymes & Coenzyme:** **Aminotransferases (transaminases)** — clinically most important are ==AST (SGOT)== and ==ALT (SGPT)== — all strictly require ==pyridoxal phosphate (PLP, active Vitamin $B_6$)==, which shuttles the amino group via a **pyridoxamine phosphate (PMP)** intermediate (*ping-pong bi-bi mechanism*).
- **No free $NH_3$ is released** during transamination itself; instead, amino nitrogen from almost all amino acids is funneled into a single collector molecule: **L-glutamate**.
- **Exceptions (do NOT undergo transamination):** **Lysine**, **Threonine**, **Proline**, and **Hydroxyproline**.

---

### B. Oxidative Deamination

#### 1. L-Glutamate Dehydrogenase (GDH) — The Central Physiological Enzyme
L-Glutamate is the **only** amino acid that undergoes rapid oxidative deamination in mammalian tissues, catalyzed by ==L-glutamate dehydrogenase (GDH)==.

- **Location & Structure:** **Mitochondrial matrix** (especially liver & kidney); a **$Zn^{2+}$-containing tetrameric metalloenzyme**.
- **Coenzyme Versatility:** Uniquely utilizes **either $NAD^+$ or $NADP^+$** (catabolism/deamination predominantly uses $NAD^+$; biosynthesis/reductive amination uses $NADPH$).
- **Reaction (2-step, freely reversible):**
  $$\text{L-Glutamate} + \text{NAD(P)}^+ + \text{H}_2\text{O} \rightleftharpoons [\alpha\text{-Iminoglutarate}] \rightleftharpoons \alpha\text{-Ketoglutarate} + \text{NH}_4^+ + \text{NAD(P)H} + \text{H}^+$$
  - Although thermodynamic equilibrium favors glutamate synthesis, rapid hepatic removal of $NH_4^+$ by **CPS-I (urea cycle)** and oxidation of $\alpha$-ketoglutarate in the **TCA cycle** pull the reaction forward toward deamination.
- **Allosteric Regulation (Classic Energy-Charge Sensor):**
  - **Allosteric Activators (Low-energy signals):** ==ADP== and ==GDP== (stimulate amino acid oxidation to fuel the TCA cycle).
  - **Allosteric Inhibitors (High-energy signals):** ==ATP==, ==GTP==, and **NADH** (spare amino acids when cellular energy is abundant).

![[Biochem - Transdeamination.webp|420]]
*Figure 2: Oxidative deamination of L-glutamate catalyzed by mitochondrial L-glutamate dehydrogenase via the unstable $\alpha$-iminoglutaric acid intermediate. Source: Chatterjea Medical Biochemistry, Fig. 27.2 (p. 495).*

#### 2. Minor Oxidative Deamination Enzymes: Amino Acid Oxidases
Both enzymes are auto-oxidizable **flavoproteins** present in liver and kidney that oxidize amino acids via an unstable $\alpha$-imino acid to an $\alpha$-keto acid + $NH_4^+$. Molecular $O_2$ reoxidizes the reduced flavin directly to toxic **$H_2O_2$**, which is immediately decomposed to $H_2O + O_2$ by **catalase**.

| Feature | L-Amino Acid Oxidase | D-Amino Acid Oxidase |
| :--- | :--- | :--- |
| **Substrate Specificity** | L-amino acids (does **not** act on glycine, dicarboxylic, or $\beta$-OH amino acids) | D-amino acids (from bacterial cell walls / diet) |
| **Prosthetic Group** | ==FMN== | ==FAD== |
| **Cellular Properties** | Particle-bound (not readily water-extractable); **very low** activity in humans | Peroxisomal, water-extractable ("free"); paradoxically **higher** activity than L-oxidase |
| **Physiological Role** | Minor/uncertain role in bulk $NH_3$ formation | Clears exogenous/bacterial D-amino acids |

---

### C. Non-Oxidative Deamination
Certain amino acids liberate $NH_3$ directly **without oxidation-reduction**:

| Enzyme | Substrates | Coenzyme | Products |
| :--- | :--- | :--- | :--- |
| **Amino acid dehydratases** (Serine / Threonine dehydratase) | **L-Serine**, **L-Threonine** ($\beta$-OH amino acids) | **PLP (Vit $B_6$)** | **Pyruvate** (from Ser) or **$\alpha$-Ketobutyrate** (from Thr) + $NH_3$ |
| **Cysteine desulfhydrase** | **L-Cysteine** | **PLP (Vit $B_6$)** | **Pyruvate** + **$H_2S$** + $NH_3$ |
| **Histidase** (Histidine ammonia-lyase) | **L-Histidine** | None | **Urocanate** + $NH_3$ *(deficient in histidinemia)* |

*(Note: Hydrolytic deamidation of **glutamine** by mitochondrial **glutaminase** $\rightarrow$ glutamate + $NH_4^+$ is also a major source of urinary and hepatic ammonia, especially in renal acid-base regulation.)*

---

### D. Transdeamination — The Primary Route of Nitrogen Removal
==Transdeamination== is the **coupled, sequential action** of:
1. **Cytosolic/mitochondrial transamination** (aminotransferases + PLP): collects $\alpha$-amino groups from diverse amino acids onto $\alpha$-ketoglutarate $\rightarrow$ **L-glutamate**.
2. **Mitochondrial oxidative deamination** (**L-glutamate dehydrogenase** + $NAD^+$): releases free **$NH_4^+$** (which enters the hepatic urea cycle) and regenerates **$\alpha$-ketoglutarate** to accept the next amino group.

```mermaid
flowchart LR
    AA["alpha-Amino Acid"] -->|"Transaminase (PLP)"| KA["alpha-Keto Acid"]
    aKG["alpha-Ketoglutarate"] -->|"Transaminase (PLP)"| Glu["L-Glutamate"]
    Glu -->|"Glutamate Dehydrogenase (NAD+ / NADP+)"| aKG
    Glu -->|"Releases free ammonia"| NH4["NH4+ (to Urea Cycle)"]
```

---

## 3. Hypercystinuria (Cystinuria)

### A. Etiology & Pathophysiology
- **Inheritance:** ==Autosomal recessive== (relatively common: ~1 in 7,000 live births).
- **Molecular Defect:** Mutation in the **dibasic amino acid transporter** encoded by ==SLC3A1== (rBAT heavy subunit) or ==SLC7A9== ($b^{0,+}$AT light subunit) located in the brush border of **proximal renal tubular (PCT) epithelial cells** and **intestinal mucosal cells**.
- **Transported Amino Acids Lost in Urine — Mnemonic ==COLA==:**
  - **C** — **Cystine**
  - **O** — **Ornithine**
  - **L** — **Lysine**
  - **A** — **Arginine**
- **Pathogenesis of Nephrolithiasis:** Urinary cystine excretion rises **20–30× above normal** (often >400 mg/day). Because **cystine** (the disulfide dimer) is poorly soluble in acidic urine, it precipitates in renal tubules, ureters, and bladder to form recurrent ==hexagonal cystine stones== (accounting for **1–2% of all urinary calculi** and often forming **staghorn calculi** in children/young adults). Ornithine, lysine, and arginine are water-soluble and do not form stones.

---

### B. Clinical Presentation & Diagnosis
- **Clinical Features:** Recurrent episodes of **renal colic**, hematuria, urinary tract obstruction, and secondary UTIs beginning in childhood or adolescence; positive family history of kidney stones.
- **Diagnostic Tests:**
  1. **Urinalysis / Microscopy:** Pathognomonic ==flat, colorless, hexagonal (benzene-ring shaped) crystals== in acidic urine.
  2. **Sodium Cyanide-Nitroprusside Test (Brand / Lewis test):** Urine is alkalinized with $NH_4OH$ and treated with **sodium cyanide** (which reduces the disulfide bond of cystine $\rightarrow$ free `–SH` groups of **cysteine**); addition of **sodium nitroprusside** produces a deep ==magenta-red / purple color==. *(Also positive in homocystinuria!)*
  3. **Confirmatory Tests:** Quantitative **urine amino acid chromatography** (shows selective COLA elevation) or proton NMR spectroscopy; imaging (cystine stones are **faintly radiopaque** on X-ray due to their sulfur content and easily seen on CT).

![[Biochem - Hexagonal Cystine Crystal.webp|300]]
*Figure 3: Pathognomonic flat hexagonal cystine crystals seen on urine microscopy in cystinuria. Source: First Aid 2025, Renal Pathology (p. 638).*

---

### C. Management of Cystinuria
1. **Aggressive Hydration:** High fluid intake (>3–4 L/day, including nighttime voiding/drinking) to keep urinary cystine concentration below its solubility limit (<250 mg/L).
2. **Urinary Alkalinization:** Cystine solubility rises sharply at **urine pH > 7.5** $\rightarrow$ give ==potassium citrate== or ==acetazolamide==.
3. **Thiol-Binding Chelating Agents:** ==D-Penicillamine== or **tiopronin** (for refractory stones) undergo thiol-disulfide exchange with cystine to form a **water-soluble mixed disulfide** (penicillamine-cysteine) that is easily excreted.
4. **Dietary Modification:** **Low-methionine** (limits cystine precursor) and **low-sodium** diet (high sodium increases urinary cystine excretion).

---

### D. Cystinuria vs. Cystinosis (High-Yield Viva Contrast)

| Feature | Cystinuria (Hypercystinuria) | Cystinosis (Cystine Storage Disease) |
| :--- | :--- | :--- |
| **Underlying Defect** | **Plasma membrane transporter** defect (**SLC3A1 / SLC7A9**) in renal PCT & gut | **Lysosomal membrane transporter** defect (**CTNS / cystinosin**) causing impaired lysosomal cystine efflux *(classic texts also note impaired reduction)* |
| **Pathophysiology** | Failed reabsorption $\rightarrow$ selective urinary loss of **COLA** | Widespread **intralysosomal cystine crystal deposition** in kidney, cornea, liver, spleen, bone marrow, leukocytes |
| **Key Clinical Picture** | Recurrent **hexagonal cystine kidney stones**; otherwise normal systemic function | **Renal Fanconi syndrome** (generalized aminoaciduria, glycosuria, phosphaturia, RTA $\rightarrow$ uremia), **corneal crystals** (photophobia on slit-lamp), growth retardation |
| **Management** | Hydration, urinary alkalinization, penicillamine/tiopronin | **Cysteamine** (depletes lysosomal cystine via soluble cysteine-cysteamine mixed disulfide) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Name the sulfur-containing amino acids. Which one is essential, and why does cysteine have a "sparing action" on it?**
>    **A:** Methionine, cysteine, and cystine. Only **methionine** is essential. Cysteine spares methionine because methionine is normally consumed via transsulfuration to synthesize cysteine; dietary cysteine removes this demand.
> 2. **Q: Where do the sulfur atom and carbon skeleton of cysteine come from during biosynthesis?**
>    **A:** The **sulfur** atom comes from **methionine** (via homocysteine), while the **carbon skeleton and amino group** come from **serine** (catalyzed by PLP-dependent CBS and cystathionine $\gamma$-lyase).
> 3. **Q: What is "active methionine," and name four important transmethylation products it generates?**
>    **A:** **S-adenosylmethionine (SAM)**, formed from methionine + ATP. It donates methyl groups to synthesize **creatine**, **epinephrine**, **melatonin**, and **phosphatidylcholine** (lecithin).
> 4. **Q: Define transdeamination. Why is glutamate dehydrogenase (GDH) uniquely suited for this role?**
>    **A:** Transdeamination is transamination (aminotransferases + PLP transferring amino groups onto $\alpha$-ketoglutarate $\rightarrow$ glutamate) coupled with oxidative deamination of glutamate by mitochondrial **GDH**. GDH is unique because it can use **either $NAD^+$ or $NADP^+$**, is freely reversible, has high hepatic activity, and is allosterically activated by **ADP/GDP** and inhibited by **ATP/GTP**.
> 5. **Q: How do L-amino acid oxidase and D-amino acid oxidase differ in coenzyme and physiological importance?**
>    **A:** L-amino acid oxidase uses **FMN** (particle-bound, very low activity, minor physiological role), whereas D-amino acid oxidase uses **FAD** (peroxisomal, higher activity, clears D-amino acids). Both produce $H_2O_2$, which is detoxified by **catalase**.
> 6. **Q: Which four amino acids are lost in cystinuria, and why does only one of them cause stones?**
>    **A:** **COLA** — **C**ystine, **O**rnithine, **L**ysine, and **A**rginine (due to defective SLC3A1/SLC7A9 transporter in renal PCT and gut). Only **cystine** precipitates to form **hexagonal stones** because it is poorly soluble in acidic urine, whereas the others are freely soluble.
> 7. **Q: Explain the principle of the cyanide-nitroprusside test and how cystinuria is managed.**
>    **A:** Sodium cyanide reduces the disulfide bond of cystine to free thiol (`–SH`) groups of cysteine, which react with sodium nitroprusside to yield a **magenta-red/purple** color. Management consists of **vigorous hydration**, **urinary alkalinization** (potassium citrate/acetazolamide), **D-penicillamine/tiopronin**, and a low-methionine/low-sodium diet.
> 8. **Q: How do you differentiate cystinuria from cystinosis in a viva?**
>    **A:** **Cystinuria** is a benign-course **transport defect** (SLC3A1/SLC7A9) causing selective COLA aminoaciduria and **kidney stones**; **cystinosis** is a severe **lysosomal storage disease** (CTNS) causing intralysosomal cystine crystals in the **cornea**, reticuloendothelial system, and kidney (**Fanconi syndrome** $\rightarrow$ renal failure).
