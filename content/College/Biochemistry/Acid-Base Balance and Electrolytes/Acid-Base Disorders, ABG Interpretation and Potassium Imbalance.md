---
title: Acid-Base Disorders, ABG Interpretation and Potassium Imbalance
aliases:
  - Metabolic Acidosis and Anion Gap
  - Ketoacidosis and Winter Formula
  - Metabolic Alkalosis
  - Respiratory Acidosis and Alkalosis
  - ABG Lab Report Interpretation
  - Hyperkalemia and Hypokalemia ECG
date: 2027-01-02
tags:
  - college
  - biochemistry
  - biochemistry/acid-base
  - biochemistry/electrolytes
  - viva
sources:
  - Important Viva Questions — Sorted (2nd Year MBBS — Biochemistry: Acid-Base Balance & Electrolytes)
  - Chatterjea Medical Biochemistry (Ch. 34, pp. 629–631; Ch. 41, pp. 734–741)
  - Guyton and Hall Textbook of Medical Physiology (Ch. 30, pp. 370–376; Ch. 31, pp. 402–406)
  - First Aid for the USMLE Step 1 2025 (Renal Acid-Base & Electrolyte Disturbances, pp. 630–632)
connections:
  - "prerequisite | Acid-Base Homeostasis, Buffer Systems and Renal Regulation | Buffer systems, Henderson-Hasselbalch ratio, and renal acid handling govern all four disorders"
  - "disease | Blood Glucose Regulation, HbA1c and Diabetes Mellitus | Insulin deficiency precipitates high anion gap diabetic ketoacidosis with hyperkalemia"
  - "mechanism | Adrenal Hormones, Adrenogenital Syndrome and RAAS | Aldosterone excess causes hypokalemic metabolic alkalosis while deficiency causes hyperkalemic NAGMA"
  - "related | Salivary, Gastric and Pancreatic Secretions (Digestion & Peptic Ulcer) | Prolonged vomiting loses gastric HCl producing saline-responsive metabolic alkalosis"
  - "mechanism | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Uncontrolled hepatic beta-oxidation generates excess acetoacetate and beta-hydroxybutyrate in DKA"
  - "diagnosis | Arterial Blood Gas Analysis | Structured pH, PCO2, HCO3-, Winter's formula, and anion gap interpretation diagnoses simple and mixed disorders"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers all four primary acid-base disorders — **metabolic acidosis** (**anion gap**, HAGMA vs. NAGMA causes, **ketoacidosis**, **Winter's formula**, diagnostic tests), **metabolic alkalosis** (saline-responsive vs. saline-resistant), **respiratory acidosis**, and **respiratory alkalosis** (including **hysteria/hyperventilation** & tetany) — followed by a **5-step ABG interpretation algorithm with 6 worked viva lab reports**, and **potassium homeostasis, hyperkalemia, and hypokalemia** (causes, transcellular shifts, **ECG changes**, and emergency management).
> **Viva Core:** Check **pH** first, then **ROME** (*Respiratory Opposite, Metabolic Equal*); always compute **==Anion Gap $= Na^+ - (Cl^- + HCO_3^-)$==** (normal **8–12 mEq/L**) in metabolic acidosis and **==Winter's formula==** ($P\text{CO}_2 = 1.5[HCO_3^-] + 8 \pm 2$); remember **acidosis $\to$ hyperkalemia** (**==tall peaked T waves==** $\to$ wide QRS $\to$ sine wave; stabilize heart first with **IV calcium gluconate**) and **alkalosis $\to$ hypokalemia** (**==flattened T waves + prominent U waves==**).

---

## 1. Master Overview of Primary Acid-Base Disorders

![[Biochem - Acid-Base Disorders Algorithm.webp|500]]
*Complete diagnostic algorithm for acid-base disorders showing arterial pH triage, anion gap subclassification (GOLDMARK vs. SHARDS), urine $Cl^-$ workup of metabolic alkalosis, and the Davenport $[HCO_3^-]$-vs.-pH nomogram (First Aid 2025, p. 610).*

| Disorder | Arterial pH | Primary Defect | Compensatory Response | Expected Compensation Rule (High-Yield!) |
| :--- | :--- | :--- | :--- | :--- |
| **Metabolic Acidosis** | **$\downarrow$ (< 7.35)** | **$\downarrow [HCO_3^-]$** (< 22 mEq/L) | **$\downarrow P\text{CO}_2$** *(hyperventilation — Kussmaul)* | **==Winter's Formula==:**<br/>$\text{Expected } P\text{CO}_2 = 1.5 \times [HCO_3^-] + 8 \pm 2$ |
| **Metabolic Alkalosis** | **$\uparrow$ (> 7.45)** | **$\uparrow [HCO_3^-]$** (> 26 mEq/L) | **$\uparrow P\text{CO}_2$** *(hypoventilation)* | $\Delta P\text{CO}_2 \approx +0.7 \times \Delta [HCO_3^-]$ *(or $P\text{CO}_2 \approx 0.7[HCO_3^-] + 20 \pm 5$)* |
| **Respiratory Acidosis** | **$\downarrow$ (< 7.35)** | **$\uparrow P\text{CO}_2$** (> 45 mmHg) | **$\uparrow [HCO_3^-]$** *(renal $H^+$ excretion)* | **Acute:** $\uparrow [HCO_3^-]$ by **1 mEq/L** per 10 mmHg $\uparrow P\text{CO}_2$<br/>**Chronic (> 3–5 d):** $\uparrow [HCO_3^-]$ by **3.5–4 mEq/L** per 10 mmHg $\uparrow P\text{CO}_2$ |
| **Respiratory Alkalosis** | **$\uparrow$ (> 7.45)** | **$\downarrow P\text{CO}_2$** (< 35 mmHg) | **$\downarrow [HCO_3^-]$** *(renal $HCO_3^-$ excretion)* | **Acute:** $\downarrow [HCO_3^-]$ by **2 mEq/L** per 10 mmHg $\downarrow P\text{CO}_2$<br/>**Chronic:** $\downarrow [HCO_3^-]$ by **4–5 mEq/L** per 10 mmHg $\downarrow P\text{CO}_2$ |

---

## 2. Metabolic Acidosis, Anion Gap & Ketoacidosis

- **Definition:** Primary reduction in plasma **$[HCO_3^-] < 22\text{ mEq/L}$** causing **$\text{pH} < 7.35$** (due to either **addition of fixed non-volatile acid** consuming $HCO_3^-$ OR **direct loss of $HCO_3^-$** from GIT/kidneys).
- **Primary Compensation:** Acidemia stimulates peripheral & central chemoreceptors $\to$ rapid, deep **==Kussmaul respiration==** blowing off $CO_2$ ($\downarrow P\text{CO}_2$) to restore the 20:1 ratio. *(Secondary renal compensation: $\uparrow$ titratable acid & $\uparrow\uparrow$ $NH_4^+$ excretion if kidneys are healthy).*

### Serum Anion Gap (AG) & Clinical Significance

$$\text{Anion Gap (AG)} = [\text{Na}^+] - ([\text{Cl}^-] + [\text{HCO}_3^-])$$

- **Normal Range:** **==8–12 mEq/L==** *(if $[K^+]$ is included as in Chatterjea: $([Na^+] + [K^+]) - ([Cl^-] + [HCO_3^-]) = 10\text{–}17\text{ mEq/L}$)*.
- **What Causes the Normal Gap?** Electroneutrality demands total cations = total anions. Unmeasured anions (**==albumin==** [majority!], $PO_4^{3-}$, $SO_4^{2-}$, organic acids) exceed unmeasured cations ($Ca^{2+}$, $Mg^{2+}$, $K^+$) by ~10–12 mEq/L.
- **Albumin Correction (Viva Gold!):** Because **albumin** is the chief unmeasured anion, hypoalbuminemia falsely lowers the AG!
  $$\text{Corrected AG} = \text{Measured AG} + 2.5 \times (4.0 - \text{Serum Albumin in g/dL})$$
- **Clinical Significance of Anion Gap:**
  1. **Differentiates the mechanism of metabolic acidosis:**
     - **High Anion Gap (HAGMA, AG > 12):** An unmeasured **organic/inorganic acid ($H^+A^-$)** is added $\to H^+$ consumes $HCO_3^-$ while its unmeasured conjugate anion **$A^-$** (lactate, $\beta$-hydroxybutyrate, sulfate, formate) accumulates $\to$ **AG rises** while $[Cl^-]$ stays normal.
     - **Normal Anion Gap (NAGMA / Hyperchloremic, AG 8–12):** Direct **loss of $HCO_3^-$** (GI or renal) is compensated electrochemically by **renal $Cl^-$ retention** $\to$ $\downarrow [HCO_3^-]$ is matched 1:1 by $\uparrow [Cl^-]$ $\to$ **AG stays normal**.
  2. **Detects hidden mixed disorders:** Using the **Delta–Delta ratio** ($\Delta\text{AG} / \Delta\text{HCO}_3^-$): $< 1$ = concurrent NAGMA; $1\text{–}2$ = pure HAGMA; $> 2$ = concurrent metabolic alkalosis (or chronic respiratory acidosis).
  3. **Laboratory quality control:** A spuriously low or negative AG flags lab error, severe hypoalbuminemia, or cationic paraproteinemia (IgG multiple myeloma).

### Causes of Metabolic Acidosis (HAGMA vs. NAGMA)

| High Anion Gap (**HAGMA** — AG > 12 mEq/L)<br/>*Mnemonics: **MUDPILES** / **GOLDMARK*** | Normal Anion Gap (**NAGMA / Hyperchloremic** — AG 8–12 mEq/L)<br/>*Mnemonics: **HARDUP** / **SHARDS*** |
| :--- | :--- |
| - **M**ethanol *(formic acid — blindness)*<br/>- **U**remia / Renal failure *(retention of $SO_4^{2-}$, $PO_4^{3-}$, organic acids)*<br/>- **==D**iabetic, Alcoholic, or Starvation **Ketoacidosis==** *(acetoacetate, $\beta$-hydroxybutyrate)*<br/>- **P**ropylene glycol *(or **O**xoproline / pyroglutamic acid from chronic acetaminophen)*<br/>- **I**soniazid / **I**ron toxicity<br/>- **==L**actic acidosis== *(Type A: shock, hypoxia, sepsis, severe exercise; Type B: metformin, cyanide, liver failure)*<br/>- **E**thylene glycol *(oxalic acid — calcium oxalate kidney crystals)*<br/>- **S**alicylates / **A**spirin *(late phase — causes mixed HAGMA + respiratory alkalosis!)* | - **H**yperalimentation *(TPN with cationic AAs)* / excess normal **S**aline infusion<br/>- **A**cetazolamide *(CA inhibitor $\to$ urinary $HCO_3^-$ wasting)*<br/>- **==R**enal Tubular Acidosis (RTA)==:<br/>  • **Type 1 (Distal):** Defect in $\alpha$-intercalated $H^+$ secretion (urine pH > 5.5, $\downarrow K^+$, kidney stones)<br/>  • **Type 2 (Proximal):** Defect in PCT $HCO_3^-$ reabsorption (urine pH < 5.5 once depleted, $\downarrow K^+$, Fanconi syndrome)<br/>  • **Type 4 (Hyperkalemic):** Hypoaldosteronism / Addison's (urine pH < 5.5, **$\uparrow K^+$**)<br/>- **==D**iarrhea== *(massive loss of $HCO_3^-$-rich intestinal/pancreatic fluid)*<br/>- **U**reterosigmoidostomy *(colonic $Cl^-/HCO_3^-$ exchange)*<br/>- **P**ancreatic / biliary / small-bowel **fistula** |

### Diabetic Ketoacidosis (DKA) — Biochemical Mechanism
1. **Hormonal Trigger:** Absolute **$\downarrow$ Insulin** + **$\uparrow$ Glucagon / Cortisol / Catecholamines** (stress, infection, missed insulin in Type 1 DM).
2. **Unrestrained Lipolysis & Hepatic $\beta$-Oxidation:** Hormone-sensitive lipase floods the liver with free fatty acids $\to$ massive mitochondrial $\beta$-oxidation produces excess **Acetyl-CoA** exceeding TCA cycle capacity.
3. **Ketogenesis:** Hepatic HMG-CoA synthase converts excess Acetyl-CoA into strong organic **ketone bodies** (**==acetoacetic acid==** and **==$\beta$-hydroxybutyric acid==**, $pK_a \approx 3.6\text{–}4.7$; plus spontaneous decarboxylation to **acetone** $\to$ **fruity breath odor**).
4. **Acid-Base & Electrolyte Cascade:** Ketone bodies dissociate completely at blood pH $\to$ deplete $HCO_3^-$ (**==HAGMA==**) $\to$ **Kussmaul breathing** + **hyperkalemia** (extracellular $K^+$ shift despite *total-body $K^+$ depletion* from osmotic diuresis!) + hyperglycemia & dehydration.

### Diagnostic Workup of Metabolic Acidosis
- **ABG** (pH, $P\text{CO}_2$, $HCO_3^-$) + **Winter's formula** (to check respiratory compensation).
- **Serum electrolytes & Albumin** $\to$ calculate **corrected Anion Gap** and **Delta–Delta ratio**.
- **For HAGMA:** Serum **lactate**, blood glucose & serum/urine **ketones** (note: nitroprusside test detects acetoacetate/acetone, *not* $\beta$-hydroxybutyrate!), BUN/creatinine, **serum osmolar gap** ($> 10\text{ mOsm/kg}$ suggests toxic alcohols: methanol/ethylene glycol), salicylate level.
- **For NAGMA:** **Urine Anion Gap** ($U_{Na^+} + U_{K^+} - U_{Cl^-}$): **negative** in GI loss (diarrhea — intact kidneys excrete abundant $NH_4Cl$!) vs. **positive** in **RTA** (impaired renal $NH_4^+$ excretion).

---

## 3. Metabolic Alkalosis

- **Definition:** Primary elevation in plasma **$[HCO_3^-] > 26\text{ mEq/L}$** causing **$\text{pH} > 7.45$**, compensated by **alveolar hypoventilation** ($\uparrow P\text{CO}_2$, limited clinically by hypoxia to $P\text{CO}_2 \lesssim 55\text{ mmHg}$).
- **Two Phases Required:** (1) **Generation** ($H^+$ loss or $HCO_3^-$ gain) AND (2) **Maintenance** (healthy kidneys would rapidly excrete excess $HCO_3^-$, so alkalosis persists *only* if volume/$Cl^-$ depletion, hypokalemia, or aldosterone excess prevents renal $HCO_3^-$ excretion!).

### Classification by Urine Chloride ($U_{Cl^-}$)

| Category | Urine $[Cl^-]$ | Classic Causes | Pathophysiological Maintenance & Treatment |
| :--- | :--- | :--- | :--- |
| **1. Saline / Chloride-Responsive** *(Volume-Depleted)* | **==$< 20\text{ mEq/L}$==** *(kidneys avidly conserve $Cl^-$)* | - **==Prolonged vomiting / pyloric stenosis / NG suction==** *(loss of gastric HCl)*<br/>- **Loop & thiazide diuretics** *(contraction alkalosis)*<br/>- Post-hypercapnic state, villous adenoma | Volume depletion $\to$ RAAS activation ($\uparrow$ aldosterone + $\uparrow$ PCT $Na^+/HCO_3^-$ reabsorption) + **low luminal $Cl^-$ disables $\beta$-intercalated cell pendrin $HCO_3^-$ secretion**.<br/>**Treatment:** **IV 0.9% Normal Saline (NaCl) + KCl** restores volume and $Cl^-$! |
| **2. Saline / Chloride-Resistant** *(Volume-Expanded / Mineralocorticoid Excess)* | **==$> 20\text{ mEq/L}$==** | - **Primary hyperaldosteronism (Conn's syndrome)**<br/>- **Cushing's syndrome**, **Licorice** excess *(inhibits 11$\beta$-HSD2)*<br/>- **Bartter & Gitelman syndromes**<br/>- **Severe hypokalemia** *(alone)* | Excess aldosterone drives **$\alpha$-intercalated cell $H^+$ secretion** & principal cell $K^+$ wasting; **hypokalemia** shifts $H^+$ into cells and stimulates PCT ammoniagenesis/acid excretion (**==paradoxical aciduria==**).<br/>**Treatment:** Correct underlying cause + **$K^+$ repletion** + aldosterone antagonist (**spironolactone**). |

---

## 4. Respiratory Acidosis & Respiratory Alkalosis

### A. Respiratory Acidosis (Primary Hypercapnia — $P\text{CO}_2 > 45\text{ mmHg}$)
- **Mechanism:** **Alveolar hypoventilation** retains $CO_2 \to \uparrow H_2CO_3 \to \downarrow \text{pH}$.
- **Major Causes:**
  1. **CNS Respiratory Center Depression:** **Opioids (morphine)**, barbiturates, benzodiazepines, excessive general anesthesia, brainstem stroke/trauma.
  2. **Airway Obstruction & Parenchymal Lung Disease:** **==COPD (chronic bronchitis/emphysema)==**, severe acute asthma, ARDS, severe pneumonia, pulmonary edema, foreign body/laryngospasm.
  3. **Neuromuscular & Chest Wall Failure:** **Myasthenia gravis**, **Guillain–Barré syndrome**, poliomyelitis, ALS, botulism, severe kyphoscoliosis, flail chest, tension pneumothorax.
- **Compensation:** Kidneys take **3–5 days** to reach full compensation (raising $[HCO_3^-]$ by **3.5–4 mEq/L per 10 mmHg $\uparrow P\text{CO}_2$** in chronic COPD vs. only **+1 mEq/L** in acute arrest/opioid overdose).

### B. Respiratory Alkalosis (Primary Hypocapnia — $P\text{CO}_2 < 35\text{ mmHg}$)
- **Mechanism:** **Alveolar hyperventilation** blows off excessive $CO_2 \to \downarrow H_2CO_3 \to \uparrow \text{pH}$.
- **Major Causes (High-Yield Viva List):**
  1. **Psychogenic / Cortical:** **==Hysteria, acute anxiety, panic attacks==**, severe pain.
  2. **Hypoxemia:** **High altitude**, pulmonary embolism (PE), early pneumonia, severe anemia, CHF.
  3. **Direct Medullary Respiratory Center Stimulation:** **==Early salicylate (aspirin) poisoning==**, **pregnancy** (progesterone stimulates respiratory center), **Gram-negative sepsis**, hepatic encephalopathy/cirrhosis, fever/hyperpyrexia, meningitis/CNS lesions.
  4. **Iatrogenic:** Excessive mechanical ventilation.
- **Classic Viva Clinical Pearl — Why Does Hysterical Hyperventilation Cause Carpopedal Spasm (Tetany)?**
  - Acute **alkalemia** increases the negative charge on plasma **albumin** (by stripping $H^+$ from albumin binding sites), causing albumin to bind MORE plasma **$Ca^{2+}$**.
  - Total serum calcium stays normal, but **==free ionized $Ca^{2+}$ drops==** $\to$ lowers neuronal $Na^+$ channel threshold $\to$ perioral paresthesias, **carpopedal spasm (Trousseau's sign)**, and tetany! *(Emergency relief: calm breathing / rebreathing $CO_2$).*

---

## 5. Acid-Base Balance Lab Reports (ABG Interpretation)

### Normal Arterial Blood Gas (ABG) Reference Panel

| Parameter | Normal Reference Range | Viva Interpretation Note |
| :--- | :--- | :--- |
| **Arterial pH** | **7.35 – 7.45** *(midpoint 7.40)* | $< 7.35$ = Acidemia; $> 7.45$ = Alkalemia |
| **$P\text{CO}_2$** | **35 – 45 mmHg** *(midpoint 40)* | **Respiratory parameter** (acidic when high) |
| **$[\text{HCO}_3^-]$** | **22 – 26 mEq/L** *(midpoint 24)* | **Metabolic parameter** (alkaline when high) |
| **$P\text{O}_2$** | **80 – 100 mmHg** | Assesses oxygenation ($< 60\text{ mmHg}$ = hypoxemia) |
| **Base Excess (BE)** | **$-2$ to $+2\text{ mEq/L}$** | Positive ($> +2$) = metabolic base excess; Negative ($< -2$) = metabolic base deficit |
| **Anion Gap (AG)** | **8 – 12 mEq/L** | Calculate in every metabolic acidosis ($Na^+ - [Cl^- + HCO_3^-]$) |

![[Biochem - Simple Acid-Base Disorders Flowchart.webp|360]]
*Systematic flowchart for analyzing simple acid-base disorders from arterial pH, $P\text{CO}_2$, and $[HCO_3^-]$ (Guyton Fig. 31-10).*

### 5-Step Viva ABG Interpretation Algorithm
1. **Step 1 — Check pH:** $< 7.35$ = **Acidemia**; $> 7.45$ = **Alkalemia**; $7.35\text{–}7.45$ = normal OR fully compensated / balanced mixed disorder (look at which side of **7.40** it leans — the body rarely overcompensates!).
2. **Step 2 — Identify Primary Disorder (==ROME== Mnemonic):**
   - **R**espiratory **O**pposite: pH $\downarrow$ + $P\text{CO}_2 \uparrow$ (Resp Acidosis); pH $\uparrow$ + $P\text{CO}_2 \downarrow$ (Resp Alkalosis).
   - **M**etabolic **E**qual: pH $\downarrow$ + $HCO_3^- \downarrow$ (Met Acidosis); pH $\uparrow$ + $HCO_3^- \uparrow$ (Met Alkalosis).
3. **Step 3 — Assess Compensation:** Apply **Winter's formula** (metabolic acidosis) or acute/chronic respiratory rules.
   - If the secondary parameter is **still normal** $\to$ **Uncompensated**.
   - If secondary parameter shifted but pH still abnormal $\to$ **Partially compensated**.
   - If pH returned to $7.35\text{–}7.45$ $\to$ **Compensated** *(or mixed disorder)*.
   - If measured $P\text{CO}_2$ falls **outside** the expected formula range $\to$ **==Mixed Acid-Base Disorder==**!
4. **Step 4 — Calculate Anion Gap** (mandatory in metabolic acidosis — even when pH looks normal!).
5. **Step 5 — Check Delta–Delta Ratio** (in HAGMA) or **Urine $Cl^-$** (in metabolic alkalosis) + correlate with clinical vignette.

### 6 Worked Viva ABG Lab Reports

| # | Clinical Vignette & Lab Report | Step-by-Step Working | Final Diagnosis |
| :--- | :--- | :--- | :--- |
| **1** | **20-yr Type 1 DM**, fruity breath, deep rapid breathing:<br/>**pH 7.18**, $P\text{CO}_2$ **22 mmHg**, $HCO_3^-$ **8 mEq/L**, $Na^+$ 136, $Cl^-$ 98, Glucose 480 mg/dL | • pH 7.18 ($\downarrow$), $HCO_3^-$ 8 ($\downarrow$) $\to$ Met Acidosis<br/>• Winter's: $1.5(8)+8 \pm 2 = \mathbf{18\text{–}22\text{ mmHg}}$ (measured 22 = appropriate!)<br/>• $\text{AG} = 136 - (98+8) = \mathbf{30}$ ($\uparrow\uparrow$) | **Partially Compensated High Anion Gap Metabolic Acidosis (DKA)** |
| **2** | **35-yr watery cholera diarrhea** × 3 days:<br/>**pH 7.26**, $P\text{CO}_2$ **29 mmHg**, $HCO_3^-$ **13 mEq/L**, $Na^+$ 138, $Cl^-$ 115 | • pH 7.26 ($\downarrow$), $HCO_3^-$ 13 ($\downarrow$) $\to$ Met Acidosis<br/>• Winter's: $1.5(13)+8 \pm 2 = \mathbf{25.5\text{–}29.5}$ (measured 29 = appropriate)<br/>• $\text{AG} = 138 - (115+13) = \mathbf{10}$ (Normal; $\uparrow Cl^-$) | **Partially Compensated Normal Anion Gap (Hyperchloremic) Metabolic Acidosis** |
| **3** | **4-week infant / adult with pyloric stenosis** & intractable vomiting:<br/>**pH 7.54**, $P\text{CO}_2$ **49 mmHg**, $HCO_3^-$ **40 mEq/L**, $K^+$ 2.9, $Cl^-$ 84, Urine $Cl^-$ 8 mEq/L | • pH 7.54 ($\uparrow$), $HCO_3^-$ 40 ($\uparrow$) $\to$ Met Alkalosis<br/>• Expected $P\text{CO}_2$: $40 + 0.7(16) \approx \mathbf{51\text{ mmHg}}$ (appropriate)<br/>• Urine $Cl^- < 20$ + hypokalemia | **Partially Compensated Saline-Responsive Hypochloremic Hypokalemic Metabolic Alkalosis** |
| **4** | **68-yr chronic smoker (COPD)**, stable baseline:<br/>**pH 7.36**, $P\text{CO}_2$ **60 mmHg**, $HCO_3^-$ **32 mEq/L**, $P\text{O}_2$ 62 | • pH 7.36 (normal range, acidic side of 7.40), $P\text{CO}_2$ 60 ($\uparrow$, +20 above 40)<br/>• Chronic expected $HCO_3^-$: $24 + 2 \times 4 = \mathbf{32\text{ mEq/L}}$ (exact match!) | **Compensated Chronic Respiratory Acidosis (COPD)** |
| **5** | **19-yr student with acute anxiety/hysteria**, tingling fingers & carpopedal spasm:<br/>**pH 7.53**, $P\text{CO}_2$ **25 mmHg**, $HCO_3^-$ **21 mEq/L** | • pH 7.53 ($\uparrow$), $P\text{CO}_2$ 25 ($\downarrow$, -15 below 40) $\to$ Resp Alkalosis<br/>• Acute expected $HCO_3^-$: $24 - 1.5(2) = \mathbf{21\text{ mEq/L}}$ | **Acute Respiratory Alkalosis (Hysterical Hyperventilation)** |
| **6** | **25-yr intentional aspirin (salicylate) overdose**, tinnitus & tachypnea:<br/>**pH 7.42**, $P\text{CO}_2$ **20 mmHg**, $HCO_3^-$ **13 mEq/L**, $Na^+$ 140, $Cl^-$ 103 | • Normal pH (7.42) YET both $P\text{CO}_2$ (20) & $HCO_3^-$ (13) are markedly abnormal!<br/>• $\text{AG} = 140 - (103+13) = \mathbf{24}$ (HAGMA)<br/>• Winter's for $HCO_3^-$ 13: $\mathbf{25.5\text{–}29.5\text{ mmHg}}$; measured $P\text{CO}_2$ (20) is **much lower** $\to$ additional primary Resp Alkalosis! | **Mixed High Anion Gap Metabolic Acidosis + Primary Respiratory Alkalosis (Salicylate Toxicity)** |

---

## 6. Potassium Homeostasis, Hyperkalemia & Hypokalemia

- **Normal Serum $[K^+]$:** **==3.5–5.0 mEq/L==** *(major **intracellular** cation: ~140–150 mEq/L inside cells; ~98% of total body $K^+$ is intracellular — maintained by $Na^+/K^+$-ATPase)*.
- **Physiological Role:** Primary determinant of **resting membrane potential (RMP)** via the Nernst equation ($E_K \approx -90\text{ mV}$) $\implies$ even small extracellular $[K^+]$ changes trigger lethal **cardiac arrhythmias** and neuromuscular weakness.

### Factors Controlling Transcellular $K^+$ Shifts (Viva Must-Know!)

| Shifts $K^+$ **INTO Cells** ($\downarrow$ Serum $K^+$) | Shifts $K^+$ **OUT OF Cells** ($\uparrow$ Serum $K^+$) |
| :--- | :--- |
| - **==Insulin==** *(stimulates $Na^+/K^+$-ATPase)*<br/>- **==$\beta_2$-adrenergic agonists==** *(epinephrine, albuterol/salbutamol)*<br/>- **==Alkalosis==** *(H$^+$ exits cells to buffer blood $\to K^+$ enters cells)*<br/>- **Aldosterone** *(also increases renal $K^+$ excretion)* | - **Insulin deficiency** (DKA)<br/>- **$\beta$-blockers** (propranolol)<br/>- **==Acidosis==** *(mineral/inorganic acidosis: $H^+$ enters cells to be buffered $\to K^+$ exits into ECF!)*<br/>- **Cell lysis** (rhabdomyolysis, hemolysis, tumor lysis, crush injury, burns), **hyperosmolarity**, **digoxin toxicity**, **succinylcholine** |

---

### Hyperkalemia vs. Hypokalemia (Complete Viva Comparison)

| Feature | ==Hyperkalemia ($K^+ > 5.5\text{ mEq/L}$)== | ==Hypokalemia ($K^+ < 3.5\text{ mEq/L}$)== |
| :--- | :--- | :--- |
| **Major Causes** | 1. **$\downarrow$ Renal Excretion:** Acute kidney injury (AKI), CKD/anuria, **Addison's disease (hypoaldosteronism)**, Type 4 RTA, drugs (**ACEi/ARBs, spironolactone, amiloride, NSAIDs**)<br/>2. **Extracellular Shift / Cell Lysis:** **Metabolic acidosis / DKA**, crush injury, **rhabdomyolysis**, severe burns, **tumor lysis syndrome**, massive hemolysis<br/>3. **Pseudohyperkalemia:** Hemolyzed blood sample, tight tourniquet, thrombocytosis *(repeat unhemolyzed specimen!)* | 1. **GI Losses:** **Prolonged vomiting** *(mainly via renal wasting from secondary hyperaldosteronism & alkalosis)*, **severe diarrhea**, villous adenoma, laxative abuse, ileostomy<br/>2. **Renal Losses:** **Loop & thiazide diuretics** *(commonest cause)*, **Conn's syndrome**, **Cushing's syndrome**, Bartter/Gitelman, **RTA Types 1 & 2**, hypomagnesemia<br/>3. **Intracellular Shift:** **Insulin administration** *(especially during DKA therapy!)*, **alkalosis**, $\beta_2$-agonists |
| **Clinical Manifestations** | Skeletal muscle weakness, **ascending flaccid paralysis**, paresthesias, nausea, **sudden cardiac arrest / lethal arrhythmias** | Muscle weakness, **cramps**, hyporeflexia, **paralytic ileus** (constipation), **polyuria/polydipsia** *(nephrogenic DI)*, rhabdomyolysis, potentiates **digoxin toxicity**, arrhythmias |
| **==Classic ECG Changes==** | **Stepwise Progression (Critical Viva!):**<br/>1. **==Tall, narrow, peaked (tented) T waves==** *(earliest!)* + shortened QT<br/>2. **Prolonged PR interval** & **flattened / absent P waves**<br/>3. **==Widened QRS complex==**<br/>4. **==Sine-wave pattern==** $\to$ **Ventricular fibrillation (VF) / Asystole** | **Classic Triad (Critical Viva!):**<br/>1. **==Flattened or inverted T waves==**<br/>2. **==Prominent U waves==** *(deflection right after T wave)*<br/>3. **ST-segment depression** + prolonged **QU interval** $\to$ PVCs, **Torsades de pointes** |
| **Management** | **3-Tier Emergency Protocol ("C BIG K Drop"):**<br/>1. **==Stabilize Myocardium IMMEDIATELY==:** **IV Calcium gluconate** *(raises threshold potential; does NOT lower serum $K^+$!)*<br/>2. **Shift $K^+$ Intracellularly (Fast):** **IV Regular Insulin + Dextrose** (glucose), **nebulized Albuterol** ($\beta_2$-agonist), IV $NaHCO_3$ (if acidotic)<br/>3. **Remove $K^+$ from Body:** Loop diuretics (**furosemide**), GI potassium binders (**patiromer**, sodium zirconium cyclosilicate, Kayexalate), **hemodialysis** (definitive in anuria) | 1. **Potassium Replacement:** **Oral KCl** *(mild/moderate, safest)* or cautious **IV KCl** *(severe / arrhythmias; **never IV push!** max rate $\le 10\text{–}20\text{ mEq/h}$)*<br/>2. **==Check & Replete Serum $Mg^{2+}$==:** Concurrent **hypomagnesemia** keeps renal ROMK channels open, making hypokalemia **refractory** to $K^+$ therapy until $Mg^{2+}$ is corrected!<br/>3. Correct underlying alkalosis / stop offending diuretics |

```mermaid
flowchart LR
    K1["Mild (5.5-6.5 mEq/L): Tall Peaked T Waves"] --> K2["Moderate (6.5-7.5): Prolonged PR + Flattened/Lost P Wave"]
    K2 --> K3["Severe (7.5-8.5): Widened QRS Complex"]
    K3 --> K4["Critical (>8.5): Sine Wave -> VF / Asystole"]
```

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Write the Anion Gap formula, its normal range, and how it helps classify metabolic acidosis.**
>    - **A:** $\text{AG} = [Na^+] - ([Cl^-] + [HCO_3^-])$, normal **8–12 mEq/L**. **High AG (> 12)** indicates accumulation of unmeasured fixed acids (**MUDPILES / GOLDMARK** — e.g., DKA, lactic acidosis, uremia, salicylates). **Normal AG (8–12, hyperchloremic)** indicates direct $HCO_3^-$ loss matched by $Cl^-$ retention (**HARDUP** — e.g., diarrhea, RTA, acetazolamide).
> 2. **Q: How does hypoalbuminemia affect the Anion Gap?**
>    - **A:** Albumin is the main unmeasured anion; for every **1 g/dL drop in serum albumin below 4.0 g/dL**, add **2.5 mEq/L** to the measured AG so a hidden HAGMA is not missed.
> 3. **Q: What is Winter's formula, and what does it mean if measured $P\text{CO}_2$ is higher or lower than expected?**
>    - **A:** $\text{Expected } P\text{CO}_2 = 1.5 \times [HCO_3^-] + 8 \pm 2$. If measured $P\text{CO}_2$ is **higher**, there is a concomitant **respiratory acidosis**; if **lower**, there is a concomitant **respiratory alkalosis** (classic in **salicylate toxicity**).
> 4. **Q: Why does vomiting cause metabolic alkalosis, and how do you distinguish saline-responsive from saline-resistant causes?**
>    - **A:** Vomiting loses gastric **HCl** (leaving behind equimolar $HCO_3^-$ in blood), while volume and $Cl^-$ depletion prevent renal $HCO_3^-$ excretion. Check **urine $Cl^-$**: **$< 20\text{ mEq/L}$** = saline-responsive (vomiting, diuretics — treat with IV NaCl + KCl); **$> 20\text{ mEq/L}$** = saline-resistant (Conn's, Cushing's, Bartter/Gitelman).
> 5. **Q: Why does a hysterical hyperventilating patient develop carpopedal spasm (tetany)?**
>    - **A:** Hyperventilation causes acute **respiratory alkalosis** ($\downarrow P\text{CO}_2, \uparrow \text{pH}$). Alkalemia increases $Ca^{2+}$ binding to plasma **albumin**, reducing **free ionized $Ca^{2+}$** (even though total $Ca^{2+}$ is normal), triggering neuromuscular hyperexcitability and tetany.
> 6. **Q: Why can a DKA patient present with hyperkalemia initially yet develop life-threatening hypokalemia during treatment?**
>    - **A:** Insulin deficiency and acidemia shift intracellular $K^+$ out into plasma (**presenting hyperkalemia**), while osmotic diuresis depletes **total body $K^+$**. Once **IV insulin** is started, $K^+$ rapidly shifts back into cells, unmasking severe **hypokalemia** unless $K^+$ is monitored and supplemented.
> 7. **Q: Compare the classic ECG changes of hyperkalemia vs. hypokalemia, and state the first emergency drug given in severe hyperkalemia.**
>    - **A:** **Hyperkalemia:** **tall peaked T waves** $\to$ prolonged PR/flat P $\to$ **wide QRS** $\to$ **sine wave** $\to$ VF/asystole. **Hypokalemia:** **flattened/inverted T waves**, **prominent U waves**, ST depression. First emergency drug in hyperkalemia with ECG changes: **IV Calcium gluconate** (stabilizes cardiac membrane immediately), followed by **insulin + dextrose** and **albuterol** to shift $K^+$ intracellularly.
> 8. **Q: Why must serum magnesium be checked in refractory hypokalemia?**
>    - **A:** Low intracellular $Mg^{2+}$ relieves inhibition of distal tubular **ROMK potassium channels**, causing ongoing renal $K^+$ wasting that prevents correction of hypokalemia until $Mg^{2+}$ is repleted.
