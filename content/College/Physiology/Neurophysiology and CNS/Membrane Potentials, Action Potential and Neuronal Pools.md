---
title: Membrane Potentials, Action Potential and Neuronal Pools
aliases:
  - Nernst Potential and Na-K Pump
  - Goldman-Hodgkin-Katz Equation
  - Resting Membrane Potential
  - Action Potential in a Nerve Fiber
  - Refractory Period and Saltatory Conduction
  - Neuronal Pools and Reverberating Circuits
  - Divergence and Convergence
date: 2027-01-02
tags:
  - college
  - physiology/cns
  - viva
sources:
  - "CNS  ANS Module - AY2025.pdf (Block A — Physiology: Nernst Potential and Na+-K+ Pump; Action Potential in a Nerve Fiber; Characteristics of Transmission and Processing in Neuronal Pool)"
  - "Guyton Medical Physiology (Ch. 5, pp. 61–73; Ch. 47, pp. 568–574 [book pp. 600–606])"
connections:
  - "prerequisite | Neurons, Synapses, Neurotransmitters and Nerve Fibers | Synaptic EPSPs, IPSPs, and nerve fiber conduction classes"
  - "related | Sensory Receptors, Ascending Tracts and Somatosensory Cortex | Neuronal pools process ascending sensory divergence and summation"
  - "related | Spinal Cord Reflexes, Lesions and Motor Tracts | Reciprocal inhibition and afterdischarge drive spinal flexor reflexes"
  - "related | Motor Cortex, Corticospinal Tract and Brainstem Motor Control | Amplifying divergence lets one pyramidal cell excite 10,000 fibers"
  - "related | Autonomic Nervous System Physiology and Adrenal Medulla | Continuous reverberating carrier waves maintain autonomic basal tone"
  - "disease | Epileptic Seizures | Failure of inhibitory circuits and synaptic fatigue causes uncontrolled reverberation"
  - "mechanism | Hypocalcemic Tetany | Low extracellular calcium lowers voltage-gated sodium channel threshold"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Checklist (Block A — 3 Physiology Topics):**
> 1. **Nernst Potential & $\text{Na}^+\text{-K}^+$ Pump:** Ion concentration gradients, diffusion potential, Nernst equation, Goldman–Hodgkin–Katz (GHK) equation, $\text{K}^+$ leak channels, and electrogenic $\text{Na}^+/\text{K}^+$-ATPase contribution to RMP.
> 2. **Action Potential in a Nerve Fiber:** Phases & voltage-gated channel kinetics, positive feedback cycle, threshold, all-or-none law, absolute vs. relative refractory periods, local circuit & saltatory propagation, $\text{Ca}^{2+}$ modulation, and local anesthetics.
> 3. **Transmission & Processing in Neuronal Pools:** Discharge vs. facilitated vs. inhibitory zones, divergence & convergence, reciprocal inhibition, afterdischarge & reverberating circuits, continuous/rhythmical output, and stability vs. instability of CNS circuits.
>
> **Core Viva Takeaway:** In a large myelinated nerve fiber, ==$\text{K}^+$ leak channels== ($100\times$ more permeable to $\text{K}^+$ than $\text{Na}^+$) generate ==$-86\text{ mV}$== via diffusion and the electrogenic ==$3\text{ Na}^+\text{ out} : 2\text{ K}^+\text{ in}$ pump== adds ==$-4\text{ mV}$== to establish ==RMP = $-90\text{ mV}$==; depolarizing to ==$-65\text{ mV}$ threshold== triggers a positive-feedback $\text{Na}^+$ overshoot to ==$+35\text{ mV}$==, while CNS neuronal pools shape signals through ==divergence, convergence, reciprocal inhibition, and reverberating circuits== stabilized by ==inhibitory feedback and synaptic fatigue==.

---

## 1. Basic Physics of Membrane Potentials, Nernst Equation & $\text{Na}^+\text{-K}^+$ Pump

### Ion Concentration Gradients Across a Resting Nerve Membrane (Guyton Ch. 5, p. 63)

