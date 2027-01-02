---
title: "Blood Glucose Regulation, HbA1c and Diabetes Mellitus"
aliases:
  - "Blood Glucose Homeostasis"
  - "Glycated Hemoglobin (HbA1c)"
  - "Diabetes Mellitus"
  - "DKA and HHS"
date: 2027-01-02
tags:
  - college
  - biochemistry
  - biochemistry/carbohydrates
  - viva
sources:
  - "Important Viva Questions (Biochemistry)"
  - "Harper's Illustrated Biochemistry — Ch. 6 (p. 61), Ch. 20 (pp. 180–184), Ch. 47 (p. 530)"
  - "Chatterjea's Textbook of Medical Biochemistry — Ch. 23 (pp. 394–405, Figs. 23.17–23.18)"
  - "First Aid for the USMLE Step 1 (2025) — Endocrine Pathology & Pharmacology (pp. 371–372, 379–380)"
  - "Katzung's Basic and Clinical Pharmacology (14th Ed.) — Ch. 41: Pancreatic Hormones & Antidiabetic Drugs (pp. 767, 777–780)"
connections:
  - "prerequisite | Carbohydrate Classification, Glycolysis, Gluconeogenesis and Glycogenolysis | Hepatic glucose pathways maintain fasting and postprandial normoglycemia"
  - "mechanism | HMP Shunt, Sorbitol, Fructose and Galactose Metabolism | Hyperglycemia activates polyol pathway driving diabetic cataracts and neuropathy"
  - "prerequisite | Pancreatic and Gonadal Hormones (Insulin, Glucagon, GnRH, Androgens, Estrogen) | Insulin and glucagon reciprocally govern blood glucose homeostasis"
  - "disease | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Diabetic ketoacidosis produces high anion gap metabolic acidosis and K+ shifts"
  - "related | Beta-Oxidation, Cholesterol Synthesis, LDL and Bile Acids | Unchecked lipolysis in insulin deficiency accelerates hepatic ketogenesis"
  - "diagnosis | Hemoglobin Metabolism and RBC Reduced Glutathione | Non-enzymatic glycation of beta-globin N-terminal valine forms HbA1c"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers blood glucose homeostasis (hepatic glucostat, fed vs. fasting integration, insulin vs. counter-regulatory hormones, and renal threshold), exact normal/prediabetic/diabetic reference ranges (mg/dL and mmol/L) and OGTT curves, the exact non-enzymatic biochemical mechanism and clinical interpretation of HbA1c, and comprehensive Diabetes Mellitus (classification, T1DM vs. T2DM, ADA/WHO diagnostic criteria, acute DKA vs. HHS, chronic microvascular/macrovascular pathogenesis, and pharmacological management).
>
> **Viva Checklist:**
> - Blood glucose regulation: hepatic glucostat, fed vs. fasting/starvation integration, insulin vs. counter-regulatory (diabetogenic) hormones, renal threshold (180 mg/dL) & glycosuria
> - Exact blood glucose reference ranges: fasting (FPG), 2-hr postprandial/OGTT, random, prediabetes (IFG/IGT), and diabetic ranges (mg/dL and mmol/L)
> - HbA1c: exact biochemical mechanism (Schiff base → Amadori rearrangement → ketoamine on $\beta$-chain N-terminal valine), 8–12 week window, cutoffs, and limitations
> - Diabetes Mellitus: classification (T1DM, T2DM, GDM, MODY/Secondary), ADA/WHO diagnostic criteria, acute complications (DKA vs. HHS), chronic micro-/macrovascular complications, and overview of treatment (insulin & oral hypoglycemics)

---

## 1. Blood Glucose Regulation (Homeostasis)

Blood glucose is maintained within remarkably narrow physiological limits (~70–99 mg/dL fasting; 3.9–5.5 mmol/L) because the **brain** (~120 g glucose/day) and **RBCs** depend continuously on circulating glucose.

