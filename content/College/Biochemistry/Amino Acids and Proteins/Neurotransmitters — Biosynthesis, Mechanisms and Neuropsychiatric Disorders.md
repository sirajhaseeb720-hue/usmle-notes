---
title: Neurotransmitters — Biosynthesis, Mechanisms and Neuropsychiatric Disorders
aliases:
  - Neurotransmitters Biochemistry
  - Glutamate and GABA Metabolism
  - GABA Shunt
  - Serotonin and Catecholamine Synthesis
  - Acetylcholine Synthesis and AChE
  - Monoamine Hypothesis of Depression
  - Parkinson's Disease Biochemistry
date: 2027-01-02
tags:
  - college
  - biochemistry/cns
  - neurochemistry
  - viva
sources:
  - Study Guides/CNS  ANS Module - AY2025.pdf (Block B — Biochemistry SGD: Neurotransmitters)
  - Harper's Biochemistry, Ch. 28 & 30 (Glutamine/Glutamate & Conversion of Amino Acids to Specialized Products, pp. 253–254, 275–281)
  - Chatterjea Medical Biochemistry, Ch. 27 (GABA Shunt, Catecholamines & Serotonin, pp. 507–521, 535–538)
  - Guyton and Hall Textbook of Medical Physiology, Ch. 46, 57, 59, 60 & 61 (Synaptic Transmitters, Basal Ganglia, Depression & Acetylcholine)
  - Katzung Basic and Clinical Pharmacology (14th Ed.), Ch. 28 & 30 (Parkinsonism & Antidepressant Agents, pp. 508–524, 548–550)
connections:
  - "prerequisite | Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism | Tryptophan and tyrosine amino acid precursors for monoamines"
  - "prerequisite | Neurons, Synapses, Neurotransmitters and Nerve Fibers | Synaptic vesicle exocytosis, EPSPs, IPSPs, and acetylcholine kinetics"
  - "related | Thalamus, Cerebellum and Basal Ganglia Physiology | Nigrostriatal dopamine and striatal acetylcholine balance basal ganglia loops"
  - "related | Limbic System, Memory, Sleep, CSF and Thermoregulation | Monoamines, acetylcholine, and glutamate LTP govern arousal, mood, and memory"
  - "related | Hormone Receptors, Second Messengers and Steroid Hormone Mechanism | GPCR Gs, Gi, and Gq signaling cascades of metabotropic receptors"
  - "disease | Parkinson's Disease | Substantia nigra dopaminergic loss creating relative striatal ACh excess"
  - "disease | Major Depressive Disorder | Functional synaptic deficit of serotonin, norepinephrine, dopamine, and BDNF"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **CNS & ANS Module (Block B — Biochemistry SGD) Learning Objectives:**