| Ion | Extracellular Concentration ($C_o$) | Intracellular Concentration ($C_i$) | Inside : Outside Ratio ($C_i/C_o$) | Nernst Equilibrium Potential ($E_{\text{ion}}$) |
| :--- | :---: | :---: | :---: | :---: |
| **$\text{Na}^+$** | **142 mEq/L** | **14 mEq/L** | **0.1** (1 : 10) | ==**$+61\text{ mV}$**== |
| **$\text{K}^+$** | **4 mEq/L** | **140 mEq/L** | **35.0** (35 : 1) | ==**$-94\text{ mV}$**== |
| **$\text{Cl}^-$** | ~103–107 mEq/L | ~4 mEq/L | ~0.04 | **$-70\text{ to }-86\text{ mV}$** *(neuronal soma: $-70\text{ mV}$)* |
| **$\text{Ca}^{2+}$** | ~$10^{-3}\text{ M}$ | ~$10^{-7}\text{ M}$ | $10^{-4}$ *(10,000-fold inward gradient)* | $\approx +122\text{ mV}$ |

- **Diffusion Potential:** When a selectively permeable membrane separates different concentrations of a charged ion, passive diffusion carries charges across the membrane until the opposing electrical gradient (**electrical dipole layer**) exactly halts further net diffusion.
- **Tiny Ion Flux Required:** Establishing $-90\text{ mV}$ requires transferring only ==$1/3{,}000{,}000$ to $1/100{,}000{,}000$== of total intracellular positive charges; bulk intracellular and extracellular fluids remain electrically neutral.

### Nernst Equation (Single Permeant Ion)
The **Nernst potential** is the exact diffusion potential that opposes net diffusion of one specific ion at normal body temperature ($37^\circ\text{C}$ / $98.6^\circ\text{F}$):

$$\text{EMF (mV)} = \pm \frac{61}{z} \log_{10} \frac{C_i}{C_o}$$

- **$z$** = valence (electrical charge) of the ion ($+1$ for $\text{K}^+$ and $\text{Na}^+$, $-1$ for $\text{Cl}^-$, $+2$ for $\text{Ca}^{2+}$).
- **Sign Convention (Guyton p. 62):** Outside fluid is set to $0\text{ mV}$. Sign is **negative ($-$)** for a **cation** (e.g., $\text{K}^+$ diffusing out leaves negativity inside) and **positive ($+$)** for an **anion** (e.g., $\text{Cl}^-$ diffusing in creates negativity inside).
- **Worked Nerve Fiber Values:**
  - **Potassium:** $E_{\text{K}} = -61 \times \log_{10}(140/4) = -61 \times \log_{10}(35) = -61 \times 1.54 =$ ==**$-94\text{ mV}$**==.
  - **Sodium:** $E_{\text{Na}} = -61 \times \log_{10}(14/142) = -61 \times \log_{10}(0.1) = -61 \times (-1) =$ ==**$+61\text{ mV}$**==.

### Goldman–Hodgkin–Katz (GHK) Equation (Multiple Permeant Ions)
When a membrane is permeable simultaneously to $\text{Na}^+$, $\text{K}^+$, and $\text{Cl}^-$, the diffusion potential depends on **(1) ion polarity, (2) membrane permeability ($P$), and (3) inside/outside concentrations ($C_i, C_o$)**:

$$\text{EMF (mV)} = -61 \times \log_{10} \frac{C_{\text{Na}_i} P_{\text{Na}} + C_{\text{K}_i} P_{\text{K}} + C_{\text{Cl}_o} P_{\text{Cl}}}{C_{\text{Na}_o} P_{\text{Na}} + C_{\text{K}_o} P_{\text{K}} + C_{\text{Cl}_i} P_{\text{Cl}}}$$

- **Key Insights from GHK:**
  1. Each ion pulls the membrane potential toward its own Nernst potential **in proportion to its permeability ($P$)**.
  2. Notice $\text{Cl}^-$ concentrations are **inverted** ($C_{\text{Cl}_o}$ in numerator, $C_{\text{Cl}_i}$ in denominator) because $\text{Cl}^-$ carries a negative charge.
  3. During an action potential, $P_{\text{Na}}$ and $P_{\text{K}}$ change rapidly while $P_{\text{Cl}}$ changes very little — hence $\text{Na}^+$ and $\text{K}^+$ drive nerve signaling.

### Origin of the Resting Membrane Potential (RMP = $-90\text{ mV}$)

