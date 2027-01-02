---
title: Urea Cycle, Hyperammonemia and Citrullinemia
aliases:
  - Krebs-Henseleit Cycle
  - Ornithine Cycle
  - Hyperammonemia
  - Citrullinemia
  - Urea Cycle Disorders
date: 2027-01-02
tags:
  - college
  - biochemistry
  - amino-acids-and-proteins
  - viva
  - urea-cycle
  - hyperammonemia
  - citrullinemia
sources:
  - Study Guides/Important Viva Questions - Sorted.md
  - Harper's Biochemistry, Ch. 28 (Catabolism of Proteins & of Amino Acid Nitrogen, pp. 253–258)
  - Chatterjea Medical Biochemistry, Ch. 27 (Urea Formation & Inherited Disorders, pp. 496–502)
  - First Aid 2025, Biochemistry — Metabolism (pp. 101–102)
connections:
  - "prerequisite | Amino Acid Catabolism, Sulfur Amino Acids and Deamination | Transdeamination supplies free mitochondrial ammonia to CPS-I"
  - "related | Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism | Arginine from the urea cycle initiates renal creatine synthesis"
  - "related | Acid-Base Homeostasis, Buffer Systems and Renal Regulation | Glutamine metabolism links ammonia detoxification to renal acid excretion"
  - "disease | Citrullinemia Type I | Argininosuccinate synthetase defect causing marked hypercitrullinemia and hyperammonemia"
  - "compare | Ornithine Transcarbamoylase Deficiency | Most common X-linked urea cycle defect with urinary orotic acid"
  - "treatment | Lactulose | Acidifies colonic lumen to trap neurotoxic ammonia as ammonium"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> The **urea cycle (Krebs–Henseleit cycle)** operates exclusively in **hepatocytes** across two compartments (**Steps 1–2 mitochondrial, Steps 3–5 cytosolic**), consuming **3 ATP (4 high-energy bonds)** to detoxify neurotoxic **$NH_4^+$** into water-soluble **urea**; its rate-limiting enzyme **CPS-I** requires **N-acetylglutamate**, and enzyme defects (notably **OTC deficiency** and **citrullinemia**) or liver failure produce life-threatening **hyperammonemia**.
>
> - **Covered Viva Objectives:** Urea cycle location, 5 enzymes & reactions, rate-limiting step & NAG activation, hormonal/dietary regulation, N/C sources & ATP cost, biomedical importance & fate of end products (Krebs bicycle) → All 5 urea cycle defects (including Citrullinemia Type I) → Acquired vs. congenital causes of hyperammonemia, mechanism of ammonia neurotoxicity & management.

---

## 1. Sources & Safe Transport of Ammonia ($NH_3$)

Free ammonia is highly neurotoxic; peripheral blood levels are kept extremely low (==10–20 $\mu$g/dL==; up to ~40 $\mu$g/dL depending on assay).

- **Major Sources of $NH_3$:**
  1. **Transdeamination** (amino acid catabolism via transaminases + L-glutamate dehydrogenase) — main tissue source.
  2. **Intestinal bacterial urease & putrefaction** acting on dietary protein and GI urea $\rightarrow$ absorbed via **portal vein** into liver (major contributor in cirrhosis/GI bleeding).
  3. **Glutaminase** (kidney & intestine), **purine/pyrimidine catabolism**, and **biogenic amine oxidation (MAO)**.
- **Non-Toxic Interorgan Transport of $NH_3$:**
  - **Most peripheral tissues (including brain):** $NH_4^+$ + Glutamate $\xrightarrow{\text{Glutamine synthetase (ATP)}}$ ==L-Glutamine== $\rightarrow$ blood $\rightarrow$ liver/kidney **glutaminase** releases $NH_4^+$.
  - **Skeletal muscle (Glucose–Alanine / Cahill Cycle):** Pyruvate + Glutamate $\xrightarrow{\text{ALT}}$ ==L-Alanine== $\rightarrow$ liver $\rightarrow$ reconverted to pyruvate (gluconeogenesis) + glutamate (urea cycle).