### A. The Liver as the "Glucostat"
- Hepatocytes express ==GLUT2== (insulin-independent, high-capacity bidirectional transporter) and ==Glucokinase== (high $K_m \approx 10\text{ mmol/L}$, high $V_{max}$, NOT inhibited by G6P).
- **Postprandial (hyperglycemia):** Portal glucose freely enters hepatocytes → phosphorylated by glucokinase → stored as **glycogen** or converted to **fatty acids/TAG**.
- **Fasting (hypoglycemia):** Liver switches to **glycogenolysis** (hours 4–18) and then **gluconeogenesis** (>12–18 hours), exporting free glucose via **glucose-6-phosphatase** and GLUT2.

### B. Fed vs. Fasting vs. Starvation Integration

| Metabolic State | Time Since Meal | Dominant Hormone(s) | Primary Glucose Source | Active Hepatic & Peripheral Pathways |
| :--- | :--- | :--- | :--- | :--- |
| **Well-Fed (Absorptive)** | 0–4 hours | ==↑ Insulin== / ↓ Glucagon | Dietary carbohydrate absorption | ↑ GLUT4 uptake (muscle/adipose), ↑ glycolysis, ↑ glycogenesis, ↑ lipogenesis & HMP shunt; ↓ gluconeogenesis & lipolysis |
| **Post-Absorptive (Overnight Fast)** | 4–18 hours | ==↑ Glucagon== / ↓ Insulin | **Hepatic glycogenolysis** (major) + early gluconeogenesis | Liver glycogen depleted by ~12–18 h; adipose begins lipolysis |
| **Early Starvation** | 1–3 days | ↑ Glucagon, ↑ Epinephrine, ↑ Cortisol | ==Hepatic & renal gluconeogenesis== (from lactate, alanine, glycerol) | High $\beta$-oxidation provides ATP + acetyl-CoA; rising hepatic **ketogenesis** |
| **Prolonged Starvation** | >3 days | Low insulin, high glucagon | Gluconeogenesis (~50% renal cortex) + **ketone bodies** | Brain adapts to derive up to ~60–70% of energy from **$\beta$-hydroxybutyrate & acetoacetate**, sparing muscle protein |

### C. Insulin vs. Counter-Regulatory (Diabetogenic) Hormones

| Hormone | Source | Net Effect on Blood Glucose | Primary Biochemical Mechanisms |
| :--- | :--- | :---: | :--- |
| ==Insulin== | Pancreatic $\beta$-cells | **Decreases (ONLY hypoglycemic hormone)** | ↑ GLUT4 translocation (muscle, adipose); induces **glucokinase, PFK-1, PK, glycogen synthase**; activates PP-1; **inhibits glycogenolysis, gluconeogenesis (PEPCK), lipolysis (HSL), and ketogenesis** |
| **Glucagon** | Pancreatic $\alpha$-cells | **Increases** | ↑ cAMP/PKA in **liver only** → ↑ **glycogenolysis**, ↑ **gluconeogenesis** (↓ F-2,6-BP, induces PEPCK), ↑ **ketogenesis**; **no effect on skeletal muscle** |
| **Epinephrine** | Adrenal medulla | **Increases (rapid stress response)** | ↑ Glycogenolysis in **liver & muscle** ($\beta_2$/cAMP & $\alpha_1$/$\text{Ca}^{2+}$); ↑ lipolysis; suppresses insulin secretion ($\alpha_2$) |
| **Cortisol** | Adrenal cortex | **Increases (sustained)** | Induces hepatic gluconeogenic enzymes (**PEPCK, G6Pase**); ↑ muscle proteolysis (supplies alanine); causes **peripheral insulin resistance** |
| **Growth Hormone (GH)** | Anterior pituitary | **Increases** | Antagonizes insulin action (↓ peripheral glucose uptake), ↑ lipolysis (FFA spare glucose), ↑ hepatic glucose output (*acromegaly → diabetes*) |
| **Thyroid Hormones ($T_3/T_4$)** | Thyroid gland | **Increases** | ↑ Intestinal glucose absorption, ↑ hepatic glycogenolysis & gluconeogenesis |

