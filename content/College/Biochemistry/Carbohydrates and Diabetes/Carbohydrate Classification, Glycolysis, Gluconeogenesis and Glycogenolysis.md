---
title: "Carbohydrate Classification, Glycolysis, Gluconeogenesis and Glycogenolysis"
aliases:
  - "Carbohydrate Classification"
  - "Glycolysis, Gluconeogenesis and Glycogenolysis"
  - "Embden-Meyerhof Pathway"
date: 2027-01-02
tags:
  - college
  - biochemistry
  - biochemistry/carbohydrates
  - viva
sources:
  - "Important Viva Questions (Biochemistry)"
  - "Harper's Illustrated Biochemistry — Ch. 14 (pp. 124–131), Ch. 18 (pp. 160–167), Ch. 19 (pp. 168–175), Ch. 20 (pp. 176–184)"
  - "Chatterjea's Textbook of Medical Biochemistry — Ch. 3 (pp. 39–62), Ch. 23 (pp. 343–387)"
  - "First Aid for the USMLE Step 1 (2025) — Biochemistry: Metabolism (pp. 92–97)"
connections:
  - "related | HMP Shunt, Sorbitol, Fructose and Galactose Metabolism | Parallel glucose-6-phosphate fate generating NADPH and pentoses"
  - "related | Blood Glucose Regulation, HbA1c and Diabetes Mellitus | Integrated hepatic control of glycolysis, gluconeogenesis, and glycogenolysis"
  - "related | Pancreatic and Gonadal Hormones (Insulin, Glucagon, GnRH, Androgens, Estrogen) | Hormonal switch controlling PFK-2, glycogen phosphorylase, and PEPCK"
  - "compare | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Fasting fatty acid oxidation supplies ATP and acetyl-CoA for gluconeogenesis"
  - "prerequisite | Intestinal Digestion, Absorption, Malabsorption and ALT | Dietary starch and disaccharide hydrolysis supplies portal glucose"
  - "disease | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Anaerobic glycolysis and PDH defects cause lactic acidosis"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers complete carbohydrate classification (mono-, di-, oligo-, and polysaccharides with stereoisomerism), aerobic and anaerobic glycolysis (regulated steps, Rapoport-Luebering shunt, exact modern vs. classic ATP yields, and inhibitors), gluconeogenesis (4 bypass enzymes, ATP cost, Cori and glucose-alanine cycles), and glycogenolysis (liver vs. muscle enzymes, cAMP/$\text{Ca}^{2+}$ regulation, and glycogen storage diseases).
>
> **Viva Checklist:**
> - Carbohydrate classification (aldoses/ketoses, C3–C7, stereoisomerism, epimers, anomers, mutarotation, reducing vs. non-reducing disaccharides, homo- vs. heteropolysaccharides)
> - Glycolysis: definition, cellular site, 3 irreversible/regulated steps, Rapoport-Luebering shunt, exact ATP yield (aerobic & anaerobic), and inhibitors
> - Gluconeogenesis: definition, sites, substrates, 4 bypass enzymes, energy cost, Cori & glucose-alanine cycles, regulation
> - Glycogenolysis: definition, liver vs. muscle roles, key enzymes, hormonal regulation, and Glycogen Storage Diseases (GSDs)

---

## 1. Classification of Carbohydrates

