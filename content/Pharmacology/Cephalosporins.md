---
title: Cephalosporins
aliases:
  - Cephs
  - Cephamycins
  - Cefazolin
  - Cephalexin
  - Cefuroxime
  - Cefoxitin
  - Cefotetan
  - Ceftriaxone
  - Cefotaxime
  - Ceftazidime
  - Cefepime
  - Ceftaroline
date: 2026-12-30
tags:
  - usmle/step1
  - pharmacology/antimicrobials/cell-wall-inhibitors
  - microbiology/antimicrobials
sources:
  - First Aid 2025 (pp. 140–144, 176, 183, 185, 193, 397)
  - Katzung Basic & Clinical Pharmacology, 14th Ed (Ch. 43, pp. 802–806)
  - Levinson Review of Medical Microbiology (Ch. 10, pp. 167–168)
  - Sketchy Pharmacology (Cell Wall Inhibitors — Revenge of the Ceph)
publish: true
---

> [!abstract] High-Yield Snapshot
> **Bactericidal β-lactam** cell wall synthesis inhibitors that are **less susceptible to penicillinases** than penicillins.
> Organized into **5 generations** based on antimicrobial spectrum: advancing from **1st → 3rd generation** progressively ==expands Gram ⊝ coverage== (and adds **CNS penetration** at 3rd gen); **4th generation (cefepime)** combines broad Gram ⊕ and Gram ⊝ including ***Pseudomonas***; **5th generation (ceftaroline)** uniquely adds ==**MRSA**== (but loses *Pseudomonas*).
> **1st–4th generations all miss LAME:** ***L**isteria*, **A**typicals, **M**RSA, and **E**nterococci.

---

## Mechanism of Action & Structure

- **Mechanism:** Structural analogs of **D-Ala-D-Ala** that bind **penicillin-binding proteins (PBPs / transpeptidases)** → block cross-linking of peptidoglycan in the bacterial cell wall → activate autolytic enzymes → **bactericidal**.
- **Structure vs. Penicillins:** Built on a **7-aminocephalosporanic acid** nucleus — a 4-membered **β-lactam ring** fused to a **6-membered dihydrothiazine ring** (penicillins have a 5-membered thiazolidine ring). Having **two substitution sites (R₁ and R₂)** allows chemical modifications that increase β-lactamase stability and tune Gram ⊕ / Gram ⊝ spectrum.

![[Cephalosporin - Structure.png|320]]
*Cephalosporin structure: (A) 7-aminocephalosporanic acid nucleus with fused β-lactam and 6-membered dihydrothiazine rings and R₁/R₂ side-chain sites; (B) R₁ and R₂ groups of cephalothin (Levinson).*

---

## Generations at a Glance

```mermaid
graph LR
    G1["1st Gen<br/>Cefazolin · Cephalexin<br/>Strong Gram ⊕ (MSSA, Strep)<br/>+ PEcK"] --> G2["2nd Gen<br/>Cefuroxime (respiratory)<br/>Cefoxitin / Cefotetan (anaerobes)<br/>+ HENS PEcK"]
    G2 --> G3["3rd Gen<br/>Ceftriaxone · Cefotaxime<br/>Ceftazidime (Pseudomonas)<br/>Broad Gram ⊝ + CNS"]
    G3 --> G4["4th Gen<br/>Cefepime<br/>Broad Gram ⊕ & Gram ⊝<br/>+ Pseudomonas + AmpC + CNS"]
    G3 --> G5["5th Gen<br/>Ceftaroline<br/>Broad Gram ⊕ & Gram ⊝<br/>+ MRSA + E. faecalis (NO Pseudomonas)"]
```