![[Biochem - Ammonia Sources and Transport.webp|420]]
*Figure 1: Major metabolic sources of ammonia ($NH_3$), transdeamination, and primary fates of ammonia including hepatic urea synthesis. Source: Chatterjea Medical Biochemistry, Fig. 27.3 (p. 496).*

---

## 2. The Urea Cycle (Krebs–Henseleit / Ornithine Cycle)

### A. Organ & Subcellular Location
- **Complete Cycle Organ:** Exclusively **liver (hepatocytes)** — only the liver expresses all 5 enzymes, specifically ==arginase==.
  - *Kidney & intestinal mucosa* possess Steps 1–4 (lack arginase) $\rightarrow$ net **arginine producers** for body protein synthesis, but cannot produce urea.
  - *Brain* lacks OTC $\rightarrow$ relies on **glutamine synthesis** for ammonia detoxification.
- **Subcellular Compartmentalization (High-Yield Viva Question!):**
  - ==First 2 reactions (Steps 1 & 2): Mitochondrial matrix==
  - ==Last 3 reactions (Steps 3, 4 & 5): Cytosol==
  - *Transport link:* Inner mitochondrial membrane antiporter (**ORNT1**) exports **citrulline** out and imports **ornithine** in.

---

### B. Step-by-Step Reactions & All 5 Enzymes

```mermaid
flowchart TD
    subgraph MITO["Mitochondrial Matrix (Steps 1-2)"]
        S1["HCO3- + NH4+ + 2 ATP"] -->|"1. CPS-I (Rate-limiting, +NAG)"| CP["Carbamoyl Phosphate"]
        CP -->|"2. OTC (+Ornithine)"| CitM["L-Citrulline"]
    end
    subgraph CYTO["Cytosol (Steps 3-5)"]
        CitM -->|"ORNT1 transporter"| CitC["L-Citrulline"]
        CitC -->|"3. ASS (+Aspartate + ATP -> AMP + PPi)"| AS["Argininosuccinate"]
        AS -->|"4. ASL (Argininosuccinase)"| Arg["L-Arginine + Fumarate"]
        Arg -->|"5. Arginase (+H2O)"| OrnC["L-Ornithine + UREA"]
        OrnC -->|"ORNT1 transporter"| CitM
        Arg -.->|"Fumarate -> Malate -> OAA -> Aspartate"| TCA["TCA Cycle (Krebs Bicycle)"]
    end
```

| Step | Compartment | Enzyme | Substrates $\rightarrow$ Products | Key Viva Details |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Mitochondria** | ==Carbamoyl phosphate synthetase I (CPS-I)== | $HCO_3^- + NH_4^+ + 2\text{ ATP} \rightarrow$ **Carbamoyl-P** $+ 2\text{ ADP} + P_i$ | **Rate-limiting (pacemaker) enzyme**; requires $Mg^{2+}$ and **obligate allosteric activator N-acetylglutamate (NAG)** |
| **2** | **Mitochondria** | ==Ornithine transcarbamoylase (OTC)== | **Carbamoyl-P** + **Ornithine** $\rightarrow$ **Citrulline** $+ P_i$ | Transfers carbamoyl group to $\delta$-$NH_2$ of ornithine; **X-linked** gene |
| **3** | **Cytosol** | ==Argininosuccinate synthetase (ASS)== | **Citrulline** + **Aspartate** + ATP $\rightarrow$ **Argininosuccinate** + AMP + $PP_i$ | Proceeds via **citrullyl-AMP** intermediate; **Aspartate donates the 2nd nitrogen** of urea; costs **2 high-energy bonds** ($PP_i \rightarrow 2 P_i$) |
| **4** | **Cytosol** | ==Argininosuccinate lyase (ASL / Argininosuccinase)== | **Argininosuccinate** $\rightarrow$ **L-Arginine** + **Fumarate** | Cold-labile enzyme; **fumarate** links urea cycle to TCA cycle |
| **5** | **Cytosol** | ==Arginase== | **L-Arginine** + $H_2O \rightarrow$ **Urea** + **L-Ornithine** | **Liver-specific**; activated by $Mn^{2+}$/$Co^{2+}$; competitively inhibited by **ornithine & lysine** |

