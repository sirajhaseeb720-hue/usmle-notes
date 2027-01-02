---
title: Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids
aliases:
  - Beta-Oxidation of Fatty Acids
  - Cholesterol Biosynthesis
  - Low-Density Lipoprotein
  - Bile Acids and Fat Emulsification
date: 2027-01-02
tags:
  - college
  - biochemistry
  - lipids
  - metabolism
  - cholesterol
  - lipoproteins
  - bile-acids
  - viva
sources:
  - "Study Guide: Important Viva Questions (Biochemistry) — Lipids"
  - "Harper's Illustrated Biochemistry, Ch. 22 (Oxidation of Fatty Acids), pp. 195–202; Ch. 26 (Cholesterol Synthesis, Transport & Excretion), pp. 235–242"
  - "Chatterjea's Textbook of Medical Biochemistry, Ch. 24 (Digestion & Absorption of Lipids), pp. 409–413; Ch. 25 (Metabolism of Lipids), pp. 426–455"
  - "First Aid for the USMLE Step 1 (2025)"
connections:
  - "prerequisite | Lipid Classification and Phospholipids | Fatty acids, cholesterol, and amphipathic lipids set up lipid metabolism"
  - "related | Intestinal Digestion, Absorption, Malabsorption and ALT | Bile salts emulsify dietary TAGs and form mixed micelles for absorption"
  - "related | Vitamin Classification and Fat-Soluble Vitamins (A, E, K) | Mixed micelles formed by bile salts absorb vitamins A, D, E, and K"
  - "mechanism | Hormone Receptors, Second Messengers and Steroid Hormone Mechanism | Cholesterol is the common precursor for all steroid hormones"
  - "disease | Acid-Base Homeostasis, Buffer Systems and Renal Regulation | Unchecked hepatic beta-oxidation drives ketogenesis and ketoacidosis"
  - "disease | Familial Hypercholesterolemia | LDL receptor defect causes extreme LDL elevation and premature atherosclerosis"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Scope:** $\beta$-Oxidation of fatty acids (site, activation, carnitine shuttle, 4 repeating steps, palmitate ATP yield, odd-chain/peroxisomal oxidation, clinical defects), cholesterol synthesis (site, acetyl-CoA precursor, 5 stages, HMG-CoA reductase regulation), LDL (composition, ApoB-100, receptor uptake, atherosclerosis), and bile acids (primary, conjugated, secondary names, enterohepatic circulation, and mechanism of fat emulsification).
> **Viva Snapshot:** Long-chain fatty acids enter the mitochondrial matrix via ==CPT-I== (rate-limiting, inhibited by malonyl-CoA) and yield ==106 ATP== (modern; `129 ATP` classic) per palmitate. Cholesterol is built from ==acetyl-CoA== via ==HMG-CoA reductase== (statin target), transported peripherally by ==LDL (ApoB-100)==, and excreted as primary ==bile acids== (via ==$7\alpha$-hydroxylase==) that emulsify fats and form mixed micelles.

---

## 1. $\beta$-Oxidation of Fatty Acids

**Definition:** The major aerobic catabolic pathway in which fatty acids are successively oxidized at the **$\beta$-carbon (C-3)**, releasing **2-carbon acetyl-CoA** units from the carboxyl end during each cycle.

- **Tissues:** Active in **liver, skeletal muscle, cardiac muscle, kidney, and adipose tissue**.
  - **Does NOT occur in RBCs** (lack mitochondria) and is **negligible in brain** (long-chain fatty acids do not readily cross the BBB; the brain uses glucose or ketone bodies).
- **Subcellular Site:** ==**Mitochondrial matrix**== (activation occurs in cytosol / outer mitochondrial membrane).

### Step 1: Activation of Fatty Acids (Cytosol / Outer Mitochondrial Membrane)
Before oxidation, free fatty acids (FFAs) must be activated to fatty acyl-CoA by **acyl-CoA synthetase (thiokinase)**:
$$\text{Fatty Acid} + \text{ATP} + \text{CoA-SH} \xrightarrow{\text{Acyl-CoA Synthetase (Mg}^{2+}\text{)}} \text{Acyl-CoA} + \text{AMP} + \text{PP}_i$$
Inorganic pyrophosphatase immediately hydrolyzes $\text{PP}_i \to 2\,\text{P}_i$, rendering activation irreversible at an energetic cost of ==**2 high-energy phosphate bonds (2 ATP equivalents)**==.

