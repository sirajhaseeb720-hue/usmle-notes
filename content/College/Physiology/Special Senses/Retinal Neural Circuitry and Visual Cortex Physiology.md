---
title: Retinal Neural Circuitry and Visual Cortex Physiology
aliases:
  - Retinal Neural Circuitry
  - Neural Circuitry of the Retina
  - W X and Y Ganglion Cells
  - Lateral Inhibition in Retina
  - Visual Cortex Physiology
  - Primary Visual Cortex
  - Color Blobs
  - Dorsal and Ventral Visual Streams
  - Analysis of Visual Information
date: 2027-01-02
tags:
  - college
  - physiology/special-senses
  - viva
sources:
  - Head & Neck Module Study Guide — AY2025 (Block C: Eye & Vision — Neural Circuitry of the Retina I & II, Visual Cortex, Analysis of Visual Information)
  - Guyton and Hall Textbook of Medical Physiology (Ch. 51, pp. 655–659 [PDF pp. 620–624]; Ch. 52, pp. 661–666 [PDF pp. 626–631])
connections:
  - "prerequisite | Retina, Phototransduction, Color Vision and Visual Pathway | Photoreceptor hyperpolarization and optic pathway relay to LGN and V1"
  - "prerequisite | Optics of Vision, Refractive Errors, Accommodation and Aqueous Humor | Cornea and lens focus crisp images onto foveal cones"
  - "prerequisite | Histology of the Eye | Ten-layer retinal cytoarchitecture of plexiform and nuclear layers"
  - "related | Thalamus, Cerebellum and Basal Ganglia Physiology | LGN magnocellular and parvocellular layers segregate parallel visual streams"
  - "related | Cerebrum, White Matter and Limbic System | Calcarine sulcus houses striate cortex and visual association pathways"
  - "related | Cerebral Hemispheres, Functional Cortical Areas and Cortical Lesions | Occipitoparietal dorsal and occipitotemporal ventral cortical visual processing"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **Head & Neck Module (Block C — Eye & Vision)**: **Neural Circuitry of the Retina-I** (6 retinal neuronal cell types, retinal neurotransmitters, electrotonic graded conduction vs. ganglion action potentials, ON-center/depolarizing vs. OFF-center/hyperpolarizing bipolar cells), **Neural Circuitry of the Retina-II** (horizontal cells & lateral inhibition for visual contrast, amacrine cells, W / X / Y and primate M / P / ipRGC retinal ganglion cells), **Visual Cortex** (primary visual cortex V1/Area 17, 6 cortical layers, vertical orientation & ocular dominance columns, color blobs, simple/complex/hypercomplex cells, secondary visual areas V2–V5), and **Analysis of Visual Information** (Fast "Position & Motion" Dorsal/Magnocellular Stream vs. Accurate "Color & Detail" Ventral/Parvocellular Stream) (Guyton Ch. 51 & Ch. 52).
>
> **Core Viva Takeaway:** Inside the retina, rods, cones, horizontal, bipolar, and most amacrine cells signal via ==**electrotonic conduction (graded potentials)**== so signal strength mirrors light intensity, whereas ==**only ganglion cells always fire all-or-none action potentials**== to travel down CN II; **horizontal cells** drive **lateral inhibition** to sharpen visual borders; **Y/M ganglion cells** feed LGN layers I–II → V1 **layer IVc$\alpha$** → **dorsal "where" stream** (fast black-and-white motion/3D), while **X/P ganglion cells** feed LGN layers III–VI → V1 **layers IVa & IVc$\beta$ / color blobs** → **ventral "what" stream** (accurate detail & color)!

---

## 1. Retinal Neural Circuitry-I: Cell Types, Neurotransmitters & Graded Conduction

![[Physio Vision - Retinal Neural Circuitry.webp|380]]
*Neural organization of the retina showing the peripheral rod/cone circuitry on the left (4-neuron pure rod route via amacrine cells) and the direct, fast foveal cone circuitry on the right (3-neuron cone → bipolar → ganglion cell route) (Guyton Fig. 51-12).*

