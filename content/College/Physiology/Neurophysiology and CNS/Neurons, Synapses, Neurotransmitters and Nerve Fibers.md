---
title: Neurons, Synapses, Neurotransmitters and Nerve Fibers
aliases:
  - Neuron and Synapse
  - Electrical vs Chemical Synapse
  - Synaptic Transmission Characteristics
  - Acetylcholine Synthesis and Breakdown
  - Nerve Fiber Classification
  - Erlanger-Gasser Classification
  - Lloyd-Hunt Classification
  - EPSP and IPSP
date: 2027-01-02
tags:
  - college
  - physiology/neurophysiology
  - viva
sources:
  - Important Viva Questions (2nd Year MBBS — Physiology: Neurophysiology & CNS)
  - Guyton Medical Physiology (Ch. 5, p. 72; Ch. 46, pp. 546–561 [book pp. 577–592]; Ch. 47, pp. 567–568 [book pp. 599–600])
connections:
  - "prerequisite | Neuron, Ganglia and Autonomic Nervous System | Structural neuron morphology and autonomic outflow organization"
  - "related | Sensory Receptors, Ascending Tracts and Somatosensory Cortex | Nerve fiber classes carry tactile and proprioceptive signals"
  - "related | Pain Physiology and Analgesia Pathways | A-delta and C fibers mediate fast and slow pain"
  - "related | Spinal Cord Reflexes, Lesions and Motor Tracts | Ia, Ib, alpha and gamma fibers drive spinal reflexes"
  - "related | Thalamus, Cerebellum and Basal Ganglia Physiology | Synaptic transmitters regulate subcortical motor circuits"
  - "related | Basal Ganglia and Diencephalon | Dopamine, GABA, and ACh balance striatal motor loops"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Checklist:** Neuron & synapse (definition, electrical vs. chemical synapse, physiological characteristics of synaptic transmission, synaptic inhibitors) · Neurotransmitters (definition, small-molecule vs. neuropeptide examples, acetylcholine formation, breakdown & physiological importance) · Speed of nerve transmission (diameter, myelination, saltatory conduction) · General (**Erlanger–Gasser**) & sensory (**Lloyd–Hunt**) nerve fiber classifications · Excitatory (**EPSP**) & inhibitory (**IPSP**) synaptic functions.
> **Core Viva Takeaway:** Chemical synapses enforce ==one-way conduction== with a minimal ==0.5 ms synaptic delay== by coupling presynaptic $Ca^{2+}$ influx to neurotransmitter exocytosis; synaptic integration sums graded ==EPSPs== ($Na^+$ influx) and ==IPSPs== ($Cl^-$ influx / $K^+$ efflux) at the ==axon initial segment==, while nerve conduction speed scales with ==fiber diameter== and ==myelination (saltatory conduction)== from 0.5 m/s (Type C/IV) to 120 m/s (Type Aα/Ia).

---

## 1. Neuron & Functional Organization of the Nervous System

- **Neuron (Definition):** The basic structural and functional excitable unit of the nervous system (the CNS contains ==more than 100 billion neurons==).
- **Functional Parts of a Typical Anterior Motor Neuron (Guyton Ch. 46):**
  1. **Soma (Cell Body):** Main metabolic body (diameter 10–80 μm); resting membrane potential (RMP) = ==−65 mV== (less negative than the −90 mV of peripheral axons/skeletal muscle so it can be modulated both positively and negatively).
  2. **Dendrites:** Branching processes extending 500–1,000 μm; receive ==80–95%== of all presynaptic terminals (only 5–20% terminate on the soma). Conduct signals toward the soma by ==decremental electrotonic conduction== (few voltage-gated $Na^+$ channels).
  3. **Axon & Initial Segment (Axon Hillock):** Single output fiber carrying action potentials away from the soma. The **initial segment** has ==7 times the density of voltage-gated $Na^+$ channels== compared with the soma, giving it the lowest firing threshold (==+10 to +20 mV EPSP==, i.e. −45 mV, vs. +30 to +40 mV on the soma).
  4. **Presynaptic Terminals (Boutons / Synaptic Knobs):** 10,000 to 200,000 knobs per anterior motor neuron containing **synaptic vesicles** (neurotransmitter) and **mitochondria** (ATP for transmitter synthesis).
