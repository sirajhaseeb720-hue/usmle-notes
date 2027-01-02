---
title: DNA Synthesis, PCR and Enzyme Classification
aliases:
  - DNA Replication, PCR and IUBMB Enzyme Classification
  - Polymerase Chain Reaction and Enzymology
  - Enzyme Classification OTHLIL
date: 2027-01-02
tags:
  - college
  - biochemistry
  - molecular-biology
  - enzymology
  - viva
sources:
  - "Study Guides/Important Viva Questions - Sorted.md"
  - "Harper's Biochemistry, Ch. 7: Enzymes: Mechanism of Action (pp. 62–64), Ch. 8: Enzymes: Kinetics (pp. 81–82), Ch. 35: DNA Organization, Replication, & Repair (pp. 326–339) & Ch. 39: Molecular Genetics (pp. 406–407)"
  - "Chatterjea Medical Biochemistry, Ch. 9: Chemistry of Enzymes (pp. 140–142), Ch. 16: DNA Replication (pp. 269–272) & Ch. 18: PCR and Real-Time PCR (pp. 305–307)"
  - "First Aid 2025, Biochemistry — Laboratory Techniques (p. 71)"
connections:
  - "prerequisite | Vitamin B3 (Niacin) and Phosphorus (Phosphate) Metabolism | NAD+/NADP+ and phosphate power dehydrogenases and DNA backbone"
  - "prerequisite | HMP Shunt, Sorbitol, Fructose and Galactose Metabolism | Supplies ribose-5-phosphate for deoxynucleotide synthesis"
  - "related | Intestinal Digestion, Absorption, Malabsorption and ALT | Hydrolases digest macronutrients and ALT exemplifies class 2 transferases"
  - "mechanism | Telomerase | Ribonucleoprotein reverse transcriptase preventing chromosomal end shortening"
  - "treatment | Fluoroquinolones | Inhibit bacterial topoisomerase II (DNA gyrase) blocking replication"
  - "diagnosis | Real-Time Quantitative PCR | Quantifies viral load and gene expression via fluorescent reporters"
publish: true
---

> [!abstract] Study Guide Scope & Viva Snapshot
> **Study Guide Objectives:** **DNA Synthesis (Replication)** — fundamental features, prokaryotic vs. eukaryotic enzymes/polymerases, step-by-step fork mechanics, leading vs. lagging strand (Okazaki fragments), end-replication problem & telomerase, and pharmacological inhibitors; **PCR (Polymerase Chain Reaction)** — principle, essential components, 3 thermal cycling steps with temperatures, key variants (RT-PCR, qPCR, multiplex), and clinical/forensic applications; **Enzyme Classification (IUBMB)** — 4-digit EC number, all 6 classic classes + Class 7 Translocases (2018), mnemonic (**OTHLIL/T**), cofactors/coenzymes/prosthetic groups, clinical isoenzymes (LDH, CK), and enzyme inhibition kinetics.
>
> **Viva Snapshot:** DNA replication is ==semiconservative, bidirectional, semi-discontinuous, and strictly $5' \to 3'$== (catalyzed by Pol III in prokaryotes; Pol $\epsilon$/$\delta$ in eukaryotes). **PCR** exponentially amplifies target DNA ($2^n$ copies) via heat-stable ==Taq polymerase== cycling through ==Denaturation (~95 °C) → Annealing (~50–65 °C) → Extension (~72 °C)==. The **IUBMB** groups enzymes by reaction mechanism into ==Oxidoreductases, Transferases, Hydrolases, Lyases, Isomerases, Ligases== (**OTHLIL**) plus ==Translocases (EC 7)==.

---

## 1. DNA Synthesis (Replication)