### Step 2: Transport into Mitochondria — The Carnitine Shuttle
- **Short- and medium-chain FAs ($\le 12$ carbons)** diffuse freely across the inner mitochondrial membrane and are activated inside the matrix.
- **Long-chain fatty acyl-CoAs ($>12$ carbons)** cannot cross the inner mitochondrial membrane and require ==**carnitine**== ($\beta$-hydroxy-$\gamma$-trimethylammonium butyrate, synthesized from lysine and methionine):
  1. ==**Carnitine Palmitoyltransferase-I (CPT-I)**== *(outer mitochondrial membrane — **rate-limiting enzyme of $\beta$-oxidation**)*: Transfers the acyl group from CoA to carnitine, forming **acylcarnitine** + CoA-SH.
     - **Key Regulation:** Allosterically **inhibited by ==malonyl-CoA==** (the first intermediate of fatty acid synthesis in the fed state), preventing futile cycling between lipogenesis and $\beta$-oxidation!
  2. **Carnitine-Acylcarnitine Translocase** *(inner mitochondrial membrane)*: Antiport transporter exchanging **acylcarnitine IN** for **free carnitine OUT**.
  3. **Carnitine Palmitoyltransferase-II (CPT-II)** *(inner surface of inner membrane)*: Transfers the acyl group back to matrix CoA-SH, regenerating **acyl-CoA** and free carnitine.

### Step 3: Four Repeating Enzymatic Steps (Lynen's Spiral)
Each spiral shortens the acyl-CoA chain by **2 carbons**, liberating **1 Acetyl-CoA, 1 $FADH_2$, and 1 $NADH + H^+$**:

| Step | Reaction Type | Enzyme | Substrate $\to$ Product | Coenzyme / Yield |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Oxidation (Dehydrogenation)** | **Acyl-CoA dehydrogenase** *(VLCAD, LCAD, MCAD, SCAD)* | Acyl-CoA $\to$ $\Delta^2$-*trans*-Enoyl-CoA | $\text{FAD} \to \textbf{FADH}_2$ *(via ETF to ETC)* |
| **2** | **Hydration** | **$\Delta^2$-Enoyl-CoA hydratase** *(crotonase)* | $\Delta^2$-*trans*-Enoyl-CoA + $H_2O$ $\to$ L(+)-3-Hydroxyacyl-CoA | — |
| **3** | **Oxidation (Dehydrogenation)** | **L(+)-3-Hydroxyacyl-CoA dehydrogenase** | L(+)-3-Hydroxyacyl-CoA $\to$ 3-Ketoacyl-CoA | $\text{NAD}^+ \to \textbf{NADH} + \text{H}^+$ |
| **4** | **Thiolytic Cleavage** | **Thiolase ($\beta$-ketothiolase)** | 3-Ketoacyl-CoA + CoA-SH $\to$ Acyl-CoA ($-2$C) + **Acetyl-CoA** | Enters **TCA cycle** (or ketogenesis in liver) |