- **Three Functional Levels of the CNS:**
  1. **Spinal cord level:** Automatic segmental reflexes (withdrawal, walking, posture, local vascular/GI/bladder reflexes).
  2. **Lower brain (subcortical) level:** Medulla, pons, midbrain, hypothalamus, thalamus, cerebellum, basal ganglia (BP, respiration, equilibrium, feeding reflexes, basic emotional patterns).
  3. **Higher brain (cortical) level:** Massive memory store, conscious thought, precise motor & sensory processing.

---

## 2. Synapse: Definition, Types & Transmission Mechanism

- **Synapse (Definition):** The specialized anatomical and functional junction point where an impulse is transmitted from one neuron (**presynaptic neuron**) to the next (**postsynaptic neuron**). Over 99% of CNS synapses are chemical.

### Chemical Synapse vs. Electrical Synapse (High-Yield Viva Table)

| Feature | Chemical Synapse | Electrical Synapse |
| :--- | :--- | :--- |
| **Anatomical Gap** | **Synaptic cleft:** ==200–300 Å== (20–30 nm) | **Intercellular gap:** ==20–40 Å== (2–4 nm) |
| **Structural Coupling** | Presynaptic vesicles, active release sites, postsynaptic receptors | Clusters of direct ion channels called ==**gap junctions**== (connexons) |
| **Mode of Transmission** | Chemical **neurotransmitter** released by $Ca^{2+}$-triggered exocytosis | Direct passive flow of ionic current from cytoplasm to cytoplasm |
| **Direction of Conduction** | Strictly ==**one-way (unidirectional)**== (presynaptic → postsynaptic) | Usually ==**bidirectional**== |
| **Synaptic Delay** | Present (minimal ==**0.5 ms**==) | Virtually **absent** (instantaneous) |
| **Signal Modulation** | High (amplification, inhibition, summation, facilitation, plasticity) | Minimal (faithful, synchronized relay) |
| **Key Locations** | Most CNS synapses, neuromuscular junction, autonomic ganglia | Visceral smooth muscle, cardiac muscle (intercalated discs), select CNS nuclei (synchronizing neuronal groups) |

![[Physio Neuro - Chemical vs Electrical Synapse.webp|380]]
*Physiological anatomy of a chemical synapse (A) showing Ca2+-mediated vesicular release across a 200–300 Å cleft onto ionotropic/metabotropic receptors, versus an electrical synapse (B) coupled by bidirectional gap junction channels across a 20–40 Å gap (Guyton Fig. 46-5, p. 550).*

### Step-by-Step Mechanism of Chemical Synaptic Transmission
1. **Action potential depolarization** arrives at the presynaptic terminal.
2. **Voltage-gated $Ca^{2+}$ channels open** → $Ca^{2+}$ enters the terminal down its electrochemical gradient. The quantity of transmitter released is ==directly proportional to $Ca^{2+}$ influx==.
3. **$Ca^{2+}$ binds presynaptic release sites** (SNARE/synaptotagmin machinery) → vesicles fuse and release neurotransmitter into the synaptic cleft by **exocytosis**.
4. **Postsynaptic receptor binding:**
   - **Ionotropic receptors:** Directly gate **cation channels** ($Na^+$ influx → excitation) or **anion channels** ($Cl^-$ influx → inhibition) within a fraction of a millisecond.
   - **Metabotropic receptors (G-protein coupled):** Release the active $\alpha\text{-GTP}$ subunit to (1) open/close ion channels for prolonged periods, (2) activate **cAMP / cGMP**, (3) activate intracellular enzymes, or (4) alter **gene transcription** (long-term memory/plasticity).