| Generation | Key Drugs (IV / PO) | Spectrum & Mnemonic | CNS Penetration | Signature Clinical Uses | High-Yield Distinction |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1st Gen** | **Cefazolin** (IV)<br/>**Cephalexin** (PO) | Strong **Gram ⊕ cocci** (MSSA, Streptococci) + **PEcK** (*Proteus mirabilis*, *E. coli*, *Klebsiella*) | **No** | **Surgical prophylaxis** (cefazolin), MSSA skin/soft tissue infections & bacteremia, uncomplicated UTIs | Best classic **MSSA** coverage; cannot treat meningitis |
| **2nd Gen** | *True 2nd-gen:* **Cefuroxime** (IV/PO), **Cefaclor** (PO)<br/>*Cephamycins:* **Cefoxitin** (IV), **Cefotetan** (IV) | **⊕ HENS PEcK** (*H. influenzae*, *Enterobacter*, *Neisseria*, *Serratia*, + PEcK) & **anaerobes** (*B. fragilis* for cephamycins) | Poor *(do not use for meningitis)* | *Cefuroxime:* **sinusitis, otitis media, CAP**<br/>*Cefoxitin/Cefotetan:* **PID, peritonitis, diverticulitis**, GI/GYN surgical prophylaxis | ==Only generation with anaerobic (*B. fragilis*) coverage== via **cephamycins** (*cefoxitin, cefotetan*) |
| **3rd Gen** | **Ceftriaxone** (IV/IM), **Cefotaxime** (IV), **Ceftazidime** (IV)<br/>*PO:* **Cefpodoxime**, **Cefixime**, **Cefdinir** | Serious **Gram ⊝ rods** (resistant to other β-lactams); retains good *S. pneumoniae* (ceftriaxone/cefotaxime) | ==Yes== (IV agents) | **Meningitis**, **gonorrhea**, **disseminated Lyme**, **SBP**, typhoid (*Salmonella*), CAP, viridans/HACEK endocarditis; **ceftazidime** for ***Pseudomonas*** | **Ceftriaxone** = biliary excretion (no renal adjustment), **avoid in neonates** (use cefotaxime); **ceftazidime** = *Pseudomonas* |
| **4th Gen** | **Cefepime** (IV) | Broad **Gram ⊕** (MSSA, *S. pneumoniae*) + broad **Gram ⊝** including ***Pseudomonas*** | ==Yes== | **Febrile neutropenia**, HAP/VAP, pseudomonal meningitis/sepsis, *Enterobacter* (AmpC) infections | **Stable to AmpC** β-lactamases; combines *Pseudomonas* + Gram ⊕ coverage |
| **5th Gen** | **Ceftaroline** (IV) | Broad **Gram ⊕** (==**MRSA**==, *E. faecalis*) + Gram ⊝ *(similar to ceftriaxone)* | Limited / not standard | **MRSA skin/soft tissue infections**, CAP *(off-label: MRSA/VRSA bacteremia/endocarditis)* | ==Only cephalosporin covering **MRSA**== (binds **PBP2a**); **NO *Pseudomonas*** coverage |

---

## Detailed Differences & Clinical Uses by Generation

### 1st Generation — *Cefazolin (IV), Cephalexin (PO)*
- **Mnemonic:** **⊕ PEcK** — Gram ⊕ cocci (*[[Staphylococcus aureus|MSSA]]*, *Streptococcus pyogenes*, *S. pneumoniae*) + ***P**roteus mirabilis*, ***E**. coli*, ***K**lebsiella pneumoniae*.
- **Clinical uses:**
  - **Surgical prophylaxis:** IV **cefazolin** given prior to incision is the drug of choice to prevent ***S. aureus*** surgical site infections.
  - **Skin & soft tissue infections:** Cellulitis, impetigo, and abscesses caused by MSSA or *S. pyogenes* (oral **cephalexin** for mild outpatient cases; IV **cefazolin** for severe MSSA infections including bacteremia/endocarditis — better tolerated than nafcillin).
  - **Uncomplicated UTIs:** Oral cephalexin achieves very high urinary concentrations against susceptible *E. coli*, *Klebsiella*, and *P. mirabilis*.
- **Limitations:** Does **not** cross the blood-brain barrier (never use for meningitis). Poor activity against *B. fragilis*, *Pseudomonas*, *H. influenzae*, *Enterobacter*, and *Serratia*.

### 2nd Generation — *Cefuroxime, Cefaclor | Cephamycins: Cefoxitin, Cefotetan*
- **Mnemonics:**
  - Drugs: *"2nd graders wear **fake** (cefaclor) **fox** (cefoxitin) **fur** (cefuroxime) to **tea** (cefotetan) parties."*
  - Coverage: **⊕ HENS PEcK** — adds ***H**. influenzae*, ***E**nterobacter*, ***N**eisseria*, ***S**erratia* to 1st-gen coverage (slightly weaker anti-staphylococcal activity than 1st gen).
