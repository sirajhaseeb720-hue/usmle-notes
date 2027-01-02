---
title: "Micturition Reflex, Edema and Renal Acid-Base Balance"
aliases:
  - "Micturition Reflex"
  - "Cystometrogram"
  - "Atonic Bladder"
  - "Edema"
  - "Renal Acid-Base Balance"
  - "Acid-Base Buffers"
date: 2027-01-02
tags:
  - college
  - physiology/renal
  - viva
sources:
  - "Important Viva Questions (2nd Year MBBS — Physiology: Renal Physiology & Body Fluids)"
  - "Guyton & Hall Textbook of Medical Physiology, 13th Ed., Ch. 25 (Edema, pp. 316–320), Ch. 26 (Micturition, pp. 328–331), & Ch. 31 (Acid-Base Regulation, pp. 409–421)"
connections:
  - "prerequisite | Urinary Bladder | Gross anatomy of detrusor, trigone, and urethral sphincters"
  - "prerequisite | Renal Functions, GFR, Renal Blood Flow and Tubuloglomerular Feedback | Capillary Starling forces and renal fluid filtration baseline"
  - "related | Tubular Transport, Countercurrent Mechanism and Urine Concentration | Intercalated cells execute distal H+ secretion and HCO3- handling"
  - "compare | Acid-Base Homeostasis, Buffer Systems and Renal Regulation | Biochemistry companion covering blood buffers and Henderson-Hasselbalch equation"
  - "disease | Acid-Base Disorders, ABG Interpretation and Potassium Imbalance | Clinical metabolic and respiratory acidosis/alkalosis compensation patterns"
  - "mechanism | Plasma Proteins and Ehlers-Danlos Syndrome | Hypoalbuminemia reduces plasma oncotic pressure causing extracellular edema"
  - "related | Adrenal Hormones, Adrenogenital Syndrome and RAAS | RAAS sodium and water retention worsens cardiac and renal edema"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Mandatory Viva Topics Covered (100%):**
> 1. **Micturition reflex** (bladder anatomy, autonomic/somatic innervation, self-regenerative sacral reflex arc, pontine & cortical control)
> 2. **Cystometrogram / Cystogram** (Guyton pressure-volume curve phases Ia, Ib, II & micturition contraction spikes)
> 3. **Atonic bladder** (sensory afferent lesion → overflow incontinence; contrasted with automatic & uninhibited neurogenic bladder)
> 4. **Edema** (intracellular vs. extracellular edema, 4 Starling-force physiological causes, and ~17 mm Hg safety factors)
> 5. **Acid-base balance role & major buffers for decreased pH** (normal pH 7.4, 3 lines of defense — chemical buffers, respiratory center, and renal $\text{HCO}_3^-$ reabsorption / titratable acid / ammoniagenesis)
>
> **Core Viva Takeaway:** **Micturition** is a ==self-regenerative sacral (S2–S4) parasympathetic reflex== voluntarily gated by higher centers and abolished by sensory dorsal root damage (**atonic bladder → overflow incontinence**); **extracellular edema** requires overcoming ==~17 mm Hg of tissue safety factors==; and defense against **acidosis ($\downarrow$ pH)** progresses from ==chemical buffers (seconds)== → ==lungs (minutes)== → ==kidneys (hours–days, via titratable phosphate & dominant $\text{NH}_4^+$ ammoniagenesis)==.

---

## 1. Micturition Reflex

**Micturition** is the process by which the urinary bladder empties when it becomes filled, proceeding in two steps: (1) progressive filling until wall tension crosses threshold, triggering (2) the **micturition reflex**, an autonomic spinal cord reflex facilitated or inhibited by the brainstem and cerebral cortex.

### Functional Anatomy & Nerve Supply of the Bladder (Guyton Ch. 26)
- **Detrusor muscle:** Smooth muscle of the bladder body; its fibers fuse into a functional syncytium so contraction raises intravesical pressure uniformly to 40–60 mm Hg.
- **Internal urethral sphincter (bladder neck):** Smooth muscle + elastic tissue whose natural tone keeps the posterior urethra empty until bladder pressure exceeds threshold.
- **External urethral sphincter:** ==Voluntary skeletal muscle== in the urogenital diaphragm under conscious somatic control.

