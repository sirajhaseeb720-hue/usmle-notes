---
title: Acid-Base Homeostasis, Buffer Systems and Renal Regulation
aliases:
  - Normal Blood pH and Henderson-Hasselbalch Equation
  - Body Buffer Systems
  - Bicarbonate Phosphate and Hemoglobin Buffers
  - Renal Regulation of Acid-Base Balance
  - Bicarbonate Reabsorption and Secretion
date: 2027-01-02
tags:
  - college
  - biochemistry
  - biochemistry/acid-base
  - viva
sources:
  - Important Viva Questions — Sorted (2nd Year MBBS — Biochemistry: Acid-Base Balance & Electrolytes)
  - Chatterjea Medical Biochemistry (Ch. 41, pp. 726–734)
  - Guyton and Hall Textbook of Medical Physiology (Ch. 31, pp. 389–402; Ch. 28, pp. 339–340)
  - Harper's Illustrated Biochemistry (Ch. 2, pp. 17–24)
connections:
  - "related | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Applies buffer ratios and renal compensation to clinical disorders and ABG reports"
  - "prerequisite | Hemoglobin Metabolism and RBC Reduced Glutathione | Histidine imidazole rings make hemoglobin the major non-bicarbonate blood buffer"
  - "prerequisite | Vitamin B3 (Niacin) and Phosphorus (Phosphate) Metabolism | Phosphate provides the chief intracellular and urinary titratable acid buffer"
  - "mechanism | Adrenal Hormones, Adrenogenital Syndrome and RAAS | Aldosterone stimulates collecting duct alpha-intercalated cell H+-ATPase acid secretion"
  - "prerequisite | Histology of Urinary System | Proximal tubule and collecting duct intercalated cells mediate renal acid-base transport"
  - "mechanism | Carbonic Anhydrase | Essential enzyme driving both RBC CO2 buffering and proximal tubular HCO3- reabsorption"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **normal arterial & venous blood pH**, the **Henderson–Hasselbalch equation** (20:1 $HCO_3^-:H_2CO_3$ ratio), the **three lines of defense** against pH shifts, all **blood & body buffer systems** (**bicarbonate**, **phosphate**, and **protein/hemoglobin** with isohydric $CO_2$ transport), and the **four renal mechanisms of acid-base regulation** (filtered $HCO_3^-$ reabsorption, titratable phosphate acidity, PCT **glutamine ammoniagenesis**, and **$\alpha$- vs. $\beta$-intercalated cell** $H^+$ and $HCO_3^-$ secretion).
> **Viva Core:** Normal arterial pH is ==**7.35–7.45** (mean **7.40**, $[H^+] = 40\text{ nmol/L}$)== maintained by a ==**20:1** $[HCO_3^-]:[H_2CO_3]$ ratio==; the **bicarbonate system** dominates ECF buffering (~65%) because it is an **open physiological system**; **hemoglobin** is the strongest non-bicarbonate blood buffer (histidine imidazole $pK_a \approx 6.8$); and kidneys regulate acid-base long-term by reclaiming filtered $HCO_3^-$ in the PCT, generating **new $HCO_3^-$** via phosphate & $NH_4^+$ excretion, and secreting $HCO_3^-$ via **$\beta$-intercalated cells** in alkalosis.

---

## 1. Normal Blood pH & The Henderson–Hasselbalch Equation

Cellular metabolism continuously produces two categories of acid:
1. **Volatile acid (~15,000–20,000 mmol/day):** $CO_2$ (hydrated to $H_2CO_3$), eliminated exclusively by the **lungs**.
2. **Non-volatile ("fixed") acids (~50–80 mEq/day):** Sulfuric acid (from sulfur amino acids Cys/Met), phosphoric acid (from phospholipids/nucleic acids), lactic acid, ketoacids, and uric acid — eliminated exclusively by the **kidneys**.

### Physiological pH Reference Values