- **Critical Subgroup Split (High-Yield Distinction):**
  - **True 2nd-generation agents (*cefuroxime*, *cefaclor*, *cefprozil*):** Active against β-lactamase–producing ***H. influenzae*** and ***Moraxella catarrhalis*** (NOT *B. fragilis* or *Serratia*).
    - *Uses:* **Otitis media, sinusitis, lower respiratory tract infections / CAP** (oral cefuroxime axetil or IV cefuroxime).
    - *Note:* Although cefuroxime partially enters CSF, it is inferior to 3rd-gen agents and should **not** be used for meningitis.
  - **Cephamycins (*cefoxitin*, *cefotetan*):** Structurally related β-lactams with ==**anaerobic coverage (*Bacteroides fragilis*)**== (less active against *H. influenzae*).
    - *Uses:* Polymicrobial / anaerobic infections — **intra-abdominal infections** (peritonitis, diverticulitis), **pelvic inflammatory disease (PID)**, and colorectal/gynecologic surgical prophylaxis.
    - *Toxicity pearl:* **Cefotetan** contains an **MTT side chain** → causes **vitamin K deficiency (bleeding)** and **disulfiram-like reactions** with alcohol.

### 3rd Generation — *Ceftriaxone, Cefotaxime, Ceftazidime (IV); Cefpodoxime, Cefixime, Cefdinir (PO)*
- **Key shift:** Markedly **expanded Gram ⊝ rod** coverage + reliable ==**blood-brain barrier penetration**== (IV agents).
- **Agent-Specific Uses (Know These Cold!):**
  - **Ceftriaxone (IV/IM):** Long half-life (once-daily dosing) and ==**biliary excretion**== (no dose adjustment in renal failure).
    - **Empiric bacterial meningitis:** Ceftriaxone + [[Vancomycin]] (covers *S. pneumoniae*, *N. meningitidis*, *H. influenzae*; add **ampicillin** if *Listeria* risk: neonates, >50 yr, pregnant, immunocompromised).
    - **Gonorrhea (*Neisseria gonorrhoeae*):** Single-dose **IM ceftriaxone** is first-line (add **doxycycline** if *Chlamydia* coinfection is not excluded). Also treats **gonococcal ophthalmia neonatorum** (and disseminated gonococcal arthritis).
    - **Disseminated Lyme disease (*Borrelia burgdorferi*):** IV ceftriaxone for neurologic disease (meningitis, facial nerve palsy with CNS involvement), Lyme carditis (high-grade AV block), or refractory Lyme arthritis.
    - **Spontaneous bacterial peritonitis (SBP):** First-line empiric IV therapy in cirrhotic ascites.
    - **Typhoid fever (*Salmonella enterica* serotype Typhi):** First-line (alternative: fluoroquinolone).
    - **[[Infective Endocarditis]]:** Viridans streptococci and **HACEK** organisms.
    - **Inpatient CAP:** Ceftriaxone + macrolide (azithromycin) or doxycycline (to cover atypicals).
    - **Meningococcal exposure prophylaxis:** Single IM dose (alternatives: rifampin, ciprofloxacin).
  - **Cefotaxime (IV):** Same spectrum and meningitis efficacy as ceftriaxone, but renally cleared and ==**safe in neonates**==.
  - **Ceftazidime (IV):** *"Ceftazidime for **Pseudomonaz**"* — the **only** 3rd-gen cephalosporin with reliable ***Pseudomonas aeruginosa*** activity (trades off Gram ⊕ coverage — poor against *S. aureus* and *S. pneumoniae*).

> [!warning] Never Give Ceftriaxone to Neonates!
> **Ceftriaxone** strongly binds serum albumin and **displaces unconjugated bilirubin**, risking ==**kernicterus**== (bilirubin encephalopathy). It can also form insoluble **calcium-ceftriaxone precipitates** in lungs and kidneys if given with IV calcium-containing solutions.
> **Board answer for neonatal sepsis / meningitis:** Use **cefotaxime** (plus ampicillin ± gentamicin) instead of ceftriaxone.

### 4th Generation — *Cefepime (IV)*
- **Key shift:** Combines strong **Gram ⊕** activity (MSSA, *S. pneumoniae*) with broad **Gram ⊝** activity **including *Pseudomonas aeruginosa***, plus good **CSF penetration**.
- **β-lactamase advantage:** More stable than 2nd/3rd-gen agents against inducible chromosomal **AmpC β-lactamases** (e.g., *Enterobacter*, *Citrobacter*, *Serratia*) — making cefepime preferred for ***Enterobacter*** infections (where 3rd-gen agents fail due to emerging AmpC resistance). Still inactivated by **ESBLs**.
- **Clinical uses:**
  - **Febrile neutropenia** (first-line empiric anti-pseudomonal β-lactam).
  - **Hospital-acquired / ventilator-associated pneumonia (HAP/VAP)** and healthcare-associated sepsis/meningitis (often combined with vancomycin for MRSA coverage).

