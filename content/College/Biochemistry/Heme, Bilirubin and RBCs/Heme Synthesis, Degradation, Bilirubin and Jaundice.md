---
title: Heme Synthesis, Degradation, Bilirubin and Jaundice
aliases:
  - Heme Biosynthesis and Porphyrias
  - Bilirubin Metabolism
  - Jaundice and Liver Function Tests
  - Crigler-Najjar Syndrome
date: 2027-01-02
tags:
  - college
  - biochemistry
  - heme
  - bilirubin
  - jaundice
  - porphyria
  - viva
sources:
  - "Study Guide: Important Viva Questions (Biochemistry) — Heme, Bilirubin & RBC Biochemistry"
  - "Harper's Illustrated Biochemistry, Ch. 31 (Porphyrins & Bile Pigments), pp. 282–294"
  - "Chatterjea's Textbook of Medical Biochemistry, Ch. 30 (Porphyrins & Porphyrias), pp. 558–565; Ch. 31 (Haem Catabolism), pp. 566–572; Ch. 37 (Liver Function Tests), pp. 679–686"
  - "First Aid for the USMLE Step 1 (2025)"
connections:
  - "related | Hemoglobin Metabolism and RBC Reduced Glutathione | Heme combines with globin chains and degrades after 120-day RBC lifespan"
  - "related | Intestinal Digestion, Absorption, Malabsorption and ALT | ALT/AST vs ALP/GGT distinguish hepatocellular from obstructive jaundice"
  - "related | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Conjugated bilirubin and bile salts share biliary canalicular excretion"
  - "disease | Acute Intermittent Porphyria | PBG deaminase deficiency causes neurovisceral attacks without photosensitivity"
  - "disease | Porphyria Cutanea Tarda | Uroporphyrinogen decarboxylase defect causes blistering photosensitivity"
  - "disease | Lead Poisoning | Lead inhibits ALA dehydratase and ferrochelatase causing sideroblastic anemia"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Scope:** Heme synthesis (sites, precursors, all 8 enzymes, rate-limiting ALA synthase, lead inhibition, porphyrias), heme degradation & bilirubin conjugation (heme oxygenase, biliverdin reductase, UGT1A1, MRP2, urobilinogen cycle), conjugated vs. unconjugated bilirubin (solubility, Van den Bergh, normal levels), jaundice (3 types, hepatic causes, biochemical differentiation, post-hepatic confirmatory tests), and Crigler-Najjar syndrome (Type I vs. Type II & congenital hyperbilirubinemias).
> **Viva Snapshot:** Heme synthesis starts and ends in **mitochondria** (middle steps in cytosol) from ==succinyl-CoA + glycine== via ==ALA synthase (PLP)==. Heme degrades via ==heme oxygenase== (releasing CO) and ==biliverdin reductase== to unconjugated bilirubin, which hepatocytes conjugate via ==UGT1A1==; complete UGT1A1 absence causes ==Crigler-Najjar Type I== (kernicterus, phenobarbital-unresponsive), whereas biliary obstruction causes direct hyperbilirubinemia with elevated ==ALP/GGT==, positive Fouchet's/Hay's tests, and absent urine urobilinogen.

---

## 1. Heme Biosynthesis

**Heme** is a metalloporphyrin (**$Fe^{2+}$-protoporphyrin IX**) consisting of four pyrrole rings linked by four methyne ($-\text{CH}=$) bridges with a central ferrous iron ($Fe^{2+}$). It serves as the prosthetic group of hemoglobin, myoglobin, cytochromes (ETC & CYP450), catalase, and tryptophan pyrrolase.

- **Major Tissue Sites:** **Bone marrow erythroid precursors (~85%)** and **liver (~15%, for cytochromes)**. Mature RBCs lack mitochondria and cannot synthesize heme.
- **Subcellular Compartmentalization:** ==**Starts (Step 1) and ends (Steps 6–8) in Mitochondria**==; intermediate steps (**Steps 2–5**) occur in the **==Cytosol==**.
- **Precursors:** ==**Succinyl-CoA (from TCA cycle) + Glycine**== (8 molecules of each build 1 heme ring).