| Fluid Compartment | Normal pH Range | Key Notes |
| :--- | :--- | :--- |
| **Arterial Blood** | **==7.35–7.45==** *(mean **7.40**)* | $[H^+] = 40\text{ nmol/L}$ ($40\text{ nEq/L}$); **Acidemia** $< 7.35$, **Alkalemia** $> 7.45$ |
| **Venous Blood** | **7.32–7.38** *(mean ~7.35)* | Slightly more acidic due to metabolically produced $CO_2$ |
| **Intracellular Fluid (ICF)** | **~6.8–7.2** *(mean ~7.05)* | Lower than ECF due to cellular metabolic acid production |
| **Urine** | **4.5–8.0** *(typical ~6.0)* | Minimal urinary pH achievable by collecting duct is **~4.5** |
| **Life-Compatible Blood pH Limits** | **~6.80–7.80** | Severe enzyme denaturation, CNS coma, and cardiac arrest outside this range |

### The Henderson–Hasselbalch Equation (Bicarbonate System)

For the bicarbonate–carbonic acid buffer pair ($pK_a = 6.1$ at $37^\circ\text{C}$, $CO_2$ solubility coefficient $\alpha = 0.03\text{ mmol}\cdot\text{L}^{-1}\cdot\text{mmHg}^{-1}$):

$$\text{pH} = pK_a + \log_{10} \frac{[\text{HCO}_3^-]}{[\text{H}_2\text{CO}_3]} = 6.1 + \log_{10} \frac{[\text{HCO}_3^-]}{0.03 \times P\text{CO}_2}$$

Substituting normal arterial values ($[\text{HCO}_3^-] = 24\text{ mEq/L}$, $P\text{CO}_2 = 40\text{ mmHg} \implies 0.03 \times 40 = 1.2\text{ mmol/L}$):

$$\text{pH} = 6.1 + \log_{10} \left(\frac{24}{1.2}\right) = 6.1 + \log_{10}(20) = 6.1 + 1.30 = \mathbf{7.40}$$

- **Core Clinical Takeaway:** Blood pH depends on the **==ratio==** of $[\text{HCO}_3^-]$ (**metabolic / renal component**) to $P\text{CO}_2$ (**respiratory / pulmonary component**). As long as the ==**20 : 1 ratio**== is preserved, pH stays near 7.40.

---

## 2. Three Lines of Defense Against Acid-Base Disturbances

| Line of Defense | Mechanism | Onset / Timeline | Capacity & Role |
| :--- | :--- | :--- | :--- |
| **1st Line: Chemical Buffers** *(ECF & ICF)* | Bicarbonate, Hemoglobin, Plasma proteins, Phosphate | **Immediate (Fraction of a second)** | Instantaneous first-aid; **binds/releases $H^+$** to blunt pH swings, but **cannot eliminate** acid or base from the body |
| **2nd Line: Respiratory System** *(Lungs)* | Medullary & carotid chemoreceptors adjust alveolar ventilation ($\dot{V}_A$) to alter $P\text{CO}_2$ | **Rapid (Minutes — 1 to 15 min; peaks 12–24 h)** | **~50–75% effective** (2× buffering power of all chemical buffers combined); regulates volatile $CO_2$ only |
| **3rd Line: Renal System** *(Kidneys)* | Reabsorbs filtered $HCO_3^-$, excretes $H^+$ (titratable acid & $NH_4^+$), or secretes $HCO_3^-$ | **Slow (Hours to 3–5 days for full adaptation)** | **Most powerful & definitive line**; only system capable of eliminating **non-volatile (fixed) acids** and restoring depleted $HCO_3^-$ |

---

## 3. Blood & Body Buffer Systems

A **buffer** is a mixture of a **weak acid** ($HA$) and its **conjugate base salt** ($A^-$) that resists pH changes upon addition of strong acid or base. Buffering power is maximal when $\text{pH} = pK_a \pm 1$.

### Comparison of the 3 Major Physiological Buffer Systems