### 5th Generation — *Ceftaroline (IV)*
- **Key shift:** High binding affinity for **altered penicillin-binding protein ==PBP2a==** (encoded by `mecA`) → bactericidal against ==**MRSA**== (and **VRSA**), plus some activity against ***Enterococcus faecalis***, alongside ceftriaxone-like Gram ⊝ coverage.
- **Critical blind spot:** ==**NO activity against *Pseudomonas aeruginosa***== (and inactive against ESBL- or AmpC-producing Gram ⊝ rods).
- **Clinical uses:** Complicated **MRSA skin & soft tissue infections** and **community-acquired pneumonia** (also used off-label for refractory MRSA/VRSA bacteremia or endocarditis).

### Bonus: Cephalosporin + β-Lactamase Inhibitor Combinations
- **Ceftazidime-avibactam** & **Ceftolozane-tazobactam** (IV): Potent activity against multidrug-resistant Gram ⊝ rods — including ***P. aeruginosa***, **AmpC**, and **ESBL**-producing Enterobacteriaceae (used for complicated UTIs and intra-abdominal infections + metronidazole).
- **Ceftazidime-avibactam** additionally covers **KPC carbapenemase**–producing organisms (neither covers metallo-β-lactamases).

---

## Coverage Gaps & Quick Decision Guide

> [!danger] Organisms NOT Covered by 1st–4th Gen Cephalosporins: **LAME**
> - **L** — ***Listeria monocytogenes*** → Add **ampicillin** (e.g., meningitis in neonates, >50 yr, pregnant, immunocompromised).
> - **A** — **Atypicals** (*Chlamydia*, *Mycoplasma*, *Legionella*) → Lack a peptidoglycan cell wall or are obligate intracellular; add a **macrolide** or **doxycycline**.
> - **M** — **MRSA** → Covered **only** by **5th-gen ceftaroline** (otherwise use [[Vancomycin]], linezolid, or daptomycin).
> - **E** — **Enterococci** (*E. faecalis*, *E. faecium*) → Only **ceftaroline** has activity against *E. faecalis* (otherwise use ampicillin or vancomycin).

### High-Yield "Pick the Cephalosporin" Cheat Sheet

| Clinical Vignette Clues | Cephalosporin of Choice | Why? |
| :--- | :--- | :--- |
| Pre-op prophylaxis before clean surgery | **Cefazolin** (1st) | Covers skin flora (MSSA, Strep); good tissue levels |
| Mild outpatient cellulitis / MSSA skin infection | **Cephalexin** (1st PO) | Excellent Gram ⊕ coverage |
| Otitis media / sinusitis (β-lactamase ⊕ *H. flu*) | **Cefuroxime** (2nd) | Respiratory Gram ⊝ (*H. flu*, *M. catarrhalis*) |
| Diverticulitis, peritonitis, or PID | **Cefoxitin** or **Cefotetan** (2nd cephamycins) | Only cephalosporins covering anaerobes (*B. fragilis*) |
| Adult bacterial meningitis (empiric) | **Ceftriaxone** (3rd) + vancomycin | Crosses BBB; covers *S. pneumo*, *N. meningitidis*, *H. flu* |
| Neonatal meningitis / sepsis | **Cefotaxime** (3rd) + ampicillin | Avoids ceftriaxone-induced kernicterus & Ca²⁺ precipitation |
| Uncomplicated gonorrhea (urethritis / cervicitis) | **IM Ceftriaxone** (3rd) | Single-dose first-line (+ doxycycline if *Chlamydia* possible) |
| Disseminated Lyme (meningitis, AV block) | **IV Ceftriaxone** (3rd) | CNS penetration & potent *Borrelia* activity |
| Cirrhotic patient with fever & ascites (SBP) | **IV Ceftriaxone** (3rd) | Covers enteric Gram ⊝ rods (*E. coli*, *Klebsiella*) |
| *Pseudomonas* infection (non-neutropenic / CF) | **Ceftazidime** (3rd) or **Cefepime** (4th) | Reliable anti-pseudomonal activity |
| Febrile neutropenia or *Enterobacter* (AmpC) | **Cefepime** (4th) | Broad Gram ⊕ + *Pseudomonas* + AmpC stability |
| MRSA pneumonia or MRSA SSTI needing a β-lactam | **Ceftaroline** (5th) | Binds altered **PBP2a** |

---

## Pharmacokinetics, Resistance & Adverse Effects