### Six Major Retinal Neuronal Cell Types (Guyton Ch. 51)
1. **Photoreceptors (Rods & Cones):** Transduce photons into hyperpolarizing receptor potentials and synapse in the **outer plexiform layer** with bipolar and horizontal cells.
2. **Horizontal Cells:** Transmit ==**inhibitory**== signals horizontally in the **outer plexiform layer** between photoreceptor synaptic bodies and bipolar cell dendrites (**lateral inhibition**).
3. **Bipolar Cells:** Conduct signals vertically from rods, cones, and horizontal cells to the **inner plexiform layer**, synapsing with ganglion and amacrine cells.
4. **Amacrine Cells (~30 types):** Interneurons in the **inner plexiform layer** transmitting both directly (bipolar → ganglion in the pure rod pathway) and laterally (bipolar → ganglion / other amacrine cells).
5. **Ganglion Cells (~1.6 million/retina):** Final output neurons whose axons form the **optic nerve (CN II)** to the brain.
6. **Interplexiform Cells:** Less prominent **retrograde** inhibitory interneurons projecting backward from the **inner plexiform layer → outer plexiform layer**, modulating horizontal-cell lateral spread to fine-tune visual contrast.

> [!tip] Old Rod Pathway vs. New Cone Pathway (3 vs. 4 Direct Neurons)
> - **Foveal (New, Fast) Cone Pathway — 3 direct neurons:** `Cone → Bipolar cell → Ganglion cell` (large, fast fibers; 2–5× faster conduction; nearly **1:1** wiring across ~35,000 slender foveal cones → maximum visual acuity).
> - **Peripheral (Old) Pure Rod Pathway — 4 direct neurons:** `Rod → Rod Bipolar cell → Amacrine cell → Ganglion cell` (up to **200 rods** converge on 1 ganglion cell in the periphery → extreme dim-light summation, low acuity).

### Retinal Neurotransmitters
| Retinal Neuron | Primary Neurotransmitter(s) | Synaptic Effect |
| :--- | :--- | :--- |
| **Photoreceptors (Rods & Cones)** | ==**Glutamate**== | Released tonically in the dark; **decreases** in light (hyperpolarization) |
| **Horizontal Cells** | **GABA** *(inhibitory)* | Always **inhibitory** onto surrounding bipolar dendrites & photoreceptors |
| **Amacrine Cells** | At least 8 types: **GABA, glycine, dopamine, acetylcholine (ACh), indolamine** | Predominantly **inhibitory**; mediate transient, directional, and rod-pathway signaling |
| **Bipolar Cells** | Glutamate *(excitatory onto ganglion cells)* | Relay graded ON/OFF contrast signals to ganglion & amacrine cells |
| **Interplexiform Cells** | Dopamine / GABA *(inhibitory)* | Retrograde inhibitory feedback onto horizontal cells |

### Electrotonic Conduction vs. Action Potentials (Core Viva!)
| Feature | Electrotonic Conduction *(Graded Potentials)* | All-or-None Action Potentials |
| :--- | :--- | :--- |
| **Retinal Cells Using It** | **Rods, cones, horizontal cells, bipolar cells**, and **most amacrine cells** | ==**Ganglion cells**== *(the ONLY retinal neurons that always fire action potentials!)* and occasionally a few amacrine cells |
| **Mechanism** | Direct passive spread of electric current through neuronal cytoplasm from outer segment / dendrite to synaptic terminal | Self-propagating voltage-gated $\text{Na}^+$ spikes traveling down long optic nerve axons |
| **Why It Matters** | Allows **continuous, graded conduction of signal strength** directly proportional to light intensity (not all-or-none!) over microscopic intraretinal distances | Essential for **long-distance transmission** without decrement along CN II to the LGN and midbrain; ganglion cells maintain a continuous spontaneous background rate of ==**5–40 spikes/sec**== |