| Buffer System | Conjugate Pair ($HA / A^-$) | $pK_a$ | Primary Site & Share | Key Viva Highlights |
| :--- | :--- | :--- | :--- | :--- |
| **1. Bicarbonate Buffer** | $H_2CO_3 / NaHCO_3$ *(dissolved $CO_2 / HCO_3^-$)* | **6.1** | **==Primary ECF / Plasma buffer==** (~65% of blood buffering; ~53% of total body chemical buffering) | Effective despite $pK_a$ (6.1) being 1.3 units below blood pH (7.4) **ONLY because it is an ==open system==**: lungs blow off $CO_2$ and kidneys regulate $HCO_3^-$. Plasma $HCO_3^-$ (~24 mEq/L) represents the body's **==alkali reserve==**. |
| **2. Phosphate Buffer** | $NaH_2PO_4 / Na_2HPO_4$ ($H_2PO_4^- / HPO_4^{2-}$) | **6.8** | **Minor in plasma** (~1–2%; low plasma concentration ~1 mmol/L), but **==major ICF & urinary tubular buffer==** | $pK_a$ (6.8) is ideal for intracellular pH (~7.0) and renal tubular fluid (pH 6.0–7.4), where phosphate becomes highly concentrated as water is reabsorbed. Plasma $HPO_4^{2-}:H_2PO_4^-$ ratio = **4:1** $\to$ urine **1:9**. |
| **3. Protein & Hemoglobin Buffer** | $H\text{-Prot} / \text{Prot}^-$ & **$HHb / Hb^-$** | **~6.8** *(Histidine imidazole group)* | **==ICF (~75% of all chemical buffering)==**; **Hemoglobin** is the **==#1 non-bicarbonate blood buffer==** (~30% of blood buffering; ~6× capacity of plasma proteins) | Rich in **histidine** residues (38 per Hb tetramer; imidazole side chain $pK_a \approx 6.8$). **Deoxyhemoglobin ($HHb$)** is a weaker acid (better $H^+$ acceptor) than **oxyhemoglobin ($HbO_2$)** $\to$ enables **isohydric transport of $CO_2$**. |

### Hemoglobin & Isohydric Transport of $CO_2$ (Viva Favorite!)

![[Biochem - Hemoglobin Buffer Isohydric CO2 Transport.webp|430]]
*Isohydric buffering of metabolic $CO_2$ by hemoglobin: in peripheral tissues, unloading $O_2$ converts $HbO_2^-$ into weaker acid deoxy-$Hb$ ($HHb$) which avidly absorbs $H^+$ from $H_2CO_3$ dissociation; in the lungs, oxygenation releases $H^+$ to regenerate $CO_2$ for exhalation (Chatterjea Fig. 41.1).*

- **Why venous blood pH changes by only ~0.04 despite carrying massive $CO_2$:**
  - **In Tissues:** $CO_2$ enters RBCs $\xrightarrow{\text{CA}} H_2CO_3 \to H^+ + HCO_3^-$. Simultaneously, $HbO_2$ unloads $O_2$ (Bohr effect), turning into **deoxyhemoglobin**, whose histidine imidazole groups become *less acidic* and immediately mop up the released $H^+$ ($Hb^- + H^+ \to HHb$). Meanwhile, $HCO_3^-$ exits RBCs into plasma in exchange for $Cl^-$ (**Hamburger chloride shift** via Band 3 exchanger).
  - **In Lungs:** $O_2$ binds $HHb \to HbO_2^- + H^+$ (Haldane effect). The released $H^+$ combines with entering $HCO_3^- \to H_2CO_3 \xrightarrow{\text{CA}} H_2O + CO_2 \uparrow$ (exhaled).

---

## 4. Role of Kidneys in Acid-Base Balance & Bicarbonate Handling

Every day, the glomeruli filter **~4,320 mEq of $HCO_3^-$** ($180\text{ L/day} \times 24\text{ mEq/L}$) — **~99.9% must be reclaimed** (otherwise catastrophic metabolic acidosis ensues) — PLUS the kidneys must excrete **~50–80 mEq/day of non-volatile fixed $H^+$** while generating **50–80 mEq/day of ==new $HCO_3^-$==** to replenish consumed plasma alkali reserve.