---

## 3. Physiological Characteristics of Synaptic Transmission & Inhibitors

| Property | Definition & Physiological Mechanism | Clinical / Viva Significance |
| :--- | :--- | :--- |
| **One-Way Conduction** | Impulses travel only from presynaptic terminal (has vesicles) to postsynaptic membrane (has receptors). | Directs signals toward discrete functional goals (sensation, motor control, memory). |
| **Synaptic Delay** | Minimal time (==**~0.5 ms**==) consumed by: (1) transmitter release, (2) cleft diffusion, (3) receptor binding, (4) permeability change, (5) $Na^+$ influx to threshold. | Measuring total delay allows estimation of the **number of synapses in series** in a reflex arc. |
| **Synaptic Fatigue** | Progressive decline in postsynaptic firing during rapid, repetitive stimulation. Caused mainly by ==exhaustion of presynaptic transmitter stores== (~10,000 AP capacity), plus receptor inactivation & abnormal intracellular ion buildup. | **Protective mechanism** against excess excitation — terminates **epileptic seizures**. |
| **Spatial Summation** | Simultaneous firing of **multiple** presynaptic terminals spread over dendrites/soma (each gives 0.5–1 mV; ==40–80 terminals== needed to reach −45 mV threshold in an anterior motor neuron). | Integrates convergent inputs across wide dendritic fields. |
| **Temporal Summation** | Rapid **successive** discharges from the **same** presynaptic terminal within the ==15 ms decay window== of an EPSP so potentials add together. | Codes stimulus intensity via firing frequency. |
| **Facilitation** | Subthreshold EPSPs depolarize the neuron closer to threshold without firing it, making it **more excitable** to subsequent incoming signals. | Diffuse facilitatory drives prime neuronal pools for rapid response; repeated facilitation underlies **memory**. |
| **Post-Tetanic Potentiation (PTP)** | Brief high-frequency (tetanic) stimulation of a presynaptic fiber causes **enhanced EPSPs** to subsequent single stimuli for seconds to minutes due to ==residual presynaptic $Ca^{2+}$ accumulation== boosting transmitter release. | Short-term synaptic plasticity mechanism enhancing transmission after intense use. |
| **Effect of pH (Acid–Base)** | **Alkalosis** (arterial pH ==7.8–8.0==) greatly **increases** excitability; **Acidosis** (pH ==<7.0==) greatly **depresses** neuronal activity. | Hyperventilation (respiratory alkalosis) precipitates **epileptic seizures**; severe diabetic/uremic acidosis causes **coma**. |
| **Effect of Hypoxia** | Neurons depend critically on continuous $O_2$ delivery. | Interruption of cerebral blood flow causes **unconsciousness within ==3–7 seconds==**. |
| **Effect of Drugs** | **Caffeine, theophylline, theobromine** lower firing threshold (increase excitability). **Strychnine** blocks **glycine** inhibitory receptors in the spinal cord. **Anesthetics** raise membrane threshold (lipid-soluble membrane stabilization). | Strychnine poisoning causes unopposed excitation → severe **tonic muscle spasms**; anesthetics depress synaptic transmission. |

### Synaptic Inhibitors: Postsynaptic vs. Presynaptic Inhibition
1. **Postsynaptic Inhibition (IPSP):**
   - Inhibitory presynaptic terminals release **GABA** or **glycine** onto the postsynaptic soma, dendrites, or (most powerfully) the **axon hillock / initial segment**.
   - Opens **$Cl^-$ channels** ($Cl^-$ influx, Nernst potential −70 mV) and/or **$K^+$ channels** ($K^+$ efflux, Nernst potential −86 mV) → **hyperpolarizes** membrane from ==−65 mV to −70 mV== (an **IPSP of −5 mV**).