| Component | Mechanism | Contribution to RMP |
| :--- | :--- | :---: |
| **1. $\text{K}^+$ Diffusion ($\text{K}^+$ Leak Channels)** | Tandem pore-domain $\text{K}^+$ "leak" channels are ==**$100\times$ more permeable to $\text{K}^+$ than $\text{Na}^+$**== at rest ($E_{\text{K}} = -94\text{ mV}$). | Dominates resting diffusion potential |
| **2. Slight $\text{Na}^+$ Leak** | Small passive inward leak of $\text{Na}^+$ ($E_{\text{Na}} = +61\text{ mV}$) shifts diffusion potential slightly positive from $-94\text{ mV}$ via GHK. | Combined $\text{K}^+/\text{Na}^+$ diffusion = ==**$-86\text{ mV}$**== |
| **3. Electrogenic $\text{Na}^+/\text{K}^+$-ATPase Pump** | Actively pumps ==**$3\text{ Na}^+$ out : $2\text{ K}^+$ in**== per ATP hydrolyzed → net loss of 1 positive charge per cycle (plus maintains concentration gradients!). | Additional ==**$-4\text{ mV}$**== |
| **Total Large-Nerve RMP** | Sum of passive diffusion ($-86\text{ mV}$) + electrogenic pump ($-4\text{ mV}$) + intracellular **impermeant negative anions** (proteins, organic phosphates, sulfates). | ==**$-90\text{ mV}$**== |

> [!note] RMP Across Excitable Tissues (High-Yield Contrast)
> Large myelinated nerve fibers & skeletal muscle: **$-90\text{ mV}$** · Spinal anterior motor neuron soma: **$-65\text{ mV}$** (allows both EPSPs and IPSPs — see `[[Neurons, Synapses, Neurotransmitters and Nerve Fibers]]`) · SA node / smooth muscle: **$-55\text{ to }-60\text{ mV}$**.

---

## 2. Action Potential in a Nerve Fiber (Guyton Ch. 5, pp. 65–73)

### Phases & Voltage-Gated Channel Kinetics

| Phase | Voltage Range | Channel State & Conductance Change | Physiological Mechanism |
| :--- | :--- | :--- | :--- |
| **1. Resting (Polarized)** | ==$-90\text{ mV}$== | $\text{Na}^+$ **activation gate closed**, inactivation gate open; $\text{K}^+$ voltage-gated channel closed. $g_{\text{K}} \approx 50\text{–}100\times g_{\text{Na}}$. | Maintained by $\text{K}^+$ leak channels + $\text{Na}^+/\text{K}^+$ pump. |
| **2. Threshold (Firing Level)** | ==$-65\text{ mV}$== *(rise of $+15\text{ to }+30\text{ mV}$)* | Sudden conformational flipping of $\text{Na}^+$ activation gates begins when inward $\text{Na}^+$ current exceeds outward $\text{K}^+$ current. | Initiates the ==**regenerative positive-feedback cycle**== of $\text{Na}^+$ opening. |
| **3. Depolarization & Overshoot** | $-65\text{ mV} \to$ ==$+35\text{ mV}$== | Fast voltage-gated $\text{Na}^+$ activation gates open wide → $P_{\text{Na}}$ increases ==**$500\text{–}5{,}000$-fold**== ($g_{\text{Na}}/g_{\text{K}}$ ratio rises $>1{,}000\times$). | Rapid $\text{Na}^+$ influx neutralizes $-90\text{ mV}$ and **overshoots** zero toward $E_{\text{Na}}$ ($+61\text{ mV}$). *(Small CNS axons may approach 0 without overshooting.)* |
| **4. Repolarization** | $+35\text{ mV} \to -90\text{ mV}$ | (1) $\text{Na}^+$ **inactivation gates** close (slower conformational change, few 10,000ths s after activation); (2) delayed voltage-gated $\text{K}^+$ channels open (**~$30\times$** rise in $g_{\text{K}}$). | Cessation of $\text{Na}^+$ influx + rapid $\text{K}^+$ efflux swiftly restore negative RMP. |
| **5. Hyperpolarization (Positive Afterpotential)** | Slightly below $-90\text{ mV}$ (toward $-94\text{ mV}$) | Voltage-gated $\text{K}^+$ channels remain open for an extra **$\ge 1\text{ ms}$** after RMP is reached before closing. | Transiently pulls membrane potential closer to $E_{\text{K}}$ ($-94\text{ mV}$); opposes immediate re-excitation. |

![[Physio CNS - Action Potential and Ion Conductance.webp|380]]
*Relationship between the nerve action potential (top), the $g_{\text{Na}}/g_{\text{K}}$ conductance ratio (middle), and individual voltage-gated $\text{Na}^+$ and $\text{K}^+$ conductances (bottom) across 1.5 ms in a large mammalian nerve fiber (Guyton Fig. 5-10, p. 67).*