| Nerve Pathway | Spinal Segments | Type | Target & Physiological Action |
| :--- | :--- | :--- | :--- |
| **Pelvic nerves** | ==Sacral S2–S3 (S2–S4)== | **Parasympathetic** (motor) + **Sensory** (stretch afferents) | **Primary nerve of micturition:** sensory fibers detect wall/posterior urethral stretch; motor fibers ==contract detrusor== & passively open internal sphincter |
| **Hypogastric nerves** | ==Lumbar L2== (T11–L2) | **Sympathetic** (+ pain/fullness afferents) | Innervates bladder blood vessels; promotes **storage/filling** (relaxes detrusor via $\beta_3$, constricts internal sphincter via $\alpha_1$); little role in emptying |
| **Pudendal nerves** | ==Sacral S2–S4== | **Somatic motor** | Controls ==voluntary skeletal external urethral sphincter== (tonically contracts to hold urine; inhibited during voiding) |

### The Self-Regenerative Micturition Reflex Arc

```mermaid
flowchart TD
    Fill["Bladder fills to ~300-400 mL"] --> Stretch["Stretch receptors in bladder wall and posterior urethra fire"]
    Stretch --> Aff["Sensory afferent signals via Pelvic Nerves to Sacral Cord (S2-S4)"]
    Aff --> Eff["Parasympathetic efferent discharge via Pelvic Nerves"]
    Eff --> Det["Detrusor muscle contracts -> intravesical pressure spikes"]
    Det -->|"Self-regenerative positive feedback"| Stretch
    Det --> Pud["Secondary reflex inhibits Pudendal Nerve -> External sphincter relaxes"]
    Pud --> Void["URINATION (if stronger than voluntary cortical inhibition)"]
```