![[Biochem - Urea Cycle.webp|420]]
*Figure 2: The Krebs–Henseleit urea cycle showing mitochondrial (Steps 1–2) and cytosolic (Steps 3–5) compartments and the fumarate–malate–oxaloacetate–aspartate link to the TCA cycle. Source: Chatterjea Medical Biochemistry, Fig. 27.4 (p. 497).*

> [!note] Viva Comparison: CPS-I vs. CPS-II
> - **CPS-I:** **Mitochondrial**, **Urea cycle**, uses **free $NH_4^+$**, requires **N-acetylglutamate (NAG)**, liver only.
> - **CPS-II:** **Cytosolic**, **Pyrimidine synthesis**, uses **glutamine** amide nitrogen, **no NAG** needed (inhibited by UTP, activated by PRPP), all dividing tissues.

---

### C. Origin of Urea Atoms & Energetics (Net Stoichiometry)

$$\text{NH}_4^+ + \text{HCO}_3^- + \text{Aspartate} + 3\text{ ATP} + \text{H}_2\text{O} \longrightarrow \text{Urea} + \text{Fumarate} + 2\text{ ADP} + 2\text{ P}_i + \text{AMP} + \text{PP}_i$$

- **Sources of Atoms in Urea ($\text{NH}_2\text{–CO–NH}_2$):**
  1. **1st Nitrogen:** Free ==$NH_4^+$== (from GDH / glutaminase in Step 1).
  2. **2nd Nitrogen:** $\alpha$-amino group of ==L-Aspartate== (in Step 3).
  3. **Carbon (and Oxygen):** ==$HCO_3^-$ ($CO_2$)== (in Step 1).
- **Energy Cost:** Consumes ==3 ATP molecules==, equivalent to ==4 high-energy phosphate bonds ($\sim P$)== (2 ATP $\rightarrow$ 2 ADP in CPS-I; 1 ATP $\rightarrow$ AMP + $PP_i$ [hydrolyzed to $2P_i$] in ASS).
- **Energy Recovery via the Krebs Bicycle:** Fumarate released in Step 4 is hydrated to **malate** and oxidized by $NAD^+$-dependent malate dehydrogenase to **oxaloacetate (OAA)**, yielding **1 NADH** ($\approx$ 2.5 ATP via ETC) — reducing the net energetic cost of urea synthesis to ~1.5 ATP! OAA is then transaminated by AST to regenerate **aspartate** (the **aspartate–argininosuccinate shunt**).

---

### D. Regulation of the Urea Cycle
1. **Short-Term (Allosteric) Regulation — Pacemaker Enzyme CPS-I:**
   - **CPS-I** is completely inactive without its obligate allosteric activator ==N-acetylglutamate (NAG)==.
   - NAG is synthesized from **Glutamate + Acetyl-CoA** by **N-acetylglutamate synthase (NAGS)**.
   - **Feed-forward activation:** ==L-Arginine== allosterically stimulates **NAGS** $\rightarrow$ ↑ NAG $\rightarrow$ ↑ CPS-I activity whenever protein intake/amino acid catabolism rises.
   - Also driven by **substrate availability** ($NH_4^+$, ornithine) and tight coupling of mitochondrial GDH with CPS-I.
2. **Long-Term (Transcriptional / Coarse) Regulation:**
   - **Dietary state:** **High-protein diet** or **prolonged starvation** (accelerated muscle proteolysis for gluconeogenesis) induces transcription of all 5 urea cycle enzymes by **10- to 20-fold**; a protein-free/high-carbohydrate diet represses them.
   - **Hormonal control:** ==Glucagon== and ==cortisol (glucocorticoids)== (elevated in fasting/stress) induce urea cycle enzyme synthesis and hepatic amino acid uptake; **insulin** suppresses them.