### ON-Center (Depolarizing) vs. OFF-Center (Hyperpolarizing) Bipolar Cells
When light hyperpolarizes a photoreceptor and **reduces glutamate release**, two parallel populations of bipolar cells respond in **opposite directions**:
- **ON-Center (Depolarizing) Bipolar Cells:** Glutamate normally **inhibits** them in the dark (via metabotropic mGluR6); when light reduces glutamate, they **depolarize** → transmit a **positive (excitatory)** signal to ON-center ganglion cells!
- **OFF-Center (Hyperpolarizing) Bipolar Cells:** Glutamate normally **excites** them in the dark (via ionotropic AMPA/kainate receptors); when light reduces glutamate, they **hyperpolarize** → transmit a **negative (inhibitory)** signal (and fire bursts when light turns **OFF**)!
- **Functional Payoff:** Splits every visual point into simultaneous **excitatory (ON)** and **inhibitory (OFF)** channels AND provides a **fine-grain second mechanism of lateral inhibition** right between immediately adjacent photoreceptors!

---

## 2. Retinal Neural Circuitry-II: Lateral Inhibition, Amacrine Cells & W, X, Y Ganglion Cells

### Horizontal Cells & Lateral Inhibition (Visual Contrast Enhancement)
- **Mechanism:** Under **uniform flat light**, a central photoreceptor excites its depolarizing bipolar cell, while surrounding illuminated photoreceptors activate laterally spanning **horizontal cells**, whose **inhibitory** output onto that same bipolar cell **cancels out** the central excitation → minimal ganglion firing.
- **At a Light–Dark Contrast Border:** The central photoreceptor sits in bright light (exciting its bipolar cell), whereas the adjacent lateral photoreceptor sits in the dark (**horizontal cell remains unstimulated** → removes lateral inhibition!). Result: **markedly amplified firing** right along the border!
- **Functional Result:** Prevents lateral spread of excitation in the outer plexiform layer and ==**sharpens edges and visual contrast**== (creating classic center-surround **ON-OFF** and **OFF-ON** ganglion responses).

### Amacrine Cells (~30 Types) — Inner Plexiform Interneurons
Amacrine cells act as intraretinal microprocessors that analyze visual features *before* signals even leave the eye (Guyton Ch. 51):
1. **Direct rod-pathway relay:** Mandatory link from rod bipolar cells → ganglion cells.
2. **ON-transient cells:** Fire a brief burst at the sudden **onset** of a light signal, then rapidly fade.
3. **OFF-transient cells:** Fire a brief burst at the sudden **offset** of light, then rapidly fade.
4. **ON–OFF change detectors:** Respond to **any sudden change in illumination** (light turning on *or* off).
5. **Directionally sensitive cells:** Respond specifically to a spot of light **moving across the retina in one preferred direction** (detects a flying gnat instantly while ignoring a stationary one!).

### Master Comparison Table: W, X, and Y Retinal Ganglion Cells (Guyton Ch. 51 Core Viva!)

Classic neurophysiology divides retinal ganglion cells into **W, X, and Y cells** (with primate/human studies using the parallel **P [parvocellular]**, **M [magnocellular]**, and **melanopsin ipRGC** classification):

| Feature | **W Cells** *(~40%)* | **X Cells** *(~55% — Most Numerous)* | **Y Cells** *(~5% — Rarest & Fastest)* |
| :--- | :--- | :--- | :--- |
| **Primate / Human Correlate** | Non-M/non-P / koniocellular & superior colliculus group | ==**P Cells**== *(Parvocellular / $\beta$ / midget ganglion cells)* | ==**M Cells**== *(Magnocellular / $\alpha$ / parasol ganglion cells)* |
| **Cell Body Diameter** | **Small** (**<10 µm**) | **Medium** (**10–15 µm**) | **Largest** (**~35 µm**) |
| **Conduction Velocity** | **Slow** (**~8 m/s**) | **Moderate** (**~14 m/s**) | **Fastest** (**≥50 m/s**) |
| **Dendritic / Receptive Field** | **Wide** (peripheral retina) | **Small & discrete** (high spatial precision) | **Very broad** (widespread retinal areas) |
| **Primary Photoreceptor Input** | **Rods** *(via small bipolar & amacrine cells)* | **Cones** *(every X cell receives ≥1 cone input)* | **Rods & Cones** *(low-contrast black & white)* |
| **Response Kinetics** | Sustained / directional | **Sustained** (tonic) | **Transient** (rapid onset/offset) |
| **Primary Visual Function** | **Crude rod vision in dim/dark light** & **directional movement** | ==**Fine visual detail (acuity)**== and ==**color vision**== (opponent red-green / blue-yellow color contrast!) | ==**Rapid changes in visual image, fast motion & sudden intensity shifts**== (alerts CNS instantly to move eyes toward a new visual event) |
| **LGN Target Layers** | Superior colliculus / midbrain & koniocellular zones | **LGN Parvocellular Layers III–VI** | **LGN Magnocellular Layers I–II** |