2. **Presynaptic Inhibition:**
   - An inhibitory interneuron forms an **axo-axonic synapse** directly on the **presynaptic excitatory terminal fibril** *before* it reaches the postsynaptic cell.
   - Usually mediated by ==**GABA**== opening $Cl^-$ channels on the presynaptic fibril → $Cl^-$ influx shunts/reduces the arriving action potential amplitude → less voltage-gated $Ca^{2+}$ entry → **less excitatory transmitter released** (postsynaptic membrane potential itself is unchanged).
   - *Functional Importance:* Prominent in **sensory pathways** where adjacent fibers mutually inhibit one another to prevent sideways spread and sharpen sensory contrast.

---

## 4. Neurotransmitters & Acetylcholine Physiology

- **Neurotransmitter (Definition):** A chemical messenger synthesized and secreted by a presynaptic neuron into the synaptic cleft that binds specific receptors on a postsynaptic neuron (or effector) to excite, inhibit, or modulate its activity. Over **50 substances** are proved or postulated.

### Small-Molecule Rapidly Acting vs. Neuropeptide Slowly Acting Transmitters

| Feature | Small-Molecule, Rapidly Acting Transmitters | Neuropeptides, Slowly Acting Transmitters |
| :--- | :--- | :--- |
| **Site of Synthesis** | ==Cytosol of presynaptic terminal== | ==Ribosomes in neuronal cell body (soma)== → ER → Golgi cleavage & packaging |
| **Transport to Terminal** | Synthesized locally; actively loaded into vesicles | Slow **axonal streaming** (few cm/day) down the axon |
| **Vesicle Fate** | ==**Continuously recycled**== (endocytosed & reused) | ==**Autolyzed**== after release (never reused) |
| **Quantity & Potency** | Released in large quantities; lower potency | Released in tiny amounts; ==**≥1,000× more potent**== |
| **Speed & Duration** | Fast onset (**<1 ms**), brief action (**ms**); acute sensory/motor signaling | Slow onset, **prolonged action** (seconds, days, months, years — receptor/gene changes) |
| **Guyton Examples** | **Class I:** Acetylcholine<br>**Class II (Amines):** Norepinephrine, Epinephrine, Dopamine, Serotonin, Histamine<br>**Class III (Amino Acids):** GABA, Glycine, Glutamate, Aspartate<br>**Class IV:** Nitric oxide *(diffusible gas, not stored in vesicles)* | **Hypothalamic:** TRH, LHRH, Somatostatin<br>**Pituitary:** ACTH, β-endorphin, α-MSH, PRL, LH, TSH, GH, ADH, Oxytocin<br>**Gut–Brain:** Leu/Met-enkephalin, Substance P, Gastrin, CCK, VIP, NGF, BDNF, Insulin, Glucagon<br>**Other:** Angiotensin II, Bradykinin, Sleep peptides, Calcitonin |

#### High-Yield CNS Actions of Key Small-Molecule Transmitters (Guyton p. 555)
- **Glutamate:** Main **excitatory** transmitter of CNS sensory pathways & cerebral cortex (*always excitatory*).
- **GABA:** Main **inhibitory** transmitter of brain (cortex, cerebellum, basal ganglia, spinal cord; *always inhibitory*).
- **Glycine:** Main **inhibitory** transmitter of the **spinal cord** (*always inhibitory*; blocked by strychnine).
- **Norepinephrine:** Secreted by **locus ceruleus** (pons) for wakefulness/mood and by most postganglionic sympathetic fibers (excitatory or inhibitory).
- **Dopamine:** Secreted by **substantia nigra** projecting to striatum (basal ganglia); usually **inhibitory**.
- **Serotonin (5-HT):** Secreted by brainstem **median raphe nuclei**; inhibits spinal cord **pain pathways** and regulates mood/sleep.
- **Nitric Oxide (NO):** Synthesized on demand (not stored in vesicles), diffuses directly into nearby neurons to modify intracellular metabolism for **long-term behavior and memory**.

### Acetylcholine (ACh): Formation, Release, Breakdown & Importance