### Pharmacokinetics
- **Excretion:** Almost all cephalosporins are **renally excreted** (glomerular filtration + tubular secretion) and require **dose reduction in renal failure** — **EXCEPT ==ceftriaxone==**, which is eliminated primarily via the **biliary tract** (no renal adjustment; can occasionally cause **biliary sludging / pseudolithiasis**).
- **CNS Penetration:** Reliable CSF levels achieved by **3rd-generation** (*ceftriaxone, cefotaxime, ceftazidime*) and **4th-generation** (*cefepime*) IV agents.

### Mechanisms of Resistance
1. **Cephalosporinases (β-lactamases):** Hydrolyze the β-lactam ring.
   - **Chromosomal AmpC β-lactamases** (*Enterobacter*, *Serratia*, *Citrobacter*): Inactivate 1st–3rd gen; **cefepime (4th gen)** remains stable.
   - **Extended-spectrum β-lactamases (ESBLs)** (*E. coli*, *K. pneumoniae*): Inactivate 1st–4th gen cephalosporins → treat with **carbapenems** or **ceftazidime-avibactam**.
2. **Altered PBPs (transpeptidases):** Reduced β-lactam binding affinity (e.g., **PBP2a** in MRSA via `mecA` gene, overcome only by **ceftaroline**).

### Adverse Effects
- **Hypersensitivity reactions:** Rash, drug fever, anaphylaxis, acute interstitial nephritis.
  - **Penicillin cross-reactivity:** Overall risk is **low (~1%)** and is driven mainly by shared **R₁ side chains** (highest between penicillins/aminopenicillins and **1st/2nd-gen** cephalosporins). Avoid 1st/2nd-gen agents in patients with **penicillin anaphylaxis**; 3rd/4th-gen agents can usually be given with caution (or use **aztreonam**, which has zero cross-reactivity with penicillins — *watch for cross-reactivity between aztreonam and ceftazidime due to identical R₁ side chain*).
- **Autoimmune hemolytic anemia:** Direct Coombs ⊕ (drug-induced, classic with cefotetan/ceftriaxone).
- **Vitamin K deficiency (hypoprothrombinemia / bleeding)** & **Disulfiram-like reaction with alcohol:** Classic with **cefotetan** (contains a **methylthiotetrazole [MTT]** side chain).
- **Potentiates nephrotoxicity of aminoglycosides** when coadministered.
- **Ceftriaxone-specific:** Neonatal **kernicterus** (bilirubin displacement) and **biliary sludging**.

---

## Sketchy Pharm — *Revenge of the Ceph*

![[Sketchy - Cephalosporins.png|700]]

> [!tip]- Sketchy Symbol Key (Click to expand)
> - **General Setting & Mechanism:**
>   - **Ringed planet (Saturn)** → **β-lactam ring**
>   - **Unfinished "D-ALA" Death Star** → Inhibits **PBPs** / peptidoglycan cell wall synthesis
>   - **5 Cephalopod Generals** → **5 generations** of cephalosporins
>   - **Ineffective "β" laser guards bouncing off shields** → Resistant to many standard β-lactamases
>   - **Purple round stations** = Gram ⊕ cocci · **Red rod stations** = Gram ⊝ rods
> - **1st Gen — General Lex:**
>   - **Flexing arm + "Lex"** → **Cephalexin** · **Fez hat** → **Cefazolin**
>   - **Purple coccoid stations + red patches & puffy gloves + red bandana** → Gram ⊕ (*[[Staphylococcus aureus|S. aureus]]*, *S. pyogenes* — cellulitis, abscesses)
>   - **Bloody surgical instruments** → **Cefazolin** for **surgical prophylaxis**
>   - **Red "PEK" bladder chalice** → Gram ⊝ UTI coverage (**P**roteus, **E**. coli, **K**lebsiella)
> - **2nd Gen — General Fox:**
>   - **Fox** → **Cefoxitin** · **Furious fist slam** → **Cefuroxime** · **Teacup** → **Cefotetan**
>   - **Teapot with red hens** → Expanded Gram ⊝ coverage (**H**.*influenzae*, **E**nterobacter, **N**eisseria, **S**erratia — **HENS**)
> - **3rd Gen — General Taz:**
>   - **3 battle axes** → **Ceftriaxone** & **Cefotaxime** · **"Taz"** → **Ceftazidime**
>   - **Mohawk helmet** → **Meningitis** (crosses BBB)
>   - **H-wing biplane** → ***H. influenzae*** · **Rusty chest plate** → **CAP / HAP pneumonia**
>   - **Intestine armor belt** → Gram ⊝ GI/enteric pathogens (SBP, *Salmonella*)
>   - **Dripping chandelier** → Single-dose IM ceftriaxone for **gonorrhea**
>   - **Green "Emperor Viridans" figurine** → ***S. viridans*** & **HACEK** endocarditis
>   - **"Wanted: Robin of Ixodes" poster** → **Lyme disease** (*Borrelia burgdorferi*)
>   - **Mona Lisa portrait** (between 3rd & 4th gen) → ***Pseudomonas*** coverage (**ceftazidime** & **cefepime**)
> - **4th Gen — General Prime:**
>   - **Prime** → **Cefepime**
>   - **Prism** → Broad-spectrum (both red & purple stations)
>   - **Mona Lisa** → ***Pseudomonas*** coverage · **Mohawk helmet** → **Meningitis**
> - **5th Gen — General Tara:**
>   - **Tara** → **Ceftaroline**
>   - **Prism** → Broad-spectrum (notice **NO Mona Lisa** → no *Pseudomonas*)
>   - **Toppled Pharaoh ("No Mercy")** → ==Covers **MRSA**== (binds PBP2a)