![[Biochem - Beta-Oxidation Spiral.webp|400]]
*Figure 1: Activation, carnitine entry, and the four repeating enzymatic reactions of the mitochondrial $\beta$-oxidation spiral (Chatterjea's Textbook of Medical Biochemistry, Ch. 25, Fig. 25.3, p. 428).*

### Exact ATP Yield for Palmitate ($C_{16:0}$)
Complete oxidation of **Palmitic acid (16 carbons)** requires **7 cycles** of $\beta$-oxidation, generating **$7\,\text{FADH}_2 + 7\,\text{NADH} + 8\,\text{Acetyl-CoA}$**:

| Energy Source | Quantity | Modern P/O Ratio (*Harper's*) | Classic P/O Ratio (*Chatterjea*) |
| :--- | :---: | :---: | :---: |
| **$FADH_2$** (from 7 cycles) | 7 | $7 \times 1.5 = 10.5\text{ ATP}$ | $7 \times 2 = 14\text{ ATP}$ |
| **$NADH$** (from 7 cycles) | 7 | $7 \times 2.5 = 17.5\text{ ATP}$ | $7 \times 3 = 21\text{ ATP}$ |
| **Acetyl-CoA** (in TCA cycle) | 8 | $8 \times 10 = 80\text{ ATP}$ | $8 \times 12 = 96\text{ ATP}$ |
| **Gross ATP Yield** | — | **108 ATP** | **131 ATP** |
| **Minus Activation Cost** ($\text{ATP} \to \text{AMP} + \text{PP}_i$) | $-2$ | $-2\text{ ATP}$ | $-2\text{ ATP}$ |
| **Net ATP Yield per Palmitate** | — | ==**106 ATP**== | ==**129 ATP**== |

> [!tip] Viva Strategy for ATP Yield
> State **"106 net ATP using modern P/O ratios (Harper's: 1.5 per $FADH_2$, 2.5 per $NADH$, 10 per acetyl-CoA), or 129 net ATP using classical ratios (Chatterjea: 2, 3, and 12)"** — examiners love seeing both numbers with the `-2 ATP` activation subtraction explained!

### Special Fatty Acid Oxidation Pathways
1. **Odd-Chain Fatty Acids (Glucogenic!):**
   - Proceed through normal $\beta$-oxidation until the final 5-carbon acyl-CoA splits into **Acetyl-CoA (2C)** + **Propionyl-CoA (3C)**.
   - Propionyl-CoA is converted to **Succinyl-CoA** (enters TCA cycle $\to$ **gluconeogenesis**):
     $$\text{Propionyl-CoA} \xrightarrow{\text{Propionyl-CoA carboxylase (Biotin, ATP)}} \text{D-Methylmalonyl-CoA} \xrightarrow{\text{Epimerase}} \text{L-Methylmalonyl-CoA} \xrightarrow{\text{Methylmalonyl-CoA mutase (Vit } B_{12}\text{)}} \textbf{Succinyl-CoA}$$
2. **Peroxisomal $\beta$-Oxidation (Very Long-Chain Fatty Acids, $\ge C_{20}$):**
   - Shortens VLCFAs ($C_{20}, C_{22}, C_{24}$) down to **octanoyl-CoA ($C_8$)**, which is then exported to mitochondria for full oxidation.
   - First dehydrogenase transfers electrons directly to $O_2 \to \text{H}_2\text{O}_2$ (broken down by **catalase**; **no ATP generated** at this step).
   - **Defects:** **Zellweger syndrome** (absent peroxisomes) and **X-linked adrenoleukodystrophy** (defective VLCFA import into peroxisomes).
3. **$\alpha$-Oxidation (Peroxisomal):** Oxidizes methyl-branched **phytanic acid** (from dairy/ruminant fat) at the $\alpha$-carbon.

### Clinical Correlates of Fatty Acid Oxidation
| Disorder | Defect / Cause | Key Biochemical & Clinical Features |
| :--- | :--- | :--- |
| **MCAD Deficiency** *(most common FA oxidation defect)* | AR deficiency of medium-chain acyl-CoA dehydrogenase ($C_6$–$C_{10}$) | Fasting **==hypoketotic hypoglycemia==**, lethargy, seizures, **dicarboxylic aciduria**, elevated $C_8$–$C_{10}$ acylcarnitines; avoid fasting! |
| **Systemic Carnitine / CPT-I Deficiency** | Impaired long-chain FA import into mitochondria | Fasting **hypoketotic hypoglycemia**, hepatomegaly, muscle weakness/myoglobinuria (CPT-II), low plasma ketones. |
| **Refsum Disease** | AR defect in **phytanoyl-CoA $\alpha$-hydroxylase** (peroxisomal $\alpha$-oxidation) | **Phytanic acid** accumulation $\to$ retinitis pigmentosa, cerebellar ataxia, peripheral neuropathy, ichthyosis (scaly skin). |
| **Jamaican Vomiting Sickness** | Ingestion of **hypoglycin A** (from unripe **ackee fruit**) | Inhibits short/medium-chain acyl-CoA dehydrogenase $\to$ severe **hypoketotic hypoglycemia**, vomiting, convulsions. |

---

## 2. Cholesterol Biosynthesis

- **Tissue Site:** Virtually all nucleated cells, primarily **liver (~50%)** and **intestine (~15%)**, plus adrenal cortex, gonads, and placenta.
- **Subcellular Site:** **Cytosol and Smooth Endoplasmic Reticulum (microsomes)** (with some isoprenoid enzymes in peroxisomes).
- **Precursor:** ==**Acetyl-CoA**== (all 27 carbons of cholesterol come from acetyl-CoA; synthesis also consumes **NADPH** and **ATP**).

### Five Stages of Cholesterol Synthesis

```mermaid
flowchart LR
    A["Stage 1: 3 Acetyl-CoA"] -->|"Thiolase + HMG-CoA Synthase"| B["HMG-CoA (6C)"]
    B -->|"HMG-CoA Reductase (2 NADPH) - RATE-LIMITING"| C["Mevalonate (6C)"]
    C -->|"Stage 2: 3 ATP + Decarboxylation"| D["IPP & DMAPP (5C Isoprenoids)"]
    D -->|"Stage 3: Geranyl-PP -> Farnesyl-PP (15C)"| E["Squalene (30C)"]
    E -->|"Stage 4: Squalene Epoxidase + Cyclase"| F["Lanosterol (30C Ring)"]
    F -->|"Stage 5: Loss of 3 Methyls + Reduction (ER)"| G["Cholesterol (27C)"]
```

1. **Stage 1 — Synthesis of Mevalonate (6C):**
   - $2\,\text{Acetyl-CoA} \xrightarrow{\text{Thiolase}} \text{Acetoacetyl-CoA} \xrightarrow{+\text{Acetyl-CoA},\; \text{HMG-CoA synthase (cytosolic)}} \textbf{HMG-CoA}$.
   - ==**Rate-Limiting & Committed Step:**==
     $$\text{HMG-CoA} + 2\,\text{NADPH} + 2\,\text{H}^+ \xrightarrow{\textbf{HMG-CoA Reductase (Smooth ER)}} \textbf{Mevalonate} + 2\,\text{NADP}^+ + \text{CoA-SH}$$
2. **Stage 2 — Formation of Active Isoprenoid Units (5C):**
   - Mevalonate undergoes three ATP-dependent phosphorylations and decarboxylation to yield **isopentenyl pyrophosphate (IPP, 5C)**, which isomerizes to **3,3-dimethylallyl pyrophosphate (DMAPP, 5C)**.
3. **Stage 3 — Condensation to Squalene (30C):**
   - IPP (5C) + DMAPP (5C) $\to$ **Geranyl-PP (10C)** $\xrightarrow{+\text{IPP}}$ **Farnesyl-PP (15C)** *(branch point for **ubiquinone/CoQ**, **dolichol**, heme $a$, and prenylated Ras proteins)*.
   - Two molecules of Farnesyl-PP condense (via **squalene synthase**, requiring NADPH) to form linear **Squalene (30C)**.
4. **Stage 4 — Cyclization to Lanosterol (30C):**
   - **Squalene epoxidase** ($O_2$, NADPH) forms squalene-2,3-epoxide $\xrightarrow{\text{Oxidosqualene:lanosterol cyclase}}$ **Lanosterol** (first 4-ring sterol intermediate).
5. **Stage 5 — Conversion of Lanosterol (30C) to Cholesterol (27C):**
   - Multi-step ER modification removes **3 methyl groups** (at C-14 and two at C-4), shifts the double bond to C5–C6 (via **7-dehydrocholesterol** / desmosterol), and reduces the side chain to yield **Cholesterol (27C)**.

![[Biochem - Cholesterol Synthesis Stages.webp|420]]
*Figure 2: Stage 2 of cholesterol biosynthesis — ATP-dependent phosphorylation and decarboxylation of mevalonate to form active 5-carbon isoprenoid units (Chatterjea's Textbook of Medical Biochemistry, Ch. 25, p. 450).*

### Regulation of HMG-CoA Reductase (High-Yield Viva Table)

| Mechanism | Activates HMG-CoA Reductase ($\uparrow$ Synthesis) | Inhibits HMG-CoA Reductase ($\downarrow$ Synthesis) |
| :--- | :--- | :--- |
| **Transcriptional (SREBP-2)** | **Low intracellular cholesterol** $\to$ SCAP escorts SREBP-2 to Golgi for cleavage $\to$ nuclear SREBP-2 induces *HMGCR* & *LDLR* genes | **High intracellular cholesterol / oxysterols** $\to$ retains SREBP-2 in ER (via Insig) $\to$ represses transcription & triggers **ubiquitin-proteasomal degradation** of reductase |
| **Covalent Modification** *(Phosphorylation = INACTIVE)* | **Insulin** (activates protein phosphatase-1 $\to$ **dephosphorylates**) & **Thyroid hormone** | **Glucagon** (cAMP $\to$ PKA) & **AMPK** (high AMP/low energy) **phosphorylate** & inactivate enzyme; **glucocorticoids** |
| **Pharmacological Inhibition** | — | ==**Statins**== (atorvastatin, simvastatin, rosuvastatin) — **competitive inhibitors** structurally resembling HMG-CoA $\to$ lower hepatocyte cholesterol $\to$ **upregulate LDL receptors** $\to$ clear plasma LDL! |

---

## 3. Low-Density Lipoprotein (LDL)

### Composition & Origin
- **Electrophoretic Mobility & Density:** **$\beta$-lipoprotein**; density `1.019–1.063 g/mL`.
- **Lipid Core:** Richest lipoprotein in **cholesterol (~50% total mass, predominantly cholesteryl esters)**; low triacylglycerol (~6–10%).
- **Apolipoprotein:** ==**ApoB-100**== (sole apolipoprotein; mediates binding to the LDL receptor).
- **Synthesis (Endogenous Pathway):** Not secreted directly by the liver. Formed intravascularly by lipolytic remodeling of hepatic **VLDL**:
  $$\text{VLDL (ApoB-100, C-II, E)} \xrightarrow{\text{Lipoprotein Lipase (LPL)}} \text{IDL (VLDL remnant)} \xrightarrow{\text{Hepatic Lipase (loses ApoE)}} \textbf{LDL (ApoB-100)}$$

### Physiological Function & Receptor-Mediated Endocytosis
- **Function:** Delivers endogenous **cholesterol from the liver to peripheral tissues** (for cell membranes and steroidogenesis in adrenal cortex/gonads) and returns ~70% back to the liver.
- **Mechanism:** ApoB-100 binds **LDL receptors** clustered in **clathrin-coated pits** $\to$ receptor-mediated endocytosis $\to$ endosome acidification dissociates and **recycles receptors** to the surface $\to$ **lysosomal acid lipase** hydrolyzes cholesteryl esters to free cholesterol.
- **Intracellular Feedback:** Rising free cholesterol (1) **inhibits HMG-CoA reductase**, (2) **downregulates LDL receptor synthesis** (via SREBP), and (3) **activates ACAT** (acyl-CoA:cholesterol acyltransferase) to store excess cholesterol as cholesteryl esters.

### Clinical Significance & Contrast with HDL
- **Atherosclerosis ("Bad Cholesterol"):** Excess plasma LDL crosses damaged vascular endothelium, becomes **oxidized LDL**, and is engulfed via **unregulated macrophage scavenger receptors (SR-A, CD36)** $\to$ cholesterol-engorged **==foam cells==** $\to$ fatty streaks and atherosclerotic plaques (coronary artery disease, stroke).
- **Familial Hypercholesterolemia (Fredrickson Type IIa):** Autosomal dominant mutation in the **LDL receptor** (or ApoB-100 / PCSK9 gain-of-function). Markedly elevated plasma LDL (`>300 mg/dL` heterozygotes; `>700 mg/dL` homozygotes), **Achilles tendon xanthomas**, **xanthelasma**, **corneal arcus**, and premature myocardial infarction.
- **LDL vs. HDL Contrast:**

| Feature | LDL ("Bad Cholesterol") | HDL ("Good Cholesterol") |
| :--- | :--- | :--- |
| **Major Apolipoprotein** | **ApoB-100** | **ApoA-I** (activates **LCAT**) |
| **Direction of Cholesterol Transport** | **Liver $\to$ Peripheral tissues** | **Peripheral tissues $\to$ Liver** (*Reverse cholesterol transport*) |
| **Receptor / Uptake** | Clathrin-coated **LDL receptor** | Efflux via **ABCA1 / ABCG1**; hepatic uptake via **SR-B1** |
| **Atherosclerosis Risk** | **Pro-atherogenic** (oxidized LDL $\to$ foam cells) | **Anti-atherogenic** (clears vascular cholesterol) |

---

## 4. Bile Acids & Emulsification of Fats

### Synthesis of Bile Acids from Cholesterol
Conversion to bile acids in the **liver** is the **major quantitatively significant route for cholesterol excretion** from the human body (humans cannot break open the steroid ring!).
- ==**Rate-Limiting Enzyme:**== **Cholesterol $7\alpha$-hydroxylase (CYP7A1)** (microsomal monooxygenase requiring **$O_2$, NADPH, and Vitamin C**).
  - **Inhibited** by returning bile acids (via FXR nuclear receptor); **activated** by cholesterol.

### Classification & Exact Names of Bile Acids / Bile Salts

| Class | Site of Formation | Exact Names (Viva Must-Know!) | Key Features |
| :--- | :--- | :--- | :--- |
| **Primary Bile Acids** | **Liver** (from cholesterol via $7\alpha$-hydroxylase) | 1. ==**Cholic acid**== *(3$\alpha$, 7$\alpha$, 12$\alpha$-trihydroxy)* <br> 2. ==**Chenodeoxycholic acid**== *(3$\alpha$, 7$\alpha$-dihydroxy)* | Synthesized de novo in hepatocytes. |
| **Conjugated Bile Salts** | **Liver peroxisomes** (conjugated with **glycine or taurine** in a **3:1** ratio) | 1. **Glycocholate** & **Taurocholate** <br> 2. **Glycochenodeoxycholate** & **Taurochenodeoxycholate** | Exist as $Na^+/K^+$ salts at alkaline bile pH (7.6–8.4). Conjugation **lowers $pK_a$**, making them fully ionized, water-soluble, and far superior detergents! |
| **Secondary Bile Acids** | **Intestine / Colon** (by **gut bacterial** deconjugation & **$7\alpha$-dehydroxylation**) | 1. ==**Deoxycholic acid**== *(from cholic acid)* <br> 2. ==**Lithocholic acid**== *(from chenodeoxycholic acid)* | Deoxycholic acid is largely reabsorbed; **lithocholic acid** is poorly soluble and mostly excreted in feces. |

### Enterohepatic Circulation
- **95–99%** of bile salts are actively reabsorbed in the **terminal ileum** (via apical sodium-dependent bile acid transporter, ASBT) and returned via the **portal vein** to the liver for resecretion.
- The small total pool (`3–5 g`) cycles **6–10 times/day**; only `~0.5 g/day` escapes in feces and is replaced by hepatic synthesis from cholesterol.
- **Clinical Correlate:** **Bile acid sequestrants (cholestyramine, colestipol)** bind bile salts in the gut $\to$ block enterohepatic reabsorption $\to$ derepress $7\alpha$-hydroxylase $\to$ force hepatic cholesterol conversion to bile acids $\to$ upregulate LDL receptors $\to$ lower serum LDL! Ileal resection/Crohn's disease depletes the bile salt pool $\to$ **steatorrhea** and **cholesterol gallstones**.

### Mechanism of Emulsification of Fats & Micelle Formation
Dietary lipids (mostly triacylglycerols) are water-insoluble, whereas **pancreatic lipase** is water-soluble and can act **only at the oil–water interface**. Bile salts solve this problem through a 3-step physicochemical mechanism:

1. **Amphipathic Detergent Action (Surface Tension Reduction):** Bile salts have a **hydrophobic face** (methyl/steroid side) that embeds into the fat droplet and a **hydrophilic face** ($-OH$, $-COO^-$, $-SO_3^-$ groups) oriented toward the aqueous intestinal lumen. This **markedly lowers interfacial surface tension** and coats droplets with negative charges that repel re-coalescence.
2. **Mechanical Dispersion & Surface Area Expansion:** Aided by duodenal peristalsis, large lipid globules shatter into fine **emulsion droplets ($\sim 1\,\mu\text{m}$)**, increasing the surface area exposed to **pancreatic lipase** by >1,000-fold. **Colipase** (secreted by pancreas) binds both the bile-salt coat and pancreatic lipase, anchoring lipase so bile salts do not displace it.
3. **Mixed Micelle Formation (Hydrotropic Action for Absorption):** Once pancreatic lipase cleaves TAGs into **2-monoacylglycerols** and **free fatty acids**, bile salts (above their critical micellar concentration) aggregate with these products, phospholipids, cholesterol, and **fat-soluble vitamins (A, D, E, K)** into water-soluble **==mixed micelles==** (`4–6 nm` / `0.1–0.5 μm`). Mixed micelles ferry hydrophobic lipids across the **unstirred water layer** to the brush border of duodenal/jejunal enterocytes for simple diffusion!

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **What is the rate-limiting enzyme of $\beta$-oxidation, where is it located, and what inhibits it?**
>    **Carnitine palmitoyltransferase-I (CPT-I)** on the outer mitochondrial membrane. It is allosterically inhibited by **malonyl-CoA** (produced during fatty acid synthesis in the fed state), preventing futile cycling.
> 2. **How many net ATP molecules are generated by complete $\beta$-oxidation of one molecule of palmitate ($C_{16}$)?**
>    **106 ATP** using modern P/O ratios (Harper's: 7 $FADH_2 \times 1.5$ + 7 $NADH \times 2.5$ + 8 acetyl-CoA $\times 10$ = 108 minus 2 for activation), or **129 ATP** using classical P/O ratios (Chatterjea: 131 minus 2).
> 3. **Why can odd-chain fatty acids contribute to net gluconeogenesis while even-chain fatty acids cannot?**
>    Odd-chain fatty acids yield **propionyl-CoA** in their final cycle, which is converted via **biotin** (propionyl-CoA carboxylase) and **Vitamin $B_{12}$** (methylmalonyl-CoA mutase) into **succinyl-CoA**, a glucogenic TCA intermediate.
> 4. **Name the precursor, rate-limiting enzyme, and key hormonal regulators of cholesterol biosynthesis.**
>    Precursor: **Acetyl-CoA**. Rate-limiting enzyme: **HMG-CoA reductase** (smooth ER; converts HMG-CoA to mevalonate using 2 NADPH). **Insulin & thyroid hormone** activate it (dephosphorylation); **glucagon & AMPK** inhibit it (phosphorylation); **statins** competitively inhibit it.
> 5. **What is the apolipoprotein of LDL, how is LDL cleared from blood, and why is it called "bad cholesterol"?**
>    **ApoB-100**. Cleared via **LDL receptor-mediated endocytosis** in clathrin-coated pits. Excess LDL enters arterial walls, gets oxidized (**oxidized LDL**), and is taken up uncontrollably by macrophage scavenger receptors to form atherosclerotic **foam cells**.
> 6. **Name the primary and secondary bile acids, and state the rate-limiting enzyme of bile acid synthesis.**
>    Rate-limiting enzyme: **Cholesterol $7\alpha$-hydroxylase** (Vitamin C–dependent). **Primary bile acids** (liver): **cholic acid** and **chenodeoxycholic acid** (conjugated with glycine/taurine to form bile salts). **Secondary bile acids** (gut bacteria): **deoxycholic acid** and **lithocholic acid**.
> 7. **How do bile salts emulsify fats and facilitate lipid absorption?**
>    Being **amphipathic**, bile salts lower interfacial surface tension, breaking large fat globules into tiny droplets that vastly increase surface area for **pancreatic lipase (+ colipase)**. They then pack digestion products (2-MAG, FFAs, cholesterol, vitamins A/D/E/K) into water-soluble **mixed micelles** to cross the unstirred water layer for enterocyte absorption.
