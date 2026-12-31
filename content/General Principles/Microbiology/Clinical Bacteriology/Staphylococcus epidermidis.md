---
title: Staphylococcus epidermidis
aliases:
  - Staph epidermidis
  - S. epidermidis
  - CoNS
  - Coagulase-negative staph
date: 2026-12-30
tags:
  - usmle/step1
  - microbiology/bacteria/gram-positive-cocci
sources:
  - First Aid 2025 (pp. 126, 132–133, 318)
  - Sketchy Microbiology (1.2 - Beauty and the Plumber)
  - Levinson Review of Medical Microbiology (Ch. 15)
publish: true
---

> [!abstract] High-Yield Snapshot
> **Gram ⊕ cocci in clusters**, ==catalase ⊕==, ==coagulase ⊝==, ==urease ⊕==, **non-hemolytic (γ)**, **novobiocin sensitive**, does **not** ferment mannitol.
> Normal microbiota of **skin**; classic cause of **prosthetic device & IV catheter infections** via adherent **biofilms** and frequent **blood culture contaminant**.

---

## Lab Identification

```mermaid
graph TD
    A["Gram ⊕ Cocci in Clusters"] --> B{"Catalase"}
    B -->|"⊕ (Staphylococcus)"| C{"Coagulase"}
    C -->|"⊕"| D["Staphylococcus aureus"]
    C -->|"⊝ (CoNS)"| E{"Novobiocin"}
    E -->|"Sensitive"| F["Staphylococcus epidermidis<br/>Does NOT ferment mannitol"]
    E -->|"Resistant"| G["Staphylococcus saprophyticus"]
```

| Test / Feature | Result | High-Yield Comparison |
| :--- | :--- | :--- |
| **Gram stain & morphology** | Gram ⊕ cocci in clusters | Same morphology as [[Staphylococcus aureus]] |
| **Catalase** | **Positive (⊕)** | Breaks down $\text{H}_2\text{O}_2$ → $\text{H}_2\text{O} + \text{O}_2$ bubbles |
| **Coagulase** | **Negative (⊝)** | Distinguishes from [[Staphylococcus aureus]] (coagulase ⊕) |
| **Novobiocin** | ==Sensitive== | Distinguishes from [[Staphylococcus saprophyticus]] (novobiocin **resistant**) |
| **Urease** | **Positive (⊕)** | Hydrolyzes urea to ammonia |
| **Hemolysis & colonies** | **Non-hemolytic (γ)**, white colonies | vs. *S. aureus* (β-hemolytic, golden-yellow colonies) |
| **Mannitol salt agar** | **Does NOT ferment mannitol** | Agar stays pink/red (vs. *S. aureus* → yellow) |

| Catalase Test (⊕) | Coagulase Test (⊕ vs. ⊝) |
| :---: | :---: |
| ![[Staph - Catalase Test.png\|260]] | ![[Staph - Coagulase Test.png\|260]] |
| *Bubbling O₂ confirms Staphylococcus (First Aid 2025)* | *Upper: S. aureus (clot, arrow) · Lower: S. epidermidis (liquid) (Levinson)* |

---

## Key Virulence Factor: Biofilm (Glycocalyx)

- Produces an adherent ==polysaccharide slime layer (glycocalyx / biofilm)== that allows binding to smooth synthetic surfaces (plastics, metals).
- Biofilm shields the organism from **host immune cells (phagocytes)** and **antibiotics**, making infections very hard to eradicate without device removal.
- **Other high-yield *in vivo* biofilm producers (First Aid 2025):** *Pseudomonas aeruginosa* (CF airways, contact lens keratitis), viridans streptococci (dental plaque, endocarditis), and nontypeable *Haemophilus influenzae* (otitis media).

---

## Clinical Manifestations

- **Prosthetic valve [[Infective Endocarditis]]:** Most common cause of early/subacute prosthetic heart valve endocarditis (presents with fever, new/changing murmur, vascular & immunologic stigmata such as **splinter hemorrhages**, **Osler nodes**, Janeway lesions, Roth spots).
- **Indwelling IV catheters & central lines:** Leading cause of catheter-related bloodstream infections (CLABSI) and neonatal sepsis in NICU infants with central lines.
- **Prosthetic joint infections:** Infected hip/knee replacements (prosthetic septic arthritis and osteomyelitis).
- **Vascular grafts & CSF shunts:** Most common bacterial cause of **ventriculoperitoneal (VP) shunt** infections; also causes peritonitis in **peritoneal dialysis** patients.