---

## Quick Self-Test

> [!question]- 1. A 64-year-old man with cirrhosis presents with fever and diffuse abdominal tenderness; paracentesis reveals 420 PMNs/mm³. Which cephalosporin is first-line empiric therapy, and does it need dose adjustment if he also develops hepatorenal syndrome (Cr 3.4 mg/dL)?
> **IV ceftriaxone (3rd generation)** is first-line empiric therapy for spontaneous bacterial peritonitis (SBP). **No renal dose adjustment is required** because ceftriaxone is excreted primarily via the **biliary tract**.

> [!question]- 2. A 10-day-old neonate develops fever, lethargy, and bulging fontanelle. Why should cefotaxime be chosen over ceftriaxone alongside ampicillin?
> **Ceftriaxone is contraindicated in neonates** because it displaces unconjugated bilirubin from albumin (risking **kernicterus**) and can precipitate with IV calcium solutions in the lungs and kidneys. **Cefotaxime** provides identical CNS Gram ⊝ / pneumococcal coverage without this toxicity (ampicillin is added to cover *Listeria*, which is part of **LAME**).

> [!question]- 3. A patient receiving IV antibiotics for acute diverticulitis develops an elevated INR, gingival bleeding, and severe flushing/nausea after drinking a glass of wine. Which cephalosporin was most likely given, and what is the mechanism?
> **Cefotetan** (2nd-generation cephamycin used for anaerobic *B. fragilis* intra-abdominal coverage). Its **methylthiotetrazole (MTT)** side chain inhibits vitamin K epoxide reductase (causing **hypoprothrombinemia/bleeding**) and aldehyde dehydrogenase (causing a **disulfiram-like reaction**).

> [!question]- 4. Compare the key spectrum difference between cefepime (4th gen) and ceftaroline (5th gen).
> - **Cefepime (4th gen):** Covers ***Pseudomonas aeruginosa*** and AmpC-producing *Enterobacter*, but does **NOT** cover MRSA.
> - **Ceftaroline (5th gen):** Covers **MRSA** (binds altered PBP2a) and *E. faecalis*, but does **NOT** cover ***Pseudomonas aeruginosa***.

> [!question]- 5. A patient with documented severe anaphylaxis to ceftazidime needs Gram ⊝ coverage for *Pseudomonas* pneumonia. Why should aztreonam be used with caution even though aztreonam has no cross-reactivity with penicillins?
> **Aztreonam** and **ceftazidime** share an **identical R₁ side chain**, creating a specific risk of IgE-mediated cross-reactivity between these two drugs despite aztreonam's safety in penicillin-allergic patients.

---

## Sources
- *First Aid for the USMLE Step 1 2025* — Microbiology: Antimicrobials (pp. 183, 185), Bacterial Pathogens & Prophylaxis (pp. 140–144, 176, 193), GI/SBP (p. 397)
- *Basic & Clinical Pharmacology* (Katzung, 14th Ed) — Ch. 43: Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics (pp. 802–806)
- *Review of Medical Microbiology & Immunology* (Levinson) — Ch. 10: Antimicrobial Drugs (pp. 167–168; Fig. 10–3)
- *Sketchy Pharmacology* — Cell Wall & Membrane Active Antibiotics: *Cephalosporins — Revenge of the Ceph* *(p. 109 & scene illustration)*