---

### E. Biomedical Importance, End Products & Fate
1. **Detoxification of $NH_3$:** Converts highly toxic, volatile ammonia into neutral, highly water-soluble, non-toxic **urea** (~80–90% of urinary nitrogen).
2. **End Products & Fate:**
   - **Urea:** Diffuses from hepatocytes into blood (normal fasting plasma urea ==15–40 mg/dL==; BUN ~7–20 mg/dL) $\rightarrow$ filtered and excreted by kidneys (**~25–30 g/day** on a 100 g protein diet; ~95% renal, ~5% fecal/gut bacterial).
   - **Fumarate:** Enters the **TCA cycle** (**Krebs bicycle**) for energy generation and regeneration of aspartate/glucose.
3. **Biosynthesis of Arginine:** Provides endogenous **arginine** (semi-essential amino acid during growth) for protein synthesis, **creatine** synthesis, and **nitric oxide (NO)** generation.

---

## 3. Urea Cycle Disorders (UCDs) & Citrullinemia

Defects in any of the 5 enzymes (or NAGS / ORNT1) block ammonia clearance, causing **neonatal hyperammonemia** (full-term newborn appears normal at birth, then develops poor feeding, vomiting, hypothermia, lethargy, seizures, coma, and respiratory alkalosis within 24–72 hours after protein feeds). All UCDs are **autosomal recessive EXCEPT OTC deficiency (X-linked recessive)**.

| Disorder | Deficient Enzyme | Inheritance | Key Biochemical Profile | Distinguishing Clinical / Lab Clues |
| :--- | :--- | :---: | :--- | :--- |
| **Hyperammonemia Type I** | **CPS-I** *(or NAGS)* | AR | ↑↑ $NH_3$, **↓ citrulline**, **normal/↓ orotic acid** | Indistinguishable clinically from OTC; **NAGS deficiency** responds to oral **carglumic acid** (NAG analog) |
| **Hyperammonemia Type II (OTC Deficiency)** | ==Ornithine transcarbamoylase (OTC)== | **X-linked recessive** *(most common UCD)* | ↑↑ $NH_3$, ↑ glutamine, ↓ citrulline, ==↑↑ urinary orotic acid== | Excess carbamoyl-P leaks into cytosol $\rightarrow$ enters pyrimidine synthesis $\rightarrow$ **orotic aciduria WITHOUT megaloblastic anemia**; carrier mothers may show protein aversion |
| **Citrullinemia Type I (Classic)** | ==Argininosuccinate synthetase (ASS)== | AR | ↑↑ $NH_3$, ==↑↑↑ plasma/CSF/urine citrulline== (1–2 g/day), **↓ arginine**, mild ↑ orotic acid | **Two molecular variants** (absent enzyme vs. structural mutation with 25× higher $K_m$ for citrulline); severe neonatal encephalopathy, seizures, cerebral edema, intellectual disability if untreated |
| **Argininosuccinic Aciduria** | **Argininosuccinate lyase (ASL)** | AR | ↑ $NH_3$, ==↑↑ argininosuccinate== (blood/CSF/urine), ↑ citrulline, ↓ arginine | Classic hallmark: ==trichorrhexis nodosa== (dry, friable, tufted hair); hepatomegaly; diagnosable via RBC/amniotic fluid ASL assay |
| **Hyperargininemia** | **Arginase** | AR | Mild ↑ $NH_3$, ==↑↑↑ plasma/CSF arginine== | **Later onset (age 2–4 yrs)**; ==progressive spastic diplegia==, choreoathetosis, growth delay; secondary urinary **lysine-cystinuria** pattern (arginine competes at renal tubule) |

*(Note: **HHH syndrome** — Hyperornithinemia, Hyperammonemia, Homocitrullinuria — is caused by an AR defect in the mitochondrial ornithine transporter **ORNT1**. **Citrullinemia Type II** is caused by deficiency of **citrin**, the mitochondrial aspartate-glutamate carrier, presenting in adults with neuropsychiatric episodes or neonatal cholestasis.)*