> [!note] Third Primate Class: Intrinsically Photosensitive Ganglion Cells (ipRGCs)
> A specialized minor class of retinal ganglion cells contains its own photopigment, ==**melanopsin**== (peak sensitivity ~480 nm blue light), projecting via the **retinohypothalamic tract** to the **suprachiasmatic nucleus (SCN)** to entrain circadian rhythms (see [[Retina, Phototransduction, Color Vision and Visual Pathway]]).

---

## 3. Organization & Function of the Visual Cortex (Guyton Ch. 52)

### Primary Visual Cortex (V1 / Brodmann Area 17 / Striate Cortex)
- **Location:** Along the **calcarine fissure (sulcus)** on the medial aspect of the occipital lobe, extending forward from the occipital pole. Called **striate cortex** due to its grossly visible white myelinated stripe (**line of Gennari** in layer IV).
- **Retinotopic Map & Macular Magnification:**
  - **Macula / Fovea:** Terminates at the posterior **occipital pole** and receives **several hundred times more cortical area per unit retinal area** than the peripheral retina (explaining extreme central acuity!).
  - **Peripheral retina:** Maps in concentric half-circles progressively **anterior** along the calcarine sulcus (**upper retina → superior bank**; **lower retina → inferior bank**).
- **Effect of V1 Removal:** Causes loss of **conscious vision** (cortical blindness), yet patients may occasionally exhibit subconscious **blindsight** (eye/head turning or avoidance to motion/light via surviving optic tract → **superior colliculus** pathways).

### Six Histological Layers, Vertical Columns & Color Blobs

![[Physio Vision - Primary Visual Cortex Layers and Color Blobs.webp|360]]
*Six layers of the primary visual cortex (V1) illustrating segregated termination of magnocellular LGN fibers in layer IVc$\alpha$ (fast, black-and-white) versus parvocellular LGN fibers in layers IVa and IVc$\beta$ feeding cortical Color Blobs (very accurate detail and color) (Guyton Fig. 52-4).*

1. **Six Layers (I–VI) & Layer IV Segregation:**
   - Geniculocalcarine fibers from the LGN terminate predominantly in **Layer IV**:
     - **Magnocellular (M / Y-cell) fibers** → terminate in ==**Layer IVc$\alpha$**== (fast, black-and-white).
     - **Parvocellular (P / X-cell) fibers** → terminate in ==**Layers IVa and IVc$\beta$**== (accurate point-to-point spatial detail & color).
   - Signals then propagate vertically within columns: **upward to Layers I–III** (short-range lateral intracortical connections) and **downward to Layers V–VI** (long-distance projections to brainstem, superior colliculus, and back to LGN).
2. **Vertical Neuronal Columns (Functional Units):**
   - V1 contains **several million vertical columns**, each **30–50 µm** in diameter holding **≥1,000 neurons**, organized into:
     - **Orientation columns:** Neurons in one column respond to borders/lines at one exact angle.
     - **Ocular dominance columns (stripes):** Layer IV is interlaced with alternating **~0.5 mm wide stripes** receiving inputs exclusively from the **left eye** or **right eye** — allowing V1 to check if images from both eyes are **"in register"** to drive binocular fusion and **stereopsis**!
3. **Color Blobs (Peg-Like Cytochrome Oxidase-Rich Columns):**
   - Special column-like patches rich in mitochondrial **cytochrome oxidase** interspersed among the primary visual columns (especially Layers II–III).
   - Receive lateral input from parvocellular columns and are **specifically activated by opponent color signals** → primary cortical centers for **decoding color and color constancy**!