### Fundamental Features of DNA Replication
1. **Semiconservative:** Proven by the ==Meselson–Stahl experiment== ($^{15}\text{N}/^{14}\text{N}$ CsCl density gradient) — each daughter duplex retains **one parental template strand** and **one newly synthesized strand**.
2. **Bidirectional & Origin-Specific:** Starts at A+T-rich ==origins of replication== (single `oriC` in circular bacterial chromosomes; **multiple origins** forming **replication bubbles** in linear eukaryotic chromosomes during the ==S-phase== of the cell cycle, completing human $3 \times 10^9\text{ bp}$ replication in ~9 hours).
3. **Strictly $5' \to 3'$ Synthesis:** Every known DNA polymerase reads the parental template $3' \to 5'$ and adds incoming dNTPs **exclusively to the free 3'-OH** of the growing strand via nucleophilic attack on the $\alpha$-phosphate, releasing pyrophosphate ($\text{PP}_i$, hydrolyzed by pyrophosphatase to make polymerization irreversible).
4. **Antiparallel & Semi-Discontinuous:** Because parental strands run antiparallel while polymerases synthesize only $5' \to 3'$:
   - ==Leading strand== is synthesized **continuously** toward the replication fork.
   - ==Lagging strand== is synthesized **discontinuously** away from the fork as short ==Okazaki fragments== (1,000–2,000 nt in prokaryotes; 100–250 nt in eukaryotes).

### Core Replication Machinery & Proteins

| Protein / Enzyme | Prokaryotic (*E. coli*) | Eukaryotic | Primary Biochemical Function |
| :--- | :--- | :--- | :--- |
| **Origin-binding protein** | DnaA | **ORC** (Origin Recognition Complex) | Recognizes `ori` & melts adjacent A+T-rich DNA unwinding element (DUE) |
| **DNA Helicase** | DnaB (hexamer) | **MCM2–7** complex | Unwinds parental dsDNA at fork by breaking H-bonds (ATP-dependent) |
| **Single-strand binding protein** | **SSB** | **RPA** (Replication Protein A) | Coats exposed ssDNA to prevent premature reannealing & nuclease degradation |
| **Topoisomerase I** | Topo I | Topo I | Creates transient **single-strand nick** (no ATP) to relax supercoils |
| **Topoisomerase II** | ==DNA Gyrase== | Topo II ($\alpha/\beta$) | Creates transient **double-strand break** (ATP-dependent) to relieve positive supercoils ahead of fork |
| **Primase** | DnaG (in primosome) | **Pol $\alpha$-primase** | Synthesizes short **RNA primer** (~10 nt) providing a free 3'-OH (DNA polymerases *cannot* start *de novo*) |
| **Sliding Clamp** | $\beta$-clamp (dimer) | **PCNA** (trimer) | Tethers DNA polymerase to template for high **processivity** |
| **DNA Ligase** | DNA ligase ($\text{NAD}^+$-dependent) | DNA ligase I (**ATP**-dependent) | Seals final 3'-OH to 5'-$\text{PO}_4$ phosphodiester nick between Okazaki fragments |

### Prokaryotic vs. Eukaryotic DNA Polymerases

| Organism | Enzyme | $5' \to 3'$ Polymerization | $3' \to 5'$ Exonuclease (Proofreading) | $5' \to 3'$ Exonuclease (Primer Removal) | Principal Role |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Prokaryote** | **DNA Pol III** | Yes (highest rate) | **Yes** | No | ==Main elongating polymerase== (both leading & lagging strands) |
| **Prokaryote** | **DNA Pol I** | Yes | **Yes** | ==Yes== | ==Removes RNA primers & fills gaps==; DNA repair (*Klenow fragment* = Pol I lacking $5' \to 3'$ exo) |
| **Prokaryote** | **DNA Pol II** | Yes | **Yes** | No | Proofreading & DNA repair |
| **Eukaryote** | **DNA Pol $\alpha$** | Yes (short DNA) | No | No | ==Primase complex==; initiates synthesis (RNA primer + short ~20 nt DNA) |
| **Eukaryote** | **DNA Pol $\epsilon$** | Yes | **Yes** | No | ==Processive leading strand synthesis== & proofreading |
| **Eukaryote** | **DNA Pol $\delta$** | Yes | **Yes** | No | ==Processive lagging strand synthesis==, gap filling & proofreading |
| **Eukaryote** | **DNA Pol $\beta$** | Yes | No | No | Base excision **DNA repair** |
| **Eukaryote** | **DNA Pol $\gamma$** | Yes | **Yes** | No | ==Mitochondrial DNA (mtDNA)== replication |

### Step-by-Step DNA Replication Process

![[Biochem - DNA Replication Fork.webp|460]]
*Figure 1: Replication fork showing polarity of continuous leading-strand synthesis and discontinuous lagging-strand synthesis with DNA helicase, primase, RNA primers, SSB, and DNA polymerase (Chatterjea Medical Biochemistry, Fig. 16.7, p. 270).*