```mermaid
flowchart LR
    A["Acetyl-CoA + Choline\n(Presynaptic Cytosol)"] -->|"Choline acetyltransferase\n(ChAT)"| B["Acetylcholine (ACh)"]
    B -->|"Active Transport"| C["Synaptic Vesicles\n(2,000-10,000 molecules/vesicle)"]
    C -->|"AP -> Ca2+ Influx\n(Exocytosis)"| D["Synaptic Cleft\n(Binds Nicotinic / Muscarinic Receptors)"]
    D -->|"Acetylcholinesterase\n(AChE in cleft reticulum)"| E["Acetate + Choline"]
    E -->|"Active Choline Reuptake\n& Vesicle Recycling"| A
```

1. **Formation (Synthesis):** Synthesized in the presynaptic terminal cytosol from **acetyl coenzyme A (acetyl-CoA)** and **choline** catalyzed by ==**choline acetyltransferase (ChAT)**==.
2. **Storage & Release:** Actively transported into synaptic vesicles (==2,000–10,000 ACh molecules per vesicle==). Action potential–induced $Ca^{2+}$ influx triggers vesicular exocytosis into the cleft.
3. **Rapid Breakdown:** Immediately hydrolyzed in the synaptic cleft proteoglycan reticulum into **acetate + choline** by ==**acetylcholinesterase (AChE)**==. **Choline** is actively re-uptaken into the presynaptic terminal for resynthesis, and vesicle membranes are recycled.
4. **Physiological Importance & 6 Sites of ACh Secretion (Guyton p. 555):**
   1. Large pyramidal cells of the **motor cortex**
   2. Several neuron types in the **basal ganglia**
   3. **Lower motor neurons** innervating skeletal muscle (**neuromuscular junction**)
   4. **All preganglionic neurons** of the autonomic nervous system (sympathetic & parasympathetic)
   5. **All postganglionic parasympathetic** neurons
   6. Select **postganglionic sympathetic** neurons (sweat glands, piloerector muscles, few vasodilator vessels)
   - *Action:* Almost always **excitatory** (e.g., skeletal muscle contraction via $N_M$ receptors), **except** inhibitory at specific parasympathetic targets — classically ==vagal inhibition of the heart== (via $M_2$ muscarinic receptors opening $K^+$ channels).

---

## 5. Speed of Nerve Transmission & Classification of Nerve Fibers

### Factors Governing Conduction Velocity (Range: 0.5–120 m/s)
1. **Fiber Diameter:** Larger axon diameter decreases internal axoplasmic resistance to longitudinal current flow → **faster conduction**. (In myelinated fibers, velocity in m/s ≈ $6 \times \text{diameter in }\mu\text{m}$; in unmyelinated fibers, velocity $\propto \sqrt{\text{diameter}}$.)
2. **Myelination & Saltatory Conduction (Guyton Ch. 5, p. 72):**
   - Myelin (lipoprotein **sphingomyelin** formed by **Schwann cells** in PNS and **oligodendrocytes** in CNS) decreases transmembrane ion leak ==~5,000-fold== and membrane capacitance ==~50-fold==.
   - Action potentials occur **only** at the uninsulated 2–3 μm gaps (**nodes of Ranvier**), with local current jumping from node to node (**saltatory conduction**).
   - **Two Vital Advantages of Saltatory Conduction:**
     1. Increases conduction velocity ==**5- to 50-fold**==.
     2. Conserves metabolic energy (~==**100× less ion movement**== across the membrane → far less $Na^+/K^+$-ATPase work required).
3. **Temperature:** Lower temperature slows ion channel kinetics and reduces conduction velocity.

![[Physio Neuro - Nerve Fiber Classification.webp|420]]
*Physiological alignment of General (Erlanger–Gasser Aα–Aδ, C) and Sensory (Lloyd–Hunt Ia–IV) nerve fiber classifications by diameter, myelination, conduction velocity, and sensory/motor functions (Guyton Fig. 47-6, p. 567).*