> 1. Describe the **biosynthesis** (and termination/catabolism) of **Glutamate, GABA, Serotonin, Dopamine, Norepinephrine, and Acetylcholine**.
> 2. Relate the **mechanism of action** (ionotropic vs. metabotropic receptors & second messengers) of these 6 neurotransmitters to their **functional roles in the brain**.
> 3. Discuss the **biomedical significance of neurotransmitter imbalances** in neuropsychiatric disorders (**Major Depressive Disorder** and **Parkinson's Disease**).
>
> **Core Viva Takeaway:** ==Small-molecule CNS neurotransmitters are synthesized locally in axon terminals from amino acids (glutamate, tryptophan, tyrosine) or choline + acetyl-CoA via cofactor-dependent enzymes (**$BH_4$** for aromatic hydroxylases, **Vitamin $B_6$/PLP** for decarboxylases, **Vitamin C/$Cu^{2+}$** for dopamine $\beta$-hydroxylase); functional deficits in limbic **serotonin/norepinephrine/dopamine** underlie **major depression** (treated by SSRIs/SNRIs/TCAs/MAOIs), whereas loss of **substantia nigra dopamine** creates relative **striatal acetylcholine excess** in **Parkinson's disease** (treated by L-DOPA + carbidopa, MAO-B/COMT inhibitors, and anticholinergics).==
>
> *Cross-links:* See [[Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism]] for full systemic tryptophan/tyrosine catabolism and [[Neurons, Synapses, Neurotransmitters and Nerve Fibers]] for vesicular release, EPSPs/IPSPs, and synaptic transmission kinetics.

---

## 1. Biosynthesis & Catabolism of the Six Major Neurotransmitters

### Master Biosynthesis & Termination Summary Table

| Neurotransmitter | Precursor(s) | Key / Rate-Limiting Enzyme(s) | Required Cofactor(s) | Synaptic Termination & Major Metabolite |
| :--- | :--- | :--- | :--- | :--- |
| **Glutamate** | $\alpha$-Ketoglutarate **or** L-Glutamine | Aminotransferases / GDH; **Glutaminase** (neuronal); **Glutamine synthetase** (astrocyte cycle) | **PLP** (transaminase); **ATP** (astrocytic glutamine synthetase) | Astrocytic reuptake (**EAATs**) → converted to **glutamine** (**glutamate–glutamine cycle**) |
| **GABA** ($\gamma$-Aminobutyric Acid) | **L-Glutamate** | ==**Glutamate decarboxylase (GAD)**== *(irreversible)* | ==**Vitamin $B_6$ (PLP)**== *(+ $Mg^{2+}$)* | Reuptake (GAT) → **GABA transaminase (PLP)** → succinic semialdehyde → **succinate** (**GABA shunt**) |
| **Serotonin (5-HT)** | **L-Tryptophan** *(essential)* | 1. ==**Tryptophan hydroxylase**== *(rate-limiting)*<br>2. **Aromatic L-AA decarboxylase (AADC)** | 1. ==**$BH_4$, $O_2$**== *(Fe²⁺)*<br>2. ==**Vitamin $B_6$ (PLP)**== | Reuptake (**SERT**) → degraded by **MAO-A** (+ aldehyde DH) → ==**5-HIAA**== *(urinary)* |
| **Dopamine (DA)** | **L-Tyrosine** *(from Phe via PAH)* | 1. ==**Tyrosine hydroxylase**== *(rate-limiting)*<br>2. **DOPA decarboxylase (AADC)** | 1. ==**$BH_4$, $Fe^{2+}$, $O_2$**==<br>2. ==**Vitamin $B_6$ (PLP)**== | Reuptake (**DAT**) → degraded by **MAO-B** (and MAO-A) + **COMT** (SAM) → ==**HVA**== *(homovanillic acid)* |
| **Norepinephrine (NE)** | **Dopamine** *(inside vesicles)* | ==**Dopamine $\beta$-hydroxylase (DBH)**== | ==**Vitamin C (ascorbate), $Cu^{2+}$, $O_2$**== | Reuptake (**NET**) → degraded by **MAO** + **COMT** → ==**VMA**== *(peripheral)* / ==**MHPG**== *(CNS)* |
| **Acetylcholine (ACh)** | **Choline + Acetyl-CoA** | ==**Choline acetyltransferase (ChAT)**== *(cytosolic)* | CoA (acetyl donor); high-affinity **choline uptake** is rate-limiting | Enzymatic hydrolysis in cleft by ==**Acetylcholinesterase (AChE)**== → **Acetate + Choline** *(recycled)* |

---

### Step-by-Step Biosynthetic Pathways

#### 1. Glutamate & the Glutamate–Glutamine Cycle
Because dietary/plasma glutamate does **not** readily cross the blood–brain barrier, CNS neurons synthesize glutamate *de novo* from two main sources:
1. **From TCA Cycle ($\alpha$-Ketoglutarate):** Transamination of $\alpha$-ketoglutarate by **aminotransferases** (PLP-dependent) or reductive amination by **glutamate dehydrogenase (GDH)**.
2. **From Glutamine (Primary Neuronal Recycling Pool):** Mitochondrial **phosphate-activated glutaminase** in presynaptic terminals hydrolyzes glutamine to regenerate glutamate:
   $$\text{L-Glutamine} + H_2O \xrightarrow{\text{Glutaminase}} \text{L-Glutamate} + NH_4^+$$

```mermaid
flowchart LR
    N["Presynaptic Neuron"] -->|"Exocytosis"| C["Synaptic Cleft: Glutamate"]
    C -->|"EAAT Reuptake (Prevents Excitotoxicity)"| A["Astrocyte"]
    A -->|"Glutamine Synthetase (ATP + NH4+)"| GLN["Glutamine (Non-excitatory)"]
    GLN -->|"Exported to Neuron"| N2["Presynaptic Mitochondria"]
    N2 -->|"Glutaminase (-NH4+)"| GLU["Glutamate (Reloaded via VGLUT)"]
    GLU --> N
```

> [!important] Clinical Significance of the Glutamate–Glutamine Cycle
> Astrocytes clear excess synaptic glutamate via **EAAT** transporters and convert it into electrically inert **glutamine** via **glutamine synthetase** (requires ATP). Failure of this clearance during **cerebral ischemia / stroke** or **hepatic encephalopathy** (excess $NH_3$ consumes $\alpha$-ketoglutarate and disrupts astrocytic glutamine handling) causes massive glutamate accumulation → **NMDA-mediated $Ca^{2+}$ excitotoxicity** and neuronal death.

---

#### 2. GABA ($\gamma$-Aminobutyric Acid) & the GABA Shunt
- **Biosynthesis (Irreversible $\alpha$-Decarboxylation):**
  $$\text{L-Glutamate} \xrightarrow{\text{Glutamate decarboxylase (GAD) [PLP, } Mg^{2+}\text{]}} \text{GABA} + CO_2$$
  - Synthesized principally in CNS gray matter interneurons (cerebral cortex, hippocampus, basal ganglia, cerebellum, diencephalon).
- **Catabolism — The ==GABA Shunt== (TCA Cycle Bypass; Harper's Fig. 30-13, Chatterjea p. 511):**
  1. **GABA + $\alpha$-Ketoglutarate** $\xrightarrow{\text{GABA transaminase (GABA-T) [PLP]}}$ **Succinic semialdehyde** + **L-Glutamate** *(regenerates glutamate!)*.
  2. **Succinic semialdehyde + $NAD^+$ + $H_2O$** $\xrightarrow{\text{Succinic semialdehyde dehydrogenase (SSADH)}}$ **Succinate** + $NADH + H^+$ *(re-enters the TCA cycle, bypassing $\alpha$-ketoglutarate dehydrogenase & succinyl-CoA synthetase)*.
  3. *Minor alternate fate:* Succinic semialdehyde $\xrightarrow{\text{Lactate dehydrogenase (NADH)}}$ **$\gamma$-Hydroxybutyrate (GHB)**.

![[Biochem CNS - GABA Shunt Metabolism.webp|420]]
*Biosynthesis of GABA from L-glutamate via PLP-dependent L-glutamate decarboxylase (GAD) and its degradation through the GABA shunt into TCA-cycle succinate (Harper's Biochemistry, Fig. 30-13, p. 269 [PDF p. 280]).*

> [!warning] High-Yield Clinical Pearl: Vitamin $B_6$ (PLP) Deficiency & Seizures
> **Glutamate decarboxylase (GAD)** is strictly dependent on **pyridoxal phosphate (PLP / Vitamin $B_6$)**. Therefore, **Vitamin $B_6$ deficiency** (e.g., infantile convulsions) or anti-TB therapy with **isoniazid (INH)** — which binds and depletes PLP — sharply reduces **GABA** synthesis while leaving excitatory glutamate intact, precipitating refractory **generalized seizures** (treated with IV **pyridoxine**!). Rare defects in **SSADH** cause *4-hydroxybutyric aciduria*.

---

#### 3. Serotonin (5-Hydroxytryptamine, 5-HT)
- **Biosynthesis (CNS Raphe Nuclei & GI Enterochromaffin Cells):**
  $$\text{L-Tryptophan} \xrightarrow{\text{Tryptophan hydroxylase [} BH_4,\ O_2 \text{] (Rate-Limiting)}} \text{5-Hydroxytryptophan (5-HTP)} \xrightarrow{\text{Aromatic L-AA decarboxylase [PLP]}} \text{Serotonin (5-HT)} + CO_2$$
  - Because serotonin **cannot cross the BBB**, brain serotonin must be synthesized locally from blood-borne **L-tryptophan** (an essential amino acid).
- **Termination & Catabolism:**
  - Rapidly cleared by presynaptic **serotonin reuptake transporter (SERT)** (target of SSRIs).
  - Oxidatively deaminated by **monoamine oxidase A (MAO-A)** and aldehyde dehydrogenase to ==**5-hydroxyindoleacetic acid (5-HIAA)**== excreted in urine *(markedly elevated in carcinoid syndrome)*.
- **Pineal Gland Extension (Melatonin):** In the dark, pinealocytes convert serotonin $\xrightarrow{\text{Serotonin N-acetyltransferase (rate-limiting)}}$ *N*-acetylserotonin $\xrightarrow{\text{HIOMT (+SAM)}}$ **Melatonin** (circadian sleep hormone; see [[Creatine, Uric Acid, Tryptophan, Dopamine and Melanin Metabolism]]).

---

#### 4. Dopamine (DA) & 5. Norepinephrine (NE) — Catecholamine Pathway
Both catecholamines arise sequentially from **L-tyrosine** (which is dietary or synthesized in the liver from essential **L-phenylalanine** via *phenylalanine hydroxylase* + $BH_4$):

```mermaid
flowchart LR
    TYR["L-Tyrosine"] -->|"Tyrosine Hydroxylase (RATE-LIMITING: BH4, Fe2+, O2)"| DOPA["L-DOPA"]
    DOPA -->|"DOPA Decarboxylase / AADC (Vit B6 / PLP)"| DA["Dopamine (Cytosol -> Vesicle)"]
    DA -->|"Dopamine beta-Hydroxylase (Inside Vesicle: Vit C, Cu2+)"| NE["Norepinephrine"]
    NE -->|"PNMT (Adrenal Medulla Cytosol: SAM, Cortisol-induced)"| EPI["Epinephrine"]
    DA -->|"MAO-B + COMT (SAM)"| HVA["HVA (Urinary)"]
    NE -->|"MAO + COMT (SAM)"| VMA["VMA (Peripheral) / MHPG (CNS)"]
```

- **Step 1 (Rate-Limiting, Feedback-Inhibited by Catecholamines):** $\text{L-Tyrosine} \xrightarrow{\text{Tyrosine hydroxylase [} BH_4,\ Fe^{2+},\ O_2 \text{]}} \text{L-DOPA}$.
- **Step 2 (Cytosol):** $\text{L-DOPA} \xrightarrow{\text{DOPA decarboxylase (AADC) [PLP]}} \text{Dopamine} + CO_2$.
  - In **dopaminergic neurons** (substantia nigra, VTA), synthesis stops here; dopamine is loaded into synaptic vesicles via **VMAT2**.
  - **Catabolism of DA:** Reuptake via **DAT**; degraded by **MAO-B** (and MAO-A) + **COMT** (catechol-*O*-methyltransferase, requires **SAM** and $Mg^{2+}$) → ==**Homovanillic acid (HVA)**==.
- **Step 3 (Inside Synaptic Vesicles of Noradrenergic Neurons):** $\text{Dopamine} \xrightarrow{\text{Dopamine }\beta\text{-hydroxylase [Vitamin C, } Cu^{2+},\ O_2 \text{]}} \text{Norepinephrine}$.
  - **Catabolism of NE:** Reuptake via **NET**; degraded by **MAO** + **COMT** → ==**Vanillylmandelic acid (VMA)**== (principal urinary metabolite of peripheral NE/Epi) and ==**MHPG (3-methoxy-4-hydroxyphenylglycol)**== (major CNS NE metabolite).
- **Brief Adrenal Medulla Note (Epinephrine):** Adrenal chromaffin cells express cytosolic **phenylethanolamine *N*-methyltransferase (PNMT)** (induced by adrenal cortical **cortisol** and requiring **SAM** as methyl donor) to methylate NE → **Epinephrine**.

---

#### 6. Acetylcholine (ACh)
- **Biosynthesis (Cholinergic Nerve Terminal Cytosol):**
  $$\text{Choline} + \text{Acetyl-CoA} \xrightarrow{\text{Choline acetyltransferase (ChAT)}} \text{Acetylcholine (ACh)} + \text{CoA-SH}$$
  - **Acetyl-CoA** derives from mitochondrial glucose oxidation (pyruvate dehydrogenase); **choline** enters via a $Na^+$-dependent **high-affinity choline transporter (CHT1)** — which is the **rate-limiting step** of ACh synthesis *(blocked by hemicholinium)*.
  - Packaged into vesicles via **VAChT** *(blocked by vesamicol)*.
- **Synaptic Termination (Unique Enzymatic Breakdown):**
  - Unlike monoamines/amino acids (terminated primarily by reuptake), ACh is instantaneously hydrolyzed within **<1 millisecond** in the synaptic cleft by ==**Acetylcholinesterase (AChE)**== into **acetate + choline**.
  - Choline is actively reuptaken into the presynaptic terminal to resynthesize new ACh *(see [[Neurons, Synapses, Neurotransmitters and Nerve Fibers]])*.

---

## 2. Mechanism of Action & Functional Roles in the Brain

Small-molecule neurotransmitters act through two major receptor classes:
- **Ionotropic Receptors (Ligand-Gated Ion Channels):** Direct, rapid (millisecond) opening of cation ($Na^+/Ca^{2+}$ → **EPSP**) or anion ($Cl^-$ → **IPSP**) channels.
- **Metabotropic Receptors (G-Protein Coupled Receptors — GPCRs):** Slower, sustained neuromodulation via $G_s$ ($\uparrow cAMP$), $G_i$ ($\downarrow cAMP$, $\uparrow K^+$ efflux, $\downarrow Ca^{2+}$ influx), or $G_q$ ($\uparrow IP_3/DAG \rightarrow \uparrow Ca^{2+}$) second-messenger cascades *(see [[Hormone Receptors, Second Messengers and Steroid Hormone Mechanism]])*.

### Master Receptor Mechanism & CNS Functional Role Table

| Neurotransmitter | Receptor Subtypes & Class | Ionic / Second-Messenger Mechanism | Major CNS Nuclei / Pathways | Primary Functional Roles in the Brain |
| :--- | :--- | :--- | :--- | :--- |
| **Glutamate** | **Ionotropic:** **AMPA**, **Kainate**, ==**NMDA**==<br>**Metabotropic:** **mGluR** (Groups I–III) | **AMPA/Kainate:** $Na^+$ influx → fast EPSP<br>**NMDA:** $Na^+$ & ==**$Ca^{2+}$ influx**== *(requires depolarization to expel $Mg^{2+}$ block + glycine co-agonist)*<br>**mGluR:** $G_q$ (Group I) or $G_i$ (Groups II/III) | Corticocortical, corticostriatal, thalamocortical, hippocampal (Schaffer collaterals), sensory afferents | ==**Principal excitatory NT of CNS**==; fast sensory/motor transmission; ==**Long-Term Potentiation (LTP) & memory consolidation**== (NMDA); excess causes **excitotoxicity** (ischemia/stroke, seizures) |
| **GABA** | **Ionotropic:** ==**$GABA_A$**==<br>**Metabotropic:** **$GABA_B$** | **$GABA_A$:** Ligand-gated ==**$Cl^-$ channel**== → hyperpolarizing IPSP *(allosteric sites for **benzodiazepines** [↑ frequency] & **barbiturates** [↑ open duration])*<br>**$GABA_B$:** $G_i$ GPCR → ↑ $K^+$ efflux (postsynaptic) & ↓ $Ca^{2+}$ influx (presynaptic) | Ubiquitous cortical/spinal interneurons, **basal ganglia** (striatal MSNs, GPi/GPe), **cerebellar Purkinje cells** | ==**Principal inhibitory NT of the brain**==; prevents neuronal hyperexcitability/seizures; mediates presynaptic & postsynaptic inhibition; modulates **anxiety, sedation, sleep**, and motor fine-tuning |
| **Serotonin (5-HT)** | **$5\text{-HT}_{1\text{–}7}$:** Almost all **GPCRs** *(**$5\text{-HT}_1$ [$G_i$], $5\text{-HT}_2$ [$G_q$], $5\text{-HT}_{4,6,7}$ [$G_s$]**)* **EXCEPT** ==**$5\text{-HT}_3$**== *(ionotropic)* | GPCR modulation of cAMP/$IP_3$/$K^+$ channels; **$5\text{-HT}_3$** = $Na^+/K^+$ cation channel (chemoreceptor trigger zone / area postrema → emesis, blocked by ondansetron) | Midline **Raphe nuclei** (lower pons & medulla) projecting up to limbic/cortex and down to spinal dorsal horn | **Mood & emotion** (deficiency → depression/anxiety), **sleep induction** (slow-wave sleep), **appetite/satiety**, thermoregulation, and **descending pain suppression** (dorsolateral cord) |
| **Dopamine (DA)** | **All Metabotropic GPCRs:**<br>• **$D_1$-like ($D_1, D_5$)**<br>• **$D_2$-like ($D_2, D_3, D_4$)** | **$D_1/D_5$:** **$G_s$** → ↑ adenylyl cyclase → **↑ cAMP**<br>**$D_2/D_3/D_4$:** **$G_i$** → ↓ adenylyl cyclase → **↓ cAMP** *(also ↑ $K^+$, ↓ $Ca^{2+}$)* | **4 Classic Pathways:**<br>1. **Nigrostriatal** (SNc → striatum)<br>2. **Mesolimbic** (VTA → N. accumbens)<br>3. **Mesocortical** (VTA → PFC)<br>4. **Tuberoinfundibular** (hypothalamus → pituitary) | 1. **Motor initiation & smooth execution** (lost in Parkinson's)<br>2. **Reward, motivation, addiction** *(excess → positive schizophrenia symptoms)*<br>3. **Executive cognition & attention**<br>4. **Tonic inhibition of prolactin** via pituitary $D_2$ receptors |
| **Norepinephrine (NE)** | **All Metabotropic GPCRs:**<br>**$\alpha_1$, $\alpha_2$, $\beta_1$, $\beta_2$** | **$\alpha_1$:** $G_q$ (↑ $IP_3$/DAG/$Ca^{2+}$)<br>**$\alpha_2$:** $G_i$ (↓ cAMP; **presynaptic autoreceptor** inhibiting NE release)<br>**$\beta_1/\beta_2$:** $G_s$ (↑ cAMP) | **Locus coeruleus** (posterior pons–midbrain junction) projecting diffusely to entire cortex, limbic system, thalamus, cerebellum | **Cortical arousal, wakefulness & vigilance**, focused attention, **stress ("fight-or-flight") response**, mood regulation, and REM sleep modulation |
| **Acetylcholine (ACh)** | **Ionotropic:** **Nicotinic ($N_N$)**<br>**Metabotropic:** **Muscarinic ($M_1\text{–}M_5$)** | **Nicotinic:** Ligand-gated $Na^+/K^+/Ca^{2+}$ channel → fast excitation<br>**$M_1, M_3, M_5$:** $G_q$ (↑ $IP_3$/DAG)<br>**$M_2, M_4$:** $G_i$ (↓ cAMP, ↑ $K^+$) | 1. **Nucleus basalis of Meynert** → neocortex/hippocampus<br>2. **Striatal interneurons** (basal ganglia)<br>3. **Gigantocellular / pontomesencephalic RAS** | 1. ==**Memory, learning & cognition**== *(degenerates in **Alzheimer's disease** → treated with AChE inhibitors like donepezil)*<br>2. **Striatal motor balance** (opposes DA)<br>3. **Awake cortical arousal & REM sleep** |

---

## 3. Biochemical Basis of Neuropsychiatric Disorders

### A. Major Depressive Disorder (Depression)

#### 1. Pathophysiology: Monoamine & Neurotrophic Hypotheses
- ==**Monoamine Hypothesis (Classic Biochemical Model):**== Depression results from a **functional deficiency of monoamine neurotransmitters** — primarily **Serotonin (5-HT)** and **Norepinephrine (NE)**, along with **Dopamine (DA)** (anhedonia/motivation) — at critical synapses in the **limbic system** (hippocampus, amygdala) and **prefrontal cortex**.
  - *Key Physiological Proof (Guyton Ch. 60):* Drugs that deplete vesicular monoamines (**reserpine**, which inhibits VMAT) precipitate severe clinical depression, whereas drugs that increase synaptic 5-HT and NE relieve depressive symptoms in ~70% of patients.
- **Neurotrophic / Neuroplasticity Extension (Katzung Ch. 30):** Chronic stress and hypercortisolemia (HPA axis overdrive) suppress **CREB** and reduce **Brain-Derived Neurotrophic Factor (BDNF)**, causing dendritic atrophy and loss of synaptic connectivity in the hippocampus and prefrontal cortex.
  - *Explains the Therapeutic Lag:* Although antidepressants raise synaptic monoamines within **hours**, clinical mood recovery takes **2–4 weeks** — the time required for postsynaptic receptor adaptation, CREB phosphorylation, **BDNF upregulation**, and neuroplastic remodeling!

#### 2. Biochemical Rationale of Antidepressant Drug Classes

| Antidepressant Class | Prototype Drugs | Exact Biochemical Target & Mechanism | Net Synaptic Effect & Key Biochemical Pearl |
| :--- | :--- | :--- | :--- |
| **SSRIs** *(1st-line)* | Fluoxetine, Sertraline, Citalopram | Selectively inhibit presynaptic **SERT** (serotonin reuptake transporter) | **↑ Synaptic Serotonin (5-HT)** with minimal anticholinergic/cardiac toxicity; risk of **serotonin syndrome** if combined with MAOIs |
| **SNRIs** | Venlafaxine, Duloxetine | Inhibit both **SERT** and **NET** (norepinephrine reuptake transporter) | **↑ Synaptic 5-HT and NE**; also effective in chronic neuropathic pain (enhances descending raphe/LC inhibition) |
| **TCAs** *(Tricyclic Antidepressants)* | Imipramine, Amitriptyline, Nortriptyline | Non-selectively block **NET** and **SERT** reuptake | **↑ Synaptic NE and 5-HT**; off-target blockade of $M_1$ (dry mouth, urinary retention), $H_1$ (sedation), and $\alpha_1$ (orthostasis) + $Na^+$ channel cardiotoxicity in overdose |
| **MAOIs** | Phenelzine, Tranylcypromine, Selegiline (high dose) | Irreversibly inhibit mitochondrial **MAO-A** (and MAO-B), preventing intracellular oxidative deamination of 5-HT, NE, and DA | **↑ Presynaptic vesicular stores & synaptic 5-HT, NE, DA**. ==**"Cheese Effect":**== Inhibiting gut/hepatic MAO-A allows dietary **tyramine** (aged cheese, red wine) to enter blood and displace massive NE → **hypertensive crisis**! |

---

### B. Parkinson's Disease (Paralysis Agitans)

#### 1. Biochemical Pathology & Striatal DA/ACh Imbalance
- **Primary Lesion:** Progressive degeneration of pigmented (neuromelanin-containing) dopaminergic neurons in the ==**substantia nigra pars compacta (SNc)**== of the midbrain (characterized histologically by intraneuronal **$\alpha$-synuclein Lewy bodies**). Motor symptoms appear once **>70–80%** of nigrostriatal dopamine is lost.
- **Resulting Neurochemical Imbalance (Katzung Fig. 28-2):**
  1. **Striatal Dopamine Deficiency → Relative Acetylcholine Excess:** Normally, nigrostriatal **dopamine** balances excitatory **striatal cholinergic (ACh) interneurons**. Loss of DA leaves cholinergic drive unopposed (**↑ ACh / ↓ DA ratio**).
  2. **Basal Ganglia Direct vs. Indirect Pathway Dysregulation:**
     - **Direct pathway ($D_1$, pro-movement):** Loss of $D_1$ excitation → *underactive* direct pathway.
     - **Indirect pathway ($D_2$, anti-movement):** Loss of $D_2$ inhibition → *overactive* indirect pathway.
     - **Net Output:** Excessive inhibitory GABAergic discharge from **GPi / SNr** onto the **ventrolateral thalamus** → suppressed motor cortex excitation → **hypokinetic movement disorder** *(see [[Thalamus, Cerebellum and Basal Ganglia Physiology]])*.

```mermaid
flowchart TD
    SN["Degeneration of Substantia Nigra Pars Compacta (SNc)"] --> DA["Profound Striatal Dopamine Deficiency (>70-80% loss)"]
    DA --> ACH["Relative Striatal Acetylcholine (ACh) Excess"]
    DA --> DIR["Reduced D1 Excitation of Direct Pathway (Pro-Movement)"]
    DA --> IND["Loss of D2 Inhibition of Indirect Pathway (Anti-Movement)"]
    DIR --> OUT["Excessive GPi/SNr GABAergic Inhibition of Thalamus"]
    IND --> OUT
    OUT --> SYM["Hypokinesia: Bradykinesia, Cogwheel Rigidity, Resting Tremor, Postural Instability"]
```

- **Cardinal Clinical Tetrad (*TRAP*):**
  1. **T**remor — Asymmetric **resting "pill-rolling" tremor** (4–6 Hz; diminishes with purposeful movement).
  2. **R**igidity — **Cogwheel** (or lead-pipe) rigidity throughout passive range of motion.
  3. **A**kinesia / **B**radykinesia — Slow initiation/execution of movement (*masked facies*, *micrographia*, *shuffling festinating gait* with reduced arm swing).
  4. **P**ostural instability — Impaired balance and frequent falls.

#### 2. Biochemical Rationale of Antiparkinsonian Therapy

| Drug / Class | Prototype(s) | Exact Biochemical Rationale & Mechanism | High-Yield Clinical / Biochemical Pearl |
| :--- | :--- | :--- | :--- |
| ==**L-DOPA + Carbidopa**== *(Gold-Standard Therapy)* | Levodopa + Carbidopa (*Sinemet*) | **Dopamine cannot cross the BBB**, whereas its precursor **L-DOPA** crosses via **LAT1** (L-amino acid transporter) and is converted centrally to DA by **DOPA decarboxylase**. **Carbidopa** inhibits **peripheral DOPA decarboxylase** (cannot cross BBB) | Carbidopa dramatically cuts required L-DOPA dose, prevents peripheral DA toxicity (nausea/vomiting at area postrema, orthostasis, arrhythmias), and prevents high-dose **Vitamin $B_6$** from accelerating peripheral L-DOPA breakdown |
| **MAO-B Inhibitors** | **Selegiline**, **Rasagiline** | Selectively inhibit central **MAO-B** (the primary striatal enzyme degrading dopamine) | Prolongs synaptic half-life of endogenous & L-DOPA-derived dopamine; avoids "cheese effect" at low selective doses (spares gut MAO-A) |
| **COMT Inhibitors** | **Entacapone** (peripheral), **Tolcapone** (peripheral + central) | Inhibit **catechol-*O*-methyltransferase (COMT)**, blocking conversion of L-DOPA → inactive **3-*O*-methyldopa (3-OMD)** | Extends plasma L-DOPA half-life and reduces "wearing-off" motor fluctuations (always given **with** L-DOPA) |
| **Direct Dopamine Agonists** | **Pramipexole**, **Ropinirole** (non-ergot); Bromocriptine | Directly stimulate postsynaptic striatal **$D_2 / D_3$ receptors** | Bypass degenerating SNc neurons (do not require enzymatic decarboxylation); lower dyskinesia risk than L-DOPA |
| **Central Anticholinergics** *(Antimuscarinics)* | **Benztropine**, **Trihexyphenidyl** | Block central striatal **$M_1$ muscarinic receptors** | Directly restores the **DA/ACh balance** by dampening relative ACh excess; especially effective for **resting tremor** & drug-induced parkinsonism |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: How is glutamate synthesized in the brain, and what is the purpose of the glutamate–glutamine cycle?**
>    **A:** Neurons synthesize glutamate from TCA-cycle **$\alpha$-ketoglutarate** (transamination/GDH) and from **glutamine** via mitochondrial **glutaminase**. Astrocytes uptake synaptic glutamate (EAATs) and convert it via ATP-dependent **glutamine synthetase** into non-excitatory **glutamine** for return to neurons — preventing **NMDA-mediated $Ca^{2+}$ excitotoxicity**.
> 2. **Q: Name the enzyme and cofactor required for GABA synthesis, and explain why isoniazid or Vitamin $B_6$ deficiency causes seizures.**
>    **A:** **Glutamate decarboxylase (GAD)** decarboxylates L-glutamate to GABA using **Vitamin $B_6$ (PLP)** as cofactor. $B_6$ deficiency or **isoniazid** (which depletes PLP) impairs GAD → drops brain **GABA** (main inhibitory NT) → unopposed excitation and **seizures** (treated with pyridoxine).
> 3. **Q: What is the GABA shunt?**
>    **A:** A closed metabolic bypass of the TCA cycle in the brain in which $\alpha$-ketoglutarate → **glutamate** $\xrightarrow{\text{GAD}}$ **GABA** $\xrightarrow{\text{GABA-T (PLP)}}$ **succinic semialdehyde** $\xrightarrow{\text{SSADH (}NAD^+\text{)}}$ **succinate**, re-entering the TCA cycle.
> 4. **Q: List the rate-limiting enzymes, cofactors, and urinary end-metabolites of Serotonin, Dopamine, and Norepinephrine.**
>    **A:** **Serotonin:** *Tryptophan hydroxylase* ($BH_4$) → AADC (PLP) → degraded by MAO-A to **5-HIAA**. **Dopamine:** *Tyrosine hydroxylase* ($BH_4, Fe^{2+}$) → DOPA decarboxylase (PLP) → degraded by MAO-B/COMT to **HVA**. **Norepinephrine:** *Dopamine $\beta$-hydroxylase* (Vit C, $Cu^{2+}$) inside vesicles → degraded by MAO/COMT to **VMA** (peripheral) / **MHPG** (CNS).
> 5. **Q: How is acetylcholine synthesized and terminated differently from monoamines?**
>    **A:** Synthesized from **choline + acetyl-CoA** by **choline acetyltransferase (ChAT)** (high-affinity choline uptake is rate-limiting). Unlike monoamines (terminated primarily by presynaptic reuptake), ACh is instantaneously hydrolyzed in the synaptic cleft by **acetylcholinesterase (AChE)** into acetate + choline (choline is recycled).
> 6. **Q: Compare AMPA and NMDA glutamate receptors, and $GABA_A$ versus $GABA_B$ receptors.**
>    **A:** **AMPA** gates $Na^+$ for fast EPSPs, whereas **NMDA** gates **$Ca^{2+}$ and $Na^+$** (after $Mg^{2+}$ unblocking) to drive **LTP/memory** (and excitotoxicity). **$GABA_A$** is an ionotropic **$Cl^-$ channel** (modulated by benzodiazepines/barbiturates), whereas **$GABA_B$** is a $G_i$-coupled metabotropic receptor (↑ $K^+$ efflux, ↓ $Ca^{2+}$ influx).
> 7. **Q: Explain the biochemical basis of Major Depressive Disorder and why antidepressants take 2–4 weeks to work.**
>    **A:** The **monoamine hypothesis** links depression to functional synaptic deficits of **5-HT, NE, and DA** in limbic/prefrontal circuits, coupled with reduced **BDNF/neuroplasticity**. SSRIs (block SERT), SNRIs/TCAs (block NET/SERT), and MAOIs (block MAO-A) boost monoamines within hours, but clinical improvement requires **2–4 weeks** for receptor adaptation and CREB-mediated **BDNF neuroplastic remodeling**.
> 8. **Q: Explain the neurochemical imbalance in Parkinson's disease and why L-DOPA is always combined with carbidopa.**
>    **A:** Degeneration of **substantia nigra pars compacta** neurons depletes striatal **dopamine** (>70–80%), causing **relative acetylcholine excess**, hypoactive $D_1$ direct pathway, and overactive $D_2$ indirect pathway (bradykinesia, rigidity, resting tremor). **Dopamine cannot cross the BBB**, so **L-DOPA** (which crosses via LAT1) is given with **carbidopa** (a peripheral DOPA decarboxylase inhibitor that cannot cross the BBB) to prevent peripheral DA conversion/side effects and maximize brain delivery.