### D. Renal Threshold & Glycosuria
- Glucose is freely filtered at the glomerulus and **100% reabsorbed** in the **proximal convoluted tubule (PCT)** via **SGLT2** (~90%) and **SGLT1** (~10%).
- **Renal Threshold for Glucose:** ==~180 mg/dL (10.0 mmol/L)== in venous blood (*Harper's p. 183*).
- **Tubular Transport Maximum ($T_mG$):** ~375 mg/min (~2 mmol/min). When filtered glucose exceeds $T_mG$, glucose spills into urine (**hyperglycemic glycosuria**).
- **Renal Glycosuria (Normoglycemic):** Glucose appears in urine despite **normal blood glucose (<180 mg/dL)** due to a lowered renal threshold — seen in **pregnancy** (physiological, 15–20%), inherited SGLT2 mutation, **Fanconi syndrome**, heavy metal tubular injury, or **SGLT2 inhibitor drugs** (experimental analog: **phloridzin**).

---

## 2. Blood Glucose Reference Ranges & Oral Glucose Tolerance Test (OGTT)

### Exact Diagnostic & Reference Cutoffs (ADA / WHO Standards)

*(Conversion formula: $\text{mg/dL} \div 18 = \text{mmol/L}$)*

| Glycemic Category | Fasting Plasma Glucose (FPG, ≥8 h fast) | 2-Hour Postprandial / 75 g OGTT | Random Plasma Glucose | HbA1c |
| :--- | :--- | :--- | :--- | :--- |
| **Normal** | ==70–99 mg/dL== *(3.9–5.5 mmol/L)* | ==<140 mg/dL== *(<7.8 mmol/L)* | <140 mg/dL *(typical post-meal)* | ==<5.7%== *(<39 mmol/mol)* |
| **Prediabetes (IFG / IGT)** | ==100–125 mg/dL== *(5.6–6.9 mmol/L)* — *Impaired Fasting Glucose (IFG)* | ==140–199 mg/dL== *(7.8–11.0 mmol/L)* — *Impaired Glucose Tolerance (IGT)* | — | ==5.7–6.4%== *(39–47 mmol/mol)* |
| **Diabetes Mellitus** | ==≥126 mg/dL== *(≥7.0 mmol/L)* | ==≥200 mg/dL== *(≥11.1 mmol/L)* | ==≥200 mg/dL== *(≥11.1 mmol/L)* **+ classic symptoms** | ==≥6.5%== *(≥48 mmol/mol)* |
| **Hypoglycemia** | <70 mg/dL (<3.9 mmol/L); neuroglycopenia <54 mg/dL | — | — | — |

> [!important] ADA Confirmation Rule
> In the **absence of unequivocal symptomatic hyperglycemia** (or hyperglycemic crisis), an abnormal screening test (FPG, 2-hr OGTT, or HbA1c) **must be confirmed** by repeat testing (or two discordant-free abnormal tests from the same sample).

### Oral Glucose Tolerance Test (OGTT) Curve Patterns
Standard adult load: ==75 g anhydrous glucose== dissolved in 250–300 mL water after an 8–12 hour fast (with normal carbohydrate intake ≥150 g/day for 3 days prior).

![[Biochem - Glucose Tolerance Curves.webp|420]]
*Classic Glucose Tolerance Test (GTT) curves comparing Normal, Moderate/Severe Diabetes Mellitus, Renal Glycosuria, and Lag (Oxyhyperglycemic) curves relative to the renal threshold (~180 mg/dL). (Chatterjea's Textbook of Medical Biochemistry, Ch. 23, Fig. 23.18, p. 404)*

- **Normal Curve:** Fasting <100 mg/dL → peaks at 30–60 min (<160 mg/dL, below renal threshold → **no glycosuria**) → returns to <140 mg/dL (near fasting) by **2 hours**.
- **Diabetic Curve:** Fasting ≥126 mg/dL → sharp rise exceeding renal threshold (**glycosuria present**) → **2-hour level ≥200 mg/dL** (failure to return to baseline is the most diagnostic feature).
- **Lag (Oxyhyperglycemic) Curve:** Normal fasting → rapid spike >180 mg/dL at 30–60 min (transient glycosuria) → normal/low by 2 hours. Seen in **post-gastrectomy/dumping**, **hyperthyroidism**, pregnancy, or early diabetes.
- **Renal Glycosuria Curve:** Normal blood glucose curve throughout, **yet urine tests positive for glucose** (low renal threshold).

---

## 3. HbA1c (Glycated Hemoglobin)

### Exact Biochemical Mechanism (Favorite Viva Question!)
**HbA1c** is formed by the ==slow, irreversible, non-enzymatic glycation== of adult hemoglobin ($\text{HbA}$, $\alpha_2\beta_2$) inside erythrocytes (*Harper's pp. 61, 530*):

```mermaid
flowchart LR
    GLC["D-Glucose (Open-Chain Aldehyde C1)"] -->|"Step 1: Reversible Condensation with N-Terminal Valine of Beta-Globin"| SCH["Unstable Schiff Base (Aldimine)"]
    SCH -->|"Step 2: Slow, Irreversible Amadori Rearrangement"| KET["Stable Ketoamine (HbA1c / 1-Deoxyfructosyl-Valine)"]
```

1. **Step 1 (Reversible — hours):** Free blood glucose enters RBCs freely via GLUT1. The **aldehyde group (C1)** of glucose condenses **non-enzymatically** with the **free $\alpha$-amino group of the ==N-terminal valine== of the $\beta$-globin chains** (and also $\varepsilon$-amino groups of lysine residues) to form a **reversible, unstable Schiff base (aldimine / pre-HbA1c)**.
2. **Step 2 (Irreversible — days):** The Schiff base undergoes an **irreversible ==Amadori rearrangement==** (isomerization) to form a **stable ketoamine** (**1-deoxyfructosyl-valine**) — ==HbA1c==.
3. Because the reaction is **non-enzymatic and directly proportional to ambient blood glucose concentration** over the life of the RBC (**120-day lifespan**, ~60-day half-life), HbA1c provides an integrated index of **mean blood glucose over the preceding ==8–12 weeks (2–3 months)==** *(Harper's notes 6–8 weeks based on 60-day RBC half-life; clinical guidelines cite 8–12 weeks / 3 months)*.

### Clinical Cutoffs, Glycemic Targets & Limitations
- **Normal:** **<5.7%** *(Harper's notes ~5% normal)* | **Prediabetes:** **5.7–6.4%** | **Diabetes Diagnosis:** ==≥6.5%== | **ADA Treatment Target (most non-pregnant adults):** ==<7.0%== *(Katzung p. 780)*.
- **Approximate Correlation:** Each **1% rise in HbA1c** corresponds to roughly a **~28–30 mg/dL** rise in estimated average glucose (e.g., HbA1c 6% ≈ 126 mg/dL; 7% ≈ 154 mg/dL; 8% ≈ 183 mg/dL).
- **Limitations (When HbA1c is Unreliable):**
  - **Falsely LOW HbA1c** (shortened RBC lifespan / high turnover): **Hemolytic anemias** (e.g., G6PD deficiency, sickle cell disease), acute blood loss, recent **blood transfusion**, erythropoietin therapy, pregnancy, splenomegaly.
  - **Falsely HIGH HbA1c** (prolonged RBC lifespan): **Iron-deficiency anemia**, Vitamin $B_{12}$/folate deficiency, **asplenia**, chronic kidney disease (carbamylated Hb interference in some assays).
  - **Hemoglobinopathies** (HbS, HbC, thalassemias): Alter $\beta$-globin structure or RBC survival → use **fructosamine** (glycated serum albumin; reflects **2–3 weeks**) or **continuous glucose monitoring (CGM)** instead.

---

## 4. Diabetes Mellitus (DM)

### Classification & Detailed Comparison

| Feature | ==Type 1 DM (IDDM)== | ==Type 2 DM (NIDDM)== | Gestational DM (GDM) | MODY / Secondary DM |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Defect** | **Autoimmune T-cell–mediated $\beta$-cell destruction** → ==absolute insulin deficiency== | **Peripheral insulin resistance** + progressive $\beta$-cell secretory failure (relative deficiency) | Placental **hPL (human placental lactogen), cortisol, progesterone** → pregnancy-induced insulin resistance | **MODY:** Autosomal dominant monogenic $\beta$-cell defects (e.g., glucokinase, HNF-1$\alpha$).<br>**Secondary:** Cushing's, acromegaly, pheochromocytoma, chronic pancreatitis, steroids |
| **Typical Age & Habitus** | Usually **<30 years**, lean/normal weight | Usually **>40 years** (rising in youth), strongly associated with **visceral obesity / metabolic syndrome** | Diagnosed in **2nd–3rd trimester** (24–28 wk OGTT screen) | MODY: **<25 years**, lean, strong 3-generation family history |
| **Genetics & HLA** | **HLA-DR3 / HLA-DR4**; ~50% identical twin concordance | **No HLA link**; strong polygenic (~90% identical twin concordance) | Family history of T2DM; high future T2DM risk for mother | Autosomal dominant single-gene mutation (MODY) |
| **Autoantibodies** | **Present** (anti-GAD65, islet cell, anti-insulin, IA-2) | **Absent** | Absent | Absent |
| **Islet Histology** | **Insulitis** (lymphocytic infiltrate) & $\beta$-cell loss | ==Islet amyloid polypeptide (amylin) deposits== | $\beta$-cell hyperplasia unable to match demand | Variable |
| **Serum Insulin / C-Peptide** | **Very low / absent** | **Initially ↑ (hyperinsulinemia)**, later ↓ | Elevated (insufficient for resistance) | Low-normal |
| **Acute Crisis** | ==Diabetic Ketoacidosis (DKA)== | ==Hyperosmolar Hyperglycemic State (HHS)== | Fetal macrosomia, neonatal hypoglycemia | Rarely ketotic |
| **Primary Therapy** | **Lifelong insulin** (always required) | Lifestyle + **oral/injectable agents (metformin 1st-line)** ± insulin | Diet/exercise → **insulin** if uncontrolled | Sulfonylureas (HNF-1$\alpha$ MODY); treat underlying cause |

### Biochemical Pathogenesis of Classic Symptoms ("The 3 Ps")
1. **Hyperglycemia & Glycosuria:** ↓ GLUT4 uptake + unopposed hepatic gluconeogenesis/glycogenolysis → blood glucose >180 mg/dL → glucose spills into urine.
2. **Polyuria & Polydipsia:** Urinary glucose causes **osmotic diuresis** (water & electrolyte loss) → dehydration & hyperosmolality stimulate hypothalamic thirst center.
3. **Polyphagia & Weight Loss:** Cells cannot utilize glucose ("starvation in the midst of plenty") + accelerated **lipolysis** and **muscle proteolysis** → weight loss (prominent in T1DM).

### Acute Complications: DKA vs. HHS

| Parameter | ==Diabetic Ketoacidosis (DKA)== | ==Hyperosmolar Hyperglycemic State (HHS)== |
| :--- | :--- | :--- |
| **Typical Patient** | **Type 1 DM** (missed insulin, infection, stress) | Elderly **Type 2 DM** with dehydration / limited water intake |
| **Pathogenesis** | **Absolute insulin deficiency** + ↑ glucagon → unrestrained lipolysis → massive hepatic $\beta$-oxidation → ==ketogenesis ($\beta$-hydroxybutyrate > acetoacetate, acetone)== | **Residual insulin** suppresses lipolysis/ketogenesis, **but insufficient** to prevent extreme hyperglycemia → profound osmotic diuresis & hyperosmolality |
| **Blood Glucose** | **>250 mg/dL** (typically 300–600 mg/dL) | ==Often >600 mg/dL== (can exceed 1,000 mg/dL) |
| **Serum Osmolality** | Variable (<320 mOsm/kg) | ==Markedly elevated (>320 mOsm/kg)== |
| **Arterial pH & Acid-Base** | ==High anion gap metabolic acidosis== ($\text{pH} < 7.3$, $\text{HCO}_3^- < 18\text{ mEq/L}$) | **Normal pH (>7.3)**, normal $\text{HCO}_3^-$ (no ketoacidosis) |
| **Ketones (Blood/Urine)** | **Strongly positive** | **Absent or minimal** |
| **Clinical Presentation** | **Kussmaul respirations** (rapid, deep), **fruity acetone breath**, nausea/vomiting, abdominal pain, dehydration, delirium | Extreme dehydration, lethargy, **focal neurologic deficits, seizures, coma** |
| **Potassium ($\text{K}^+$) Trap!** | Serum $\text{K}^+$ appears **normal or high** (acidosis + lack of insulin shifts $\text{K}^+$ out of cells), **BUT total body $\text{K}^+$ is severely depleted** (osmotic diuresis) → insulin drives $\text{K}^+$ back into cells, risking **fatal hypokalemia**! | Same total body $\text{K}^+$ depletion |
| **Emergency Treatment** | **1. IV Normal Saline** → **2. IV Regular Insulin** → **3. IV $\text{K}^+$ replacement** *(watch for cerebral edema in children & mucormycosis!)*; add dextrose once glucose <250 mg/dL | Aggressive **IV fluid resuscitation**, IV regular insulin, and $\text{K}^+$ monitoring |

### Chronic Complications & Biochemical Mechanisms

![[Biochem - Sorbitol Polyol Pathway.webp|420]]
*Biochemical cascade linking chronic hyperglycemia to sorbitol accumulation, myoinositol depletion, reduced phosphoinositide/PKC signaling, and depressed $\text{Na}^+/\text{K}^+$-ATPase activity in diabetic complications. (Chatterjea's Textbook of Medical Biochemistry, Ch. 23, Fig. 23.17, p. 401)*

#### 3 Core Biochemical Pathways of Chronic Hyperglycemic Injury
1. **Non-Enzymatic Glycation & AGEs (Advanced Glycation End-Products):** Glucose irreversibly glycates basement membrane **collagen**, plasma albumin, and lens **$\alpha$-crystallin** → cross-linking, **hyaline arteriolosclerosis**, glomerular basement membrane thickening, trapped LDL in arterial walls, and RAGE-mediated inflammation.
2. **Polyol (Sorbitol) Pathway & Myoinositol Depletion:** Excess glucose in insulin-independent tissues (**lens, retina, Schwann cells, kidney**) → aldose reductase traps **sorbitol** + depletes **NADPH/GSH** & **myoinositol** → osmotic injury & ↓ $\text{Na}^+/\text{K}^+$-ATPase.
3. **Diacylglycerol–Protein Kinase C (DAG–PKC) Activation:** Excess glycolytic intermediates increase *de novo* DAG → activates vascular PKC → ↑ VEGF (retinal neovascularization), ↑ TGF-$\beta$ (ECM/basement membrane thickening), ↑ endothelin-1 (vasoconstriction).

| Category | Organ / Manifestation | Key Pathologic & Clinical Hallmarks |
| :--- | :--- | :--- |
| **Microvascular** *(small-vessel hyaline arteriolosclerosis)* | **Diabetic Retinopathy** | Microaneurysms, dot-blot hemorrhages, hard exudates (non-proliferative) → VEGF-driven neovascularization & vitreous hemorrhage (proliferative → blindness). Also **diabetic cataracts** (sorbitol + $\alpha$-crystallin glycation). |
| **Microvascular** | **Diabetic Nephropathy** | Hyperfiltration → **microalbuminuria** (earliest marker) → diffuse mesangial expansion & ==Kimmelstiel–Wilson nodular glomerulosclerosis== → nephrotic-range proteinuria, hypertension, ESRD; also **renal papillary necrosis**. |
| **Microvascular** | **Diabetic Neuropathy** | Symmetric distal **"glove-and-stocking" sensorimotor neuropathy** (predisposes to painless foot ulcers) + **autonomic neuropathy** (gastroparesis, orthostatic hypotension, diabetic diarrhea, erectile dysfunction). |
| **Macrovascular** *(accelerated atherosclerosis)* | **CAD, Stroke, PVD** | **Myocardial infarction (most common cause of death in DM)**, ischemic stroke, peripheral vascular disease → **diabetic foot gangrene** & impaired wound healing; increased susceptibility to **infections** (UTIs, cellulitis, pulmonary TB, mucormycosis). |

---

## 5. Overview of Diabetes Mellitus Management

### A. Lifestyle & Monitoring Foundation
- **Medical nutrition therapy** (low-glycemic-index complex carbs, fiber, caloric restriction in T2DM), **regular aerobic + resistance exercise** (↑ insulin-independent GLUT4 translocation in skeletal muscle), smoking cessation, BP/lipid control (ACEi/ARB for microalbuminuria, statins), and regular **HbA1c (every 3–6 mo)**, eye, foot, and urine albumin-to-creatinine screening.

### B. Insulin Preparations (Mandatory in T1DM; Advanced T2DM, GDM, DKA/HHS)

| Class | Agents | Onset | Peak | Duration | Primary Clinical Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Rapid-acting analogs** | Lispro, Aspart, Glulisine | 10–15 min | 1–2 h | 3–5 h | Mealtime (bolus) postprandial control ("no lag") |
| **Short-acting** | ==Regular insulin== | 30 min | 2–4 h | 6–8 h | Mealtime bolus; **IV drug of choice for DKA/HHS & hyperkalemia** |
| **Intermediate-acting** | NPH (Neutral Protamine Hagedorn) | 1–2 h | 4–10 h | 12–18 h | Twice-daily basal coverage |
| **Long / Ultra-long acting** | Detemir, **Glargine**, **Degludec** | 1–2 h | **Peakless** | 20–24 h (Degludec >40 h) | Steady once-daily **basal** coverage (lowest nocturnal hypoglycemia risk) |

### C. Major Non-Insulin (Oral & Injectable) Antidiabetic Drug Classes

| Drug Class | Prototype Agents | Primary Mechanism of Action | High-Yield Viva Notes / Side Effects |
| :--- | :--- | :--- | :--- |
| ==Biguanides== *(1st-Line T2DM)* | **Metformin** | Inhibits mitochondrial glycerol-3-P dehydrogenase & activates AMPK → ==↓ hepatic gluconeogenesis== + ↑ peripheral insulin sensitivity | **Weight neutral/loss, no hypoglycemia**; GI upset, **Vitamin $B_{12}$ deficiency**, rare **lactic acidosis** (avoid in severe renal failure/hypoxia) |
| **Sulfonylureas** | Glipizide, Glyburide, Glimepiride *(2nd gen)* | Close **ATP-sensitive $\text{K}^+$ channels** on pancreatic $\beta$-cells → depolarization → $\text{Ca}^{2+}$ influx → ==↑ insulin secretion== | **Hypoglycemia** (esp. renal failure) & **weight gain** *(1st-gen chlorpropamide/tolbutamide cause disulfiram-like reaction)* |
| **Meglitinides** | Repaglinide, Nateglinide | Same $\text{K}_{ATP}$ channel closure (short-acting, taken with meals) | Targets postprandial spikes; lower hypoglycemia risk than sulfonylureas |
| **Thiazolidinediones (TZDs)** | Pioglitazone | Activates nuclear receptor ==PPAR-$\gamma$== → ↑ adiponectin & GLUT4 → ↑ adipose/muscle insulin sensitivity | **Weight gain, fluid retention/edema, heart failure exacerbation**, fracture risk |
| ==GLP-1 Receptor Agonists== | Liraglutide, Semaglutide, Exenatide | Mimics incretin GLP-1 → **glucose-dependent ↑ insulin**, **↓ glucagon**, **↓ gastric emptying**, ↑ satiety | **Significant weight loss & CV/renal benefit**; nausea/vomiting, rare pancreatitis, avoid in medullary thyroid cancer |
| **DPP-4 Inhibitors** | Sitagliptin, Linagliptin, Saxagliptin | Inhibits DPP-4 enzyme that degrades endogenous GLP-1/GIP | Weight neutral, oral, low hypoglycemia risk; mild URI/UTI |
| ==SGLT2 Inhibitors== | Empagliflozin, Dapagliflozin, Canagliflozin | Blocks **PCT SGLT2 glucose reabsorption** → therapeutic **glucosuria** & natriuresis | **Weight loss, BP reduction, major heart failure & renal protection**; **UTIs, genital candidiasis**, dehydration, rare **euglycemic DKA** |
| **$\alpha$-Glucosidase Inhibitors** | Acarbose, Miglitol | Inhibits intestinal brush-border $\alpha$-glucosidases → delays carbohydrate digestion & postprandial glucose spike | **Flatulence, bloating, osmotic diarrhea** (undigested carbs fermented in colon) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
>
> **Q1. State the exact ADA/WHO diagnostic cutoffs for normal, prediabetes, and diabetes mellitus (FPG, 2-hr OGTT, Random, and HbA1c).**
> **A:** **Normal:** FPG 70–99 mg/dL, 2-hr OGTT <140 mg/dL, HbA1c <5.7%. **Prediabetes:** FPG 100–125 mg/dL (IFG), 2-hr OGTT 140–199 mg/dL (IGT), HbA1c 5.7–6.4%. **Diabetes:** FPG ==≥126 mg/dL (≥7.0 mmol/L)==, 2-hr OGTT ==≥200 mg/dL (≥11.1 mmol/L)==, Random ==≥200 mg/dL + classic symptoms==, or HbA1c ==≥6.5%==.
>
> **Q2. Explain the exact biochemical mechanism of HbA1c formation and why it reflects 8–12 weeks of glycemic control.**
> **A:** Blood glucose binds **non-enzymatically** via its C1 aldehyde to the ==N-terminal valine of the $\beta$-globin chain==, first forming a **reversible unstable Schiff base (aldimine)**, which then undergoes a slow, **irreversible Amadori rearrangement** into a **stable ketoamine (HbA1c)**. Because it is irreversible and erythrocytes live **~120 days** (~60-day half-life), HbA1c integrates mean blood glucose over the preceding **8–12 weeks**.
>
> **Q3. Name 3 clinical conditions where HbA1c is falsely low and unreliable.**
> **A:** **Hemolytic anemias** (e.g., G6PD deficiency, sickle cell disease), **acute blood loss / recent blood transfusion**, and **pregnancy** — all shorten average RBC lifespan so hemoglobin has less exposure time to glucose.
>
> **Q4. What is the renal threshold for glucose, and how does renal glycosuria differ from diabetic glycosuria?**
> **A:** The renal threshold is ==~180 mg/dL (10 mmol/L)==. In **diabetic glycosuria**, blood glucose exceeds 180 mg/dL and overwhelms PCT reabsorption ($T_mG$). In **renal glycosuria** (e.g., pregnancy, Fanconi syndrome, SGLT2 inhibitors), glucose appears in urine despite **normal fasting and postprandial blood glucose**.
>
> **Q5. Why does DKA occur classically in Type 1 DM whereas Type 2 DM presents with HHS?**
> **A:** In **Type 1 DM**, **absolute insulin deficiency** removes all inhibition on hormone-sensitive lipase, flooding the liver with free fatty acids for massive **ketogenesis** (high anion gap metabolic acidosis). In **Type 2 DM**, small amounts of **residual endogenous insulin** are enough to suppress lipolysis and ketogenesis, but insufficient to prevent extreme hyperglycemia (>600 mg/dL) and hyperosmolality (>320 mOsm/kg).
>
> **Q6. Why must you monitor and replace serum potassium when treating DKA with IV insulin, even if initial serum $\text{K}^+$ is normal or slightly high?**
> **A:** Acidosis and insulin deficiency shift $\text{K}^+$ out of cells into plasma, masking severe **total body $\text{K}^+$ depletion** caused by osmotic diuresis. Giving **insulin** stimulates $\text{Na}^+/\text{K}^+$-ATPase and drives $\text{K}^+$ rapidly back into cells, precipitating **life-threatening hypokalemia and arrhythmias**.
>
> **Q7. List the 3 major biochemical mechanisms causing chronic diabetic microvascular complications.**
> **A:** (1) **Non-enzymatic glycation & AGEs** (thickening vascular/glomerular basement membranes → Kimmelstiel–Wilson lesions & hyaline arteriolosclerosis), (2) **Sorbitol (polyol) pathway activation** + myoinositol & NADPH depletion (cataracts, neuropathy), and (3) **DAG–Protein Kinase C activation** (↑ VEGF, ↑ TGF-$\beta$, vasoconstriction).
>
> **Q8. What is the first-line oral drug for Type 2 DM, how does it work biochemically, and what is its dreaded adverse effect in renal failure?**
> **A:** ==Metformin== (a biguanide). It inhibits mitochondrial glycerol-3-phosphate dehydrogenase and activates AMPK to **suppress hepatic gluconeogenesis** and increase peripheral insulin sensitivity. Its rare but dangerous side effect in renal failure or tissue hypoxia is **lactic acidosis**.