### General (Erlanger–Gasser) & Sensory (Lloyd–Hunt) Nerve Fiber Classifications

| General Class (Erlanger–Gasser) | Sensory Class (Lloyd–Hunt) | Myelination | Diameter (μm) | Conduction Velocity (m/s) | Primary Functions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Type Aα** | **Group Ia** *(~17 μm)*<br>**Group Ib** *(~16 μm)* | Heavily myelinated | **12–20** | **70–120** | **Motor:** Extrafusal skeletal muscle fibers<br>**Sensory Ia:** Muscle spindle primary (annulospiral) endings<br>**Sensory Ib:** Golgi tendon organs |
| **Type Aβ** | **Group II** *(~8 μm)* | Myelinated | **5–12** | **30–70** | **Sensory:** Discrete cutaneous touch & pressure (Meissner, Merkel, Pacinian, Ruffini, hair), vibration, muscle spindle secondary (flower-spray) endings |
| **Type Aγ** | *(Motor only; overlaps Group II size)* | Myelinated | **3–6** | **15–30** | **Motor:** Intrafusal muscle fibers of **muscle spindles** (sets spindle sensitivity) |
| **Type Aδ** | **Group III** *(~3 μm)* | Thinly myelinated | **1–5** | **6–30** *(5–30)* | **Sensory:** ==**Fast (pricking/sharp) pain**==, cold temperature, crude touch & pressure |
| **Type B** *(Erlanger–Gasser autonomic)* | *(None — autonomic efferent)* | Thinly myelinated | **1–3** | **3–15** | **Motor (Autonomic):** **Preganglionic autonomic** fibers (sympathetic & parasympathetic) |
| **Type C** | **Group IV** | **Unmyelinated** | **0.5–2.0** | **0.5–2.0** | **Sensory (>50% of peripheral sensory fibers):** ==**Slow (aching/burning) pain**==, warmth, crude touch/pressure, tickle & itch<br>**Motor:** **All postganglionic autonomic** fibers |

> [!tip] Classic Viva Comparison: Why Two Classifications?
> **Erlanger–Gasser (A, B, C)** covers **both motor and sensory** fibers (based on compound action potential peaks). **Lloyd–Hunt (Ia, Ib, II, III, IV)** is used specifically by **sensory physiologists** because recording techniques easily separate **Aα** into **Ia** (muscle spindle) and **Ib** (Golgi tendon organ), while grouping **Aβ/Aγ**-sized sensory fibers as **Group II**.

---

## 6. Excitatory (EPSP) & Inhibitory (IPSP) Synaptic Functions

- **Ionic Basis of Resting Neuronal Soma (Guyton Fig. 46-8):**
  - **RMP = −65 mV**; Nernst potentials: $E_{Na} = +61\text{ mV}$, $E_K = -86\text{ mV}$, $E_{Cl} = -70\text{ mV}$.
  - Because the intrasomal fluid is highly conductive, any potential change spreads uniformly throughout the soma.

