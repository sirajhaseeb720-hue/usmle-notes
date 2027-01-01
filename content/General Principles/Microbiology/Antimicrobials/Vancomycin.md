---
title: Vancomycin
aliases:
  - Glycopeptide
  - Vanc
  - Vancomycin Infusion Reaction
  - Red Man Syndrome
date: 2027-01-01
tags:
  - usmle/step1
  - pharmacology/antimicrobials/cell-wall-inhibitors
  - microbiology/antimicrobials
sources:
  - First Aid 2025 (pp. 124, 127, 135–136, 176, 183, 186, 193, 247, 249–250, 414)
  - Katzung Basic & Clinical Pharmacology, 14th Ed (Ch. 43, pp. 807–810; Fig. 43–8)
  - Levinson Review of Medical Microbiology (Ch. 10, pp. 169–170; Ch. 11, p. 206)
  - Sketchy Pharmacology (Cell Wall & Membrane Active Antibiotics — Vancomycin: MRSA… why did it have to be MRSA?)
publish: true
---

> [!abstract] High-Yield Snapshot
> **Bactericidal glycopeptide** (non-β-lactam) cell wall synthesis inhibitor that binds the ==**D-Ala-D-Ala**== terminus of peptidoglycan precursors — **unaffected by β-lactamases or altered PBPs** (e.g., MRSA's PBP2a).
> **Gram ⊕ coverage ONLY** (too large to cross Gram ⊝ outer membrane porins): drug of choice for serious **MRSA**, ***[[Staphylococcus epidermidis]]***, ampicillin-resistant ***Enterococcus***, penicillin-resistant ***S. pneumoniae*** meningitis (with [[Cephalosporins|ceftriaxone]]), and ==**oral**== first-line therapy for ***Clostridioides difficile*** colitis *(bacteriostatic against C. difficile)*.
> **Resistance (VRE / VRSA):** `vanA` modifies ==**D-Ala-D-Ala → D-Ala-D-Lac**==.
> **Adverse effects ("NOT" trouble free):** **N**ephrotoxicity, **O**totoxicity, **T**hrombophlebitis, ==**vancomycin infusion reaction**== (rate-dependent, **IgE-independent** mast cell histamine release), **DRESS syndrome**, and immune thrombocytopenia.

---

## Mechanism of Action

- **Class:** **Glycopeptide** (structurally unrelated to β-lactams → **not degraded by β-lactamases** and **not affected by altered PBPs** such as MRSA's PBP2a).
- **Molecular target:** Directly binds the ==**D-Ala-D-Ala**== terminus of nascent peptidoglycan pentapeptide precursors via hydrogen bonding.
- **Downstream effect:** Sterically blocks both **transglycosylation** (peptidoglycan chain elongation) and **transpeptidation** (cross-linking) → weakens bacterial cell wall integrity (with secondary membrane damage) → osmotic lysis.
- **Activity:** **Bactericidal** against most actively dividing Gram ⊕ bacteria, but ==**bacteriostatic against *Clostridioides difficile***==.
- **Why Gram ⊕ ONLY?** Vancomycin is a **bulky, hydrophilic molecule** that **cannot traverse the outer membrane porin channels** of Gram ⊝ bacteria.

![[Vancomycin - Mechanism of Action.png|560]]
*Normal bacterial peptidoglycan cross-linking via transpeptidase vs. vancomycin binding the D-Ala-D-Ala peptide terminus to sterically block cross-linkage (Katzung, 14th Ed, Fig. 43–8).*

> [!tip] High-Yield Distinction: Vancomycin vs. β-Lactams
> - **β-Lactams** (penicillins, [[Cephalosporins|cephalosporins]], carbapenems, aztreonam) are *structural analogs* of D-Ala-D-Ala that bind the **enzyme** (**PBPs / transpeptidases**).
> - **Vancomycin** binds the **substrate** itself (**D-Ala-D-Ala** on the peptidoglycan precursor).
> - Because vancomycin does not rely on PBPs, MRSA's `mecA`-encoded **PBP2a** confers **zero** resistance to vancomycin.

---

## Mechanisms of Resistance

```mermaid
graph LR
    S["Susceptible Gram ⊕<br/>Peptidoglycan ends in D-Ala-D-Ala<br/>(5 hydrogen bonds)"] -->|High-affinity binding| V1["Vancomycin binds<br/>Cross-linking blocked → Lysis"]
    R["VRE / VRSA (vanA gene)<br/>Peptidoglycan ends in D-Ala-D-Lac<br/>(Critical H-bond lost)"] -->|Low-affinity binding| V2["Vancomycin cannot bind<br/>Cell wall synthesis continues"]
```

- **VRE (*Enterococcus*) & VRSA (*S. aureus*) — Target Modification:**
  - Acquisition of plasmid/transposon-borne **`vanA`** gene cluster (most clinically important) encodes enzymes that substitute the terminal **D-alanine** with **D-lactate**: ==**D-Ala-D-Ala → D-Ala-D-Lac**==.
  - **Biochemical basis:** Replacing an amide (`-NH-`) with an ester (`-O-`) eliminates a **critical hydrogen bond**, causing a ~1,000-fold drop in vancomycin binding affinity.
  - **First Aid Mnemonic:** *"If you **Lack** a **D-Ala** (dollar), you can't ride the **van** (vancomycin)."*
- **VISA (Vancomycin-Intermediate *S. aureus*, MIC 4–8 mcg/mL):**
  - Distinct mechanism: altered cell wall metabolism produces a **thickened cell wall** packed with excess **decoy D-Ala-D-Ala** binding sites that trap/sequester vancomycin before it reaches the cytoplasmic membrane synthesis site.
- **Treating VRE / VRSA:** Use **linezolid**, **daptomycin** *(not for pneumonia)*, **tigecycline**, or **ceftaroline** *(5th-gen cephalosporin; covers MRSA/VRSA and E. faecalis, not E. faecium)*.

---

## Spectrum, Routes & Clinical Uses

### Route-Specific Rule (Classic Board Trap)
- **Intravenous (IV):** Used for **all systemic infections** (poorly absorbed orally; never given IM due to severe tissue irritation/necrosis).
- **Oral (PO):** ==**Poorly absorbed from the GI tract**== → remains concentrated in the colonic lumen → used **exclusively** for ***Clostridioides difficile*** colitis.
  - **Board trap:** **IV vancomycin does NOT treat *C. difficile* colitis** because it is not secreted into the intestinal lumen in therapeutic concentrations.

### Major Clinical Indications (Gram ⊕ Only)

| Clinical Scenario | Target Organism(s) | Regimen & High-Yield Pearl |
| :--- | :--- | :--- |
| **Serious MRSA infections** *(bacteremia, endocarditis, HAP/VAP pneumonia, osteomyelitis, severe SSTIs)* | **MRSA** (*[[Staphylococcus aureus]]*) | **IV vancomycin** is first-line empiric/definitive therapy. **Switch to cefazolin or nafcillin/oxacillin if cultures grow MSSA** (β-lactams are faster-killing and superior for MSSA). |
| **Prosthetic device & catheter infections** *(prosthetic valve endocarditis, prosthetic joints, central lines)* | ***[[Staphylococcus epidermidis]]*** *(coagulase ⊝ staph)* | Coagulase-negative staphylococci form biofilms on hardware and are frequently methicillin-resistant → **IV vancomycin** (+ rifampin/gentamicin for prosthetic valve endocarditis). |
| **Empiric bacterial meningitis** | Penicillin-resistant ***Streptococcus pneumoniae*** | **IV vancomycin + [[Cephalosporins|ceftriaxone]]** (or cefotaxime) *(+ ampicillin if Listeria risk)*. Achieves 7–30% CSF penetration when meninges are inflamed. |
| ***Enterococcus* infections** *(endocarditis, UTI, bacteremia)* | Vancomycin-sensitive ***E. faecalis***, ***E. faecium*** | Alternative to ampicillin in severe penicillin allergy or ampicillin-resistant strains; **synergistic with aminoglycosides** (cell wall disruption enhances aminoglycoside entry). |
| **Pseudomembranous colitis** | ***Clostridioides difficile*** | **Oral vancomycin** (or **fidaxomicin**) is first-line. *Bacteriostatic* against *C. diff*; recurrent cases may need repeat course or fecal microbiota transplant (FMT). |
| **Surgical prophylaxis** | **MRSA** colonization | Pre-op **IV vancomycin** if patient is MRSA-colonized (otherwise use 1st-gen [[Cephalosporins|cefazolin]]). |
| **Microbiology Lab (Selective Media)** | ***Neisseria gonorrhoeae*** & ***N. meningitidis*** | Component of **Thayer-Martin (VPN) agar**: **V**ancomycin suppresses Gram ⊕ flora (with **P**olymyxin/colistin + trimethoprim for other Gram ⊝, **N**ystatin for fungi). |

---

## Pharmacokinetics & Therapeutic Monitoring

- **Absorption:** Negligible oral bioavailability (<5%). Must be given **IV** for systemic infections.
- **Distribution:** Widely distributed into tissues, bone, and pleural/peritoneal fluids; enters **CSF only when meninges are inflamed**.
- **Elimination:** **~90% excreted unchanged by glomerular filtration** → clearance is directly proportional to **creatinine clearance (CrCl)**.
  - Requires **strict dose reduction in renal insufficiency** (half-life rises from ~6 hours to **6–10 days** in anephric patients).
- **Drug Monitoring:** Monitor **serum trough levels** (or AUC/MIC) during prolonged therapy — goal trough **10–15 mcg/mL** (mild–moderate infections) or **15–20 mcg/mL** (severe MRSA infections: endocarditis, meningitis, necrotizing pneumonia) to balance efficacy against nephrotoxicity.

---

## Adverse Effects

> [!danger] Remember: Vancomycin is "NOT" Trouble Free
> - **N**ephrotoxicity
> - **O**totoxicity
> - **T**hrombophlebitis
> - **Vancomycin Infusion Reaction** *(formerly Red Man Syndrome)*
> - **DRESS Syndrome** & **Thrombocytopenia**

### 1. Vancomycin Infusion Reaction *(Formerly "Red Man Syndrome")*
- **Presentation:** Acute, diffuse **pruritic erythematous flushing** of the face, neck, and upper torso (sometimes accompanied by hypotension or angioedema) occurring **during rapid IV infusion**.
- **Mechanism:** ==**Direct, IgE-independent mast cell and basophil degranulation**== → massive **histamine release** *(same non-IgE mechanism as opioids and radiocontrast dye)*.
  - *First Aid Flushing Mnemonic:* **"Flushed from VANCEN (dancing)"** — **V**ancomycin, **A**denosine, **N**iacin, **C**a²⁺ channel blockers, **E**chinocandins, **N**itrates.
- **Management & Prevention:**
  - **Pause infusion**, administer **H₁ antihistamine (diphenhydramine)**, then **restart at a slower infusion rate** (infuse over 1–2 hours).
  - **Do NOT permanently discontinue** vancomycin — it is **rate-dependent**, not a true Type I IgE-mediated anaphylaxis.

![[Vancomycin - Infusion Reaction.png|300]]
*Diffuse erythematous flushing across the torso characteristic of vancomycin infusion reaction (First Aid 2025, p. 186).*

### 2. Nephrotoxicity & Ototoxicity
- **Nephrotoxicity:** Acute tubular necrosis (ATN) — risk increases sharply with **high trough levels**, prolonged therapy, or coadministration with other nephrotoxins (**aminoglycosides**, amphotericin B, cisplatin, piperacillin-tazobactam).
- **Ototoxicity:** Sensorineural hearing loss / tinnitus / vertigo — rare with modern purified preparations alone, but **potentiated by aminoglycosides or loop diuretics** (keep peak concentrations < 60 mcg/mL).

### 3. Thrombophlebitis
- Direct chemical irritation of vascular endothelium at peripheral IV infusion sites (rotate sites or infuse diluted solution slowly / via central line).

### 4. DRESS Syndrome & Hematologic Toxicity
- **DRESS *(Drug Reaction with Eosinophilia and Systemic Symptoms)*:** Delayed **T cell–mediated (Type IV) hypersensitivity** presenting 2–6 weeks after exposure with fever, widespread morbilliform rash, **eosinophilia**, lymphadenopathy, and visceral injury (hepatitis, acute interstitial nephritis).
  - *First Aid DRESS drugs:* Phenytoin, carbamazepine, minocycline, sulfa drugs, allopurinol, **vancomycin**.
  - Unlike vancomycin infusion reaction, **DRESS requires immediate permanent discontinuation** of vancomycin!
- **Thrombocytopenia:** Drug-dependent immune-mediated platelet destruction (listed alongside heparin, quinidine, ganciclovir, and linezolid).

---

## High-Yield Board Comparison: Anti-MRSA & Anti-VRE Agents

| Drug | Mechanism | MRSA | VRE | Works in Pneumonia? | Signature Adverse Effects / Traps |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Vancomycin** | Binds **D-Ala-D-Ala** (cell wall) | **Yes** | **No** *(D-Ala-D-Lac)* | **Yes** | **NOT** (nephro-/ototoxicity, thrombophlebitis), **infusion reaction** (histamine), **DRESS** |
| **Daptomycin** | Lipopeptide → Ca²⁺-dependent **cell membrane depolarization** (K⁺ efflux) | **Yes** | **Yes** | ==**NO**== *(inactivated by pulmonary surfactant)* | **Myopathy / rhabdomyolysis** (monitor CK) — *"Dapto-myo-skin"* |
| **Linezolid** | Binds **50S (23S rRNA)** → blocks initiation complex | **Yes** | **Yes** | **Yes** | **Myelosuppression (thrombocytopenia)**, **serotonin syndrome** (weak MAOI), peripheral/optic neuropathy |
| **Ceftaroline** *(5th-gen Ceph)* | Binds **PBP2a** (transpeptidase) | **Yes** *(+ VRSA)* | *E. faecalis* only | **Yes** | β-lactam hypersensitivity; **NO *Pseudomonas*** coverage |

> [!note] Related Lipoglycopeptides (Brief Pharmacology Pearl)
> **Telavancin**, **dalbavancin**, and **oritavancin** are semisynthetic vancomycin/teicoplanin derivatives with Gram ⊕ activity (including MRSA). **Telavancin** and **oritavancin** combine D-Ala-D-Ala binding with **cell membrane disruption** (telavancin carries nephrotoxicity and teratogenicity warnings). **Dalbavancin** and **oritavancin** have ultra-long half-lives (>10 days), permitting single-dose IV treatment of complicated skin/soft tissue infections.

---

## Sketchy Pharm — *MRSA… why did it have to be MRSA?*

![[Sketchy - Vancomycin.png|700]]

> [!tip]- Sketchy Symbol Key (Click to expand)
> - **Mechanism & β-Lactamase Immunity:**
>   - **Green "VANC" van** → **Vancomycin**
>   - **Purple coccoid hills/temples** → **Gram ⊕** spectrum only
>   - **"D-ALA" temple wall hieroglyphs** → Directly binds **D-Ala-D-Ala** peptidoglycan precursors
>   - **Ineffective altered wall builder & ineffective blowgun guard** → Unaffected by **altered PBPs** (PBP2a) and **β-lactamases**
>   - **Ivy whip** → **IV administration** for systemic infections
> - **Clinical Indications:**
>   - **"NO MERCY" Pharaoh + Golden Staff** → **MRSA** (*[[Staphylococcus aureus]]*)
>   - **Red meningitis Mohawk helmet** → **CNS penetration** (empiric meningitis for penicillin-resistant *S. pneumoniae*)
>   - **Fish skeletons** → **Bone penetration** (MRSA osteomyelitis)
>   - **Nurse with lung stains on uniform** → Nosocomial MRSA **hospital-acquired pneumonia (HAP)**
>   - **Mechanic under car / biofilm on lines** → ***[[Staphylococcus epidermidis]]*** (prosthetic valves & indwelling lines)
>   - **Heart-shaped headpiece on staff** → Empiric **infective endocarditis**
>   - **Purple diplococcus bongo drums** → ***Enterococcus*** coverage
>   - **Temple of flowing chocolate** → **Oral vancomycin** for ***Clostridioides difficile*** colitis
> - **Resistance:**
>   - **"D-LAC" stone blocks & hieroglyphs** → Resistance via **D-Ala-D-Ala → D-Ala-D-Lac** modification (VRE / VRSA)
> - **Adverse Effects & Monitoring:**
>   - **Red Anubis statue + beehive** → **Vancomycin infusion reaction (Red Man Syndrome)** via direct **mast cell** histamine release
>   - **Blue vines on Anubis's legs** → **Thrombophlebitis** at injection site
>   - **Broken ear on Anubis** → **Ototoxicity**
>   - **Falling kidney on Anubis** → **Nephrotoxicity**
>   - **Slingshot native in polka-dot dress** → **DRESS syndrome**
>   - **Vans riding over rolling hills in background** → Undulating plasma levels requiring **serum trough monitoring**

---

## Quick Self-Test

> [!question]- 1. Twenty minutes into his first IV infusion of vancomycin for MRSA bacteremia, a 52-year-old man develops intense pruritus and diffuse erythema over his face, neck, and upper chest. His blood pressure is 118/76 mmHg and lungs are clear. What is the mechanism of this reaction, and what is the most appropriate next step?
> **Mechanism:** **Direct, IgE-independent mast cell and basophil degranulation** causing histamine release (**vancomycin infusion reaction**, formerly red man syndrome). It is **infusion rate–dependent**, not a true Type I IgE allergy.
> **Next step:** Pause the infusion, give **diphenhydramine (H₁ blocker)**, and **resume vancomycin at a slower infusion rate** (over 1–2 hours). Do **not** permanently discontinue the drug.

> [!question]- 2. A hospitalized ICU patient develops a urinary tract infection and bacteremia with vancomycin-resistant *Enterococcus faecium* (VRE). What molecular alteration in the bacterial cell wall explains this resistance, and which antibiotic is appropriate?
> **Resistance mechanism:** Acquisition of the **`vanA`** gene replaces the terminal **D-Ala-D-Ala** of peptidoglycan precursors with **D-Ala-D-Lac**, eliminating a critical hydrogen bond and preventing vancomycin binding.
> **Treatment:** **Linezolid** or **daptomycin** (use linezolid if pneumonia is present, since pulmonary surfactant inactivates daptomycin).

> [!question]- 3. A 68-year-old woman treated with clindamycin develops profuse watery diarrhea, fever, and leukocytosis; stool NAAT is positive for *Clostridioides difficile* toxin B. The intern orders IV vancomycin. Why is this incorrect?
> **Vancomycin must be given ORALLY** (or oral fidaxomicin) for *C. difficile* colitis. Oral vancomycin has negligible GI absorption, keeping high bactericidal/bacteriostatic concentrations inside the colonic lumen. **IV vancomycin does not cross into the gut lumen** in therapeutic amounts and will fail.

> [!question]- 4. A patient with severe MRSA pneumonia develops acute kidney injury on vancomycin, and a colleague suggests switching to daptomycin. Why is daptomycin contraindicated here, and what alternative should be chosen instead?
> **Daptomycin is avidly bound and inactivated by pulmonary surfactant**, making it ineffective for pneumonia. Switch to **linezolid** (or 5th-gen **ceftaroline**).

> [!question]- 5. Blood cultures from a patient started on empiric IV vancomycin for native-valve endocarditis grow **methicillin-susceptible *S. aureus* (MSSA)**. Should you continue vancomycin or change antibiotics?
> **Switch to an anti-staphylococcal β-lactam (IV cefazolin, nafcillin, or oxacillin).** Vancomycin kills staphylococci more slowly and is **clinically inferior** to β-lactams for MSSA bacteremia and endocarditis.

> [!question]- 6. Three weeks into IV vancomycin therapy for MRSA osteomyelitis, a patient develops fever, diffuse maculopapular rash, facial edema, peripheral eosinophilia (14%), and elevated AST/ALT and creatinine. How does management differ from vancomycin infusion reaction?
> This is **DRESS syndrome** (T cell–mediated Type IV hypersensitivity), **not** vancomycin infusion reaction. Unlike infusion reaction (which is managed by slowing the infusion + antihistamines), **DRESS requires immediate and permanent discontinuation of vancomycin** plus supportive care / systemic corticosteroids.

---

## Sources
- *First Aid for the USMLE Step 1 2025* — Microbiology: Basic & Clinical Bacteriology (pp. 124, 127, 135–136, 176), Antimicrobials (pp. 183, 186, 193); Pharmacology: Toxicities & Adverse Effects (pp. 247, 249–250); Hematology & Oncology: Mast Cells (p. 414)
- *Basic & Clinical Pharmacology* (Katzung, 14th Ed) — Ch. 43: Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics (pp. 807–810; Fig. 43–8)
- *Review of Medical Microbiology & Immunology* (Levinson) — Ch. 10: Antimicrobial Drugs (pp. 169–170); Ch. 11: Antimicrobial Drugs: Resistance (p. 206)
- *Sketchy Pharmacology* — Cell Wall & Membrane Active Antibiotics: *Vancomycin — MRSA… why did it have to be MRSA?* *(PDF p. 6 / book p. 111)*