**Definition:** Carbohydrates are ==polyhydroxy aldehydes or ketones== (or compounds that yield them on hydrolysis) with the general empirical formula $(CH_2O)_n$. Biologically, ==D-glucose== is the central metabolic fuel of mammals and the universal fuel of the fetus (*Harper's Ch. 14*).

Carbohydrates are classified into **4 main classes** based on the number of sugar units yielded on hydrolysis:

| Class | Sugar Units | Subtypes | Key Biomedical Examples |
| :--- | :--- | :--- | :--- |
| **Monosaccharides** | 1 (cannot be hydrolyzed further) | By functional group (**aldoses** vs. **ketoses**) and carbon count (**C3–C7**) | Glyceraldehyde, ribose, glucose, galactose, mannose, fructose, sedoheptulose |
| **Disaccharides** | 2 monosaccharides linked by an O-glycosidic bond | **Reducing** (free anomeric carbon) vs. **Non-reducing** (both anomeric carbons bonded) | Maltose, lactose, isomaltose (reducing); sucrose, trehalose (non-reducing) |
| **Oligosaccharides** | 3–10 monosaccharide units | Often bound to proteins/lipids; most dietary oligosaccharides are indigestible | Maltotriose, raffinose, cell-surface glycoprotein/glycolipid chains |
| **Polysaccharides** | >10 monosaccharide units (often thousands) | **Homopolysaccharides** (single monomer type) vs. **Heteropolysaccharides** (≥2 monomer types) | Starch, glycogen, cellulose, inulin, dextrans (homo); GAGs/mucopolysaccharides, agar (hetero) |

### A. Monosaccharides: Aldoses vs. Ketoses (C3–C7)

| Carbon Count | Class | Aldoses ($-CHO$ at C1) | Ketoses ($>C=O$ at C2) | Physiological Significance |
| :--- | :--- | :--- | :--- | :--- |
| **3 C** | **Trioses** | D-Glyceraldehyde | Dihydroxyacetone (DHA) | Glycolytic intermediates (G3P, DHAP); parent reference for D/L-series |
| **4 C** | **Tetroses** | D-Erythrose | D-Erythrulose | Erythrose-4-P is an intermediate in the HMP shunt |
| **5 C** | **Pentoses** | D-Ribose, D-Deoxyribose, D-Xylose, L-Arabinose | D-Ribulose, D-Xylulose | Nucleotides, RNA/DNA, ATP, NAD/FAD, CoA, HMP shunt intermediates |
| **6 C** | **Hexoses** | D-Glucose, D-Galactose, D-Mannose | D-Fructose | Major dietary fuels; lactose (Gal), glycoproteins (Man), semen fuel (Fru) |
| **7 C** | **Heptoses** | D-Glucoheptose | D-Sedoheptulose | Sedoheptulose-7-P is an intermediate in the non-oxidative HMP shunt |

### B. Stereoisomerism of Monosaccharides (High-Yield Viva Definitions)

Glucose contains **4 asymmetric (chiral) carbon atoms** (C2, C3, C4, C5), giving $2^4 = 16$ stereoisomers (*van't Hoff's rule*).

1. **D- and L-Isomerism (Enantiomers):** Determined by the orientation of the $-H$ and $-OH$ groups around the **penultimate carbon** (the asymmetric carbon farthest from the carbonyl group — **C5 in glucose**, C2 in glyceraldehyde).
   - $-OH$ on the **right** → **D-sugar** (virtually all mammalian dietary/metabolic monosaccharides are D-isomers).
   - $-OH$ on the **left** → **L-sugar** (mirror image / enantiomer; e.g., L-iduronic acid in dermatan sulfate/heparin, L-fucose in glycoproteins).
2. **Optical Activity ($d$/$+$ vs. $l$/$-$):** Rotation of plane-polarized light to the right (**dextrorotatory**, $+$) or left (**levorotatory**, $-$). Note: D/L configuration does **not** predict optical rotation — e.g., D-glucose is dextrorotatory (**dextrose**), whereas D-fructose is strongly levorotatory (**levulose**).
3. **Epimers:** Stereoisomers differing in configuration around **only ONE specific chiral carbon** (other than the anomeric carbon).
   - **D-Galactose** is the ==C4 epimer== of D-glucose.
   - **D-Mannose** is the ==C2 epimer== of D-glucose.
   - *(Note: Galactose and mannose are NOT epimers of each other because they differ at both C2 and C4.)*
4. **Aldose–Ketose Isomerism:** Functional group isomers with the same molecular formula ($C_6H_{12}O_6$) — e.g., **D-glucose** (aldohexose) and **D-fructose** (ketohexose).
5. **Pyranose & Furanose Rings:** In solution, >99% of glucose exists in cyclic **hemiacetal** form: predominantly a 6-membered **pyranose** ring (C1–O–C5, chair conformation); fructose forms a 5-membered **furanose** ring (C2–O–C5) in sucrose/inulin.
6. **Anomers ($\alpha$ and $\beta$) & Mutarotation:** Ring closure makes C1 (in aldoses) or C2 (in ketoses) a new asymmetric center called the **anomeric carbon**.
   - **$\alpha$-D-glucose:** $-OH$ at C1 points **down** (trans to $-CH_2OH$ at C6); specific rotation = $+112.2^\circ$.
   - **$\beta$-D-glucose:** $-OH$ at C1 points **up** (cis to $-CH_2OH$ at C6); specific rotation = $+18.7^\circ$.
   - **Mutarotation:** The spontaneous ==change in specific optical rotation== of a freshly prepared aqueous solution of $\alpha$- or $\beta$-anomer until an equilibrium mixture is reached (for D-glucose: **+52.7°**, consisting of ~36% $\alpha$, ~64% $\beta$, and <1% open-chain form).

### C. Disaccharides: Reducing vs. Non-Reducing

> [!tip] Viva Rule for Reducing Sugars
> A sugar is **reducing** (reduces $\text{Cu}^{2+} \to \text{Cu}_2\text{O}$ brick-red precipitate in **Benedict's / Fehling's test** and forms osazones) if and only if it possesses a ==free anomeric (aldehyde or ketone) carbon==.

| Disaccharide | Monosaccharide Units | Glycosidic Linkage | Reducing? | Source & Biomedical Significance |
| :--- | :--- | :--- | :--- | :--- |
| **Maltose** | Glucose + Glucose | $\alpha(1 \to 4)$ | **Yes** | Hydrolysis of starch by $\alpha$-amylase; germinating cereals (malt sugar) |
| **Isomaltose** | Glucose + Glucose | $\alpha(1 \to 6)$ | **Yes** | Branch points of starch (amylopectin) and glycogen |
| **Lactose** | Galactose + Glucose | $\beta(1 \to 4)$ | **Yes** | Milk sugar; lactase deficiency causes lactose intolerance; may appear in urine in late pregnancy/lactation |
| **Lactulose** | Galactose + Fructose | $\beta(1 \to 4)$ | **Yes** | Synthetic; indigestible, fermented by colonic flora → osmotic laxative & traps $\text{NH}_3$ as $\text{NH}_4^+$ in hepatic encephalopathy |
| **Sucrose** | Glucose + Fructose | ==$\alpha(1 \to 2)\beta$== | **No** (Non-reducing) | Cane/beet table sugar; **both anomeric carbons (C1 of Glc, C2 of Fru) are locked** in the bond → negative Benedict's test; hydrolysis yields **invert sugar** |
| **Trehalose** | Glucose + Glucose | ==$\alpha(1 \to 1)\alpha$== | **No** (Non-reducing) | Yeasts, fungi, and insect hemolymph; both C1 anomeric carbons involved |

### D. Polysaccharides: Homopolysaccharides vs. Heteropolysaccharides

| Type | Polysaccharide | Monomer & Linkage | Key Structure & Biomedical Importance |
| :--- | :--- | :--- | :--- |
| **Homopolysaccharide** | **Starch** (plant storage) | $\alpha$-D-Glucose: **Amylose** (13–20%, linear $\alpha 1\to 4$ helix) + **Amylopectin** (80–85%, branched $\alpha 1\to 4$ & $\alpha 1\to 6$ every 24–30 units) | Major dietary carbohydrate; amylose gives blue-black color with iodine, amylopectin gives reddish-violet |
| **Homopolysaccharide** | **Glycogen** ("animal starch") | $\alpha$-D-Glucose: $\alpha(1\to 4)$ chains, heavily branched via $\alpha(1\to 6)$ ==every 12–14 residues== | Rapid-mobilization storage polymer in liver and skeletal muscle; gives reddish-brown color with iodine |
| **Homopolysaccharide** | **Cellulose** (plant cell wall) | $\beta$-D-Glucose linked by ==$\beta(1\to 4)$== | Humans lack cellulase → indigestible **dietary fiber** (adds stool bulk, promotes peristalsis) |
| **Homopolysaccharide** | **Inulin** (fructosan) | $\beta$-D-Fructose linked by $\beta(2\to 1)$ | Soluble plant polymer; freely filtered by glomeruli, neither reabsorbed nor secreted → ==gold-standard exogenous marker of GFR== |
| **Homopolysaccharide** | **Dextrans** | $\alpha$-D-Glucose ($\alpha 1\to 6$ with $\alpha 1\to 3$ / $\alpha 1\to 4$ branches) | Synthesized by bacteria (*Leuconostoc*); used clinically as **plasma volume expanders** |
| **Homopolysaccharide** | **Chitin** | N-Acetyl-D-glucosamine ($\beta 1\to 4$) | Exoskeleton of crustaceans/insects and fungal cell walls |
| **Heteropolysaccharide** | **Glycosaminoglycans (GAGs)** | Repeating amino sugar + uronic acid (e.g., hyaluronic acid, heparin, chondroitin/dermatan/keratan/heparan sulfates) | Ground substance of ECM, joint lubrication, anticoagulation, glomerular charge barrier (*see dedicated MPS note*) |
| **Heteropolysaccharide** | **Agar & Pectins** | Sulfated galactose polymers (agar); galacturonic acid (pectins) | Bacterial culture media (agar); dietary soluble fiber & laxative |

---

## 2. Glycolysis (Embden–Meyerhof–Parnas Pathway)

### Definition & Cellular Site
- **Definition:** The metabolic sequence of **10 enzyme-catalyzed reactions** that oxidizes 1 molecule of **glucose (6C)** into ==2 molecules of pyruvate (3C)== under **aerobic** conditions, or ==2 molecules of lactate (3C)== under **anaerobic** conditions, with concomitant generation of ATP.
- **Cellular Site:** ==Cytosol== of **all** human cells.
- **Unique Feature:** The **only** metabolic pathway capable of generating ATP **both aerobically and anaerobically**. Essential for **RBCs** (which lack mitochondria and rely 100% on anaerobic glycolysis), renal medulla, cornea/lens, and intensely contracting skeletal muscle.

![[Biochem - Glycolysis Pathway.webp|420]]
*Embden–Meyerhof pathway of glycolysis showing all 10 reactions, key regulatory enzymes, aerobic vs. anaerobic NADH fate, and reciprocal gluconeogenic bypasses. (Chatterjea's Textbook of Medical Biochemistry, Ch. 23, Fig. 23.1, p. 346)*

### Overview of All 10 Reactions

| Step | Reaction | Enzyme | Reversible? | ATP / NADH Change | Viva Notes |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **1** | Glucose → Glucose-6-P | **Hexokinase** (most tissues) / **Glucokinase** (liver, pancreatic $\beta$-cells) | **No** *(Regulated #1)* | **−1 ATP** | Traps glucose inside cell; requires $\text{Mg}^{2+}$ |
| **2** | Glucose-6-P ⇌ Fructose-6-P | Phosphohexose isomerase | Yes | — | Aldose-to-ketose isomerization |
| **3** | Fructose-6-P → Fructose-1,6-BP | ==Phosphofructokinase-1 (PFK-1)== | **No** *(Regulated #2 — Rate-Limiting)* | **−1 ATP** | ==Committed & rate-limiting step== of glycolysis |
| **4** | Fructose-1,6-BP ⇌ DHAP + G3P | Aldolase (A in muscle/RBC; B in liver) | Yes | — | Splits 6C hexose into two 3C trioses |
| **5** | DHAP ⇌ Glyceraldehyde-3-P | Triose phosphate isomerase | Yes | — | Yields **2 molecules of G3P** per glucose (steps 6–10 occur ×2) |
| **6** | G3P + $\text{P}_i$ + $\text{NAD}^+$ ⇌ 1,3-BPG + $\text{NADH}+\text{H}^+$ | **Glyceraldehyde-3-P dehydrogenase** | Yes | **+2 NADH** | Generates high-energy acyl-phosphate; inhibited by **iodoacetate** & **arsenate** uncouples ATP |
| **7** | 1,3-BPG + ADP ⇌ 3-Phosphoglycerate + ATP | **Phosphoglycerate kinase** | Yes | **+2 ATP** *(SLP)* | First **substrate-level phosphorylation**; bypassed in RBCs via Rapoport-Luebering shunt |
| **8** | 3-Phosphoglycerate ⇌ 2-Phosphoglycerate | Phosphoglycerate mutase | Yes | — | Requires 2,3-BPG catalytic intermediate |
| **9** | 2-Phosphoglycerate ⇌ Phosphoenolpyruvate (PEP) | **Enolase** | Yes | — | Dehydration creates high-energy enol-phosphate; inhibited by ==fluoride ($\text{F}^-$)== |
| **10** | PEP + ADP → Pyruvate + ATP | **Pyruvate kinase (PK)** | **No** *(Regulated #3)* | **+2 ATP** *(SLP)* | Second **substrate-level phosphorylation**; requires $\text{Mg}^{2+}$ & $\text{K}^+$; PK deficiency → hemolytic anemia |
| *(Anaerobic)* | Pyruvate + $\text{NADH}+\text{H}^+$ ⇌ Lactate + $\text{NAD}^+$ | **Lactate dehydrogenase (LDH)** | Yes | Reoxidizes **2 NADH → 2 $\text{NAD}^+$** | Regenerates cytosolic $\text{NAD}^+$ so Step 6 (G3PDH) can continue without $\text{O}_2$ |

### The 3 Irreversible & Regulated Steps (Core Viva Table)

| Regulated Enzyme | Kinetic / Tissue Features | Activators (+) | Inhibitors (−) | Hormonal Control |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hexokinase vs. Glucokinase (HK IV)** | **HK (I–III):** Ubiquitous, ==low $K_m$ (~0.05 mM)== (high affinity), low $V_{max}$, phosphorylates multiple hexoses.<br>**GK (liver, $\beta$-cells):** ==High $K_m$ (~10 mM)== (low affinity), high $V_{max}$, glucose-specific, acts as a **glucose sensor** | **GK:** High glucose (releases GK from nuclear **GKRP**); Fructose-1-P | **HK:** Feedback inhibited by ==Glucose-6-P==.<br>**GK:** **NOT** inhibited by G6P; inhibited by **Fructose-6-P** via GKRP | **Insulin** induces **glucokinase** gene transcription in liver |
| **2. Phosphofructokinase-1 (PFK-1)** *(Rate-Limiting Step)* | Commits glucose irreversibly to glycolysis; principal regulatory checkpoint | ==Fructose-2,6-bisphosphate== *(most potent liver activator)*, **AMP**, **ADP** | ==ATP==, ==Citrate== (signals abundant TCA energy), $\text{H}^+$ (low pH in muscle) | **Insulin** ↑ F-2,6-BP (activates PFK-2); **Glucagon** ↓ F-2,6-BP (via cAMP/PKA activating FBPase-2) |
| **3. Pyruvate Kinase (PK)** | Catalyzes final irreversible SLP step; deficiency in RBCs causes nonspherocytic hemolytic anemia | ==Fructose-1,6-bisphosphate== *(feed-forward activation)* | **ATP**, **Alanine**, **Acetyl-CoA**, long-chain fatty acids | **Glucagon** (liver) → cAMP/PKA phosphorylates & **inactivates** liver PK; **Insulin** activates via dephosphorylation |

> [!important] Fructose-2,6-Bisphosphate: The Master Hormonal Switch (PFK-2 / FBPase-2)
> In the liver, the bifunctional enzyme **PFK-2 / FBPase-2** controls hepatic glycolysis vs. gluconeogenesis (*Harper's Fig. 20-3*):
> - **Fed state (↑ Insulin):** Dephosphorylation activates **PFK-2** → ↑ **Fructose-2,6-BP** → stimulates **PFK-1** (glycolysis ON) and inhibits **Fructose-1,6-bisphosphatase** (gluconeogenesis OFF).
> - **Fasting state (↑ Glucagon → ↑ cAMP → PKA):** Phosphorylation activates **FBPase-2** and inhibits **PFK-2** → ↓ **Fructose-2,6-BP** → glycolysis OFF, gluconeogenesis ON.

### Rapoport–Luebering Shunt (Erythrocyte Bypass)
In mature **RBCs**, 1,3-bisphosphoglycerate (1,3-BPG) can bypass phosphoglycerate kinase:
- **1,3-BPG** $\xrightarrow{\text{Bisphosphoglycerate mutase}}$ **2,3-Bisphosphoglycerate (2,3-BPG)** $\xrightarrow{\text{2,3-BPG phosphatase}}$ **3-Phosphoglycerate + $\text{P}_i$**
- **Net ATP effect:** ==0 net ATP== is produced from glucose molecules passing through this shunt (sacrifices the 2 ATP normally made at Step 7, leaving 2 ATP consumed and 2 ATP generated at Step 10).
- **Physiological purpose:** ==2,3-BPG== binds deoxyhemoglobin in its central cavity, **shifting the $\text{O}_2$-hemoglobin dissociation curve to the right** (↓ $\text{O}_2$ affinity, ↑ $\text{O}_2$ unloading to hypoxic tissues/high altitude).

### Exact ATP Yield: Modern (Harper's) vs. Classic (Chatterjea) Accounting

> [!warning] Viva Alert: Know BOTH ATP Accounting Systems!
> Examiners from older Indian/Pakistani medical biochemistry curricula (*Chatterjea*, assuming $1\text{ NADH} = 3\text{ ATP}$ and $1\text{ FADH}_2 = 2\text{ ATP}$) often quote **8 ATP / 38 ATP**, whereas modern textbooks (*Harper's Table 18-1*, using the updated P/O ratios of **$1\text{ NADH} = 2.5\text{ ATP}$** and **$1\text{ FADH}_2 = 1.5\text{ ATP}$**) quote **7 ATP / 32 ATP**. State the modern value first and immediately mention the classic value!

| Pathway / Condition | Modern Accounting (*Harper's*: 2.5/NADH, 1.5/FADH₂) | Classic Accounting (*Chatterjea*: 3/NADH, 2/FADH₂) | Breakdown per 1 Mol Glucose |
| :--- | :---: | :---: | :--- |
| **Anaerobic Glycolysis** (Glucose → 2 Lactate) | ==2 ATP== | ==2 ATP== | −2 ATP (HK, PFK-1) + 4 ATP (PGK, PK) = **+2 ATP** *(+3 ATP if starting from muscle glycogen via G1P, saving HK step!)* |
| **Aerobic Glycolysis** (Glucose → 2 Pyruvate, **Malate-Aspartate shuttle**) | ==7 ATP== | ==8 ATP== | +2 ATP (net SLP) + 2 cytosolic NADH (×2.5 = 5, or ×3 = 6) = **7 ATP** *(or 8 ATP)* |
| **Aerobic Glycolysis** (Glucose → 2 Pyruvate, **Glycerol-3-P shuttle**) | ==5 ATP== | ==6 ATP== | +2 ATP (net SLP) + 2 cytosolic NADH transferred to $\text{FADH}_2$ (×1.5 = 3, or ×2 = 4) = **5 ATP** *(or 6 ATP)* |
| **PDH Complex** (2 Pyruvate → 2 Acetyl-CoA) | **5 ATP** | **6 ATP** | 2 mitochondrial NADH (×2.5 = 5, or ×3 = 6) |
| **TCA Cycle** (2 Acetyl-CoA → 4 $\text{CO}_2$) | **20 ATP** | **24 ATP** | 6 NADH (15 or 18) + 2 $\text{FADH}_2$ (3 or 4) + 2 GTP (2) = **20 ATP** *(or 24 ATP)* |
| **Complete Aerobic Oxidation of Glucose** | ==32 ATP== *(Malate shuttle)*<br>==30 ATP== *(G3P shuttle)* | ==38 ATP== *(Malate shuttle)*<br>==36 ATP== *(G3P shuttle)* | Captures ~58% (*Harper's*) of glucose's 2870 kJ combustion energy |

### Inhibitors of Glycolysis & Pyruvate Oxidation

| Inhibitor | Target Enzyme | Biochemical Effect & Clinical/Lab Relevance |
| :--- | :--- | :--- |
| ==Sodium Fluoride ($\text{NaF}$)== | **Enolase** (chelates $\text{Mg}^{2+}$ as magnesium fluorophosphate) | Added to **gray-top blood collection tubes** (with potassium oxalate) to ==prevent ex vivo glycolysis by RBCs== when measuring blood glucose |
| **Iodoacetate** | **Glyceraldehyde-3-P dehydrogenase (G3PDH)** | Binds essential sulfhydryl ($-SH$) groups at the active site → halts glycolysis |
| **Arsenate ($\text{AsO}_4^{3-}$)** | Competes with $\text{P}_i$ at **G3PDH** | Forms unstable **1-arseno-3-phosphoglycerate**, which hydrolyzes spontaneously to 3-PG → ==glycolysis continues with ZERO net ATP== (uncouples SLP) |
| **Arsenite ($\text{AsO}_2^-$) / Mercury / Thiamine ($B_1$) deficiency** | **Pyruvate dehydrogenase (PDH) complex** | Binds lipoic acid $-SH$ groups (or lacks TPP cofactor) → pyruvate shunted to lactate → ==lactic acidosis== & neurologic dysfunction |

---

## 3. Gluconeogenesis

### Definition, Sites & Physiological Purpose
- **Definition:** The biosynthesis of **new glucose** (or glycogen) from ==non-carbohydrate precursors== (*Harper's Ch. 20*).
- **Sites:**
  - **Liver (~90%)** — primary site during overnight/short-term fasting.
  - **Kidney cortex (~10%, rising up to ~40–50% in prolonged starvation)** — also generates $\text{NH}_4^+$ to buffer ketoacidosis.
  - **Small intestinal epithelium** (minor contribution in fasting).
  - *Subcellular compartment:* Starts in **mitochondria** (pyruvate carboxylase), continues in **cytosol**, and ends in the **endoplasmic reticulum** (glucose-6-phosphatase).
- **Why Essential:** Maintains fasting blood glucose once hepatic glycogen is depleted (~12–18 hours of fasting) for obligate glucose users (**brain, RBCs, renal medulla, lens/cornea, testes**); clears lactate and glycerol.

### Major Gluconeogenic Substrates (Precursors)
1. **Lactate** — from anaerobic glycolysis in exercising skeletal muscle and RBCs (**Cori cycle**).
2. **Glucogenic amino acids** — especially ==alanine== (from skeletal muscle proteolysis via the **glucose-alanine cycle**) and **glutamine** (in kidney). *(Exception: **Leucine** and **Lysine** are strictly ketogenic and cannot form glucose.)*
3. **Glycerol** — released from adipose triacylglycerol lipolysis → phosphorylated by hepatic **glycerol kinase** → glycerol-3-P → DHAP.
4. **Propionyl-CoA** — minor human source from **odd-chain fatty acids**, valine, isoleucine, methionine, threonine → methylmalonyl-CoA $\xrightarrow{\text{Vit } B_{12}}$ succinyl-CoA (TCA cycle). *(Note: Even-chain fatty acids yield only acetyl-CoA, which **cannot** give net glucose synthesis because the PDH reaction is irreversible!)*

### The 4 Bypass Enzymes Overcoming the 3 Irreversible Glycolytic Steps

```mermaid
flowchart TD
    PYR["Pyruvate (Mitochondria)"] -->|"1. Pyruvate Carboxylase (Biotin, ATP, +Acetyl-CoA)"| OAA["Oxaloacetate (Mitochondria)"]
    OAA -->|"Malate Shuttle to Cytosol"| OAAC["Oxaloacetate (Cytosol)"]
    OAAC -->|"2. PEPCK (GTP)"| PEP["Phosphoenolpyruvate (PEP)"]
    PEP -->|"Reversible Glycolytic Steps"| F16["Fructose-1,6-Bisphosphate"]
    F16 -->|"3. Fructose-1,6-Bisphosphatase (H2O)"| F6P["Fructose-6-Phosphate"]
    F6P -->|"Phosphohexose Isomerase"| G6P["Glucose-6-Phosphate"]
    G6P -->|"4. Glucose-6-Phosphatase (ER Lumen)"| GLC["Free Glucose (Exported via GLUT2)"]
```

| Glycolytic Irreversible Step | Gluconeogenic Bypass Enzyme(s) | Subcellular Site | Key Cofactors / Regulators |
| :--- | :--- | :--- | :--- |
| **Pyruvate kinase** *(PEP → Pyruvate)* | **1. Pyruvate carboxylase (PC):** Pyruvate + $\text{CO}_2$ + ATP → OAA<br>**2. PEP carboxykinase (PEPCK):** OAA + GTP → PEP + $\text{CO}_2$ | **1.** Mitochondria<br>**2.** Cytosol (& mito) | **PC** requires ==Biotin (Vit $B_7$)== & is **obligately activated by ==Acetyl-CoA==** (from $\beta$-oxidation).<br>**PEPCK** is induced by **glucagon & cortisol**; repressed by insulin. |
| **PFK-1** *(F6P → F1,6-BP)* | **3. Fructose-1,6-bisphosphatase (FBPase-1):** F1,6-BP + $\text{H}_2\text{O}$ → F6P + $\text{P}_i$ | Cytosol | **Rate-limiting regulatory point**; **activated by citrate & ATP**; **inhibited by ==Fructose-2,6-BP== & AMP**. |
| **Hexokinase / Glucokinase** *(Glc → G6P)* | **4. Glucose-6-phosphatase (G6Pase):** G6P + $\text{H}_2\text{O}$ → Glucose + $\text{P}_i$ | **ER lumen** (liver & kidney only) | Absent in skeletal muscle & adipose tissue → muscle **cannot** release free glucose into blood. Deficiency → **von Gierke disease (GSD Ia)**. |

### Energy Cost of Gluconeogenesis
$$2\text{ Pyruvate} + 4\text{ ATP} + 2\text{ GTP} + 2\text{ NADH} + 2\text{ H}^+ + 4\text{ H}_2\text{O} \longrightarrow \text{Glucose} + 4\text{ ADP} + 2\text{ GDP} + 6\text{ P}_i + 2\text{ NAD}^+$$
- Consumes ==6 high-energy phosphate bonds (4 ATP + 2 GTP)== plus **2 NADH** per molecule of glucose synthesized (supplied by hepatic **fatty acid $\beta$-oxidation**).

### Cori Cycle & Glucose–Alanine (Cahill) Cycle
- **Cori Cycle (Lactic Acid Cycle):** Anaerobic glycolysis in skeletal muscle/RBCs produces **lactate** (net +2 ATP in muscle) → lactate travels via blood to the liver → liver converts lactate back to **glucose** via gluconeogenesis (costs 6 ATP equivalents) → glucose returns to muscle. Net cost to body = **4 ATP equivalents** per cycle; shifts the metabolic burden of lactic acidosis from muscle to liver.
- **Glucose–Alanine Cycle:** In fasting/exercising muscle, pyruvate accepts an amino group via **ALT (alanine aminotransferase)** to form **alanine** → transported to liver → transaminated back to pyruvate (for gluconeogenesis) while the $-\text{NH}_2$ enters the **urea cycle**. Safely transports both **carbon skeletons** and **toxic ammonia** from muscle to liver.

---

## 4. Glycogenolysis

### Definition & Tissue Purpose (Liver vs. Skeletal Muscle)
- **Definition:** The **phosphorolytic breakdown** of stored glycogen to glucose-1-phosphate (and ultimately free glucose in liver, or G6P for glycolysis in muscle). It is **not** a simple reversal of glycogenesis.

| Feature | Liver Glycogenolysis | Skeletal Muscle Glycogenolysis |
| :--- | :--- | :--- |
| **Total Glycogen Reserve** | ~80–100 g (~5–6% of liver wet weight; depleted after **12–18 h** fast) | ~300–400 g (~1–2% of muscle weight; **~75% of total body glycogen**) |
| **End Product** | ==Free Glucose== (exported via GLUT2 to maintain blood glucose between meals) | ==Glucose-6-phosphate== (enters glycolysis directly to produce ATP for contraction) |
| **Glucose-6-Phosphatase** | **Present** | **Absent** (cannot export free glucose to blood) |
| **Hormonal Trigger** | **Glucagon** (primary), **Epinephrine** ($\beta_2$-cAMP & $\alpha_1$-$\text{Ca}^{2+}$) | **Epinephrine** ($\beta_2$-cAMP) & **$\text{Ca}^{2+}$ / AMP** during contraction (**NO glucagon receptors!**) |

### Key Enzymes of Glycogenolysis (4 Steps)
1. **Glycogen Phosphorylase (Rate-Limiting Enzyme):** Cleaves ==$\alpha(1 \to 4)$== glycosidic bonds from non-reducing ends using inorganic phosphate ($\text{P}_i$) — **phosphorolysis**, NOT hydrolysis — yielding **Glucose-1-phosphate** without spending ATP. Requires ==Pyridoxal phosphate (PLP, Vitamin $B_6$)== as a covalently bound coenzyme. Stops **4 glucose residues** away from each $\alpha(1 \to 6)$ branch point (**limit dextrin**).
2. **Debranching Enzyme (Bifunctional — 2 Activities):**
   - **$\alpha(1 \to 4) \to \alpha(1 \to 4)$ Glucan transferase:** Transfers a block of **3 glucose residues** from the branch stub onto an adjacent linear chain.
   - **Amylo-$\alpha(1 \to 6)$-glucosidase:** **Hydrolyzes** the single remaining $\alpha(1 \to 6)$ branch glucose, releasing **1 molecule of free glucose** (~8–10% of glycogen is liberated directly as free glucose).
3. **Phosphoglucomutase:** Reversibly isomerizes **Glucose-1-P ⇌ Glucose-6-P** (via glucose-1,6-bisphosphate intermediate).
4. **Glucose-6-Phosphatase (Liver & Kidney only):** Hydrolyzes **Glucose-6-P → Free Glucose + $\text{P}_i$** in the ER lumen for export into the bloodstream.

### Hormonal & Allosteric Regulation of Glycogenolysis

![[Biochem - Glycogen Metabolism Regulation.webp|420]]
*Coordinated reciprocal regulation of glycogenolysis and glycogenesis via the cAMP–PKA cascade, phosphorylase kinase, protein phosphatase-1 (PP-1), and Inhibitor-1. (Chatterjea's Textbook of Medical Biochemistry, Ch. 23, Fig. 23.7, p. 370)*

- **Glucagon (liver) & Epinephrine (liver + muscle via $\beta$-receptors):** Activate adenylyl cyclase → **↑ cAMP** → activates **PKA** →
  1. Phosphorylates & activates **phosphorylase kinase $b \to a$** → phosphorylates & activates **glycogen phosphorylase $b \to a$** (**glycogenolysis ON**).
  2. Phosphorylates & **inactivates glycogen synthase $a \to b$** (**glycogenesis OFF**).
  3. Phosphorylates & activates **Inhibitor-1** → inhibits **Protein Phosphatase-1 (PP-1)**, preventing premature dephosphorylation.
- **$\text{Ca}^{2+}$-Calmodulin Activation (Muscle contraction & Liver $\alpha_1$-receptors):** The $\delta$-subunit of phosphorylase kinase is **calmodulin**. During muscle contraction, sarcoplasmic reticulum $\text{Ca}^{2+}$ release binds calmodulin and **activates phosphorylase kinase even without cAMP/phosphorylation** (synchronizing ATP release with contraction). In muscle, **AMP** also allosterically activates phosphorylase $b$.
- **Insulin (Fed state):** Activates **phosphodiesterase** (↓ cAMP) and stimulates **Protein Phosphatase-1 (PP-1)** → dephosphorylates & **inactivates** glycogen phosphorylase while **activating** glycogen synthase (**glycogenesis ON, glycogenolysis OFF**).

### High-Yield Link: Classical Glycogen Storage Diseases (GSDs)

| Type | Eponym | Deficient Enzyme | Key Viva Clinical & Lab Hallmarks |
| :---: | :--- | :--- | :--- |
| **I** | ==von Gierke disease== | **Glucose-6-phosphatase** | Severe **fasting hypoglycemia**, hepatomegaly, **lactic acidosis, hyperuricemia (gout), hyperlipidemia**; blood glucose does **NOT** rise with glucagon/epinephrine |
| **II** | **Pompe disease** | Lysosomal **$\alpha$-1,4-glucosidase (acid maltase)** | ==Cardiomegaly==, hypotonia, macroglossia, early heart failure (*"Pompe trashes the Pump"*); **NO hypoglycemia** |
| **III** | **Cori / Forbes disease** | **Debranching enzyme** ($\alpha$-1,6-glucosidase) | Milder von Gierke-like hypoglycemia + hepatomegaly + myopathy; accumulation of ==limit dextrin==; **gluconeogenesis is intact** (normal blood lactate) |
| **IV** | **Andersen disease** | **Branching enzyme** | Abnormal unbranched amylopectin-like glycogen → **cirrhosis & liver failure** in infancy |
| **V** | ==McArdle disease== | **Muscle glycogen phosphorylase** | Exercise-induced **muscle cramps, myoglobinuria**, "second-wind" phenomenon, **flat venous lactate curve** after ischemic exercise; **NO hypoglycemia** (liver enzyme normal) |
| **VI** | **Hers disease** | **Liver glycogen phosphorylase** | Hepatomegaly, mild fasting hypoglycemia (mildest hepatic GSD) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
>
> **Q1. Why is sucrose a non-reducing sugar whereas lactose and maltose are reducing sugars?**
> **A:** Reducing activity requires a free anomeric (aldehyde/ketone) carbon. In sucrose, the glycosidic bond is $\alpha(1 \to 2)\beta$, linking **C1 of glucose directly to C2 of fructose**, so **both anomeric carbons are occupied**. In lactose ($\beta 1 \to 4$) and maltose ($\alpha 1 \to 4$), the second glucose unit still has a free anomeric C1.
>
> **Q2. Name the 3 irreversible, regulated enzymes of glycolysis and identify the rate-limiting step.**
> **A:** (1) **Hexokinase / Glucokinase**, (2) **Phosphofructokinase-1 (PFK-1)** — the **committed and rate-limiting step**, and (3) **Pyruvate kinase**.
>
> **Q3. How many ATP are produced in anaerobic vs. aerobic glycolysis, and why do Harper's and Chatterjea quote different numbers?**
> **A:** Anaerobic glycolysis always yields **2 net ATP** per glucose (or **3 ATP** from glycogen). Under aerobic conditions, **Harper's** uses modern P/O ratios ($2.5/\text{NADH}$, $1.5/\text{FADH}_2$) giving **7 ATP** in aerobic glycolysis and **32 ATP** total (malate-aspartate shuttle; **30 ATP** via glycerol-3-P shuttle). **Chatterjea** uses classic integer ratios ($3/\text{NADH}$, $2/\text{FADH}_2$) giving **8 ATP** in glycolysis and **38 ATP** total (**36 ATP** via G3P shuttle).
>
> **Q4. Why is sodium fluoride added to blood glucose collection tubes?**
> **A:** Fluoride ions ($\text{F}^-$) inhibit ==enolase== (Step 9 of glycolysis) by forming a magnesium–fluorophosphate complex, stopping RBCs from consuming glucose *in vitro* after venipuncture.
>
> **Q5. Why can't even-chain fatty acids be converted into net glucose via gluconeogenesis?**
> **A:** Even-chain fatty acids are oxidized solely to **acetyl-CoA**. Because the **pyruvate dehydrogenase (PDH)** reaction ($\text{Pyruvate} \to \text{Acetyl-CoA}$) is irreversible and both carbons of acetyl-CoA are lost as $2\,\text{CO}_2$ in the TCA cycle, acetyl-CoA cannot yield net oxaloacetate or glucose (though it allosterically activates pyruvate carboxylase).
>
> **Q6. What is the Rapoport–Luebering shunt, and how does it affect RBC ATP yield?**
> **A:** In erythrocytes, **bisphosphoglycerate mutase** diverts 1,3-BPG to **2,3-BPG**, bypassing phosphoglycerate kinase. This sacrifices 2 ATP (giving **0 net ATP** through the shunt) in exchange for 2,3-BPG, which lowers hemoglobin's $\text{O}_2$ affinity to promote tissue oxygen delivery.
>
> **Q7. Why does muscle glycogenolysis NOT raise blood glucose, and what coenzyme does glycogen phosphorylase require?**
> **A:** Skeletal muscle lacks **glucose-6-phosphatase** (and has no glucagon receptors), so G6P remains trapped for muscle glycolysis. Glycogen phosphorylase requires ==pyridoxal phosphate (PLP, Vitamin $B_6$)== as its coenzyme.
>
> **Q8. Which enzyme converts oxaloacetate to PEP in gluconeogenesis, and what high-energy nucleotide does it consume?**
> **A:** **Phosphoenolpyruvate carboxykinase (PEPCK)**, which decarboxylates and phosphorylates oxaloacetate to PEP using **GTP** (total cost of gluconeogenesis = **4 ATP + 2 GTP + 2 NADH** per glucose).
