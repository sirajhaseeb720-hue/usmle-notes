---
title: Lipid Classification and Phospholipids
aliases:
  - Classification of Lipids
  - Bloor's Classification of Lipids
  - Phospholipids
  - Glycerophospholipids and Sphingophospholipids
date: 2027-01-02
tags:
  - college
  - biochemistry
  - lipids
  - phospholipids
  - viva
sources:
  - "Study Guide: Important Viva Questions (Biochemistry) — Lipids"
  - "Harper's Illustrated Biochemistry, Ch. 15 (Lipids of Physiologic Significance), pp. 132–140"
  - "Chatterjea's Textbook of Medical Biochemistry, Ch. 4 (Chemistry of Lipids), pp. 63–76"
  - "First Aid for the USMLE Step 1 (2025)"
connections:
  - "related | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Catabolism, transport, and hepatic fate of dietary lipids"
  - "related | Vitamin Classification and Fat-Soluble Vitamins (A, E, K) | Fat-soluble vitamins classified as derived lipids needing micelles"
  - "mechanism | Hormone Receptors, Second Messengers and Steroid Hormone Mechanism | Phosphatidylinositol PIP2 yields IP3 and DAG second messengers"
  - "related | Intestinal Digestion, Absorption, Malabsorption and ALT | Dietary lipids require emulsification and phospholipase A2 digestion"
  - "disease | Niemann-Pick Disease | Lysosomal sphingomyelinase deficiency causes sphingomyelin accumulation"
  - "disease | Neonatal Respiratory Distress Syndrome | Dipalmitoyl lecithin deficiency elevates alveolar surface tension"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Scope:** Complete lipid classification (Bloor's criteria; simple, complex/compound, derived, and miscellaneous lipids with examples) and phospholipid classification, structures, phospholipases, and biomedical/clinical roles (glycerophospholipids and sphingophospholipids).
> **Viva Snapshot:** Lipids are heterogeneous, water-insoluble biomolecules soluble in nonpolar organic solvents that serve as high-density fuel (`9 kcal/g`), structural membrane bilayers, and signaling precursors; among phospholipids, ==dipalmitoyl lecithin== acts as lung surfactant, ==cardiolipin== anchors inner mitochondrial membranes (VDRL antigen), ==PIP2== generates $IP_3$/DAG, and ==sphingomyelin== insulates myelin (accumulates in Niemann-Pick disease).

---

## 1. Definition, Bloor's Criteria & Biomedical Importance

**Lipids** are a heterogeneous group of organic compounds related more by their physical properties than by a single shared chemical structure.

### Bloor's Criteria for Lipids
According to **Bloor** (Chatterjea, Ch. 4), a substance is classified as a lipid if it satisfies four criteria:
1. **Insoluble in water** (hydrophobic / predominantly nonpolar).
2. **Soluble in organic ("fat") solvents** such as ether, chloroform, benzene, and hot alcohol.
3. **Actual or potential ester relationship to fatty acids.**
4. **Capable of utilization by living organisms.**

### Biomedical Importance
- **Concentrated Energy Fuel:** Yields ==9 kcal/g== (physiological) — more than double carbohydrates or proteins (`4 kcal/g`) — and can be stored in adipose tissue in virtually unlimited anhydrous quantities.
- **Structural Membrane Components:** Amphipathic lipids (phospholipids, glycolipids, cholesterol) self-orient into **lipid bilayers**, micelles, liposomes, and emulsions.
- **Thermal & Electrical Insulation:** Subcutaneous fat insulates against heat loss; perirenal fat cushions visceral organs; myelin sheath lipids (sphingomyelin, cerebrosides) provide electrical insulation for rapid saltatory conduction.
- **Essential Nutrients:** Dietary fats supply **essential fatty acids (EFAs)** and enable absorption of **fat-soluble vitamins (A, D, E, K)**.
- **Signaling & Transport:** Precursors of steroid hormones, eicosanoids (prostaglandins, leukotrienes, thromboxanes), second messengers ($IP_3$, DAG), and plasma **lipoproteins**.

---

## 2. Complete Classification of Lipids

Following **Bloor's classification** as presented in *Harper's* (Ch. 15) and *Chatterjea* (Ch. 4), lipids are divided into **four major groups** (Simple, Complex/Compound, Derived, and Miscellaneous):

```mermaid
flowchart TD
    L["Lipids (Bloor's Classification)"] --> S["1. Simple Lipids"]
    L --> C["2. Complex / Compound Lipids"]
    L --> D["3. Precursor & Derived Lipids"]
    L --> M["4. Miscellaneous Lipids"]

    S --> S1["Fats & Oils (Triacylglycerols)"]
    S --> S2["Waxes (FA + High-MW Monohydric Alcohol)"]

    C --> C1["Phospholipids (Glycero- & Sphingo-)"]
    C --> C2["Glycolipids (Cerebrosides, Gangliosides)"]
    C --> C3["Lipoproteins (CM, VLDL, IDL, LDL, HDL)"]
    C --> C4["Sulfolipids & Aminolipids"]

    D --> D1["Fatty Acids (Saturated, Unsaturated, Essential)"]
    D --> D2["Glycerol & Other Alcohols"]
    D --> D3["Steroids & Cholesterol"]
    D --> D4["Ketone Bodies, Eicosanoids & Vitamins A, D, E, K"]

    M --> M1["Squalene, Carotenoids & Terpenes"]
```

### Master Lipid Classification Table

| Major Class | Subclass | Chemical Composition | Key Examples & Biomedical Notes |
| :--- | :--- | :--- | :--- |
| **1. Simple Lipids** *(Esters of fatty acids with alcohols)* | **Fats & Oils (Triacylglycerols / Neutral Fats)** | Esters of **3 fatty acids + glycerol** | **Fats** are solid at room temp (rich in saturated FAs, e.g., butter, lard); **oils** are liquid (rich in unsaturated FAs, e.g., olive, sunflower oil). Main storage fuel. |
| | **Waxes** | Esters of fatty acids with **high-MW monohydric alcohols** (not glycerol) | Beeswax (myricyl palmitate), lanolin (wool fat), spermaceti (cetyl palmitate), earwax (cerumen), sebum; **cholesteryl esters** are sometimes grouped with waxes. |
| **2. Complex / Compound Lipids** *(FA + alcohol + additional prosthetic group)* | **Phospholipids** | FA + alcohol (glycerol or sphingosine) + **phosphoric acid** $\pm$ nitrogenous base | **Glycerophospholipids** (lecithin, cephalin, PS, PI, cardiolipin, plasmalogens) & **Sphingophospholipids** (sphingomyelin). |
| | **Glycolipids (Glycosphingolipids)** | FA + **sphingosine (ceramide)** + **carbohydrate** (no phosphate) | **Cerebrosides** (ceramide + monosaccharide: galactocerebroside in myelin, glucocerebroside accumulates in **Gaucher disease**); **Gangliosides** (ceramide + oligosaccharide + **sialic acid / NANA**; $GM_2$ accumulates in **Tay-Sachs disease**). |
| | **Lipoproteins** | Lipid core (TAG, CE) + amphipathic surface (PL, cholesterol) + **apolipoproteins** | Chylomicrons, VLDL, IDL, LDL, HDL — plasma lipid transport vehicles. |
| | **Other Complex Lipids** | FA + alcohol + **sulfate** or **amino/protein** groups | **Sulfolipids / Sulfatides** (3-sulfogalactosylceramide in myelin — accumulates in **metachromatic leukodystrophy**), **aminolipids**, **lipopolysaccharides**. |
| **3. Precursor & Derived Lipids** *(Hydrolysis products & lipid-soluble derivatives)* | **Fatty Acids** | Aliphatic monocarboxylic acids ($R\text{-COOH}$) | Saturated, MUFA, PUFA, **Essential Fatty Acids** (see below). |
| | **Alcohols** | Glycerol, sphingosine, long-chain alcohols | Backbone of acylglycerols and sphingolipids. |
| | **Steroids & Sterols** | **Cyclopentanoperhydrophenanthrene** (17-C four-ring) nucleus | **Cholesterol** (27C), bile acids, steroid hormones, vitamin D (7-dehydrocholesterol). |
| | **Ketone Bodies** | Water-soluble hepatic FA oxidation fuels | Acetoacetate, $\beta$-hydroxybutyrate, acetone. |
| | **Fat-Soluble Vitamins** | Isoprenoid/lipid-soluble micronutrients | **Vitamins A, D, E, K**. |
| | **Eicosanoids** | 20-carbon PUFA derivatives (from arachidonic acid) | Prostaglandins, prostacyclins, thromboxanes, leukotrienes. |
| **4. Miscellaneous Lipids** | **Hydrocarbons & Terpenoids** | Compounds with lipid solubility lacking typical ester linkages | **Squalene** (30C cholesterol precursor), **carotenoids** ($\beta$-carotene), terpenes, ubiquinone (CoQ), dolichol. |

> [!tip] Neutral Lipids vs. Amphipathic Lipids
> - **Neutral lipids** carry **no net charge** at physiological pH: triacylglycerols, cholesterol, and cholesteryl esters.
> - **Amphipathic lipids** possess both a **hydrophilic (polar)** head and a **hydrophobic (nonpolar)** tail: phospholipids, sphingolipids, bile salts, fatty acids, and (weakly) cholesterol. They form cell membranes, micelles, emulsions, and liposomes.

### Fatty Acids & Essential Fatty Acids (High-Yield Viva Details)

Natural mammalian fatty acids usually contain an **even number of carbons** and **cis** double bonds (which introduce kinks, lowering melting point and increasing membrane fluidity).

| Category | Carbon:Double Bonds | Formula / Series | Representative Examples & Clinical Notes |
| :--- | :--- | :--- | :--- |
| **Saturated FAs** | No double bonds | $C_nH_{2n+1}COOH$ | **Palmitic acid** (C16:0), **Stearic acid** (C18:0), butyric acid (C4:0, milk fat). Solid at room temperature; elevate serum LDL. |
| **Monounsaturated FAs (MUFA)** | 1 double bond | $C_nH_{2n-1}COOH$ | **Oleic acid** (C18:1, $\Delta^9$, $\omega$-9) — most abundant FA in human adipose & olive oil; **Palmitoleic acid** (C16:1). |
| **Polyunsaturated FAs (PUFA)** | $\ge 2$ double bonds | $\omega$-6 & $\omega$-3 families | Lower serum LDL; susceptible to free-radical **lipid peroxidation** (prevented by Vitamin E & glutathione peroxidase). |

> [!important] Essential Fatty Acids (EFAs)
> Humans **lack $\Delta^{12}$- and $\Delta^{15}$-desaturase enzymes** and therefore cannot introduce double bonds beyond C-9 (from the carboxyl end). Consequently, two PUFAs are **strictly essential** in the diet:
> 1. ==**Linoleic acid**== ($18:2;\; \Delta^{9,12}$; **$\omega$-6 series**) — abundant in corn, peanut, cottonseed, and soybean oils. Precursor of **arachidonic acid** ($20:4;\; \Delta^{5,8,11,14}$; $\omega$-6), which becomes *conditionally essential* only if linoleic acid is deficient.
> 2. ==**$\alpha$-Linolenic acid**== ($18:3;\; \Delta^{9,12,15}$; **$\omega$-3 series**) — abundant in flaxseed/linseed, soybean, and fish oils. Precursor of **EPA** ($20:5$) and **DHA** ($22:6$, vital for retinal and fetal brain development).
>
> **EFA Deficiency:** Scaly dermatitis (**phrynoderma / toad skin**), alopecia, poor wound healing, fatty liver, and impaired infant growth/visual development.

---

## 3. Phospholipids: Classification, Structure & Functions

**Phospholipids** are complex amphipathic lipids containing a **fatty acid**, an **alcohol**, a **phosphoric acid residue**, and usually a **nitrogenous base** or polyhydric alcohol. They are divided into **two main classes** based on the alcohol backbone:
1. **Glycerophospholipids (Phosphoglycerides):** Alcohol = **Glycerol** (parent compound = **phosphatidic acid** = glycerol-3-phosphate esterified to 2 fatty acids; usually saturated at C-1 and unsaturated at C-2).
2. **Sphingophospholipids:** Alcohol = **Sphingosine** (18-carbon unsaturated amino alcohol; **no glycerol**).

### A. Glycerophospholipids (Phosphoglycerides)

#### 1. Phosphatidylcholine (Lecithin)
- **Structure:** Phosphatidic acid + **Choline** (trimethyl-ethanolamine). Most abundant phospholipid in mammalian cell membranes and plasma lipoproteins.
- **Key Biomedical Roles:**
  - ==**Lung Surfactant (Dipalmitoyl Lecithin / DPPC):**== Contains two **palmitic acid (C16:0)** chains at C-1 and C-2. Secreted by **Type II alveolar pneumocytes** starting around week 24–28 (mature by week 34–36). Forms a surface monolayer that **lowers alveolar surface tension**, preventing alveolar collapse (**atelectasis**) during expiration.
    - **Clinical Correlate — Neonatal Respiratory Distress Syndrome (NRDS / Hyaline Membrane Disease):** Occurs in premature infants (and infants of diabetic mothers) due to surfactant deficiency. Assessed prenatally via amniotic fluid ==**Lecithin:Sphingomyelin (L:S) ratio**== — lung maturity is indicated by **L:S $\ge 2:1$** (risk is high when $<1.5$).
  - **Lipotropic Factor:** Choline prevents hepatic triacylglycerol accumulation (**fatty liver**) by supporting VLDL phospholipid assembly.
  - **Cholesterol Esterification (LCAT):** Serves as the fatty acyl donor for **lecithin:cholesterol acyltransferase (LCAT)** on HDL (`Lecithin + Cholesterol → Lysolecithin + Cholesteryl ester`).
  - **Neurotransmission:** Supplies choline for **acetylcholine (ACh)** synthesis.
  - **Bile Solubilization:** Together with bile salts, keeps cholesterol soluble in bile (prevents cholesterol gallstones).

#### 2. Phosphatidylethanolamine (Cephalin)
- **Structure:** Phosphatidic acid + **Ethanolamine**.
- **Roles:** Abundant in the **inner leaflet** of plasma membranes, brain, and nervous tissue; participates in **blood coagulation** (component of platelet thromboplastin / factor 3) and membrane fusion; precursor of lecithin via sequential methylation (using SAM).

#### 3. Phosphatidylserine (PS)
- **Structure:** Phosphatidic acid + amino acid **Serine** (carries a net negative charge).
- **Roles:**
  - ==**Apoptosis Marker ("Eat-Me" Signal):**== Normally confined strictly to the **cytosolic (inner) leaflet** of the plasma membrane by flippases. During apoptosis, scramblases flip PS to the **outer leaflet**, signaling macrophages to phagocytose the dying cell (detected experimentally by Annexin V staining).
  - **Blood Coagulation:** Exposed negatively charged PS on activated platelets binds $Ca^{2+}$ bridges to anchor vitamin K–dependent clotting factors (II, VII, IX, X) for thrombin generation.

#### 4. Phosphatidylinositol (PI / Lipositol)
- **Structure:** Phosphatidic acid + cyclic hexahydric alcohol **myo-inositol**.
- **Roles:**
  - ==**Intracellular Second Messenger Signaling ($G_q$ Pathway):**== Phosphorylated in the plasma membrane to **phosphatidylinositol 4,5-bisphosphate ($PIP_2$)**. Upon hormone binding to $G_q$-coupled GPCRs, **Phospholipase C** hydrolyzes $PIP_2$ into:
    - **Inositol 1,4,5-trisphosphate ($IP_3$):** Diffuses to the ER and opens $Ca^{2+}$ channels, raising cytosolic $Ca^{2+}$.
    - **Diacylglycerol (DAG):** Remains in the membrane and activates **Protein Kinase C (PKC)**.
  - **GPI Anchors:** Anchors extracellular membrane proteins (e.g., alkaline phosphatase, decay-accelerating factor CD55/CD59) to the outer leaflet; defective synthesis causes **paroxysmal nocturnal hemoglobinuria (PNH)**.

#### 5. Cardiolipin (Diphosphatidylglycerol)
- **Structure:** Two molecules of phosphatidic acid joined by a central glycerol molecule (**diphosphatidylglycerol**; contains 4 fatty acyl chains and 2 phosphate groups).
- **Roles & Clinical Correlates:**
  - ==**Inner Mitochondrial Membrane:**== Found **exclusively** in the inner mitochondrial membrane (and bacterial membranes); essential for electron transport chain (ETC) complex integrity and ATP synthase efficiency. Defective cardiolipin remodeling causes **Barth syndrome** (X-linked cardioskeletal myopathy).
  - ==**Only Antigenic Phospholipid:**== Used as the antigen in **VDRL and RPR screening tests for syphilis** (reaginic anti-cardiolipin antibodies) and targeted by **antiphospholipid antibodies** in SLE / Antiphospholipid Syndrome (APS).

#### 6. Plasmalogens (Ether Phospholipids)
- **Structure:** Resemble phosphatidylethanolamine (or phosphatidylcholine), except C-1 of glycerol carries an **$\alpha,\beta$-unsaturated alkyl ether (vinyl ether) linkage** instead of an ester bond. Synthesized initially in **peroxisomes**.
- **Roles:** Constitute ==~10% of brain and cardiac/skeletal muscle phospholipids== (myelin and sarcolemma); protect membranes against oxidative stress.
- **Platelet-Activating Factor (PAF):** A specialized ether phospholipid (`1-alkyl-2-acetyl-sn-glycero-3-phosphocholine`) that potently induces platelet aggregation, neutrophil degranulation, bronchoconstriction, and anaphylactic shock. Peroxisomal biogenesis defects (**Zellweger syndrome**) cause severe plasmalogen deficiency.

#### 7. Lysophospholipids (e.g., Lysolecithin)
- **Structure:** Glycerophospholipids lacking one fatty acyl chain (typically C-2 removed by **phospholipase $A_2$** or **LCAT**).
- **Clinical Note:** Acts as a potent detergent; cobra/viper snake venoms contain **phospholipase $A_2$**, which converts membrane lecithin to **lysolecithin**, causing rapid **hemolysis** of RBCs.

### Phospholipases & Cleavage Sites
Phospholipids are hydrolyzed by specific **phospholipases ($A_1, A_2, B, C, D$)** targeting distinct ester bonds:
- **Phospholipase $A_1$:** Cleaves fatty acid at C-1.
- **Phospholipase $A_2$:** Cleaves unsaturated fatty acid (**arachidonic acid**) at C-2 → initiates **eicosanoid synthesis** (inhibited by **corticosteroids** via annexin-1/lipocortin); also secreted in pancreatic juice and snake venoms.
- **Phospholipase B (Lysophospholipase):** Removes remaining fatty acid from lysophospholipids.
- **Phospholipase C:** Cleaves glycerol–phosphate bond ($PIP_2 \to IP_3 + \text{DAG}$); also $\alpha$-toxin of *Clostridium perfringens* (lecithinase → myonecrosis/gas gangrene).
- **Phospholipase D:** Cleaves phosphate–headgroup bond (yields phosphatidic acid + free base).

![[Biochem - Phospholipase Sites of Action.webp|420]]
*Figure 1: Sites of cleavage of phosphatidylcholine (lecithin) by phospholipases $A_1$, $A_2$, B, C, and D (Chatterjea's Textbook of Medical Biochemistry, Ch. 4, Fig. 4.12, p. 74).*

---

### B. Sphingophospholipids

#### Sphingomyelin
- **Structure:** Contains **no glycerol**. Built on **sphingosine** (18-carbon unsaturated amino alcohol):
  $$\text{Sphingosine} + \text{Fatty acid (amide bond at C-2)} = \textbf{Ceramide}$$
  $$\text{Ceramide} + \textbf{Phosphocholine} = \textbf{Sphingomyelin}$$
- **Biomedical Role:** Major structural lipid of the **myelin sheath** surrounding central and peripheral axons (provides electrical insulation) and outer leaflet of plasma membranes (lipid rafts).
- **Degradation & Clinical Correlate — Niemann-Pick Disease:**
  - Lysosomal **==sphingomyelinase==** hydrolyzes sphingomyelin into ceramide + phosphocholine.
  - **Autosomal recessive** deficiency of sphingomyelinase causes massive sphingomyelin buildup in macrophages and neurons: **hepatosplenomegaly**, progressive **neurodegeneration**, **cherry-red spot** on the macula, and lipid-laden **foam cells** in bone marrow/spleen.

![[Biochem - Sphingomyelin Structure.webp|420]]
*Figure 2: Chemical structure of sphingomyelin showing the ceramide core (sphingosine + fatty acid) esterified to phosphocholine (Chatterjea's Textbook of Medical Biochemistry, Ch. 4, Fig. 4.17, p. 75).*

---

### Master Phospholipid Comparison Table

| Phospholipid | Backbone | Polar Headgroup | Major Site | Key Biomedical Function | High-Yield Clinical Correlate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Phosphatidylcholine (Lecithin)** | Glycerol | Choline | Plasma membranes, alveoli, bile | **Lung surfactant (DPPC)**, lipotropic factor, LCAT donor, ACh precursor | **Neonatal RDS** (L:S ratio $<2:1$); fatty liver in choline deficiency |
| **Phosphatidylethanolamine (Cephalin)** | Glycerol | Ethanolamine | Inner membrane leaflet, brain | Membrane structure, blood clotting (platelet factor 3) | Coagulation & membrane fusion |
| **Phosphatidylserine (PS)** | Glycerol | Serine | Inner membrane leaflet (normally) | **Apoptosis "eat-me" signal** when flipped out; clotting factor assembly | Externalized in apoptosis (Annexin V+); procoagulant platelet surface |
| **Phosphatidylinositol (PI / $PIP_2$)** | Glycerol | Myo-inositol | Inner membrane leaflet | **$IP_3$ / DAG second messenger** precursor; GPI protein anchors | $G_q$ hormone signaling; PNH (defective GPI anchor) |
| **Cardiolipin** | 2 Glycerols + central glycerol | Diphosphatidylglycerol | **Inner mitochondrial membrane** | Stabilizes ETC complexes & oxidative phosphorylation | **VDRL/RPR syphilis antigen**; antiphospholipid syndrome; Barth syndrome |
| **Plasmalogens** | Glycerol (C-1 **ether** bond) | Ethanolamine / Choline | Brain (~10% PL), heart, myelin | Antioxidant membrane protection; **PAF** mediates inflammation/clotting | **Zellweger syndrome** (peroxisomal defect → $\downarrow$ plasmalogens) |
| **Sphingomyelin** | **Sphingosine** | Phosphocholine | **Myelin sheath**, outer plasma membrane | Axonal electrical insulation; cell signaling/lipid rafts | **Niemann-Pick disease** (sphingomyelinase deficiency → foam cells, cherry-red spot) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **What are Bloor's four criteria to classify a compound as a lipid?**
>    Water-insolubility, solubility in organic/fat solvents (ether, chloroform, benzene), actual or potential ester relationship to fatty acids, and ability to be utilized by living organisms.
> 2. **Name the two strictly essential fatty acids and explain *why* humans cannot synthesize them.**
>    **Linoleic acid** (18:2, $\omega$-6) and **$\alpha$-linolenic acid** (18:3, $\omega$-3). Humans lack $\Delta^{12}$- and $\Delta^{15}$-desaturase enzymes, so we cannot introduce double bonds beyond carbon 9 from the carboxyl end.
> 3. **Which specific phospholipid is the major component of pulmonary surfactant, and how is fetal lung maturity assessed?**
>    **Dipalmitoyl phosphatidylcholine (dipalmitoyl lecithin / DPPC)** secreted by Type II pneumocytes lowers alveolar surface tension. Fetal lung maturity is assessed by the amniotic fluid **Lecithin:Sphingomyelin (L:S) ratio** ($\ge 2:1$ indicates maturity; $<1.5$ predicts neonatal RDS).
> 4. **Which phospholipid is unique to the inner mitochondrial membrane, and what is its diagnostic significance?**
>    **Cardiolipin (diphosphatidylglycerol)**. It is the **only antigenic phospholipid** and serves as the antigen in the **VDRL/RPR screening tests for syphilis** (and in antiphospholipid syndrome).
> 5. **How does sphingomyelin differ structurally from glycerophospholipids, and which enzyme deficiency causes its storage disease?**
>    Sphingomyelin contains **sphingosine** instead of glycerol (sphingosine + fatty acid = **ceramide**; ceramide + phosphocholine = sphingomyelin). Lysosomal **sphingomyelinase** deficiency causes **Niemann-Pick disease** (hepatosplenomegaly, neurodegeneration, cherry-red macular spot, foam cells).
> 6. **What is the role of phosphatidylinositol and phosphatidylserine in cell biology?**
>    **Phosphatidylinositol ($PIP_2$)** is cleaved by phospholipase C into **$IP_3$** (releases ER $Ca^{2+}$) and **DAG** (activates PKC). **Phosphatidylserine** flips from the inner to the outer plasma membrane leaflet during **apoptosis** as a macrophage "eat-me" signal and provides a negatively charged procoagulant surface on platelets.
> 7. **Why does cobra or viper snake venom cause severe intravascular hemolysis?**
>    Snake venom contains **phospholipase $A_2$**, which hydrolyzes the C-2 fatty acid of RBC membrane lecithin to form **lysolecithin**, a potent detergent that lyses erythrocyte membranes.