### Positive Feedback Cycle, All-or-None Principle & Refractory Periods
- **Positive-Feedback Cycle of $\text{Na}^+$ Opening:** Initial depolarization ($-90 \to -65\text{ mV}$) opens voltage-gated $\text{Na}^+$ channels → $\text{Na}^+$ influx causes further depolarization → opens nearly *all* remaining voltage-gated $\text{Na}^+$ channels explosively until terminated by $\text{Na}^+$ inactivation + delayed $\text{K}^+$ efflux.
- **Acute Subthreshold (Local) Potentials:** Weak stimuli that fail to reach $-65\text{ mV}$ (e.g., $-90 \to -85\text{ mV}$) disturb membrane voltage locally for $\ge 1\text{ ms}$ without firing an AP.
- **All-or-None Principle & Safety Factor:** Once threshold is reached, an action potential fires at **full amplitude** and propagates along the entire membrane *if* the ==**Safety Factor** ($\text{AP voltage} / \text{threshold voltage}$) $> 1.0$==; if conditions drop the safety factor below $1.0$, conduction ceases completely.
- **Refractory Periods:**

| Property | Absolute Refractory Period (ARP) | Relative Refractory Period (RRP) |
| :--- | :--- | :--- |
| **Definition** | Period during which **NO second AP** can be elicited regardless of stimulus strength. | Period immediately after ARP during which a **stronger-than-normal (suprathreshold)** stimulus can elicit a second AP. |
| **Ionic Cause** | Voltage-gated $\text{Na}^+$ channels are ==**inactivated**== — inactivation gates **cannot reopen** until the membrane repolarizes near RMP. | Some $\text{Na}^+$ channels have recovered from inactivation, while **voltage-gated $\text{K}^+$ channels remain open** (hyperpolarized membrane opposes depolarization). |
| **Duration & Functional Significance** | ==**$\approx 1/2500\text{ s}$ (0.4 ms)**== in large myelinated nerves → limits maximum firing rate to ==**~2,500 impulses/s**==; prevents backward (retrograde) re-excitation. | Ensures unidirectional propagation and allows **higher stimulus intensity** to encode **higher firing frequency** (temporal summation). |

### Propagation, Saltatory Conduction & Recharging
- **Local Circuit Propagation (Unmyelinated Fiber):** Inward $\text{Na}^+$ current at the depolarized spot spreads longitudinally **1–3 mm** inside the axoplasm and outside in ECF to depolarize adjacent resting membrane above threshold. In a naked axon, an impulse stimulated mid-axon propagates **bidirectionally** away from the stimulus.
- **Saltatory Conduction (Myelinated Fiber):**
  - **Schwann cells** (PNS) or **oligodendrocytes** (CNS) wrap multiple layers of lipoprotein ==**sphingomyelin**== around the axon, cutting transmembrane ion leak ==**$5{,}000\times$**== and capacitance ==**$50\times$**==.
  - Every **1–3 mm**, a **2–3 μm** uninsulated gap (**node of Ranvier**) exposes dense voltage-gated $\text{Na}^+$ channels; current jumps from node to node.
  - **Two Major Advantages:** (1) Increases conduction velocity ==**5- to 50-fold**== (up to **100–120 m/s** vs. **0.25–0.5 m/s** in small unmyelinated fibers); (2) Conserves metabolic energy (==**~$100\times$ less ion transfer**== across the membrane → far less ATP needed by $\text{Na}^+/\text{K}^+$ pump).
  - **Velocity Factors:** Directly increased by **larger axon diameter** (lower internal axoplasmic resistance), **myelination**, and **higher temperature**.
- **Re-Establishing Ionic Gradients (Metabolic Recharging):** A large nerve fiber can fire ==**100,000 to 50 million impulses**== before gradients run down, yet $\text{Na}^+/\text{K}^+$-ATPase continuously recharges the fiber (producing measurable heat). Pump rate scales with the ==**3rd power of intracellular $[\text{Na}^+]$**== (doubling intracellular $\text{Na}^+$ from $10 \to 20\text{ mEq/L}$ boosts pump activity **~8-fold**).