### Summary of the 4 Renal Acid-Base Mechanisms

| Renal Mechanism | Nephron Site | Key Enzymes / Transporters | Net Effect on Body Acid-Base |
| :--- | :--- | :--- | :--- |
| **1. Reabsorption of Filtered $HCO_3^-$** | **PCT (~85%)**, TAL (~10%), Distal/CD (~5%) | Apical **$Na^+/H^+$ exchanger (NHE3)**, luminal **CA IV** & cytosolic **CA II**, basolateral **$3\,HCO_3^-/Na^+$ cotransporter** | **Reclaims filtered $HCO_3^-$** *(net **ZERO** $H^+$ excreted; net **ZERO** new $HCO_3^-$ gained)* |
| **2. Titratable Acidity (Phosphate Buffer)** | Distal tubule & Collecting duct | Apical **$H^+$-ATPase** & $H^+/K^+$-ATPase; luminal $HPO_4^{2-} + H^+ \to H_2PO_4^-$ | Excretes ~10–30 mEq/day $H^+$ + **generates ==new $HCO_3^-$==** *(limited by filtered $PO_4^{3-}$)* |
| **3. Ammoniagenesis ($NH_4^+$ Excretion)** | **PCT** *(synthesis from glutamine)* $\to$ TAL/CD *(trapping & excretion)* | Mitochondrial **==Glutaminase==** & Glutamate dehydrogenase; NHE3 ($NH_4^+$ for $Na^+$) | Excretes ~30–50 mEq/day normally; **adaptive powerhouse in chronic acidosis (increases up to 10-fold, > 300–500 mEq/day!)** + generates **==new $HCO_3^-$==** |
| **4. Collecting Duct Intercalated Cell Regulation** | Cortical & medullary **Collecting Duct** | **$\alpha$-intercalated cells** (apical $H^+$-ATPase, $H^+/K^+$-ATPase) vs. **$\beta$-intercalated cells** (apical **$Cl^-/HCO_3^-$ pendrin**) | **$\alpha$-cells:** secrete $H^+$, reclaim $HCO_3^-$ (**acidosis**)<br/>**$\beta$-cells:** **==secrete $HCO_3^-$==**, reclaim $H^+$ (**alkalosis**) |

---

### Mechanism 1: Proximal Tubular Reabsorption of Filtered $HCO_3^-$

![[Biochem - Renal Bicarbonate Reabsorption.webp|430]]
*Reabsorption of filtered $NaHCO_3$ in proximal convoluted tubular cells: intracellular carbonic anhydrase generates $H^+$ (secreted via $Na^+/H^+$ exchange) and $HCO_3^-$ (returned to blood); luminal $H_2CO_3$ dehydrates to $CO_2 + H_2O$ which diffuse back into the cell (Chatterjea Fig. 41.2).*

- **Why $HCO_3^-$ cannot cross directly:** The apical membrane is impermeable to $HCO_3^-$. Instead:
  1. Secreted $H^+$ (via apical **NHE3** $Na^+/H^+$ antiporter) combines with filtered $HCO_3^-$ in the lumen $\to H_2CO_3 \xrightarrow{\text{Brush-border CA IV}} CO_2 + H_2O$.
  2. Neutral $CO_2$ diffuses freely into the PCT cell $\xrightarrow{\text{Cytosolic CA II}} H_2CO_3 \to H^+ + HCO_3^-$.
  3. The newly formed $HCO_3^-$ exits basolaterally into peritubular blood ($Na^+/3\,HCO_3^-$ cotransporter), while $H^+$ is recycled back into the lumen.
- **Clinical Pharmacology Link:** **==Acetazolamide==** (carbonic anhydrase inhibitor) blocks both luminal CA IV and cytosolic CA II $\to$ impairs PCT $HCO_3^-$ reabsorption $\to$ **alkaline urine ($NaHCO_3$ diuresis)** and **normal anion gap metabolic acidosis** *(mimics Type 2 Proximal RTA)*.