| Splinter Hemorrhages (Vascular) | Osler Nodes (Immunologic) |
| :---: | :---: |
| ![[Endocarditis - Splinter Hemorrhages.png\|240]] | ![[Endocarditis - Osler Nodes.png\|240]] |
| *Linear nail-bed hemorrhages in endocarditis (First Aid 2025)* | *Painful ("Ouchy"), raised violaceous finger/toe nodules (First Aid 2025)* |

> [!warning] Blood Culture Contaminant vs. True Bacteremia
> Because *S. epidermidis* is **normal skin flora**, it is the **#1 blood culture contaminant** when venipuncture skin prep is inadequate.
> - **1 positive blood culture bottle** in a patient without prosthetic hardware or signs of sepsis → likely **contaminant**.
> - **≥2 positive blood culture sets** (or bacteremia in a patient with an indwelling catheter / prosthetic valve) → treat as **true infection**.

---

## Treatment & Resistance

- Most nosocomial strains produce β-lactamase and carry altered PBPs (**MRSE** — methicillin-resistant *S. epidermidis*).
- **First-line empiric therapy:** ==IV [[Vancomycin]]==.
  - For **prosthetic valve endocarditis**, **rifampin** (penetrates biofilms) + **gentamicin** are classically added to vancomycin.
- **Essential source control:** ==Remove or replace the infected catheter or prosthetic device== whenever feasible.

---

## Sketchy Micro — *Beauty and the Plumber*

![[Sketchy - Staph Epidermidis and Saprophyticus.png|700]]

> [!tip]- Sketchy Symbol Key — Shared CoNS & *S. epidermidis* (Click to expand)
> **Shared Coagulase-Negative Staph (CoNS) symbols:**
> - **Purple curtains & toolbox** → Gram-positive cocci
> - **Cat on counter** → Catalase ⊕
> - **NH₃ spray bottle** → Urease ⊕
> - **Unset red "Moses Gell-O" bowl** → Coagulase ⊝ (does not clot; separates from *S. aureus*)
>
> ***S. epidermidis* (The Plumber under the sink):**
> - **Dirt on the plumber** → Normal **skin flora**
> - **Belly button ("navel") showing** → **Novobiocin sensitive** (*"Exposed belly = Sensitive"*)
> - **Plumbing pipes & tubing** → **Indwelling IV catheters** / central lines
> - **Heart-shaped valve under sink** → **Prosthetic heart valve** endocarditis
> - **Metal hardware & joint fittings** → **Prosthetic joints** (hip/knee implants)
> - **Brown slime/gunk coating pipes & valves** → **Polysaccharide biofilm** adhering to metal/plastic
> - **Petri dish catching dripping blood** → **Blood culture contaminant**
> - **Van parked outside window** → **[[Vancomycin]]** treatment

---

## Quick Self-Test

> [!question]- 1. A 68-year-old man who underwent mechanical aortic valve replacement 6 weeks ago develops fever, fatigue, and a new diastolic murmur. Two sets of blood cultures grow Gram ⊕, catalase ⊕, coagulase ⊝, novobiocin-sensitive cocci in clusters. What virulence factor enabled this infection, and what is the first-line antibiotic?
> **Polysaccharide biofilm (glycocalyx)** allows *Staphylococcus epidermidis* to adhere to prosthetic valves and evade host defenses/antibiotics. First-line empiric therapy is **IV vancomycin** (often with **rifampin** for biofilm penetration + gentamicin).

> [!question]- 2. How do you distinguish *S. epidermidis* from *S. aureus* and *S. saprophyticus* in the lab?
> - vs. ***S. aureus*:** *S. epidermidis* is **coagulase ⊝**, **non-hemolytic**, and **does not ferment mannitol**.
> - vs. ***S. saprophyticus*:** *S. epidermidis* is **novobiocin sensitive** (whereas *S. saprophyticus* is **novobiocin resistant**).

---

## Sources
- *First Aid for the USMLE Step 1 2025* — Microbiology (pp. 126, 132–133), Cardiovascular Pathology (p. 318) *(text & clinical/lab images)*
- *Review of Medical Microbiology & Immunology* (Warren Levinson) — Ch. 15: Gram-Positive Cocci (pp. 250, 259–261; Fig. 15–6 coagulase test)
- *Sketchy Microbiology* — Bacteria 1.2: *Staphylococcus epidermidis & saprophyticus — Beauty and the Plumber* *(p. 2 & scene illustration)*