### Modulators of Nerve Excitability: $\text{Ca}^{2+}$, Local Anesthetics & Channel Toxins
- **Extracellular $\text{Ca}^{2+}$ ("Membrane Stabilizer"):**
  - $\text{Ca}^{2+}$ binds the **exterior surface** of voltage-gated $\text{Na}^+$ channel proteins, stabilizing the activation gate (more depolarization needed to open).
  - **Hypercalcemia:** Decreases $\text{Na}^+$ permeability → **reduces nerve excitability**.
  - **Hypocalcemia:** A ==**50% fall in ECF $[\text{Ca}^{2+}]$**== lowers threshold so sharply that peripheral nerves fire spontaneously → ==**hypocalcemic tetany**== (carpopedal spasm, potentially lethal **laryngospasm / respiratory muscle tetany**).
- **Local Anesthetics (Procaine, Tetracaine, Lidocaine):** Bind directly to the **activation gates** of voltage-gated $\text{Na}^+$ channels, preventing opening and reducing the **safety factor below 1.0** → conduction block.
- **Experimental Channel Blockers (Guyton p. 67):** **Tetrodotoxin (TTX)** blocks voltage-gated $\text{Na}^+$ channels from the *outside*; **Tetraethylammonium (TEA)** blocks voltage-gated $\text{K}^+$ channels from the *inside*; **Veratridine** activates $\text{Na}^+$ channels causing repetitive firing.

---

## 3. Transmission & Processing of Signals in Neuronal Pools (Guyton Ch. 47, pp. 568–574)

A **neuronal pool** is a functional group of interconnected CNS neurons (e.g., cerebral cortex, thalamus, basal ganglia, dorsal horn of spinal cord) that processes incoming signals.

### Zones Within a Neuronal Pool (Stimulatory Field)
Each incoming fiber arborizes into hundreds to thousands of terminals, densest at the center and sparser toward the periphery:
1. **Discharge Zone (Excited / Liminal Zone):** Central region where the incoming fiber contributes enough terminals (**suprathreshold stimulus**) to fire postsynaptic neurons directly.
2. **Facilitated Zone (Subthreshold / Subliminal Zone):** Peripheral fringe where the fiber contributes too few terminals to fire neurons alone, but depolarizes them closer to threshold so inputs from other fibers easily excite them.
3. **Inhibitory Zone:** Entire field of an incoming **inhibitory** fiber (strongest inhibition at center, diminishing toward edges).

### Core Neuronal Pool Circuits & Processing Patterns

```mermaid
flowchart LR
    subgraph Div["Divergence (1 -> Many)"]
        D1["Single Input\n(e.g. Pyramidal Cell)"] --> D2["Amplifying\n(Same Tract -> 10,000 Fibers)"]
        D1 --> D3["Multiple Tracts\n(Dorsal Column -> Cerebellum + Thalamus)"]
    end
    subgraph Conv["Convergence (Many -> 1)"]
        C1["Single Source\n(Spatial Summation)"] --> C3["Single Target\nNeuron"]
        C2["Multiple Sources\n(Spinal Interneuron Integration)"] --> C3
    end
    subgraph Recip["Reciprocal Inhibition"]
        R1["Input Fiber"] -->|"Excitatory"| R2["Agonist Muscle\n(Excitation)"]
        R1 -->|"Excitatory"| R3["Inhibitory Interneuron #2"]
        R3 -->|"Inhibitory"| R4["Antagonist Muscle\n(Inhibition)"]
    end
```

| Circuit Pattern | Subtypes & Mechanism | Classic Physiological Example (Guyton Ch. 47) |
| :--- | :--- | :--- |
| **Divergence** *(1 input → many outputs)* | 1. **Amplifying (Same Tract):** Signal spreads to progressively more neurons at each synaptic relay.<br>2. **Into Multiple Tracts:** Signal splits simultaneously to separate brain regions. | 1. **Corticospinal tract:** 1 giant pyramidal cell can excite up to ==**10,000 skeletal muscle fibers**==.<br>2. **Dorsal column pathway:** Relays simultaneously to **cerebellum** AND **thalamus → cortex**. |
| **Convergence** *(many inputs → 1 output)* | 1. **Single Source:** Multiple terminals from one tract spatially summate to reach threshold.<br>2. **Multiple Sources:** Excitatory & inhibitory inputs from diverse tracts integrate on one neuron. | **Spinal cord interneurons** integrate (1) peripheral afferents, (2) propriospinal fibers, (3) corticospinal fibers, and (4) brainstem tracts before converging on **anterior motor neurons**. |
| **Reciprocal Inhibition** *(Dual Excitatory + Inhibitory Output)* | Incoming fiber directly excites output pathway #1 while exciting an **intermediate inhibitory interneuron (#2)** that inhibits output pathway #3. | **Antagonistic muscle pairs:** Exciting leg flexors while simultaneously inhibiting leg extensors; also prevents CNS overactivity. |