### Mechanism 2: Excretion of Titratable Acidity (Urinary Phosphate)
- Once all filtered $HCO_3^-$ is reabsorbed, further $H^+$ secreted in the distal nephron titrates filtered **alkaline phosphate ($HPO_4^{2-}$)** into **acid phosphate ($H_2PO_4^-$)**, which is impermeant and excreted in urine:
  $$Na_2HPO_4 + H^+ \longrightarrow NaH_2PO_4\text{ (excreted)} + Na^+\text{ (reabsorbed with NEW } HCO_3^-\text{)}$$
- Each $H^+$ excreted as $H_2PO_4^-$ leaves behind **one ==new $HCO_3^-$==** that enters systemic blood.
- Because urinary pH cannot fall below **4.5** (the gradient limit of distal $H^+$-ATPase), urinary buffers ($HPO_4^{2-}$ and $NH_3$) are essential; otherwise excreting 80 mEq of free $H^+$ at pH 4.5 would require ~2,600 L of urine/day!

### Mechanism 3: Ammoniagenesis & $NH_4^+$ Excretion (Adaptive Acidosis Defense)

![[Biochem - Renal Ammonia Mechanism.webp|430]]
*Renal ammonia buffering mechanism showing enzymatic cleavage of glutamine by glutaminase to produce $NH_3$, diffusion into tubular filtrate to trap secreted $H^+$ as impermeant $NH_4^+$ (excreted as $NH_4Cl$), and simultaneous generation of new $NaHCO_3$ into blood (Chatterjea Fig. 41.4).*

- **Primary Biochemistry (in PCT Mitochondria):** Each molecule of plasma **==glutamine==** is deaminated by **==glutaminase==** (to glutamate + $NH_4^+$) and **glutamate dehydrogenase** (to $\alpha$-ketoglutarate + $NH_4^+$); metabolism of $\alpha$-ketoglutarate yields **$2\,HCO_3^-$** returned to blood:
  $$\text{Glutamine} \xrightarrow{\text{Glutaminase + GDH}} 2\,NH_4^+\text{ (secreted via NHE3)} + 2\,\mathbf{HCO_3^-}\text{ (NEW to blood)}$$
- **Distal Diffusion Trapping:** In the collecting duct, lipid-soluble **$NH_3$** diffuses into the lumen and binds secreted $H^+$ to form lipid-insoluble **$NH_4^+$** (which is "trapped" in urine and excreted as $NH_4Cl$).
- **Why It Is Crucial in Chronic Acidosis:** Unlike phosphate (fixed by dietary intake/GFR), renal **glutaminase** is strongly upregulated by chronic acidemia, allowing $NH_4^+$ excretion — and new $HCO_3^-$ synthesis — to **increase up to 10-fold**.

### Mechanism 4: Collecting Duct $\alpha$- vs. $\beta$-Intercalated Cells (Bicarbonate Secretion!)

```mermaid
flowchart LR
    subgraph Acidosis["Acidosis -> Type A (alpha)-Intercalated Cell"]
        A1["CO2 + H2O -> H2CO3 -> H+ + HCO3-"]
        A1 -->|"Apical H+-ATPase & H+/K+-ATPase"| A2["Lumen: Secretes H+ (acidifies urine to pH 4.5)"]
        A1 -->|"Basolateral Cl-/HCO3- (AE1)"| A3["Blood: Reabsorbs NEW HCO3-"]
    end
    subgraph Alkalosis["Alkalosis -> Type B (beta)-Intercalated Cell"]
        B1["CO2 + H2O -> H2CO3 -> H+ + HCO3-"]
        B1 -->|"Apical Cl-/HCO3- (Pendrin)"| B2["Lumen: SECRETES HCO3- (alkalinizes urine)"]
        B1 -->|"Basolateral H+-ATPase"| B3["Blood: Reabsorbs H+"]
    end
```