### All 8 Steps & Enzymes of Heme Synthesis

```mermaid
flowchart TD
    S1["1. Succinyl-CoA + Glycine (MITO)"] -->|"ALA Synthase (PLP) - RATE-LIMITING"| S2["delta-Aminolevulinic Acid (ALA)"]
    S2 -->|"Exits to CYTOSOL -> ALA Dehydratase (Lead inhibits)"| S3["Porphobilinogen (PBG)"]
    S3 -->|"PBG Deaminase (AIP defect)"| S4["Hydroxymethylbilane (HMB)"]
    S4 -->|"Uroporphyrinogen III Synthase"| S5["Uroporphyrinogen III"]
    S5 -->|"Uroporphyrinogen Decarboxylase (PCT defect)"| S6["Coproporphyrinogen III"]
    S6 -->|"Enters MITO -> Coproporphyrinogen Oxidase"| S7["Protoporphyrinogen IX"]
    S7 -->|"Protoporphyrinogen Oxidase"| S8["Protoporphyrin IX"]
    S8 -->|"Ferrochelatase + Fe2+ (Lead inhibits)"| S9["HEME (Fe2+-Protoporphyrin IX)"]
```

| Step | Site | Enzyme | Substrate $\to$ Product | Key Cofactor / Inhibitor / Clinical Defect |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Mito** | ==**$\delta$-ALA Synthase (ALAS1/ALAS2)**== | Succinyl-CoA + Glycine $\to$ $\delta$-ALA | **==Rate-limiting step==**; requires **PLP (Vitamin $B_6$)**; feedback-inhibited by **heme/hemin**. ALAS2 defect $\to$ **X-linked sideroblastic anemia**. |
| **2** | Cytosol | **ALA Dehydratase** *(PBG synthase)* | $2\,\text{ALA} \to \text{Porphobilinogen (PBG)}$ | Requires $Zn^{2+}$; **inhibited by ==Lead==**. |
| **3** | Cytosol | **PBG Deaminase** *(HMB synthase / Uroporphyrinogen I synthase)* | $4\,\text{PBG} \to \text{Hydroxymethylbilane (HMB)}$ | Defect $\to$ **Acute Intermittent Porphyria (AIP)** *(no photosensitivity!)*. |
| **4** | Cytosol | **Uroporphyrinogen III Synthase** *(cosynthase)* | $\text{HMB} \to \text{Uroporphyrinogen III}$ | Defect $\to$ Congenital erythropoietic porphyria (Gunther disease — severe photosensitivity, red teeth). |
| **5** | Cytosol | **Uroporphyrinogen Decarboxylase** | Uroporphyrinogen III $\to$ Coproporphyrinogen III | Defect $\to$ **Porphyria Cutanea Tarda (PCT)** *(most common porphyria; blistering photosensitivity)*. |
| **6** | **Mito** | **Coproporphyrinogen Oxidase** | Coproporphyrinogen III $\to$ Protoporphyrinogen IX | Defect $\to$ Hereditary coproporphyria. |
| **7** | **Mito** | **Protoporphyrinogen Oxidase** | Protoporphyrinogen IX $\to$ Protoporphyrin IX | Defect $\to$ Variegate porphyria. |
| **8** | **Mito** | **Ferrochelatase** *(Heme synthase)* | Protoporphyrin IX + $Fe^{2+} \to \textbf{Heme}$ | **Inhibited by ==Lead==**; genetic defect $\to$ Erythropoietic protoporphyria. |