| Feature | Excitatory Postsynaptic Potential (**EPSP**) | Inhibitory Postsynaptic Potential (**IPSP**) |
| :--- | :--- | :--- |
| **Membrane Shift** | **Depolarization** (less negative: e.g., ==−65 mV → −45 mV== = **+20 mV EPSP**) | **Hyperpolarization** (more negative: e.g., ==−65 mV → −70 mV== = **−5 mV IPSP**) |
| **Primary Ionic Mechanism** | 1. **Opening $Na^+$ channels** ($Na^+$ influx — main mechanism)<br>2. Depressing $Cl^-$ or $K^+$ conductance<br>3. Metabolic upregulation of excitatory receptors | 1. **Opening $Cl^-$ channels** ($Cl^-$ influx toward $E_{Cl} = -70\text{ mV}$)<br>2. **Opening $K^+$ channels** ($K^+$ efflux toward $E_K = -86\text{ mV}$)<br>3. Metabolic upregulation of inhibitory receptors |
| **Typical Transmitters** | Glutamate, Acetylcholine (most sites) | GABA, Glycine |
| **Time Course** | Permeability rises for **1–2 ms**; potential decays over ==**~15 ms**== | Permeability rises for **1–2 ms**; potential decays over ==**~15 ms**== |
| **Functional Outcome** | Moves initial segment toward threshold (−45 mV); summated EPSPs fire an **action potential** | Moves initial segment away from threshold; cancels/opposes concurrent EPSPs |
| **Properties** | Graded (0.5–1 mV/synapse), local, summable (spatial & temporal), **no** refractory period, **no** all-or-none law | Graded, local, summable, **no** refractory period, **no** all-or-none law |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Why is the resting membrane potential of a spinal motor neuron soma −65 mV instead of −90 mV?**
>    A less negative RMP allows bidirectional modulation—depolarization toward threshold (EPSP) for excitation and hyperpolarization away from threshold (IPSP) for inhibition.
> 2. **Why does an action potential originate at the axon initial segment instead of the soma?**
>    The axon initial segment has **7 times the concentration of voltage-gated $Na^+$ channels** compared to the soma, so it fires at an EPSP of only +10 to +20 mV (vs. +30 to +40 mV on the soma).
> 3. **What is the minimal synaptic delay and what causes it?**
>    **~0.5 milliseconds**, representing transmitter release, diffusion across the 200–300 Å cleft, receptor binding, channel opening, and $Na^+$ influx to reach firing threshold.
> 4. **What is the clinical importance of synaptic fatigue?**
>    It acts as a protective brake against neuronal overexcitation—it is the chief mechanism that terminates an **epileptic seizure** (primarily via exhaustion of presynaptic neurotransmitter vesicles).
> 5. **How does presynaptic inhibition differ from postsynaptic inhibition?**
>    **Postsynaptic inhibition** hyperpolarizes the postsynaptic membrane (IPSP via $Cl^-$ influx/$K^+$ efflux). **Presynaptic inhibition** acts via an axo-axonic synapse (usually **GABA** opening $Cl^-$ channels on the presynaptic terminal) to blunt the arriving AP and reduce $Ca^{2+}$ influx and excitatory transmitter release without hyperpolarizing the postsynaptic cell.
> 6. **How is acetylcholine synthesized and inactivated?**
>    Synthesized in presynaptic cytosol from **acetyl-CoA + choline** by **choline acetyltransferase (ChAT)**; rapidly hydrolyzed in the synaptic cleft to **acetate + choline** by **acetylcholinesterase (AChE)**, with choline actively re-uptaken.
> 7. **Name one site where acetylcholine is inhibitory instead of excitatory.**
>    Parasympathetic **vagal nerve endings on the heart** (slows SA/AV nodes via $M_2$ receptors).
> 8. **How does strychnine cause muscle spasms, and how does alkalosis cause seizures?**
>    **Strychnine** blocks postsynaptic **glycine** inhibitory receptors in the spinal cord, leaving excitatory inputs unopposed. **Alkalosis** (pH 7.8–8.0) directly increases neuronal excitability (e.g., hyperventilation triggering seizures).
> 9. **State the two advantages of saltatory conduction in myelinated fibers.**
>    (1) Increases conduction velocity **5- to 50-fold** (up to 120 m/s in Aα fibers), and (2) conserves metabolic energy (**~100× less ion flux** because depolarization occurs only at nodes of Ranvier).
> 10. **Match Aα, Aβ, Aδ, and C fibers to their Lloyd–Hunt sensory equivalents.**
>     **Aα** = **Ia** (muscle spindle primary) & **Ib** (Golgi tendon organ); **Aβ** = **II** (tactile + spindle secondary); **Aδ** = **III** (fast pain, cold, crude touch); **C** = **IV** (unmyelinated slow pain, warmth, itch).