1. **Initiation & Unwinding:** DnaA (or ORC) binds `ori`, melting the A+T-rich segment. **DNA helicase** unwinds the helix bidirectionally; **SSB / RPA** stabilizes single strands; **Topoisomerase II (DNA gyrase)** relieves torsional positive supercoiling ahead of the fork.
2. **Priming:** **Primase** (associating with helicase as the **primosome**) synthesizes a short RNA primer complementary to the template (once on the leading strand; repeatedly for every Okazaki fragment on the lagging strand).
3. **Elongation & Proofreading:** **DNA Pol III** (or **Pol $\epsilon$** [leading] and **Pol $\delta$** [lagging]) extends the 3'-OH of the primer in the $5' \to 3'$ direction using complementary Watson–Crick base pairing. Any misincorporated nucleotide is immediately excised by the enzyme's ==$3' \to 5'$ exonuclease proofreading activity==, keeping error rates $< 10^{-9}$.
4. **Primer Removal & Ligation:**
   - In *prokaryotes*, **DNA Pol I** degrades RNA primers via its ==$5' \to 3'$ exonuclease== activity and simultaneously fills the gaps with dNTPs.
   - In *eukaryotes*, ==RNase H== and ==FEN1== (flap endonuclease 1) excise RNA primers, and **Pol $\delta$** fills the gaps.
   - ==DNA ligase== catalyzes formation of the final phosphodiester bond to seal the nick.
5. **End-Replication Problem & Telomerase:**
   - In linear eukaryotic chromosomes, removal of the terminal 5' RNA primer on the lagging strand leaves an unfilled 3' single-stranded overhang — chromosomes would progressively shorten with each S-phase, leading to replicative senescence.
   - ==Telomerase== — a ribonucleoprotein **RNA-dependent DNA polymerase (reverse transcriptase)** carrying its own internal RNA template — adds tandem hexameric ==`5'-TTAGGG-3'` telomere repeats== onto the 3' overhang, allowing primase/Pol $\alpha$–$\delta$ to complete the complementary strand. Active in **germ cells, stem cells, and > 85% of cancer cells** (target for anticancer research).

### Pharmacological & Clinical Inhibitors of DNA Replication

