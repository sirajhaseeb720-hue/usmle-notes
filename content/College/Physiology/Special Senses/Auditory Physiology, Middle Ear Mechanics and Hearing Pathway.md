---
title: Auditory Physiology, Middle Ear Mechanics and Hearing Pathway
aliases:
  - Auditory Physiology
  - Middle Ear Mechanics
  - Impedance Matching
  - Attenuation Reflex
  - Place Principle
  - Auditory Pathway
  - Hearing Pathway
  - Rinne Test
date: 2027-01-02
tags:
  - college
  - physiology/special-senses
  - viva
sources:
  - Important Viva Questions (2nd Year MBBS — Physiology: Special Senses)
  - Head & Neck Module Study Guide — AY2025 (Block D: Ear & Hearing — Functions of External and Middle Ear, Conduction of Sound, Auditory Pathway, Hearing Tests)
  - Guyton and Hall Textbook of Medical Physiology (Ch. 53, pp. 673–683 [PDF pp. 637–647])
connections:
  - "prerequisite | Middle Ear (Tympanic Cavity) | Gross anatomy of ossicles, tympanic muscles, windows, and Eustachian tube"
  - "prerequisite | Internal Ear (Labyrinth and Modiolus) | Bony cochlea, scalae, modiolus, and membranous labyrinth architecture"
  - "prerequisite | Histology of the Inner Ear | Microscopic structure of Organ of Corti, stereocilia, and stria vascularis"
  - "related | Vestibular Apparatus and Equilibrium Physiology | Shared membranous labyrinth endolymph and CN VIII balance pathways"
  - "disease | Ear Clinicals - Otitis Media, Vertigo and Hyperacusis | Conductive hearing loss from otitis media and hyperacusis in CN VII palsy"
  - "related | Thalamus, Cerebellum and Basal Ganglia Physiology | Medial geniculate nucleus relays auditory signals to temporal cortex"
  - "related | Cerebrum, White Matter and Limbic System | Superior temporal gyrus (Heschl gyri) houses tonotopic primary auditory cortex"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> Covers **parts & structure of the ear (external, middle ear contents & functions, inner ear / cochlea / Organ of Corti), impedance matching (mechanism & 22× force calculation), attenuation (tympanic/acoustic) reflex, place principle (Helmholtz / von Békésy traveling wave, tonotopy & volley principle), determination of loudness (3 Guyton mechanisms, power law & decibel scale), hair cell mechanotransduction & endocochlear potential, central auditory pathway (`E-COLI-MA`), auditory cortex (tonotopic maps, pattern/meaning recognition & lesion effects), two mechanisms of sound-direction localization (MSO vs. LSO + pinna), and tuning-fork hearing tests (Rinne's, Weber's & Schwabach's tests + conductive vs. sensorineural deafness)** (Guyton Ch. 53).
>
> **Core Viva Takeaway:** The middle ear solves the air-to-fluid acoustic mismatch via ==**impedance matching (~22× total force amplification: 17:1 area ratio × 1.3:1 lever ratio)**==; the ==**attenuation reflex**== (stapedius + tensor tympani, latency **40–80 ms**) cuts loud low-frequency sound by **30–40 dB**; the ==**place principle**== maps **high frequencies at the stiff cochlear base** and **low frequencies at the flexible apex**; **loudness** is coded by **amplitude, spatial summation & outer hair cells**; **sound direction** uses **inter-aural time lag (MSO, <3,000 Hz)** and **intensity difference (LSO, >3,000 Hz)**; and **Rinne's, Weber's & Schwabach's tests** separate conductive from sensorineural deafness!

---

## 1. Functional Anatomy of the Ear (External, Middle & Inner)

| Division | Key Structures | Primary Physiological Functions |
| :--- | :--- | :--- |
| **External Ear** | **Pinna (auricle)**, **external acoustic meatus**, **tympanic membrane** (eardrum, area **~55 mm²**) | Funnels airborne sound waves onto the tympanic membrane; tympanic membrane vibrates in phase with sound pressure waves (kept taut by **tensor tympani**) |
| **Middle Ear** *(Tympanic Cavity — air-filled)* | - **3 Ossicles:** **Malleus** (handle attached to TM), **Incus**, **Stapes** (footplate ~**3.2 mm²** in **oval window**)<br>- **2 Muscles:** **Tensor tympani** (**CN V₃**) & **Stapedius** (**CN VII**)<br>- **Eustachian (auditory) tube**<br>- **Oval & Round windows** (medial wall) | 1. **Impedance matching** (amplifies force ~22× from air to cochlear fluid)<br>2. **Sound attenuation reflex** (protects cochlea from loud sounds)<br>3. **Pressure equalization** across the tympanic membrane (Eustachian tube opens during swallowing/yawning)<br>4. **Round window** bulges outward as a pressure-relief membrane when stapes pushes inward at the oval window |
| **Inner Ear** *(Cochlea — fluid-filled)* | **3 coiled tubes:**<br>1. **Scala vestibuli** (*perilymph* — high $\text{Na}^+$, low $\text{K}^+$, CSF-like)<br>2. **Scala media** (*endolymph* — high $\text{K}^+$, low $\text{Na}^+$, secreted by **stria vascularis**)<br>3. **Scala tympani** (*perilymph*; joins scala vestibuli at **helicotrema**)<br>- **Reissner's (vestibular) membrane** (separates scala vestibuli & media; acoustically transparent)<br>- **Basilar membrane** & **Organ of Corti** | Frequency analysis (**place principle**) and mechanoelectrical transduction of fluid vibrations into **CN VIII** action potentials |

### Organ of Corti & Hair Cells
Lying atop the **basilar membrane** under the gelatinous **tectorial membrane**, the Organ of Corti houses two hair cell populations:
- **Inner Hair Cells (1 row, ~3,500 cells, 12 µm diameter):** Receive ==**90–95% of all afferent cochlear nerve endings**== → **primary sensory transducers** for hearing.
- **Outer Hair Cells (3–4 rows, ~12,000 cells, 8 µm diameter):** Receive mostly **efferent (retrograde)** innervation from the superior olivary complex; contract/shorten electromechanically to **"tune" and amplify** basilar membrane vibrations for the inner hair cells (damage causes marked hearing loss and loss of sharp pitch discrimination).

---

## 2. Impedance Matching (Middle Ear Transformer Mechanism)

### Why Is Impedance Matching Needed?
- Sound waves travel in low-density **air**, whereas the cochlea is filled with incompressible, high-inertia **fluid** (perilymph/endolymph).
- If airborne sound hit the oval window fluid directly without the middle ear, **>99% of sound energy would be reflected back** (acoustic impedance mismatch), causing a **~15–20 dB** drop in hearing sensitivity.

### Two Mechanisms Producing ==~22× Force Amplification==
1. **Hydraulic / Surface Area Ratio (~17 : 1) — *Major contributor*:**
   - Effective vibrating area of **tympanic membrane** = ==**55 mm²**==
   - Surface area of **stapes footplate** at the oval window = ==**3.2 mm²**==
   - Force per unit area (pressure) ratio: $\frac{55}{3.2} \approx \mathbf{17\text{-fold}}$
2. **Ossicular Lever Ratio (~1.3 : 1):**
   - The combined malleus and incus act as a single lever (fulcrum at the tympanic border) whose stapedial displacement amplitude is only **¾** that of the malleus handle, trading displacement for a ==**1.3-fold increase in force**==.
3. **Total Impedance-Matching Gain:**
   $$\text{Total Pressure Amplification} = 17 \times 1.3 \approx \mathbf{22\times}$$
   - Achieves **50–75% of theoretically perfect impedance matching** across the core human speech band (**300–3,000 Hz**).

---

## 3. Attenuation Reflex (Tympanic / Acoustic Reflex)

- **Trigger & Latency:** Intense / loud sound entering the ear triggers a bilateral brainstem reflex after a short latency of ==**40–80 milliseconds**==.
- **Effector Muscles & Opposing Actions:**
  - **Stapedius** (supplied by ==**CN VII**== — major contributor): Pulls the **stapes outward** away from the oval window.
  - **Tensor tympani** (supplied by ==**CN V₃**==): Pulls the **handle of the malleus inward**.
  - These two opposing forces **stiffen (rigidify) the entire ossicular chain**, selectively reducing transmission of **low-frequency sounds (<1,000 Hz)** by ==**30–40 decibels (dB)**== (equivalent to reducing a loud voice to a whisper).
- **Three Physiological Functions (Viva Favorite):**
  1. **Cochlear protection:** Shields delicate hair cells from damaging vibrations caused by loud, sustained noises *(note: too slow [40–80 ms] to protect against sudden impulse noises like gunshots!)*.
  2. **Low-frequency noise masking:** Suppresses loud low-frequency background rumble so the listener can focus on **high-frequency speech sounds (>1,000 Hz)**.
  3. **Voice dampening:** Collateral motor signals activate these muscles simultaneously whenever one speaks, preventing one's own voice from sounding painfully loud.
- **Clinical Correlate — Hyperacusis:** Paralysis of the **stapedius** in a **CN VII (Bell's) palsy** proximal to the nerve to stapedius abolishes the attenuation reflex → ordinary sounds seem painfully loud (**hyperacusis**).

---

## 4. Place Principle & Traveling Wave Theory

![[Physio Senses - Basilar Membrane Place Principle.webp|350]]
*A. Traveling wave displacement pattern of the basilar membrane across one vibratory cycle (a–d). B. Frequency-specific amplitude peaks along the 35-mm basilar membrane from stapes (base = high frequencies) to helicotrema (apex = low frequencies) (Guyton Fig. 53-6).*

### Structural Gradient of the Basilar Membrane
The basilar membrane contains **20,000–30,000 stiff, reed-like basilar fibers** anchored in the central bony **modiolus**:
- **Length:** Increases **12-fold** from ==**0.04 mm**== at the **base** (near oval/round windows) to ==**0.5 mm**== at the **apex (helicotrema)**.
- **Diameter & Stiffness:** Fibers thin progressively toward the apex, causing overall stiffness to drop **>100-fold** from base to apex.

### Helmholtz / von Békésy Place Principle
When the stapes pushes inward on the oval window, a **traveling fluid wave** sweeps along the basilar membrane toward the helicotrema, peaking and dissipating energy at the exact spot whose natural resonant frequency matches the sound:

| Cochlear Location | Basilar Membrane Properties | Resonant Pitch / Frequency | Clinical Relevance |
| :--- | :--- | :--- | :--- |
| **Base** *(near oval & round windows)* | **Narrow (0.04 mm), thick, rigid/stiff** | ==**High frequencies**== (up to **20,000 Hz**; e.g., 8,000 Hz peaks ~3 mm from stapes) | First damaged in **presbycusis** (age-related hearing loss) and **ototoxic drugs** (aminoglycosides) |
| **Middle turns** | Intermediate width & stiffness | **Medium frequencies** (~1,000–4,000 Hz; core speech range) | Peaks ~10–22 mm from stapes |
| **Apex** *(near helicotrema)* | **Wide (0.5 mm), thin, flexible/limber** + higher fluid loading | ==**Low frequencies**== (down to **20 Hz**; <200 Hz peaks at 35 mm) | Preserved longest in presbycusis |

- **Human audible frequency range:** ==**20 to 20,000 Hz (cycles/sec)**== in youth (greatest sensitivity around **3,000 Hz**; narrows to **50–8,000 Hz** in old age).
- **Volley (Frequency) Principle (Low Frequencies <200 Hz):** Because all frequencies below **200 Hz** stimulate the exact same distal tip of the basilar membrane (helicotrema), the place principle alone cannot distinguish 20 Hz from 150 Hz. Instead, low-frequency sounds (**20 to 1,500–2,000 Hz**) trigger **synchronized volleys of cochlear nerve impulses** firing at the exact frequency of the sound wave, decoded directly by the **cochlear nuclei**!
- **Tonotopic organization:** The exact spatial ("place") map on the basilar membrane is preserved through the cochlear nuclei, inferior colliculi, MGN, and into at least **six tonotopic maps** in the auditory cortex (sharpened by **lateral inhibition**).

### Determination of Loudness (All 3 Guyton Mechanisms & Decibel Scale)
The auditory system encodes sound intensity via **three progressive mechanisms**:
1. **Increased Amplitude of Basilar Membrane Vibration:** Louder sound vibrates the basilar membrane with greater amplitude → inner hair cells stimulate cochlear nerve endings at **faster action potential firing rates**.
2. **Spatial Summation (Hair Cell Recruitment):** Higher vibration amplitude spreads to wider fringes of the basilar membrane around the resonant peak → recruits **greater numbers of adjacent hair cells and CN VIII nerve fibers**.
3. **Stimulation of High-Threshold Outer Hair Cells:** **Outer hair cells** are not significantly stimulated to signal loudness until basilar vibration reaches **very high intensity** — their recruitment explicitly alerts the CNS that a sound is **very loud**!

- **Power Law (Intensity Compression):** Perceived loudness increases roughly in proportion to the ==**cube root**== of actual sound intensity — compressing a staggering **1 trillion-fold ($10^{12}\times$) range of sound energy** (or $10^6\times$ basilar displacement) from softest whisper to deafening roar into a manageable ~10,000-fold perceived loudness scale!
- **Decibel (dB) Logarithmic Scale:**
  - **1 bel** = ==**10-fold**== increase in sound energy.
  - **1 decibel (0.1 bel)** = ==**1.26-fold**== increase in sound energy (conveniently matches the **~1 dB barely noticeable difference** detectable by the human ear in everyday speech!).
  - **Human dynamic range:** **0 dB** (threshold of hearing) to **~120 dB** (pain/damage threshold = **$10^{12}\times$** energy!).

---

## 5. Hair Cell Transduction & Central Auditory Pathway

### Mechanoelectrical Transduction & Endocochlear Potential
1. **Endocochlear Potential (==+80 mV==):** The **stria vascularis** actively pumps $\text{K}^+$ into scala media endolymph, creating a **+80 mV** potential relative to perilymph. Because the hair cell interior is at **−70 mV** (relative to perilymph), the electrical gradient across the apical stereocilia facing endolymph is an extraordinary ==**150 mV**==!
2. **Mechanical Gating via Tip Links:**
   - Upward movement of the basilar membrane rocks the rigid **reticular lamina** (supported by rods of Corti) inward toward the modiolus, shearing the **~100 stereocilia** against the overlying **tectorial membrane**.
   - Bending stereocilia **toward the tallest stereocilium** tugs fine **tip-link filaments**, mechanically snapping open **200–300 apical cation channels**.
   - Driven by the 150 mV gradient, ==**$\text{K}^+$ rushes IN**== (not $\text{Na}^+$!) → **depolarizes** the hair cell → voltage-gated $\text{Ca}^{2+}$ influx → releases neurotransmitter (**glutamate**) onto **spiral ganglion** afferent endings.
   - Bending in the opposite direction relaxes tip links → channels close → **hyperpolarization**.

### Central Auditory (Hearing) Pathway — Mnemonic: ==`E-COLI-MA`==

![[Physio Senses - Central Auditory Pathway.webp|310]]
*Ascending bilateral central auditory pathways from CN VIII through the cochlear nuclei, trapezoid body, superior olivary nuclei, lateral lemniscus, inferior colliculi, medial geniculate nuclei, and primary auditory cortex (Guyton Fig. 53-10).*

```mermaid
flowchart TD
    A["Organ of Corti Hair Cells (K+ Depolarization)"] --> B["Spiral Ganglion in Modiolus -> Cochlear Nerve (CN VIII)"]
    B --> C["Dorsal and Ventral Cochlear Nuclei (Upper Medulla)"]
    C --> D["Trapezoid Body (Major Decussation + Ipsilateral Fibers)"]
    D --> E["Superior Olivary Complex (Pons - Sound Localization)"]
    E --> F["Lateral Lemniscus and Nucleus of Lateral Lemniscus"]
    F --> G["Inferior Colliculus (Midbrain - Auditory Reflexes)"]
    G --> H["Medial Geniculate Nucleus / MGN (Thalamus)"]
    H --> I["Auditory Radiation via Sublenticular Internal Capsule"]
    I --> J["Primary Auditory Cortex (Heschl Gyri, Areas 41-42)"]
```

- **Mnemonic `E-COLI-MA`:** **E**ighth nerve (CN VIII) → **C**ochlear nuclei → Superior **O**livary complex → **L**ateral lemniscus → **I**nferior colliculus → **M**edial geniculate nucleus (MGN) → **A**uditory cortex (superior temporal gyrus / Heschl's transverse gyri, Brodmann **Areas 41 & 42**).
- **Crucial Viva Clinical Point — Bilateral Representation:** Crossing occurs at **3 brainstem levels** (**trapezoid body**, **commissure of lateral lemniscus**, and **commissure of inferior colliculi**). Therefore:
  - A lesion **below the cochlear nuclei** (cochlea or CN VIII) causes **ipsilateral total unilateral deafness**.
  - A unilateral lesion **above the cochlear nuclei** (brainstem, MGN, or unilateral auditory cortex) causes **NO complete deafness** in either ear — only mild bilateral loss and impaired **sound localization**!
- **Centrifugal (Efferent) Feedback:** Descending inhibitory fibers from the superior olivary complex to **outer hair cells** reduce sensitivity by **15–20 dB** at unselected frequencies — lets you focus on a single voice or instrument ("cocktail party effect").

### Auditory Cortex Organization & Cortical Lesion Effects
- **Primary Auditory Cortex (Heschl's Transverse Gyri — Brodmann Areas 41 & 42):** Lies on the supratemporal plane of the superior temporal gyrus; receives direct input from the **MGN** and contains **≥6 distinct tonotopic maps** (in most maps, **low frequencies map anteriorly** and **high frequencies posteriorly**).
  - **Frequency Sharpening by Lateral Inhibition:** While cochlear fibers respond broadly, collateral inhibitory neurons along the ascending pathway suppress adjacent frequencies so individual cortical neurons respond to **razor-sharp, narrow frequency bands**!
- **Auditory Association Cortex (Secondary Auditory Area — incl. Wernicke's Area):** Surrounds primary auditory cortex (extending over lateral superior temporal gyrus, insula, and parietal operculum). Integrates sound sequences into **patterns, melodies, and spoken language meaning**!
- **Cortical Lesion Effects (High-Yield Exam Distinctions):**
  - **Unilateral Primary Auditory Cortex lesion:** **Minimal hearing loss** (bilateral representation!), but markedly **impairs localization of sound direction** (requires comparison between both hemispheres!).
  - **Bilateral Primary Auditory Cortex lesion:** **Cortical deafness** / loss of ability to discriminate tonal patterns and sound direction (crude startle reactions to sound persist via brainstem).
  - **Auditory Association Cortex / Wernicke's Area lesion:** Patient **hears tones and words normally** (and can even repeat them), yet **cannot comprehend their meaning** (**auditory agnosia / Wernicke's receptive aphasia**).

### Determination of Sound Direction (Two Binaural Brainstem Mechanisms + Pinna)
Horizontal localization begins in the **Superior Olivary Complex (pons)** and requires intact **bilateral auditory cortices** for conscious interpretation:

| Mechanism | Brainstem Nucleus | Optimal Frequency Range | Physiological Basis |
| :--- | :--- | :--- | :--- |
| **1. Inter-Aural Time Lag** *(Most Accurate!)* | ==**Medial Superior Olivary Nucleus (MSO)**== | ==**Low frequencies (<3,000 Hz)**== | Bipolar neurons with one right and one left dendrite fire maximally at a **specific microsecond arrival-time lag** between the two ears → creates a spatial map of horizontal angle sent to auditory cortex! |
| **2. Inter-Aural Intensity Difference** | ==**Lateral Superior Olivary Nucleus (LSO)**== | ==**High frequencies (>3,000 Hz)**== | At high frequencies, the **head casts an acoustic shadow** so sound is louder in the nearer ear → LSO compares left vs. right intensity to estimate direction |
| **3. Pinna (Auricle) Filtering** | External ear → auditory cortex | Front/Back & Up/Down | Because binaural time/intensity cues are identical for front vs. back and above vs. below, the **irregular folds of the pinna** selectively alter sound frequency quality depending on elevation and front/back angle! |

---

## 6. Hearing Tests — Rinne's, Weber's & Schwabach's Tests + Types of Deafness

### Types of Deafness
1. **Conductive Hearing Loss (Conduction Deafness):** Impaired mechanical transmission of sound through the external or middle ear (e.g., cerumen impaction, tympanic perforation, otitis media with effusion, **otosclerosis** / ossicular ankylosis). Cochlea and CN VIII are intact → **bone conduction remains normal** while **air conduction is reduced**.
2. **Sensorineural Hearing Loss (Nerve Deafness):** Damage to the **cochlea (hair cells)**, **CN VIII**, or central auditory circuits (e.g., **presbycusis** [high-frequency basal damage], loud noise trauma, **ototoxic drugs** like gentamicin/streptomycin/kanamycin, acoustic neuroma). **Both air conduction AND bone conduction are reduced equally**.

### Rinne's Test (Primary Viva Test — 512 Hz Tuning Fork)
**Purpose:** Compares ==**Air Conduction (AC)**== vs. ==**Bone Conduction (BC)**== in the **same ear** individually.

**Procedure:**
1. Strike a **512 Hz tuning fork** (ideal balance between audibility and minimal tactile vibration) and press its base firmly against the patient's **mastoid process** (**BC**).
2. Ask the patient to signal the exact moment the sound **disappears**.
3. Immediately hold the still-vibrating prongs **1–2 cm in front of the external acoustic meatus** without touching the ear (**AC**).
4. Ask if the patient can **still hear the sound**.

### Schwabach's Test (Bone Conduction Comparison — 512 Hz Tuning Fork)
- **Purpose:** Directly compares the **patient's bone conduction (BC)** duration against the **examiner's normal bone conduction** (assuming the examiner has normal hearing).
- **Procedure:** Place the vibrating 512 Hz tuning fork on the **patient's mastoid** until the patient stops hearing it, then immediately transfer it to the **examiner's mastoid** (and vice versa).
  - **Normal Schwabach:** Both patient and examiner hear the fork for the **same duration**.
  - **Prolonged (Lengthened) Schwabach:** Patient hears BC **LONGER than the examiner** → indicates ==**Conductive Hearing Loss**== *(the middle-ear conductive block shields the patient's intact cochlea from distracting ambient room noise!)*.
  - **Diminished (Shortened) Schwabach:** Patient stops hearing BC **SOONER than the examiner** → indicates ==**Sensorineural Hearing Loss (SNHL)**== *(cochlear/CN VIII damage reduces bone conduction directly)*.

| Clinical Condition | Rinne's Test Result | Air vs. Bone Conduction | Weber's Test *(Fork on Midline Forehead/Vertex)* | Schwabach's Test *(Patient BC vs. Examiner BC)* | Audiogram Pattern |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Normal Hearing** | **Positive Rinne** *(Normal)* | ==**AC > BC**== *(hears fork again in air ~2× longer than on bone)* | **Midline** (heard equally in both ears) | **Normal** *(equal to examiner)* | Both AC & BC normal (~0 dB loss) |
| **Conductive Hearing Loss** *(e.g., otitis media, otosclerosis)* | ==**Negative Rinne**== *(Abnormal)* | ==**BC > AC**== *(cannot hear fork in air once BC stops; middle ear bypasses conductive block via skull vibration)* | **Lateralizes to the AFFECTED (worse) ear** *(ambient noise masking is blocked on the conductive-loss side)* | ==**Prolonged / Lengthened**== *(patient hears BC longer than examiner)* | **Air-bone gap:** BC normal, AC severely depressed |
| **Sensorineural Hearing Loss (SNHL)** *(e.g., presbycusis, aminoglycosides)* | **Positive (Reduced) Rinne** | ==**AC > BC**== *(both AC & BC are shortened proportionally, so normal ratio persists)* | **Lateralizes to the NORMAL (better) ear** | ==**Diminished / Shortened**== *(patient hears BC shorter than examiner)* | Both AC & BC depressed together (**no air-bone gap**) |

> [!warning] Viva Trap: "False-Negative" Rinne's Test
> In **severe unilateral total SNHL** ("dead ear"), a tuning fork on the affected mastoid transmits vibrations across the skull to the **intact contralateral cochlea**, making the patient report hearing BC but not AC (`BC > AC`). Always pair Rinne's with **Weber's test** (which will lateralize to the **good ear**, exposing the severe SNHL)!

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Q: What is impedance matching, and how does the middle ear achieve a 22-fold amplification of force?**
>    **A:** Impedance matching overcomes the huge inertia mismatch between airborne sound and cochlear fluid (which would otherwise reflect >99% of sound energy). It works by multiplying the **tympanic-to-oval-window surface area ratio** ($55\text{ mm}^2 / 3.2\text{ mm}^2 \approx \mathbf{17:1}$) by the **ossicular lever ratio** (**1.3:1**), yielding **~22×** force amplification.
> 2. **Q: Describe the attenuation (tympanic) reflex — its muscles, nerve supply, latency, and functions.**
>    **A:** Loud sounds trigger reflex contraction after **40–80 ms** of the **stapedius** (**CN VII**, pulls stapes outward) and **tensor tympani** (**CN V₃**, pulls malleus inward), stiffening the ossicular chain and cutting low-frequency (<1,000 Hz) transmission by **30–40 dB**. Functions: (1) protects cochlea from loud sustained noise, (2) masks low-frequency background noise to highlight speech, and (3) dampens one's own voice.
> 3. **Q: Why does a Bell's palsy (CN VII) patient complain of hyperacusis?**
>    **A:** Paralysis of the **stapedius muscle** (innervated by CN VII) abolishes the attenuation reflex, leaving the ossicular chain undamped so ordinary sounds feel painfully loud.
> 4. **Q: State the Place Principle for pitch discrimination in the cochlea.**
>    **A:** High-frequency sounds resonate at the **narrow, stiff base** of the basilar membrane (near the oval window, fiber length 0.04 mm), whereas low-frequency sounds travel all the way to resonate at the **wide, flexible apex** (near the helicotrema, fiber length 0.5 mm). Pitch is coded by the exact "place" of maximal hair cell excitation.
> 5. **Q: Which ion depolarizes cochlear hair cells, and what is the endocochlear potential?**
>    **A:** ==**Potassium ($\text{K}^+$)**== — not $\text{Na}^+$! The **stria vascularis** secretes $\text{K}^+$-rich endolymph maintaining an **endocochlear potential of +80 mV** (creating a ~150 mV driving force into the −70 mV hair cell). Mechanical deflection of stereocilia opens apical cation channels so $\text{K}^+$ rushes in and depolarizes the cell.
> 6. **Q: Contrast the roles of inner hair cells vs. outer hair cells.**
>    **A:** **Inner hair cells** (~3,500) receive **90–95% of afferent CN VIII fibers** and are the primary sound receptors; **outer hair cells** (~12,000) receive efferent input and mechanically contract to **tune and amplify** basilar membrane sensitivity.
> 7. **Q: Trace the complete central auditory pathway from the Organ of Corti to the cerebral cortex.**
>    **A:** Hair cells → **Spiral ganglion** → **CN VIII** → **Dorsal & ventral cochlear nuclei** (medulla) → trapezoid body → **Superior olivary complex** (bilateral) → **Lateral lemniscus** → **Inferior colliculus** (midbrain) → **Medial geniculate nucleus (MGN)** (thalamus) → auditory radiation → **Primary auditory cortex** (superior temporal gyrus / Heschl's gyri, Areas 41–42) (`E-COLI-MA`).
> 8. **Q: Why does a unilateral stroke in the temporal auditory cortex NOT cause complete deafness in the opposite ear?**
>    **A:** Because auditory fibers cross at three brainstem levels (trapezoid body, lateral lemniscus commissure, inferior collicular commissure), giving **bilateral cortical representation** of both ears.
> 9. **Q: How is Rinne's test performed, and what does a negative Rinne indicate?**
>    **A:** A vibrating **512 Hz tuning fork** is held on the **mastoid process** (BC) until unheard, then moved next to the **external ear canal** (AC). **Positive Rinne (`AC > BC`)** is normal (or SNHL); **Negative Rinne (`BC > AC`)** indicates ==**conductive hearing loss**== (e.g., otosclerosis, middle ear effusion).
> 10. **Q: How does Schwabach's test distinguish conductive from sensorineural hearing loss?**
>     **A:** Schwabach's test compares the patient's mastoid **bone conduction** duration directly to the examiner's normal BC. It is ==**prolonged**== in **conductive hearing loss** (ambient room noise is blocked from masking the intact cochlea) and ==**diminished/shortened**== in **sensorineural hearing loss**.
> 11. **Q: State the three Guyton mechanisms by which the auditory system determines loudness, and define 1 decibel.**
>     **A:** (1) **Increased basilar membrane vibration amplitude** → higher hair-cell firing rate; (2) **Spatial summation** recruiting more adjacent hair cells on the fringes; (3) **Recruitment of high-threshold outer hair cells** at very high intensities. **1 bel** = 10× sound energy; **1 decibel (dB)** = **1.26×** sound energy (human range 0–120 dB = $10^{12}\times$ energy!).
> 12. **Q: What are the two brainstem mechanisms for determining horizontal sound direction, and which structure distinguishes front/back and up/down?**
>     **A:** (1) **Inter-aural time lag** decoded by the **Medial Superior Olivary Nucleus (MSO)** — most accurate, works best at **low frequencies (<3,000 Hz)**; (2) **Inter-aural intensity difference** (head acoustic shadow) decoded by the **Lateral Superior Olivary Nucleus (LSO)** — works best at **high frequencies (>3,000 Hz)**. Front/back and up/down localization depends on frequency filtering by the **shape of the pinna (auricle)**.