### Cortical Feature-Detecting Neurons: Simple, Complex & Hypercomplex Cells
When viewing a blank wall, almost no V1 neurons fire; V1 responds overwhelmingly to **contrast borders** (proportional to contrast sharpness):

| Cortical Cell Type | Primary V1 Location | Stimulus Preference | Functional Role |
| :--- | :--- | :--- | :--- |
| **Simple Cells** | Mainly **Layer IV** | Line or contrast border at a **specific orientation AND exact retinal position** | First-stage cortical detection of exact edge location, orientation (vertical/horizontal/oblique), and initial color contrast |
| **Complex Cells** | Outside Layer IV *(Layers II, III, V, VI)* | Line of a **specific orientation**, **INDEPENDENT of exact position** (still fires if displaced laterally/vertically) + **directional movement** | Detects oriented edges anywhere within a larger receptive field and tracks moving borders |
| **Hypercomplex Cells** *(End-Stopped)* | Higher V1 layers & **V2 / Secondary visual areas** | Specific **line lengths**, **corners, angles**, and **curved or complex shapes** (firing drops if line extends too far!) | Dissects 2D/3D object geometry, angles, borders, and complex color contrasts |

### Secondary Visual Areas (Visual Association Cortex — Areas 18 & 19 / V2–V5)
Surround V1 on the medial and lateral occipital, parietal, and temporal cortices (>12 distinct functional maps):
- **V2 (Brodmann Area 18):** Receives virtually all immediate outputs from V1; processes stereo disparity, illusory contours, and complex shapes.
- **V3:** Dynamic form and global motion integration.
- **V4:** **Color perception (color constancy)** and fine object form (lesion → cerebral achromatopsia).
- **V5 / MT (Middle Temporal area):** Dedicated **visual motion** velocity and direction analysis (lesion → akinetopsia / motion blindness).

---

## 4. Two Parallel Pathways for Analysis of Visual Information (Explicit LO!)

```mermaid
flowchart LR
    R["Retina"] --> M["Y / M Ganglion Cells (Large, >=50 m/s)"]
    R --> P["X / P Ganglion Cells (Medium, ~14 m/s)"]
    M --> LGNM["LGN Magnocellular Layers I-II"]
    P --> LGNP["LGN Parvocellular Layers III-VI"]
    LGNM --> V1M["V1 Layer IVc-alpha"]
    LGNP --> V1P["V1 Layers IVa, IVc-beta and Color Blobs"]
    V1M --> DORSAL["DORSAL 'WHERE' STREAM: V2 -> V3 -> V5/MT -> Posterior Midtemporal & Occipitoparietal Cortex"]
    V1P --> VENTRAL["VENTRAL 'WHAT' STREAM: V2 -> V4 -> Inferior/Ventral/Medial Occipitotemporal Cortex"]
    DORSAL --> DF["Fast Black & White: 3D Position, Gross Form & Motion"]
    VENTRAL --> VF["Accurate Color & Detail: Letters, Reading, Textures, Faces & Object Identity"]
```