| Drug / Class | Molecular Target | Clinical Application |
| :--- | :--- | :--- |
| **Fluoroquinolones** (Ciprofloxacin, Levofloxacin) | Bacterial ==Topoisomerase II (DNA gyrase)== & Topo IV | Broad-spectrum antibiotics (UTIs, GI, respiratory infections) |
| **Etoposide, Teniposide, Doxorubicin** | Eukaryotic ==Topoisomerase II== (stabilize cleavable complex → dsDNA breaks) | Cancer chemotherapy (small-cell lung cancer, lymphomas, testicular cancer) |
| **Irinotecan, Topotecan** | Eukaryotic ==Topoisomerase I== | Colorectal, ovarian, and lung carcinomas |
| **Acyclovir, Zidovudine (AZT), Cytarabine (Ara-C)** | Viral/cellular DNA polymerases — ==nucleoside analog chain terminators== (lack functional 3'-OH) | HSV/VZV (acyclovir), HIV reverse transcriptase (AZT), AML (cytarabine) |

---

## 2. Polymerase Chain Reaction (PCR)

### Principle
Invented by **Kary Mullis** (1983; Nobel Prize 1993), **PCR** is an *in vitro* enzymatic technique for rapid, **exponential amplification** of a specific target DNA segment (typically 100–3,000 bp) flanked by two known sequences, generating millions to billions of copies ($2^n$) from even a single template molecule within hours.

### Essential Reaction Components

| Component | Biochemical Role in PCR |
| :--- | :--- |
| **Template DNA** | Source sample containing the target sequence to be amplified |
| **Forward & Reverse Primers** | Pair of synthetic ssDNA oligonucleotides (~18–25 nt) complementary to the **3' flanking ends** of opposite strands, orienting $5' \to 3'$ extension toward each other |
| **4 dNTPs (dATP, dTTP, dGTP, dCTP)** | Deoxynucleotide building blocks incorporated by DNA polymerase |
| **Thermostable DNA Polymerase** | ==Taq DNA polymerase== (isolated from hot-spring bacterium *Thermus aquaticus*) — remains active after repeated 95 °C denaturation steps *(viva pearl: Taq lacks $3' \to 5'$ proofreading; Pfu polymerase is used when high fidelity is needed)* |
| **Buffer & $\text{Mg}^{2+}$ Ions** | Maintains optimal pH (~8.3) and provides ==$\text{Mg}^{2+}$ cofactor== essential for polymerase catalysis & primer annealing |

### The 3 Thermal Cycling Steps of PCR

One cycle doubles the target DNA; repeating **25–35 cycles** in a **thermocycler** yields ==$2^n$ amplicon copies== (20 cycles ≈ $10^6$ copies; 30 cycles ≈ $10^9$ copies).

| Step | Temperature | Typical Duration | Key Molecular Event |
| :--- | :---: | :---: | :--- |
| **1. Denaturation** | ==94–95 °C== | 30–60 sec | Thermal energy breaks **hydrogen bonds** between base pairs → separates dsDNA into two **ssDNA** templates |
| **2. Annealing** | ==50–65 °C== *(depends on primer $T_m$)* | 30–60 sec | Reaction cools so forward & reverse **primers hybridize** specifically to complementary 3' flanking sequences on ssDNA |
| **3. Extension (Elongation)** | ==72 °C== | ~1 min per kb | Optimal temperature for **Taq DNA polymerase** to synthesize complementary new DNA strands in the **$5' \to 3'$ direction** |

```mermaid
flowchart LR
    A["1. Denaturation (94-95 C)\nBreak H-bonds -> ssDNA"] --> B["2. Annealing (50-65 C)\nPrimers bind 3' flanking sites"]
    B --> C["3. Extension (72 C)\nTaq polymerase adds dNTPs 5' to 3'"]
    C -->|"Repeat 25-35 cycles (2^n copies)"| A
```

![[Biochem - PCR Thermal Cycles.webp|400]]
*Figure 2: First and second thermal cycles of PCR illustrating strand separation, primer annealing (A & B), and polymerase extension to exponentially amplify the target DNA segment (Chatterjea Medical Biochemistry, Fig. 18.1, p. 306).*

### Key PCR Variants & Medical Applications

| PCR Variant | Principle & Advantage | Classic Clinical Applications |
| :--- | :--- | :--- |
| **Conventional PCR** | End-point amplification analyzed on agarose gel + ethidium bromide | Detecting presence/absence of bacterial/viral DNA or known deletions |
| **RT-PCR** *(Reverse Transcription PCR)* | ==Reverse transcriptase== first converts **RNA → cDNA**, followed by standard PCR | ==RNA viruses== (SARS-CoV-2/COVID-19, HIV, HCV, Influenza) & mRNA gene-expression studies |
| **Real-Time / Quantitative PCR (qPCR)** | Measures fluorescence (==SYBR Green== or ==TaqMan probes==) in **real time** during every cycle; lower **Cycle Threshold ($C_t$)** = higher starting template | ==Viral load quantification== (HIV, HBV, HCV), rapid COVID-19 RT-qPCR, BCR-ABL minimal residual disease monitoring |
| **Multiplex PCR** | Multiple primer sets run simultaneously in a single tube | Respiratory/meningitis syndromic pathogen panels; *DMD* exon deletion screening |
| **Nested PCR** | Two sequential rounds (outer primers → inner primers) | Ultra-high sensitivity & specificity for low-copy pathogens (*M. tuberculosis*, HSV in CSF) |

- **Broad Clinical & Forensic Uses:** Early infectious disease diagnosis (prior to antibody seroconversion — e.g., **neonatal HIV, HSV encephalitis, COVID-19, TB**), prenatal genetic diagnosis (sickle cell anemia, β-thalassemia, cystic fibrosis), oncogene/mutation detection (BRCA1/2, EGFR), and ==forensic DNA fingerprinting / paternity testing== (amplifying short tandem repeats [STRs] from trace samples).

---

## 3. Enzyme Classification (IUBMB System) & Enzymology Viva Pearls

### Systematic 4-Digit EC Number
To eliminate ambiguity of trivial names (e.g., pepsin, trypsin), the **International Union of Biochemistry and Molecular Biology (IUBMB)** assigns every enzyme a unique ==4-digit EC (Enzyme Commission) number== (`EC a.b.c.d`):
- **1st digit (`a`):** Main **Class** (type of reaction catalyzed — 1 to 7).
- **2nd digit (`b`):** **Subclass** (functional group or bond acted upon).
- **3rd digit (`c`):** **Sub-subclass** (specific acceptor/cofactor or precise reaction).
- **4th digit (`d`):** **Serial number** of the individual enzyme.

> [!example] Classic Harper's Viva Example: Hexokinase (`EC 2.7.1.1`)
> Systematic name: **ATP:D-hexose 6-phosphotransferase** → Class **2** (Transferase) . Subclass **7** (transfers phosphoryl group) . Sub-subclass **1** (alcohol group as acceptor) . Serial **1** (D-hexose C-6 phosphorylation).

### The IUBMB Enzyme Classes (EC 1–6 + Class 7 Translocases)

> [!tip] Classic Viva Mnemonic: **OTHLIL** *(or **OTHLILT** with Class 7)*
> **O**xidoreductases · **T**ransferases · **H**ydrolases · **L**yases · **I**somerases · **L**igases · (**T**ranslocases)

| EC Class | Class Name | Reaction Catalyzed | High-Yield Biochemical Examples |
| :---: | :--- | :--- | :--- |
| **EC 1** | **Oxidoreductases** | ==Oxidation–reduction== (transfer of electrons, hydride ions, or H atoms; includes dehydrogenases, oxidases, peroxidases, reductases, oxygenases) | Lactate dehydrogenase (LDH), ==G6PD==, alcohol dehydrogenase, glutathione reductase, catalase, cytochrome c oxidase, xanthine oxidase |
| **EC 2** | **Transferases** | ==Transfer of functional groups== (phosphoryl, amino, methyl, acyl, glycosyl, one-carbon) from donor to acceptor | ==Hexokinase==, ==AST & ALT (transaminases)==, transketolase, ornithine transcarbamoylase (OTC), glycogen phosphorylase |
| **EC 3** | **Hydrolases** | ==Cleavage of bonds (C–O, C–N, C–C, P–O) by addition of $\text{H}_2\text{O}$== (all digestive enzymes belong here!) | Salivary/pancreatic **amylase**, **pepsin**, **trypsin**, **lipase**, ==glucose-6-phosphatase==, urease, alkaline phosphatase, acetylcholinesterase |
| **EC 4** | **Lyases** | ==Non-hydrolytic, non-oxidative bond cleavage (or addition)== leaving **double bonds or rings** (decarboxylases, dehydratases, aldolases, synthases) | ==Aldolase==, ==fumarase==, pyruvate decarboxylase, histidine decarboxylase, ==carbonic anhydrase==, argininosuccinase, HMG-CoA lyase |
| **EC 5** | **Isomerases** | ==Intramolecular geometric or structural rearrangement== (isomerases, epimerases, racemases, mutases) | Phosphohexose isomerase, ==triose phosphate isomerase==, UDP-glucose epimerase, methylmalonyl-CoA mutase, phosphoglucomutase |
| **EC 6** | **Ligases (Synthetases)** | ==Joining two molecules coupled to hydrolysis of ATP/NTP== (forms C–C, C–S, C–O, or C–N bonds) | ==Pyruvate carboxylase==, ==DNA ligase==, acetyl-CoA carboxylase, glutamine synthetase, aminoacyl-tRNA synthetase, carbamoyl phosphate synthetase |
| **EC 7** *(added 2018)* | **Translocases** | ==Catalyze movement of ions or molecules across membranes== (or their separation within membranes), coupled to ATP/redox reactions | ==$\text{Na}^+/\text{K}^+$-ATPase==, $\text{H}^+$-ATPase, **carnitine-acylcarnitine translocase**, ABC transporters, mitochondrial ATP/ADP translocase |

> [!important] Favorite Examiner Trap: **Synthetase vs. Synthase**
> - **Synthetase (EC 6 — Ligase):** ==Requires direct ATP/NTP hydrolysis== (e.g., *glutamine synthetase*, *acyl-CoA synthetase*).
> - **Synthase (usually EC 4 or EC 2):** Does ==NOT directly hydrolyze ATP/NTP== (e.g., *citrate synthase*, *glycogen synthase*, *ATP synthase* [reclassified under EC 7]).

---

### High-Yield Enzymology Viva Pearls

#### 1. Holoenzyme Components: Coenzymes, Prosthetic Groups & Metal Ions
$$\text{Holoenzyme (active)} = \text{Apoenzyme (inactive protein)} + \text{Non-protein Cofactor}$$

| Term | Binding Strength | Nature & Classic Examples |
| :--- | :--- | :--- |
| **Coenzyme (Cosubstrate)** | Loosely / transiently bound; dissociates after reaction | Thermostable organic shuttles (mostly B-vitamins): ==$\text{NAD}^+$, $\text{NADP}^+$, CoA, THF== |
| **Prosthetic Group** | ==Tightly or covalently bound==; permanently integrated into enzyme | ==FAD, FMN, Heme, Biotin, Pyridoxal phosphate (PLP), Lipoic acid== |
| **Metalloenzyme** | Metal ion ==tightly bound== (cannot be removed by dialysis) | **$\text{Zn}^{2+}$** (carbonic anhydrase, ALP, LDH, carboxypeptidase), **$\text{Cu}^{2+}$** (cytochrome oxidase, SOD, tyrosinase, lysyl oxidase), **$\text{Fe}^{2+}/\text{Fe}^{3+}$** (catalase, peroxidase) |
| **Metal-Activated Enzyme** | Metal ion ==loosely/reversibly bound== (required in medium) | **$\text{Mg}^{2+}$** (hexokinase, PFK, enolase, kinases binding $\text{Mg-ATP}^{2-}$), **$\text{Ca}^{2+}$** (lipase) |

#### 2. Clinical Isoenzymes (Isozymes)
**Isoenzymes** are physically distinct forms of an enzyme encoded by different genes (or subunit combinations) that ==catalyze the exact same chemical reaction== but differ in tissue distribution, $K_m$, heat stability, and electrophoretic mobility:

| Isoenzyme System | Subunit Composition & Tissue Distribution | Classic Clinical Viva Significance |
| :--- | :--- | :--- |
| **Lactate Dehydrogenase (LDH)** *(Tetramer of H & M subunits)* | **$\text{LDH}_1$ ($\text{H}_4$):** Heart, RBCs<br>**$\text{LDH}_2$ ($\text{H}_3\text{M}$):** Reticuloendothelial system, RBCs<br>**$\text{LDH}_3$ ($\text{H}_2\text{M}_2$):** Lungs, spleen<br>**$\text{LDH}_4$ ($\text{HM}_3$) & $\text{LDH}_5$ ($\text{M}_4$):** Liver, skeletal muscle | Normal serum: $\text{LDH}_2 > \text{LDH}_1$. In **acute MI** (late marker, peaks 48–72 hr) or hemolysis: ==flipped ratio ($\text{LDH}_1 > \text{LDH}_2$)==. $\text{LDH}_5$ rises in hepatitis & muscle injury. |
| **Creatine Kinase (CK)** *(Dimer of B & M subunits)* | **CK-BB (CK-1):** Brain, smooth muscle<br>**CK-MB (CK-2):** ==Myocardium== (~15–40% of cardiac CK)<br>**CK-MM (CK-3):** Skeletal muscle (>95%) | ==CK-MB== rises 4–6 hr post-MI, peaks 24 hr, returns to normal by 48–72 hr → useful to detect **reinfarction** (unlike troponin which stays elevated 7–10 days). |

#### 3. Reversible Enzyme Inhibition Kinetics (Lineweaver–Burk Summary)

| Type of Inhibition | Inhibitor Binding Site | Effect on Apparent $K_m$ | Effect on $V_{\max}$ | Overcome by ↑ [S]? | Lineweaver–Burk Plot | Classic Examples |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **Competitive** | ==Active site== (structural analog of substrate) | ==↑ Increases== (↓ apparent affinity) | **Unchanged** | **Yes** | Lines intersect on **y-axis** ($1/V_{\max}$ same) | ==Statins== (HMG-CoA reductase), **methotrexate** (DHFR), **malonate** (succinate DH), **ethanol** (for methanol toxicity) |
| **Non-Competitive** *(Pure)* | ==Allosteric / distinct site== on E or ES | **Unchanged** | ==↓ Decreases== | **No** | Lines intersect on **x-axis** ($-1/K_m$ same) | Heavy metals ($\text{Pb}^{2+}/\text{Hg}^{2+}$), cyanide (cytochrome oxidase), pepstatin, irreversible active-site inhibitors (aspirin on COX, organophosphates on AChE — functionally mimic non-competitive kinetics) |
| **Uncompetitive** | ==ES complex ONLY== (never free enzyme) | ==↓ Decreases== | ==↓ Decreases== (proportionally) | **No** | ==Parallel lines== (same slope $K_m/V_{\max}$) | **Lithium** (inositol monophosphatase), **L-phenylalanine** (placental alkaline phosphatase) |

---

## High-Yield Viva Questions

> [!question] Rapid-Fire Table Viva Q&A
> 1. **Why is DNA synthesis discontinuous on the lagging strand and why does it require an RNA primer?**
>    - Parental strands are antiparallel, yet all DNA polymerases synthesize **strictly in the $5' \to 3'$ direction** (adding dNTPs only to a free 3'-OH) and **cannot initiate synthesis *de novo***; hence primase lays down RNA primers repeatedly on the lagging strand, forming **Okazaki fragments**.
> 2. **Compare the functions of prokaryotic DNA Polymerases I and III, and name their eukaryotic equivalents.**
>    - **DNA Pol III** is the main processive elongating enzyme (eukaryotic equivalents: **Pol $\epsilon$** for leading strand, **Pol $\delta$** for lagging strand). **DNA Pol I** removes RNA primers via its unique **$5' \to 3'$ exonuclease** activity and fills gaps (eukaryotic equivalents: **RNase H / FEN1** + **Pol $\delta$**).
> 3. **What is telomerase, and why is it clinically important in aging and cancer?**
>    - **Telomerase** is a ribonucleoprotein **RNA-dependent DNA polymerase (reverse transcriptase)** that extends 3' telomeric repeats (`5'-TTAGGG-3'`) using its own internal RNA template, solving the end-replication problem. Somatic cells lack telomerase (causing progressive shortening/aging), whereas **stem cells and >85% of cancers** reactivate it for immortality.
> 4. **State the 3 steps of PCR with their exact temperatures and why *Taq* polymerase is essential.**
>    - (1) **Denaturation** (~94–95 °C: separates dsDNA to ssDNA), (2) **Annealing** (~50–65 °C: forward & reverse primers bind flanking regions), (3) **Extension** (~72 °C: polymerase synthesizes new strands). **Taq DNA polymerase** (from thermophile *Thermus aquaticus*) is **heat-stable**, surviving repeated 95 °C cycles without needing replenishment.
> 5. **How do RT-PCR and Real-Time qPCR differ from conventional PCR?**
>    - **RT-PCR** uses **reverse transcriptase** first to convert RNA (e.g., SARS-CoV-2, HIV, mRNA) into **cDNA** before amplification. **Real-Time qPCR** uses fluorescent reporters (SYBR Green/TaqMan) to measure amplicon accumulation **during every cycle**, enabling exact **quantification** (e.g., viral load) without gel electrophoresis.
> 6. **List all 7 IUBMB enzyme classes in order and give one classic example of each.**
>    - **1. Oxidoreductases** (LDH, G6PD), **2. Transferases** (hexokinase, ALT/AST), **3. Hydrolases** (amylase, pepsin), **4. Lyases** (aldolase, fumarase), **5. Isomerases** (triose phosphate isomerase), **6. Ligases/Synthetases** (DNA ligase, pyruvate carboxylase), **7. Translocases** (added 2018 — $\text{Na}^+/\text{K}^+$-ATPase, carnitine-acylcarnitine translocase).
> 7. **What is the difference between a synthetase and a synthase, and between a coenzyme and a prosthetic group?**
>    - A **synthetase (EC 6)** requires direct **ATP/NTP hydrolysis** to join two substrates, whereas a **synthase** does not directly use ATP. A **coenzyme** binds loosely/reversibly (e.g., $\text{NAD}^+$, CoA), whereas a **prosthetic group** is tightly or covalently integrated (e.g., FAD, heme, biotin).
> 8. **How do competitive, non-competitive, and uncompetitive inhibitors alter $K_m$ and $V_{\max}$?**
>    - **Competitive:** ↑ apparent $K_m$, unchanged $V_{\max}$ (overcome by excess substrate). **Non-competitive:** unchanged $K_m$, ↓ $V_{\max}$. **Uncompetitive:** both $K_m$ and $V_{\max}$ ↓ proportionally (parallel Lineweaver–Burk lines).