---

## 4. Hyperammonemia — Causes, Neurotoxicity & Management

### A. Causes of Elevated Blood Ammonia ($NH_3$)

| Category | Specific Causes | Mechanism |
| :--- | :--- | :--- |
| **Acquired (Most Common)** | **Liver cirrhosis** & **acute hepatic failure** (viral hepatitis, acetaminophen toxicity) | Loss of functional hepatocyte urea cycle capacity |
| | **Portosystemic shunting** (portal hypertension collaterals, surgical portocaval shunt, TIPS) | Gut-derived portal $NH_3$ bypasses liver directly into systemic circulation |
| | **Upper GI bleeding**, constipation, high-protein meal, azotemia in cirrhotics | Excess luminal protein/urea $\rightarrow$ colonic bacterial urease generates surge of $NH_3$ |
| | **Drugs / Toxins:** Valproic acid, Reye syndrome (aspirin + viral illness), urease-producing UTI (*Proteus*) | Mitochondrial injury / inhibition of CPS-I or NAGS; excess bacterial $NH_3$ reabsorption |
| **Congenital (Inherited)** | **Urea cycle disorders** (CPS-I, OTC, ASS, ASL, Arginase, NAGS, HHH) | Direct block in enzymatic urea synthesis |
| | **Organic acidemias** (propionic / methylmalonic acidemia) | Accumulated organic acyl-CoAs inhibit **NAGS / CPS-I** (accompanied by high-anion-gap metabolic acidosis + ketosis) |

---

### B. Mechanism of Ammonia Neurotoxicity (High-Yield Viva!)
Why does elevated $NH_3$ rapidly cause **asterixis (flapping tremor)**, slurred speech, blurred vision, vomiting, somnolence, cerebral edema, and coma?

1. **Depletion of Brain $\alpha$-Ketoglutarate $\rightarrow$ Energy Failure:**
   - Excess $NH_4^+$ drives brain mitochondrial **glutamate dehydrogenase** in reverse:
     $$\alpha\text{-Ketoglutarate} + \text{NH}_4^+ + \text{NADPH} \longrightarrow \text{L-Glutamate}$$
   - Depleting **$\alpha$-ketoglutarate** stalls the neuronal **TCA cycle**, causing severe **ATP depletion** in highly aerobic brain tissue.
2. **Astrocytic Glutamine Accumulation $\rightarrow$ Osmotic Cerebral Edema:**
   - Brain lacks a complete urea cycle and relies on astrocytic **glutamine synthetase** (Glutamate + $NH_4^+$ + ATP $\rightarrow$ **Glutamine**).
   - Massive intracellular **glutamine** accumulation creates an osmotic gradient that draws water into astrocytes $\rightarrow$ **astrocyte swelling**, **cerebral edema**, and raised intracranial pressure (ICP).
3. **Neurotransmitter Imbalance:**
   - Altered **glutamate** and **GABA** pools disrupt excitatory/inhibitory signaling (increased GABAergic tone / impaired glutamatergic transmission).
   - Increased glutamine efflux across the blood-brain barrier exchanges for **tryptophan** influx $\rightarrow$ elevated brain **serotonin** synthesis (Chatterjea), contributing to encephalopathy.

---

### C. Management of Hyperammonemia