![[Biochem - Heme and Porphyrin Biosynthesis.webp|420]]
*Figure 1: Cytosolic condensation of porphobilinogen into uroporphyrinogen III (major physiological series) and decarboxylation to coproporphyrinogen III (Chatterjea's Textbook of Medical Biochemistry, Ch. 30, Fig. 30.2, p. 560).*

### Regulation, Lead Poisoning & Key Porphyrias
- **Regulation of Hepatic ALAS1:** **Heme (and oxidized hemin)** represses *ALAS1* gene transcription, inhibits mitochondrial import of ALAS1, and exerts direct feedback inhibition. **Glucose** also represses ALAS1 (*glucose effect*). **CYP450-inducing drugs** (barbiturates, phenytoin, alcohol, sulfonamides) deplete hepatic heme $\to$ derepress ALAS1 $\to$ precipitate acute porphyria attacks!
- **Lead Poisoning:** Inhibits ==**ALA dehydratase**== and ==**ferrochelatase**== $\to$ elevated blood/urine **ALA** & **erythrocyte protoporphyrin**, **microcytic sideroblastic anemia**, **basophilic stippling** of RBCs, lead lines on gums/epiphyses, encephalopathy, and wrist/foot drop.
- **AIP vs. PCT (Classic Viva Comparison):**
  - **Acute Intermittent Porphyria (AIP):** AD deficiency of **PBG deaminase** $\to$ $\uparrow$ ALA & PBG (colorless precursors, NOT photoreactive $\to$ **==NO photosensitivity==**). Presents with the **5 Ps**: **P**ainful abdomen, **P**ort-wine urine (PBG oxidizes on standing), **P**olyneuropathy, **P**sychological disturbances, **P**recipitated by CYP450 inducers/fasting. Treat with **IV hemin** + **glucose** (represses ALAS1).
  - **Porphyria Cutanea Tarda (PCT):** Deficiency of **uroporphyrinogen decarboxylase** $\to$ $\uparrow$ uroporphyrins (photoreactive!) $\to$ **==blistering cutaneous photosensitivity==**, hyperpigmentation, tea-colored urine; triggered by **alcohol, Hepatitis C, estrogens, iron overload**.

---

## 2. Heme Degradation & Bilirubin Metabolism

Approximately **85%** of bilirubin (~250–300 mg/day; `1 g Hb → 35 mg bilirubin`) derives from senescent RBCs (120-day lifespan) destroyed in **reticuloendothelial system (RES) macrophages** of the **spleen, liver, and bone marrow**; the remaining **15%** derives from ineffective erythropoiesis and turnover of cytochromes/myoglobin.

### Step-by-Step Pathway (RES $\to$ Blood $\to$ Liver $\to$ Gut/Kidney)
1. **Ring Cleavage (RES Macrophages):** ==**Heme oxygenase**== (microsomal, requires $O_2$ + NADPH) oxidatively cleaves the $\alpha$-methyne bridge, releasing ==**carbon monoxide (CO)**== (sole endogenous CO source), **$Fe^{3+}$** (recycled via transferrin/ferritin), and green **Biliverdin**.
2. **Reduction to Bilirubin:** ==**Biliverdin reductase**== (NADPH-dependent) reduces biliverdin to yellow-orange **Unconjugated Bilirubin (UCB)**.
3. **Plasma Transport:** Lipophilic UCB binds tightly and reversibly to **plasma albumin** (high-affinity capacity `~25 mg/dL`; displaced by sulfonamides/salicylates in neonates $\to$ kernicterus risk).
4. **Hepatic Uptake:** UCB dissociates from albumin at the sinusoidal membrane, enters hepatocytes via organic anion transporters, and binds intracellular ==**Ligandin (Y-protein, a GST)**== and Z-protein to prevent reflux into blood.
5. **Conjugation (Smooth ER):** ==**UDP-Glucuronosyltransferase (UGT1A1 / Bilirubin-UGT)**== transfers two glucuronic acid molecules from **UDP-glucuronic acid** (derived from UDP-glucose) to the two propionic acid side chains of bilirubin, yielding water-soluble **==Bilirubin Diglucuronide (Conjugated Bilirubin, CB)==**.
6. **Canalicular Secretion (Rate-Limiting Step of Excretion):** CB is actively pumped across the canalicular membrane into bile against a steep concentration gradient by **MRP2 (Multidrug Resistance-Associated Protein 2 / MOAT)**, an ATP-dependent ABC transporter (mutated in **Dubin-Johnson syndrome**).
7. **Intestinal Reduction & Enterohepatic Fate:**
   - In the terminal ileum and colon, bacterial **$\beta$-glucuronidase** hydrolyzes glucuronides, and anaerobic flora reduce bilirubin to colorless **==Urobilinogen==** (stercobilinogen).
   - **~80%** is oxidized in the colon to **==Stercobilin==**, giving **feces their normal brown color** (normal fecal urobilinogen: `50–250 mg/day`).
   - **~20%** is reabsorbed into portal blood (**enterohepatic urobilinogen cycle**); most is re-excreted by the liver into bile, while a tiny fraction (`0–4 mg/24 h`) bypasses the liver, filters at the kidney, and oxidizes to **==Urobilin==** (giving urine its yellow color).

![[Biochem - Bilirubin Metabolism and Jaundice.webp|420]]
*Figure 2: Overview of heme catabolism, plasma albumin transport, hepatic glucuronidation, intestinal stercobilinogen formation, enterohepatic circulation, and renal urobilinogen excretion (Chatterjea's Textbook of Medical Biochemistry, Ch. 31, Fig. 31.1, p. 567).*

---

## 3. Conjugated vs. Unconjugated Bilirubin

| Property | Unconjugated Bilirubin (Indirect) | Conjugated Bilirubin (Direct) |
| :--- | :--- | :--- |
| **Chemical Form** | Free bilirubin (internal H-bonds) | **Bilirubin diglucuronide** (esterified to 2 glucuronic acids) |
| **Water Solubility** | **Insoluble** (lipophilic) | **Water-soluble** (hydrophilic) |
| **Plasma Transport** | Tightly bound to **albumin** | Mostly free in plasma (small fraction binds covalently as **$\delta$-bilirubin** in prolonged cholestasis) |
| **Van den Bergh Reaction** *(Ehrlich's diazo reagent)* | ==**Indirect-reacting**== (reacts only after adding **methanol** to disrupt H-bonds) | ==**Direct-reacting**== (immediate purple-red color in aqueous solution) |
| **Renal Excretion (Bilirubinuria)** | **Absent** (albumin-bound; cannot cross glomerulus $\to$ *acholuric jaundice*) | **Present** (water-soluble; filters into urine $\to$ dark tea-colored *choluric jaundice*) |
| **Blood-Brain Barrier / Kernicterus** | **Crosses immature BBB** $\to$ neurotoxic (**kernicterus**) | **Cannot cross BBB** (non-neurotoxic) |
| **Normal Serum Reference Range** | ==**0.2–0.7 mg/dL**== | ==**0.0–0.3 mg/dL**== |

- **Normal Total Serum Bilirubin:** ==**0.2–1.0 mg/dL**== (`3.4–17.1 μmol/L`).
- **Latent (Subclinical) Jaundice:** `1.0–2.0 mg/dL` (biochemically elevated, not yet visible clinically).
- **Clinical Jaundice (Icterus):** Appears in sclera (high elastin affinity) and mucous membranes once serum bilirubin exceeds ==**>2.0–2.5 mg/dL**==.

---

## 4. Jaundice: Classification, Hepatic Causes & Post-Hepatic Confirmatory Tests

### Classification & Causes
1. **Pre-Hepatic (Hemolytic) Jaundice:** Excess bilirubin production overwhelms normal hepatic conjugation capacity.
   - *Causes:* Hemolytic anemias (sickle cell disease, G6PD deficiency, hereditary spherocytosis, thalassemia, autoimmune hemolysis, malaria), incompatible blood transfusion, ineffective erythropoiesis (*shunt hyperbilirubinemia*), neonatal physiological jaundice.
2. **Hepatic (Hepatocellular) Jaundice** *(frequent viva question!)*: Impaired hepatocyte uptake, conjugation, and/or intrahepatic canalicular excretion.
   - **Infective:** **Viral hepatitis** (HAV, HBV, HCV, HDV, HEV), leptospirosis, yellow fever.
   - **Toxic / Drug-Induced:** **Alcoholic hepatitis**, **acetaminophen** overdose, isoniazid, rifampicin, halothane, carbon tetrachloride ($CCl_4$), *Amanita phalloides*.
   - **Chronic / Metabolic / Neoplastic:** **Cirrhosis**, autoimmune hepatitis, Wilson disease, hemochromatosis, hepatocellular carcinoma.
   - **Congenital / Hereditary Defects:** Gilbert, Crigler-Najjar (I & II), Dubin-Johnson, and Rotor syndromes.
3. **Post-Hepatic (Obstructive / Extrahepatic Cholestatic) Jaundice:** Mechanical blockage of hepatic or common bile ducts prevents bile from reaching the duodenum; conjugated bilirubin regurgitates into blood.
   - *Causes:* **Gallstones (choledocholithiasis)**, **carcinoma of the head of pancreas** (painless progressive jaundice + palpable gallbladder = Courvoisier's sign), biliary strictures, cholangiocarcinoma, periampullary carcinoma, parasites (*Ascaris*, *Clonorchis*).

### Biochemical Differentiation of the Three Types of Jaundice

| Test / Parameter | Pre-Hepatic (Hemolytic) | Hepatic (Hepatocellular) | Post-Hepatic (Obstructive) |
| :--- | :--- | :--- | :--- |
| **Serum Bilirubin Pattern** | $\uparrow\uparrow$ **Unconjugated (Indirect)** | $\uparrow$ **Both** (Mixed / Biphasic) | $\uparrow\uparrow\uparrow$ **Conjugated (Direct)** |
| **Van den Bergh Reaction** | **Indirect positive** | **Biphasic** (immediate + delayed) | **Immediate direct positive** |
| **Serum ALT & AST** | Normal | ==**Markedly elevated ($\uparrow\uparrow\uparrow$)**== | Normal or mildly elevated |
| **Serum ALP & GGT** | Normal | Mildly to moderately elevated | ==**Markedly elevated ($\uparrow\uparrow\uparrow$, >3× ULN)**== |
| **Urine Bilirubin (Fouchet's Test)** | **Absent** *(acholuric)* | **Present** (+) | ==**Strongly Present (++ / +++)**== *(dark tea/cola urine)* |
| **Urine Bile Salts (Hay's Test)** | **Absent** | Absent or weakly present | ==**Present (+)**== *(pruritus, bradycardia)* |
| **Urine Urobilinogen (Ehrlich's Test)** | ==**Markedly Increased ($\uparrow\uparrow$)**== | Increased (early) / variable | ==**Absent / Trace**== *(complete obstruction)* |
| **Stool Color & Stercobilinogen** | **Dark brown** ($\uparrow\uparrow$ stercobilin) | Normal to slightly pale | ==**Pale, clay-colored (acholic)**==, steatorrhea |
| **Prothrombin Time (PT) + Vit K** | Normal | Prolonged — **poor response** to IV Vit K | Prolonged (Vit K malabsorption) — **corrects rapidly** with parenteral Vit K |

> [!important] Post-Hepatic (Obstructive) Jaundice — Confirmatory Tests (Viva Checklist!)
> When an examiner asks *"How will you confirm post-hepatic / obstructive jaundice?"*, structure your answer cleanly into **Serum, Urine, Stool, Coagulation, and Imaging**:
> 1. **Serum Biochemistry:** Markedly raised ==**Alkaline Phosphatase (ALP >3× ULN)**== confirmed to be hepatobiliary by elevated ==**GGT ($\gamma$-glutamyl transferase)**== and **5'-nucleotidase**, alongside predominantly **Direct (conjugated) hyperbilirubinemia** (immediate direct Van den Bergh positive).
> 2. **Urine Tests (Classic Bedside/Lab Triad):**
>    - **Fouchet's test (or Gmelin's test) POSITIVE** for **urine bilirubin** (oxidizes bilirubin to green biliverdin; dark urine with yellow froth).
>    - **Hay's sulfur powder test POSITIVE** for **urine bile salts** (bile salts lower surface tension so sulfur powder sinks).
>    - **Ehrlich's aldehyde test NEGATIVE (absent urine urobilinogen)** — hallmark of complete biliary obstruction because no bilirubin reaches gut bacteria!
> 3. **Stool Examination:** **Pale, clay-colored (acholic), bulky, foul-smelling stools** (absent stercobilinogen + fat malabsorption/steatorrhea).
> 4. **Vitamin K Response Test:** Prolonged **PT** normalizes rapidly after **parenteral Vitamin K** (proves intact hepatic synthetic capacity).
> 5. **Definitive Imaging:** **Abdominal Ultrasound (USG)** first-line (detects **dilated intrahepatic & common bile ducts** and gallstones) $\to$ **MRCP** (gold-standard non-invasive biliary mapping) or **ERCP** (diagnostic + therapeutic stone extraction/stenting) / **CT abdomen** (for pancreatic head mass).

---

## 5. Crigler-Najjar Syndrome & Congenital Hyperbilirubinemias

### Crigler-Najjar Syndrome (Type I vs. Type II)
- ==**Crigler-Najjar Syndrome Type I:**==
  - **Inheritance & Defect:** Autosomal recessive; **complete absence of hepatic UGT1A1** (bilirubin-UGT) activity.
  - **Clinical Picture:** Severe neonatal **unconjugated hyperbilirubinemia (`>20–45 mg/dL`)** with pale colorless bile. Unconjugated bilirubin crosses the immature blood-brain barrier and deposits in the basal ganglia/brainstem $\to$ ==**Kernicterus**== (bilirubin encephalopathy: lethargy, high-pitched cry, opisthotonos, seizures, cerebral palsy, early death).
  - **Phenobarbital Response:** ==**NO response**== (no functional gene to induce!).
  - **Management:** Intensive blue-light **phototherapy** (photoisomerizes UCB to water-soluble *lumirubin* excreted without conjugation), exchange transfusion/plasmapheresis, and definitive **orthotopic liver transplantation**.
- ==**Crigler-Najjar Syndrome Type II (Arias Syndrome):**==
  - **Inheritance & Defect:** Autosomal recessive (rarely AD); **partial UGT1A1 deficiency** (`<10%` residual activity).
  - **Clinical Picture:** Moderate unconjugated hyperbilirubinemia (usually **`<20 mg/dL`**); kernicterus is rare; patients typically survive into adulthood.
  - **Phenobarbital Response:** ==**RESPONDS well to phenobarbital**== (induces smooth ER proliferation and upregulates residual UGT1A1 synthesis!).

### Master Comparison of Congenital Hyperbilirubinemias

| Syndrome | Inheritance | Molecular Defect | Bilirubin Type | Key Clinical & Diagnostic Features |
| :--- | :--- | :--- | :--- | :--- |
| **Gilbert Syndrome** *(most common, ~5%)* | AR | Promoter mutation $\to$ **$\downarrow$ UGT1A1 (~30% activity)** | Mild **Unconjugated** | Benign! Intermittent mild jaundice triggered by **fasting, stress, or illness**; normal LFTs/biopsy. |
| **Crigler-Najjar Type I** | AR | **Complete absence of UGT1A1** | Severe **Unconjugated** (`>20 mg/dL`) | **Kernicterus**, fatal without **phototherapy / liver transplant**; **no phenobarbital response**. |
| **Crigler-Najjar Type II** | AR | **Partial UGT1A1 deficiency** (`<10%`) | Moderate **Unconjugated** (`<20 mg/dL`) | Benign course; **responds to phenobarbital** induction. |
| **Dubin-Johnson Syndrome** | AR | **MRP2 (MOAT)** canalicular transporter defect | **Conjugated** | Benign; **==grossly black liver==** (epinephrine-derived lysosomal pigment); secondary rise in BSP test; `>80%` urinary coproporphyrin I. |
| **Rotor Syndrome** | AR | **OATP1B1 / OATP1B3** hepatic reuptake/storage defect | **Conjugated** | Benign; milder than Dubin-Johnson; **normal liver histology (NO black pigment)**. |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **What are the precursors, cellular compartments, and rate-limiting enzyme of heme synthesis?**
>    Precursors: **Succinyl-CoA + Glycine**. Compartments: **Starts (Step 1) and ends (Steps 6–8) in mitochondria**; Steps 2–5 occur in the **cytosol**. Rate-limiting enzyme: **$\delta$-ALA synthase** (requires **PLP / Vitamin $B_6$**; feedback-inhibited by heme).
> 2. **Which two enzymes of heme synthesis are inhibited by lead, and what hematologic findings result?**
>    **ALA dehydratase** (cytosol) and **ferrochelatase** (mitochondria). Results in microcytic sideroblastic anemia, **basophilic stippling** of RBCs, and elevated blood/urine ALA and erythrocyte protoporphyrin.
> 3. **Why does Acute Intermittent Porphyria lack photosensitivity whereas Porphyria Cutanea Tarda causes blistering skin lesions?**
>    In **AIP** (PBG deaminase defect), early linear precursors (**ALA & PBG**) accumulate — they lack conjugated tetrapyrrole rings and are non-photoreactive. In **PCT** (uroporphyrinogen decarboxylase defect), cyclic **uroporphyrins** accumulate, absorb UV light, and generate reactive oxygen species that blister skin.
> 4. **Which enzyme initiates heme degradation, and what unique gas is released?**
>    **Heme oxygenase** (in RES macrophages) oxidatively cleaves the $\alpha$-methyne bridge of heme to form biliverdin, releasing $Fe^{3+}$ and **carbon monoxide (CO)** — the only endogenous source of CO in the human body.
> 5. **Why is bilirubin absent in the urine in hemolytic jaundice but strongly present in obstructive jaundice?**
>    In hemolytic jaundice, elevated **unconjugated bilirubin** is lipophilic and tightly bound to **albumin**, so it cannot cross the glomerular filtration barrier (*acholuric*). In obstructive jaundice, water-soluble **conjugated bilirubin** (bilirubin diglucuronide) regurgitates into blood and is freely filtered by the kidney (*choluric*).
> 6. **Give the urine triad and key serum enzymes confirming post-hepatic (obstructive) jaundice.**
>    **Serum:** Markedly elevated **ALP (>3× ULN) & GGT** + direct hyperbilirubinemia. **Urine triad:** **Fouchet's test positive** (bilirubin present), **Hay's sulfur test positive** (bile salts present), and **Ehrlich's test negative** (urobilinogen absent) — plus pale clay-colored stools and dilated bile ducts on ultrasound/MRCP.
> 7. **How do you differentiate Crigler-Najjar Type I from Type II in a viva?**
>    **Type I** has **complete absence of UGT1A1**, serum UCB `>20 mg/dL`, high risk of **kernicterus**, and **NO response to phenobarbital** (requires phototherapy & liver transplant). **Type II** retains partial UGT1A1 activity (`<10%`), has UCB `<20 mg/dL`, rarely causes kernicterus, and **responds to phenobarbital** induction.