- **Self-regenerative cycle:** Initial detrusor contraction further stretches wall/posterior urethral receptors → stronger afferent discharge → stronger reflex detrusor contraction until pressure peaks, sustains briefly, and then **fatigues** (followed by a refractory period of a few minutes to >1 hour if voiding did not occur).
- **Higher Brain Control:**
  - **Pontine centers (Barrington's nucleus / pontine micturition center):** Strong facilitative and inhibitory coordination of detrusor contraction with sphincter relaxation.
  - **Cerebral cortex:** Keeps the sacral reflex **tonically inhibited** and maintains voluntary pudendal contraction of the external sphincter until socially convenient.
  - **Voluntary initiation:** Contracting the **abdominal muscles** raises bladder pressure, forcing urine into the bladder neck/posterior urethra → triggers stretch receptors → activates the micturition reflex while cortex simultaneously inhibits the external sphincter (normally leaving **<5–10 mL** residual urine).

> [!tip] Ureterorenal Reflex (Bonus Viva Pearl — Guyton p. 329)
> Oblique entry of the ureters through the detrusor prevents **vesicoureteral reflux**. If a ureteral stone blocks a ureter, intense pain signals trigger a sympathetic reflex that constricts renal arterioles and **decreases urine output** from the blocked kidney (**ureterorenal reflex**).

---

## 2. Cystometrogram (Cystogram)

A **cystometrogram** is a graphical plot of **intravesical pressure ($\text{cm H}_2\text{O}$)** against **bladder volume (mL)** during progressive filling.

![[Physio Renal - Normal Cystometrogram.webp|420]]
*Guyton Fig. 26-8: Normal basal cystometrogram (solid red curve) with superimposed acute micturition contraction spikes (dashed lines).*

| Phase | Bladder Volume | Intravesical Pressure | Physiological Mechanism |
| :--- | :--- | :--- | :--- |
| **Phase Ia** | ==0–50 mL== | Slight initial rise from **0 → 5–10 $\text{cm H}_2\text{O}$** | Initial slight stretching of the empty bladder wall |
| **Phase Ib (Plateau)** | ==50–300/400 mL== | **Flat plateau** (~10 $\text{cm H}_2\text{O}$; minimal pressure rise despite 200–300 mL added) | **Intrinsic detrusor wall tone & stress-relaxation** obeying ==Laplace's law== ($P = \frac{2T}{r}$: as radius $r$ increases, wall tension $T$ adapts so pressure stays nearly constant) |
| **Phase II** | ==>300–400 mL== | **Steep, rapid rise** in basal pressure + superimposed **micturition contraction waves** (spikes >40 $\text{cm H}_2\text{O}$) | Elastic limit of bladder wall reached; powerful, increasingly frequent self-regenerative micturition reflexes trigger desire to void |

---

## 3. Atonic Bladder & Neurogenic Bladder Abnormalities

| Condition | Site of Lesion | Mechanism | Clinical Presentation |
| :--- | :--- | :--- | :--- |
| **Atonic Bladder** *(Tabetic bladder)* ★ | ==Sensory afferent fibers== from bladder to spinal cord (e.g., **tabes dorsalis** / neurosyphilis damaging dorsal roots; sacral cord crush injury) | Loss of stretch-receptor afferent signals → ==micturition reflex is completely abolished== despite intact efferents and brain pathways | Bladder loses tone, distends massively to capacity, and dribbles urine continuously a few drops at a time (**overflow incontinence**) |
| **Automatic Bladder** | Spinal cord transection ==above the sacral region== (sacral S2–S4 arc remains intact) | Initial **spinal shock** (days–weeks, requires catheterization to prevent overstretching) → later sacral reflex returns without cortical awareness | Periodic, **unannounced automatic emptying**; some patients can trigger voiding by scratching/tickling genital skin |
| **Uninhibited Neurogenic Bladder** | Partial damage in **spinal cord or brainstem** interrupting descending *inhibitory* pathways | Unopposed facilitative signals keep sacral micturition centers hyperexcitable | ==Frequent, uncontrollable urination== triggered by even small quantities of urine |

---

## 4. Edema

**Edema** is defined as the ==presence of excess fluid in the body tissues==. It occurs predominantly in the **extracellular (interstitial)** compartment, though **intracellular edema** also occurs in specific pathological states.

### Intracellular vs. Extracellular Edema (Guyton Ch. 25)
- **Intracellular Edema (3 main Guyton causes):**
  1. ==Hyponatremia== (hypo-osmotic ECF drives water osmotically into cells — dangerous in rigid skull → cerebral edema/herniation).
  2. ==Depression of tissue metabolic systems== (e.g., ischemia/hypoxia depresses $\text{Na}^+/\text{K}^+$-ATPase → intracellular $\text{Na}^+$ accumulates → osmotic cell swelling).
  3. ==Lack of adequate cellular nutrition== (and **inflammation**, which increases cell membrane permeability to $\text{Na}^+$).
- **Extracellular Edema:** Governed by the **Starling capillary filtration equation**:
  $$\text{Filtration} = K_f \times (P_c - P_{if} - \pi_c + \pi_{if})$$
  where $K_f$ = capillary filtration coefficient, $P_c$ = capillary hydrostatic pressure, $P_{if}$ = interstitial hydrostatic pressure, $\pi_c$ = plasma colloid osmotic pressure, and $\pi_{if}$ = interstitial colloid osmotic pressure.

### Four Main Physiological Causes of Extracellular Edema

| Mechanism (Starling Disturbance) | Pathophysiology | Classic Clinical Causes (Guyton Ch. 25) |
| :--- | :--- | :--- |
| **1. $\uparrow$ Capillary Hydrostatic Pressure ($P_c$)** | Forces excess fluid out of capillaries into interstitium | **Heart failure** (high venous pressure + RAAS salt/water retention; left HF → pulmonary edema), **venous obstruction / valve failure** (DVT, muscle paralysis), **excessive renal salt & water retention** (renal failure, hyperaldosteronism), arteriolar vasodilation (heat, vasodilators) |
| **2. $\downarrow$ Plasma Colloid Osmotic Pressure ($\pi_c$)** | Loss of plasma albumin reduces osmotic pull keeping water inside capillaries | **Nephrotic syndrome** (urinary protein loss), **liver cirrhosis** (failed hepatic albumin synthesis), **protein-calorie malnutrition** (kwashiorkor), **burns / denuded wounds** |
| **3. $\uparrow$ Capillary Permeability ($K_f$)** | Widened endothelial pores leak fluid *and* plasma proteins into interstitium ($\uparrow \pi_{if}$) | **Inflammation / allergic reactions** (histamine), **burns**, bacterial infections, toxins, prolonged ischemia, **vitamin C deficiency** |
| **4. Lymphatic Blockage (Lymphedema)** | Interstitial proteins cannot be cleared back to blood → $\uparrow \pi_{if}$ draws massive fluid out | **Filariasis** (*Wuchereria bancrofti* → elephantiasis, hydrocele), **post-radical mastectomy** lymph node removal, cancer, congenital lymphatic absence |

### Safety Factors Preventing Edema (Guyton Total = ~17 mm Hg)

Capillary hydrostatic pressure must normally rise by ==~17 mm Hg== (nearly double normal) before clinically overt pitting edema develops, thanks to **three protective safety factors**:

| Safety Factor | Contribution (mm Hg) | Mechanism |
| :--- | :---: | :--- |
| **1. Low tissue compliance in negative pressure range** | ==3 mm Hg== | Normal interstitial hydrostatic pressure ($P_{if}$) is **−3 mm Hg**; small fluid gains raise $P_{if}$ to 0 mm Hg, opposing further filtration |
| **2. Increased lymph flow** | ==7 mm Hg== | Lymphatics can increase drainage **10- to 50-fold** as interstitial pressure rises, carrying excess fluid away |
| **3. Washout (washdown) of interstitial proteins** | ==7 mm Hg== | High lymph flow flushes proteins out of the interstitium, lowering $\pi_{if}$ and reducing outward osmotic pull |
| **Total Safety Factor Against Edema** | ==**~17 mm Hg**== | Prevents edema until disturbances overwhelm all three defenses |

> [!note] Fluid in Potential Spaces
> Excess edema fluid accumulating in **potential spaces** (pleural, pericardial, peritoneal, synovial cavities — normally maintained at negative hydrostatic pressure) is called an **effusion**; in the peritoneal cavity it is specifically termed **ascites** (can exceed 20 L).

---

## 5. Acid-Base Balance Role & Major Buffers for Decreased pH (Acidosis)

- **Normal arterial blood pH:** ==7.40== (normal range **7.35–7.45**; $[\text{H}^+] = 40\text{ nEq/L}$). Venous blood & ISF pH = **7.35** (extra $\text{CO}_2$).
- **Survival limits:** ==pH 6.8 to 8.0==. Urine pH range: **4.5 to 8.0**.
- **Daily acid load:** Metabolism produces ~15,000 mmol/day of volatile acid ($\text{CO}_2$, blown off by lungs) plus ==~80 mEq/day of nonvolatile acids== (sulfuric & phosphoric acids from protein metabolism — eliminated **solely by the kidneys**).

### Three Lines of Defense Against Decreased pH (Acidosis)

| Defense Line | Onset Speed | Relative Power | Mechanism |
| :--- | :--- | :--- | :--- |
| **1. Chemical Acid-Base Buffers** | ==Seconds== | Immediate attenuation (binds $\text{H}^+$, does *not* remove it from body) | Bicarbonate (ECF), Phosphate (renal tubules & ICF), Proteins/Hb (ICF & RBCs) — linked by **isohydric principle** |
| **2. Respiratory Center** | ==Minutes== | 50–75% compensation (1–2× more potent than all chemical buffers combined) | $\downarrow$ pH stimulates alveolar ventilation (up to 4–5× normal) → blows off $\text{CO}_2$ → lowers $[\text{H}_2\text{CO}_3]$ and $[\text{H}^+]$ |
| **3. Renal Regulation** | ==Hours to days== | **Most powerful** (complete correction; eliminates nonvolatile acid & makes new $\text{HCO}_3^-$) | $\text{HCO}_3^-$ reabsorption + titratable acid ($\text{H}_2\text{PO}_4^-$) + **ammoniagenesis ($\text{NH}_4^+$)** |

### Major Chemical Buffers for Decreased pH (Acidosis)

1. **Bicarbonate Buffer System ($\text{H}_2\text{CO}_3 / \text{HCO}_3^-$, $\text{p}K = 6.1$):**
   - **Reaction in acidosis:** $\text{H}^+ + \text{HCO}_3^- \rightarrow \text{H}_2\text{CO}_3 \xrightarrow{\text{CA}} \text{CO}_2 \uparrow + \text{H}_2\text{O}$ (strong acid converted to weak carbonic acid; excess $\text{CO}_2$ blown off by lungs).
   - **Henderson-Hasselbalch Equation:**
     $$\text{pH} = 6.1 + \log\left(\frac{[\text{HCO}_3^-]}{0.03 \times P\text{CO}_2}\right)$$
     At normal $[\text{HCO}_3^-] = 24\text{ mEq/L}$ and $P\text{CO}_2 = 40\text{ mm Hg}$ ($0.03 \times 40 = 1.2$), ratio $= 24/1.2 = \mathbf{20:1} \implies \text{pH} = 6.1 + \log(20) = \mathbf{7.40}$.
   - **Why it is the ==most important ECF buffer== despite $\text{p}K = 6.1$ being far from 7.4:** It is an **open buffer system** whose two components are independently regulated — **lungs** control $P\text{CO}_2$ and **kidneys** control $[\text{HCO}_3^-]$.

2. **Phosphate Buffer System ($\text{H}_2\text{PO}_4^- / \text{HPO}_4^{2-}$, $\text{p}K = 6.8$):**
   - **Reaction in acidosis:** $\text{HCl} + \text{Na}_2\text{HPO}_4 \rightarrow \text{NaH}_2\text{PO}_4 + \text{NaCl}$.
   - Minor in ECF (concentration only ~8% of $\text{HCO}_3^-$), but ==major buffer in **renal tubular fluid** and **intracellular fluid**== because (a) phosphate concentrates greatly in tubules as water is reabsorbed, and (b) tubular/ICF pH is close to its ideal $\text{p}K$ of **6.8**.

3. **Protein Buffer System (Intracellular Proteins & Hemoglobin):**
   - ==Most plentiful buffer in the entire body== (accounts for ~60–70% of total chemical buffering) due to massive intracellular concentration and histidine imidazole $\text{p}K$ values near ICF pH.
   - **Hemoglobin** in RBCs rapidly buffers $\text{H}^+$ from tissue $\text{CO}_2$ (other tissue cells take several hours to equilibrate $\text{H}^+/\text{HCO}_3^-$ across cell membranes).

> [!tip] Isohydric Principle
> Because all body buffers share the same common $\text{H}^+$ pool, changing the balance of one buffer automatically shifts all other buffers simultaneously: $[\text{H}^+] = K_1\frac{[\text{HA}_1]}{[\text{A}_1^-]} = K_2\frac{[\text{HA}_2]}{[\text{A}_2^-]} = K_3\frac{[\text{HA}_3]}{[\text{A}_3^-]}$.

### Renal Regulation of Acidosis (3 Mechanisms)

The kidneys filter **4320 mEq/day of $\text{HCO}_3^-$** ($180\text{ L/day} \times 24\text{ mEq/L}$) and must secrete **4320 mEq/day of $\text{H}^+$** to reclaim it, *plus* **~80 mEq/day** extra $\text{H}^+$ to excrete daily nonvolatile acids (**4400 mEq/day total $\text{H}^+$ secreted**). Because urine pH cannot drop below **4.5** (max free $[\text{H}^+] = 0.03\text{ mEq/L}$), excess $\text{H}^+$ **must** be excreted bound to urinary buffers (**phosphate** and **ammonia**).

![[Physio Renal - Renal Phosphate and Ammonia Acid-Base Buffers.webp|580]]
*Guyton Figs. 31-7 & 31-8: Generation of **new $\text{HCO}_3^-$** during acidosis — (left) buffering of secreted $\text{H}^+$ by filtered phosphate ($\text{NaHPO}_4 \to \text{NaH}_2\text{PO}_4$) and (right) proximal tubular glutamine metabolism producing $2\,\text{NH}_4^+$ (excreted) and $2\,\text{HCO}_3^-$ (returned to blood).*

1. **Reabsorption of Filtered $\text{HCO}_3^-$ (Conserves existing buffer — no *new* $\text{HCO}_3^-$):**
   - **~85% in PCT** (3672 mEq/day) + **10% in TAL** via secondary active **$\text{Na}^+/\text{H}^+$ exchange (NHE3)**; **~4.9% in late DCT/CD** via **Type A intercalated cell** primary active **$\text{H}^+$-ATPase & $\text{H}^+/\text{K}^+$-ATPase** (can lower urine pH to 4.5).
2. **Titratable Acid Excretion — Phosphate Buffer (Generates *new* $\text{HCO}_3^-$):**
   - Once all luminal $\text{HCO}_3^-$ is reabsorbed, excess secreted $\text{H}^+$ combines with filtered $\text{HPO}_4^{2-} \to \text{H}_2\text{PO}_4^-$ (excreted as $\text{NaH}_2\text{PO}_4$).
   - Each $\text{H}^+$ buffered by phosphate adds ==1 **new** $\text{HCO}_3^-$== to peritubular blood!
   - Normally handles **30–40 mEq/day** (limited by filtered phosphate). Measured by titrating urine back to pH 7.4 with NaOH.
3. **Ammonia / Ammonium Buffer System — Ammoniagenesis (==Dominant adaptive mechanism in chronic acidosis==):**
   - **PCT, TAL & DCT:** Each molecule of **glutamine** (from liver amino acid metabolism) is metabolized to ==$2\,\text{NH}_4^+ + 2\,\text{HCO}_3^-$==. $\text{NH}_4^+$ is secreted into the lumen via $\text{Na}^+/\text{NH}_4^+$ exchange, while ==2 **new** $\text{HCO}_3^-$== enter the blood.
   - **Collecting duct:** Lipid-soluble $\text{NH}_3$ diffuses into the lumen and traps secreted $\text{H}^+$ as impermeable $\text{NH}_4^+$ ("diffusion trapping"), excreted as $\text{NH}_4\text{Cl}$.
   - Accounts for ~50% of normal acid excretion, but in **chronic acidosis**, glutamine metabolism upregulates dramatically to excrete up to ==**500 mEq/day** of $\text{NH}_4^+$==! *(Not included in titratable acid because $\text{p}K$ of $\text{NH}_3/\text{NH}_4^+$ is 9.2.)*

$$\text{Net Acid Excretion (NAE)} = \text{NH}_4^+\text{ excretion} + \text{Titratable acid} - \text{HCO}_3^-\text{ excretion}$$

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Which nerves control the urinary bladder, and which one is the primary nerve of micturition?**
>    **Pelvic nerves (parasympathetic S2–S3/S4)** are the primary nerves (sensory stretch + detrusor contraction); **hypogastric nerves (sympathetic L2)** supply blood vessels/filling; **pudendal nerves (somatic S2–S4)** voluntarily control the external urethral sphincter.
> 2. **Why is the micturition reflex called "self-regenerative"?**
>    Initial reflex detrusor contraction further stretches bladder wall and posterior urethral stretch receptors, generating even stronger afferent impulses and progressively stronger detrusor contractions until the reflex peaks and fatigues.
> 3. **Describe the three phases of a normal cystometrogram and explain Phase Ib.**
>    **Phase Ia** (0–50 mL): slight rise to 5–10 $\text{cm H}_2\text{O}$; **Phase Ib** (50–300/400 mL): flat plateau due to intrinsic detrusor tone adaptation (**Laplace's law**); **Phase II** (>400 mL): steep rise with superimposed micturition contraction spikes.
> 4. **What causes an atonic bladder, and what is its hallmark clinical sign?**
>    Destruction of **sensory afferent nerve fibers** from the bladder to the spinal cord (e.g., **tabes dorsalis** / sacral dorsal root crush) abolishes the micturition reflex → bladder overfills and dribbles continuously (**overflow incontinence**).
> 5. **List the 4 physiological causes of extracellular edema with one classic example each.**
>    (1) $\uparrow$ Capillary hydrostatic pressure (*heart failure*), (2) $\downarrow$ Plasma oncotic pressure (*nephrotic syndrome / cirrhosis*), (3) $\uparrow$ Capillary permeability (*burns / histamine allergy*), (4) Lymphatic obstruction (*filariasis / post-mastectomy*).
> 6. **What are the three safety factors that prevent edema, and what is their total value?**
>    Low tissue compliance in the negative pressure range (**3 mm Hg**) + increased lymph flow (**7 mm Hg**) + washout of interstitial proteins (**7 mm Hg**) = **~17 mm Hg total**.
> 7. **What are the three lines of defense against decreased blood pH (acidosis) and their onset times?**
>    (1) **Chemical buffers** (*seconds*), (2) **Respiratory center** (*minutes*), and (3) **Kidneys** (*hours to days* — slowest but most powerful).
> 8. **Why is the bicarbonate buffer system the most important ECF buffer even though its $\text{p}K$ (6.1) is far from blood pH (7.4)?**
>    Because it is an **open buffer system** whose two components are independently regulated — the **lungs** regulate $P\text{CO}_2$ and the **kidneys** regulate $[\text{HCO}_3^-]$.
> 9. **Which renal buffer system is the dominant adaptive mechanism in chronic acidosis, and what substrate does it use?**
>    The **ammonia/ammonium ($\text{NH}_4^+$) buffer system** using **glutamine** in PCT cells ($1\text{ glutamine} \to 2\,\text{NH}_4^+\text{ excreted} + 2\text{ new HCO}_3^-\text{ to blood}$), capable of excreting up to **500 mEq/day** of acid.