| Strategy | Agents / Measures | Biochemical Mechanism |
| :--- | :--- | :--- |
| **Reduce Nitrogen Load** | **Low-protein diet** (frequent small meals) + adequate calories (IV glucose/lipids) | Minimizes endogenous muscle proteolysis and dietary amino acid deamination |
| **Trap Gut Ammonia** | ==Lactulose== (non-absorbable disaccharide) | Metabolized by colonic bacteria to lactic/acetic acid $\rightarrow$ **acidifies lumen** $\rightarrow$ protonates absorbable $NH_3$ into **non-absorbable $NH_4^+$** excreted in stool |
| **Reduce Gut Flora** | ==Rifaximin== (or neomycin) | Eliminates urease-producing ammoniagenic intestinal bacteria |
| **Alternative Nitrogen-Scavenging Pathways** | ==Sodium benzoate== | Conjugates with **glycine** $\rightarrow$ **hippurate** (excreted in urine; removes 1 N/mol) |
| | ==Sodium phenylbutyrate / phenylacetate== | Conjugates with **glutamine** $\rightarrow$ **phenylacetylglutamine** (excreted in urine; removes 2 N/mol) |
| **Cycle Replenishment & Crisis Care** | **L-Arginine** (or citrulline in CPS-I/OTC) | Replenishes ornithine/urea intermediates *(contraindicated in arginase deficiency)* |
| | **Hemodialysis** | Rapid mechanical clearance of $NH_3$ in life-threatening neonatal/acute hyperammonemia |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Where does the urea cycle occur, and which steps take place in the mitochondria versus the cytosol?**
>    **A:** Exclusively in **hepatocytes** (liver). **Steps 1 and 2** (CPS-I and OTC) occur in the **mitochondrial matrix**; **Steps 3, 4, and 5** (ASS, ASL, and Arginase) occur in the **cytosol**.
> 2. **Q: What is the rate-limiting enzyme of the urea cycle, and how is it activated?**
>    **A:** **Carbamoyl phosphate synthetase I (CPS-I)** (Step 1). It is obligately activated allosterically by **N-acetylglutamate (NAG)**, whose synthesis by NAG synthase is stimulated by **arginine**.
> 3. **Q: Trace the exact origin of the two nitrogens and the carbon atom of urea, and state the ATP cost.**
>    **A:** One nitrogen comes from **free $NH_4^+$**, the second nitrogen comes from **L-aspartate**, and the carbon comes from **$HCO_3^-$ ($CO_2$)**. Synthesis consumes **3 ATP** molecules (**4 high-energy phosphate bonds**).
> 4. **Q: How is the urea cycle linked to the TCA cycle ("Krebs bicycle")?**
>    **A:** Step 4 (argininosuccinate lyase) releases **fumarate**, which is hydrated to **malate** and oxidized to **oxaloacetate** (yielding 1 NADH), which is then transaminated to regenerate **aspartate** for Step 3.
> 5. **Q: How do you differentiate OTC deficiency from CPS-I deficiency and from hereditary orotic aciduria?**
>    **A:** **OTC deficiency** is **X-linked recessive** and presents with hyperammonemia + **↑ urinary orotic acid** (carbamoyl-P overflows to cytosolic pyrimidine synthesis) **without megaloblastic anemia**. **CPS-I deficiency** has **normal/low orotic acid**. Hereditary **orotic aciduria** (UMP synthase defect) causes **megaloblastic anemia** with **normal blood ammonia**.
> 6. **Q: What is the enzyme defect and classic biochemical profile of Citrullinemia Type I?**
>    **A:** Autosomal recessive deficiency of **argininosuccinate synthetase (ASS)** (Step 3), causing **markedly elevated plasma/CSF/urinary citrulline** (1–2 g/day), severe **hyperammonemia**, **low arginine**, and neonatal encephalopathy.
> 7. **Q: Explain why elevated ammonia is specifically toxic to the brain.**
>    **A:** High $NH_4^+$ drives glutamate dehydrogenase in reverse to **deplete $\alpha$-ketoglutarate** (impairing the neuronal TCA cycle and ATP synthesis), promotes astrocytic **glutamine accumulation** causing **osmotic cerebral edema**, and disrupts **glutamate/GABA** neurotransmission.
> 8. **Q: How do lactulose, sodium benzoate, and sodium phenylbutyrate lower blood ammonia?**
>    **A:** **Lactulose** acidifies the colon to trap $NH_3$ as non-absorbable $NH_4^+$. **Sodium benzoate** binds **glycine** (excreted as hippurate), and **sodium phenylbutyrate** binds **glutamine** (excreted as phenylacetylglutamine), bypassing the defective urea cycle.