### Prolongation of a Signal: Afterdischarge & Reverberating Circuits
A brief 1 ms input can generate an output lasting milliseconds to many minutes (**afterdischarge**) via:
1. **Synaptic Afterdischarge:** Prolonged postsynaptic EPSPs (especially from slow/long-acting transmitters) keep firing the neuron for many milliseconds after a single volley.
2. **Parallel Chains of Neurons:** Multiple parallel pathways of varying synaptic lengths deliver staggered impulses to the same output neuron over an extended duration.
3. **Reverberatory (Oscillatory) Circuits *(Most Important CNS Mechanism)*:** Positive-feedback collateral loops re-excite the input of the same circuit repeatedly.
   - **Four Varieties (Guyton Fig. 47-14):** (A) Single self-re-exciting neuron; (B) Multi-neuron feedback loop (longer delay); (C) Loop modulated by external **facilitatory** (enhances frequency/duration) and **inhibitory** (suppresses/terminates) fibers; (D) **Parallel-fiber reverberating network** (most CNS reverberating circuits; output strength scales with the number of active parallel fibers).
   - **Termination of Reverberation:** Output rises rapidly, then drops to a critical threshold and ==**ceases suddenly due to synaptic fatigue**== (exhaustion of presynaptic vesicles breaks the positive-feedback loop) or external **inhibitory signals**. Classic reflex record: sustained **flexor withdrawal reflex** after a brief footpad pain stimulus.

![[Physio CNS - Reverberatory Neuronal Circuits.webp|360]]
*Reverberatory (oscillatory) neuronal circuits of increasing complexity (A–D), illustrating positive-feedback re-excitation, external facilitation and inhibition (C), and parallel-fiber reverberating networks (D) (Guyton Fig. 47-14, book p. 603).*

### Continuous & Rhythmical Signal Outputs
- **Continuous Signal Output ("Carrier Wave" System):**
  - Generated by (1) **continuous intrinsic neuronal excitability** (spontaneous firing in **cerebellar neurons** and **spinal cord interneurons**) or (2) **non-fatiguing continuous reverberating circuits**.
  - Acts like a radio **carrier wave**: excitatory inputs raise output above baseline while inhibitory inputs lower it below baseline — essential for ==**autonomic tone**== (vascular tone, gut tone, iris constriction, heart rate; see `[[Autonomic Nervous System Physiology and Adrenal Medulla]]`).
- **Rhythmical Signal Output:**
  - Driven by sequential reverberating circuits feeding circular excitation/inhibition between pools.
  - Examples: Lifelong **medullary/pontine respiratory rhythm** (phrenic nerve output increases in both **frequency and amplitude** during carotid body hypoxia stimulation); stimulus-triggered **scratching** and **walking** rhythms.

### Stability vs. Instability of Neuronal Circuits
Because nearly every brain region connects directly or indirectly with every other region, unchecked positive feedback would flood the entire brain with meaningless reverberation — exactly what happens during ==**epileptic seizures**==! Two built-in CNS stabilizers prevent this:

| Stabilizing Mechanism | Timescale | How It Stabilizes Neuronal Circuits |
| :--- | :--- | :--- |
| **1. Inhibitory Circuits** | Immediate | (a) **Inhibitory feedback circuits** from pathway termini back to initial/intermediate neurons (present in virtually all sensory pathways); (b) **Gross inhibitory pools** (e.g., **basal ganglia** dampening motor overactivity). |
| **2. Synaptic Fatigue** | Short-term (seconds–minutes) | Overused pathways fatigue (vesicle depletion) → sensitivity drops; underused pathways rest → sensitivity rises. Automatically terminates **flexor reflex decrement** and **epileptic seizures**. |
| **3. Receptor Up-/Down-Regulation** | Long-term (days–weeks) | Overused synapses internalize/remove postsynaptic receptors (**down-regulation**); underused synapses insert more ER–Golgi-synthesized receptors (**up-regulation**). |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Write the Nernst equation and give the exact Nernst potentials of $\text{K}^+$ and $\text{Na}^+$ in a mammalian nerve fiber.**
>    $\text{EMF (mV)} = \pm \frac{61}{z} \log_{10} \frac{C_i}{C_o}$ at $37^\circ\text{C}$. With $\text{K}^+$ inside/outside = $140/4\text{ mEq/L}$ (35:1), $E_{\text{K}} = -94\text{ mV}$; with $\text{Na}^+$ inside/outside = $14/142\text{ mEq/L}$ (0.1), $E_{\text{Na}} = +61\text{ mV}$.
> 2. **How do diffusion potentials and the $\text{Na}^+/\text{K}^+$-ATPase pump combine to produce the $-90\text{ mV}$ RMP of a large nerve fiber?**
>    $\text{K}^+$ leak channels ($100\times$ more permeable to $\text{K}^+$ than $\text{Na}^+$) create a combined $\text{K}^+/\text{Na}^+$ diffusion potential of **$-86\text{ mV}$** (Goldman equation), and the electrogenic $\text{Na}^+/\text{K}^+$ pump ($3\text{ Na}^+$ out : $2\text{ K}^+$ in) contributes an extra **$-4\text{ mV}$**, totaling **$-90\text{ mV}$**.
> 3. **Why is the $\text{Na}^+/\text{K}^+$ pump called "electrogenic," and what happens to its rate if intracellular $\text{Na}^+$ doubles?**
>    It pumps 3 positive $\text{Na}^+$ out for every 2 $\text{K}^+$ in (net outward positive current creating $-4\text{ mV}$). Its pumping rate rises with the **3rd power** of intracellular $[\text{Na}^+]$, so doubling $[\text{Na}^+]_i$ from $10 \to 20\text{ mEq/L}$ boosts pump activity **~8-fold**.
> 4. **What causes the absolute refractory period, and what is its duration in a large myelinated nerve fiber?**
>    Voltage-gated $\text{Na}^+$ **inactivation gates** close shortly after depolarization and **cannot reopen** until the membrane repolarizes near RMP. In large myelinated fibers it lasts **~$1/2500\text{ s}$ (0.4 ms)**, capping maximum firing rate at **~2,500 impulses/s**.
> 5. **Why does hypocalcemia cause muscle tetany, whereas local anesthetics block nerve conduction?**
>    Extracellular $\text{Ca}^{2+}$ normally binds the exterior of $\text{Na}^+$ channels to stabilize them; a **50% drop** in ECF $\text{Ca}^{2+}$ lowers activation threshold so nerves fire spontaneously (**tetany**). Local anesthetics (procaine, tetracaine) bind $\text{Na}^+$ **activation gates** to block opening, lowering the **safety factor below 1.0**.
> 6. **Explain the two physiological advantages of saltatory conduction.**
>    Depolarization occurs only at 2–3 μm **nodes of Ranvier** (myelin sphingomyelin reduces ion leak $5{,}000\times$ and capacitance $50\times$), which (1) increases velocity **5- to 50-fold** and (2) conserves energy with **~$100\times$ less ion transfer**.
> 7. **Differentiate between the discharge zone and the facilitated zone of a neuronal pool.**
>    The **discharge (excited/liminal) zone** is the central field receiving enough terminals from an input fiber to fire neurons (**suprathreshold**); the peripheral **facilitated (subliminal) zone** receives subthreshold inputs that prime neurons for easy firing by other incoming fibers.
> 8. **Give one physiological example each of amplifying divergence and divergence into multiple tracts.**
>    **Amplifying divergence:** A single motor cortex pyramidal cell can excite up to **10,000 muscle fibers** via the corticospinal pathway. **Multiple-tract divergence:** Dorsal column signals split simultaneously to the **cerebellum** and to the **thalamus/cerebral cortex**.
> 9. **What is a reverberating circuit, and why does its output suddenly stop?**
>    A positive-feedback neuronal loop that re-excites its own input to produce prolonged **afterdischarge** (ms to minutes). Output suddenly ceases when **synaptic fatigue** drops feedback stimulation below firing threshold (or when external inhibitory fibers fire).
> 10. **What two major mechanisms prevent epileptic reverberation throughout the brain?**
>     (1) **Inhibitory circuits** (sensory inhibitory feedback loops + gross inhibitory pools like basal ganglia) and (2) **synaptic fatigue** (short-term) complemented by **receptor down-regulation** (long-term).