| Feature | 1. Fast "Position & Motion" Pathway *(Dorsal / "Where" Stream)* | 2. Accurate "Color & Detail" Pathway *(Ventral / "What" Stream)* |
| :--- | :--- | :--- |
| **Retinal Ganglion Origin** | ==**Y / Magnocellular (M) ganglion cells**== *(~5%)* | ==**X / Parvocellular (P) ganglion cells**== *(~55%)* |
| **LGN Relay Layers** | **Magnocellular Layers I–II** *(large neurons)* | **Parvocellular Layers III–VI** *(small/medium neurons)* |
| **V1 Termination Site** | **Layer IVc$\alpha$** | **Layers IVa & IVc$\beta$** → **Color Blobs** |
| **Cortical Trajectory** | V1 → V2 → **V5/MT** → **posterior midtemporal** & upward into **occipitoparietal cortex** *(overlaps posterior somatosensory association area for 3D space!)* | V1 → V2 → **V4** → **inferior, ventral & medial occipital and temporal cortex** |
| **Conduction Speed** | **Very fast** (rapidly alerts CNS to instantaneous motion) | **Moderate / slower** |
| **Color & Spatial Resolution** | **Color-blind (black & white only)**; **low** spatial resolution; high sensitivity to low-contrast flicker | **Full color vision**; **very high** point-to-point spatial acuity |
| **Visual Tasks Decoded** | **Where objects are in 3D space**, gross physical form, and **whether/how fast they are moving** | **What the object is & means:** recognizing **letters, reading**, surface textures, shapes, faces, and exact colors |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: Name the 6 neuronal cell types of the retina and state which neurotransmitter is released by rods and cones.**
>    **A:** (1) **Photoreceptors** (rods & cones — release ==**glutamate**==), (2) **Horizontal cells** (GABA, inhibitory), (3) **Bipolar cells**, (4) **Amacrine cells** (~30 types; GABA/glycine/DA/ACh/indolamine), (5) **Ganglion cells**, and (6) **Interplexiform cells** (retrograde inhibitory).
> 2. **Q: Why do most retinal neurons use electrotonic conduction instead of action potentials, and which retinal cells MUST fire action potentials?**
>    **A:** Rods, cones, horizontal, bipolar, and most amacrine cells use **electrotonic conduction** because it allows **continuous, graded signal strength** proportional to light intensity across tiny intraretinal distances. Only **ganglion cells** (and rarely a few amacrine cells) fire **all-or-none action potentials** (background 5–40/s) because their axons must transmit signals long distances down CN II to the brain.
> 3. **Q: How do horizontal cells enhance visual contrast?**
>    **A:** Via **lateral inhibition** in the outer plexiform layer: when uniform light hits adjacent photoreceptors, inhibitory horizontal cells cancel out direct bipolar excitation; at a **light–dark border**, horizontal cells on the dark side are unstimulated, removing inhibition and sharply accentuating firing along the edge.
> 4. **Q: Differentiate W, X, and Y retinal ganglion cells (and give the primate M/P equivalents).**
>    **A:** **W cells** (~40%, <10 µm, 8 m/s, rod input) mediate crude dark vision & directional movement; **X cells / P cells** (~55%, 10–15 µm, 14 m/s, small cone fields) mediate **fine spatial detail and color vision**; **Y cells / M cells** (~5%, 35 µm, ≥50 m/s, broad fields) detect **rapid motion and sudden visual changes**.
> 5. **Q: Where do magnocellular and parvocellular LGN fibers terminate inside primary visual cortex (V1), and what are Color Blobs?**
>    **A:** **Magnocellular (M)** fibers terminate in **V1 Layer IVc$\alpha$** (fast black-and-white), whereas **parvocellular (P)** fibers terminate in **V1 Layers IVa and IVc$\beta$** (accurate detail & color). **Color blobs** are cytochrome oxidase-rich vertical peg-like columns interspersed among V1 orientation columns that specifically decode **opponent color signals**.
> 6. **Q: Distinguish simple, complex, and hypercomplex cells of the visual cortex.**
>    **A:** **Simple cells** (mainly Layer IV) respond to lines/borders at a **specific orientation AND exact position**; **complex cells** respond to a specific line orientation **independent of exact position** (plus movement); **hypercomplex (end-stopped) cells** detect specific **line lengths, corners, and angles**.
> 7. **Q: Differentiate the two major parallel cortical pathways for analysis of visual information.**
>    **A:** (1) **Fast "Position & Motion" (Dorsal / "Where" / Magnocellular) pathway:** Y/M ganglion cells → LGN layers I–II → V1 IVc$\alpha$ → V5/MT → occipitoparietal cortex (fast, black-and-white, 3D location & motion). (2) **Accurate "Color & Detail" (Ventral / "What" / Parvocellular) pathway:** X/P ganglion cells → LGN layers III–VI → V1 IVa/IVc$\beta$ & color blobs → V4 → inferior/ventral temporal cortex (slower, high acuity, reading/letters, textures, and color).