- **Type A ($\alpha$)-Intercalated Cells** *(active in **acidosis**)*: Have apical **$H^+$-ATPase** (stimulated by **aldosterone**) and **$H^+/K^+$-ATPase** pumping $H^+$ into urine while exporting **$HCO_3^-$** basolaterally into blood via **AE1** ($Cl^-/HCO_3^-$ exchanger). Defect $\implies$ **Type 1 (Distal) RTA**.
- **Type B ($\beta$)-Intercalated Cells** *(active in **alkalosis** — mirror image polarity!)*: Possess apical **$Cl^-/HCO_3^-$ exchanger (==pendrin==)** that **==actively secretes $HCO_3^-$ into the urine==** while a basolateral **$H^+$-ATPase** pumps $H^+$ back into the blood to correct alkalemia. *(Note: requires luminal $Cl^-$ delivery — which is why **$Cl^-$ depletion from vomiting impairs pendrin $HCO_3^-$ secretion** and perpetuates metabolic alkalosis!)*

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: What is normal arterial blood pH, and what ratio of $HCO_3^-$ to $H_2CO_3$ maintains it?**
>    - **A:** Normal arterial pH is **7.35–7.45** (mean **7.40**, $[H^+] = 40\text{ nmol/L}$), maintained by a **20 : 1** ratio of $[HCO_3^-]$ (24 mEq/L) to $[H_2CO_3]$ ($0.03 \times 40 = 1.2\text{ mmol/L}$) in the Henderson–Hasselbalch equation ($6.1 + \log 20 = 7.40$).
> 2. **Q: Why is the bicarbonate buffer the best ECF buffer even though its $pK_a$ (6.1) is far from blood pH (7.4)?**
>    - **A:** Because it operates as an **open physiological system** in vivo: its acid component ($CO_2$) is continuously blown off by the **lungs**, and its base component ($HCO_3^-$) is actively regulated by the **kidneys**, plus it is present in high concentration (~24 mEq/L).
> 3. **Q: Why is hemoglobin such an effective blood buffer, and what is isohydric $CO_2$ transport?**
>    - **A:** Hemoglobin has abundant **histidine** residues (38/tetramer) whose **imidazole ring** has a $pK_a \approx 6.8$ close to physiological pH. Moreover, **deoxyhemoglobin** is a weaker acid than **oxyhemoglobin**, so as Hb releases $O_2$ in tissues, it avidly binds $H^+$ generated from metabolic $CO_2$ with minimal venous pH drop (**isohydric transport**).
> 4. **Q: Where is the majority of filtered bicarbonate reabsorbed, and does this process excrete net acid?**
>    - **A:** **~85%** of filtered $HCO_3^-$ is reabsorbed in the **proximal convoluted tubule (PCT)** via NHE3 and luminal/cytosolic carbonic anhydrase. It causes **net ZERO acid excretion** and **zero new $HCO_3^-$ generation** — it simply prevents urinary loss of filtered $HCO_3^-$.
> 5. **Q: How do the kidneys generate "NEW" bicarbonate to replace alkali consumed by fixed acids?**
>    - **A:** By excreting secreted $H^+$ buffered by non-bicarbonate urinary acceptors: (1) **Phosphate titratable acidity** ($HPO_4^{2-} \to H_2PO_4^-$) and (2) **Ammoniagenesis** (PCT **glutaminase** converts **glutamine $\to 2\,NH_4^+ + 2\text{ new } HCO_3^-$**).
> 6. **Q: How do the kidneys excrete excess bicarbonate during metabolic alkalosis?**
>    - **A:** First, filtered $HCO_3^-$ exceeds the proximal tubular reabsorptive threshold (overflow); second, **$\beta$-intercalated cells** in the collecting duct actively **secrete $HCO_3^-$** into the lumen via the apical **$Cl^-/HCO_3^-$ exchanger (pendrin)** while pumping $H^+$ into blood via a basolateral $H^+$-ATPase.
> 7. **Q: What is the mechanism of acetazolamide on renal acid-base balance?**
>    - **A:** Acetazolamide inhibits PCT **carbonic anhydrase**, blocking $HCO_3^-$ reabsorption $\to$ urinary loss of $NaHCO_3$ (**alkaline urine**) and **normal anion gap (hyperchloremic) metabolic acidosis**.
