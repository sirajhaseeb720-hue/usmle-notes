---
title: Staphylococcus aureus
aliases:
  - Staph aureus
  - S. aureus
  - MRSA
  - MSSA
date: 2026-12-30
tags:
  - usmle/step1
  - microbiology/bacteria/gram-positive-cocci
sources:
  - First Aid 2025 (pp. 133, 176, 318, 487)
  - Sketchy Microbiology (1.1 - The Golden Staff of Moses)
publish: true
---

> [!abstract] High-Yield Snapshot
> **Gram ⊕ cocci in grape-like clusters**, ==catalase ⊕==, ==coagulase ⊕==, ==β-hemolytic==, ferments **mannitol** (turns mannitol salt agar **yellow**), golden pigment (*staphyloxanthin*).
> Commonly colonizes the **anterior nares**, skin, ears, axilla, and groin.

---

## Lab Identification

```mermaid
graph TD
    A["Gram ⊕ Cocci in Clusters"] --> B{"Catalase"}
    B -->|"⊕ (Staphylococcus)"| C{"Coagulase"}
    B -->|"⊝ (Streptococcus)"| D["Streptococci"]
    C -->|"⊕"| E["Staphylococcus aureus<br/>β-hemolytic · Ferments Mannitol"]
    C -->|"⊝"| F{"Novobiocin"}
    F -->|"Sensitive"| G["Staphylococcus epidermidis"]
    F -->|"Resistant"| H["Staphylococcus saprophyticus"]
```

| Test / Feature | Result | High-Yield Takeaway |
| :--- | :--- | :--- |
| **Gram stain & morphology** | Gram ⊕ cocci in clusters | "Staphylo-" = grape-like clusters |
| **Catalase** | **Positive (⊕)** | Breaks down $\text{H}_2\text{O}_2$; major pathogen in [[Chronic Granulomatous Disease\|CGD]] |
| **Coagulase** | **Positive (⊕)** | Converts **fibrinogen → fibrin**; forms fibrin clot around itself → ==abscess== |
| **Hemolysis (blood agar)** | **β-hemolytic** | Complete RBC lysis (clear zone around golden colonies) |
| **Mannitol salt agar** | **Ferments mannitol (yellow)** | Salt-tolerant; distinguishes from [[Staphylococcus epidermidis]] (does not ferment mannitol) |
| **Colonization site** | **Anterior nares** (classic) | Also skin, ears, axilla, groin; nasal decolonization uses **mupirocin** |

![[S aureus - Gram Stain.png|220]]
*Gram stain showing Gram ⊕ cocci in grape-like clusters (First Aid 2025).*

---

## Virulence Factors

| Virulence Factor | Mechanism | Clinical Correlation |
| :--- | :--- | :--- |
| **Protein A** | Cell wall protein that binds the ==Fc region of IgG== | Inhibits **complement activation**, **opsonization**, and **phagocytosis** |
| **Coagulase** | Converts fibrinogen → fibrin | Walls off bacteria in a fibrin clot → **abscess formation** |
| **TSST-1** | **Superantigen** cross-linking ==MHC II (APC) and TCR== outside antigen-binding groove | Polyclonal T-cell activation → massive cytokine release (IL-1, IL-2, IFN-γ, TNF-α) → **Toxic Shock Syndrome** |
| **Exfoliative toxin** | Protease cleaving ==desmoglein-1== (stratum granulosum) | Epidermal splitting → **Staphylococcal Scalded Skin Syndrome (SSSS)** |
| **Enterotoxins** | ==Preformed, heat-stable== toxins (not destroyed by cooking) | **Rapid-onset food poisoning** (2–6 hr) |
| **Panton-Valentine leukocidin (PVL)** | Pore-forming toxin that kills leukocytes | Causes **tissue necrosis** (severe CA-MRSA skin abscesses, necrotizing pneumonia) |

---

## Clinical Manifestations

### 1. Inflammatory (Pyogenic) Diseases
- **Skin & soft tissue infections:** Impetigo (honey-colored crust or bullous), cellulitis, folliculitis, furuncles, carbuncles, **organ abscesses**.
- **Pneumonia:** Often ==post-influenza (post-viral)== superinfection; classically shows **patchy infiltrates**, pneumatoceles, or cavitary abscesses on CXR.
- **Acute [[Infective Endocarditis]]:** Rapid onset, affects **native valves** (unlike *S. viridans*, which is subacute on damaged valves).
  - **Tricuspid valve** endocarditis in people who inject drugs (PWID) → holosystolic murmur louder with inspiration, **septic pulmonary emboli**.
- **Osteomyelitis:** ==#1 cause overall== (in both children and adults; also #1 in sickle cell disease overall, though *Salmonella* is the classic specific association).
- **Septic arthritis:** ==#1 cause in adults== (and overall outside sexually active young adults where *N. gonorrhoeae* is also common).
- **Brain abscess:** Commonly *S. aureus* or viridans streptococci (hematogenous spread → multiple abscesses).

| Impetigo | Bullous Impetigo | Cutaneous Abscess |
| :---: | :---: | :---: |
| ![[S aureus - Impetigo.png\|220]] | ![[S aureus - Bullous Impetigo.png\|220]] | ![[S aureus - Skin Abscess.png\|220]] |
| *Honey-colored crusting (superficial epidermis)* | *Flaccid bullae; usually S. aureus* | *Walled-off pus; almost always S. aureus* |

| Acute Infective Endocarditis | Osteomyelitis |
| :---: | :---: |
| ![[S aureus - Infective Endocarditis Vegetations.png\|260]] | ![[S aureus - Osteomyelitis.png\|200]] |
| *Large destructive native valve vegetations (arrows)* | *Left: chronic radiograph · Right: acute MRI (red oval)* |

### 2. Toxin-Mediated Diseases

#### Staphylococcal Toxic Shock Syndrome (TSS)
- **Cause:** **TSST-1** superantigen.
- **Classic trigger:** Prolonged use of **vaginal tampons** or **nasal packing** / surgical wound packing.
- **Presentation:** High fever, vomiting, diarrhea, diffuse erythematous macular rash with **desquamation** (including palms and soles), hypotension/shock, multiorgan failure (**↑ AST, ↑ ALT, ↑ bilirubin**, thrombocytopenia).

> [!warning] Board Distinction: *S. aureus* TSS vs. *S. pyogenes* TSS
> - ***S. aureus* TSS:** Associated with tampons or nasal packing; **blood cultures are usually negative** (toxin-mediated from localized colonization).
> - **[[Streptococcus pyogenes]] toxic shock–like syndrome:** Associated with a **painful skin/soft tissue infection** (e.g., necrotizing fasciitis); blood cultures are frequently positive.

#### Staphylococcal Scalded Skin Syndrome (SSSS)
- **Cause:** **Exfoliative toxin** (cleaves **desmoglein-1**).
- **Presentation:** Usually in neonates/young children; diffuse erythematous rash → flaccid bullae → sloughing of superficial epidermis with ==positive Nikolsky sign== (skin sloughs with gentle lateral pressure). **Spares mucous membranes** (helps distinguish from SJS/TEN).

![[S aureus - Scalded Skin Syndrome.png|260]]
*Staphylococcal scalded skin syndrome: superficial epidermal sloughing with mucosal sparing (First Aid 2025).*

#### Rapid-Onset Food Poisoning
- **Cause:** Ingestion of **preformed, heat-stable enterotoxin** (not destroyed by reheating).
- **Classic foods:** Mayonnaise-based salads, meats, cream-filled pastries left at room temperature.
- **Presentation:** ==Short incubation period (2–6 hours)== followed by prominent **emesis** and **nonbloody diarrhea**; self-limited (supportive care only, no antibiotics).

---

## Antibiotic Resistance & Treatment

> [!important] MRSA Resistance Mechanism
> **MRSA** (*methicillin-resistant S. aureus*) resistance is caused by ==altered penicillin-binding proteins (PBP2a)== encoded by the **`mecA` gene** — **NOT** β-lactamase.
> *(Note: Most MSSA strains do produce penicillinase/β-lactamase, which is why plain penicillin and ampicillin don't work.)*

| Strain / Scenario | First-Line Treatment | Key Notes |
| :--- | :--- | :--- |
| **MSSA** (methicillin-sensitive) | **Nafcillin**, oxacillin, dicloxacillin (*"Naf for Staph"*), or **cefazolin** | Narrow-spectrum anti-staphylococcal β-lactams (β-lactamase resistant); **preferred over vancomycin** for MSSA bacteremia |
| **MRSA — serious / systemic** (bacteremia, endocarditis, severe infection) | **[[Vancomycin]]** (IV) | Alternative for MRSA bacteremia/endocarditis: **daptomycin** *(do NOT use for pneumonia — inactivated by surfactant)* |
| **MRSA — pneumonia** | **[[Vancomycin]]** or **linezolid** | Linezolid has excellent lung penetration and inhibits toxin production |
| **MRSA — mild outpatient skin/soft tissue (CA-MRSA)** | **Clindamycin**, **TMP-SMX**, or **doxycycline** | Always perform **incision & drainage (I&D)** for abscesses |
| **VRSA** (vancomycin-resistant) | **Linezolid**, **daptomycin**, or **ceftaroline** | Resistance via `vanA` gene (**D-Ala-D-Ala → D-Ala-D-Lac**) |

---

## Sketchy Micro — *The Golden Staff of Moses*

![[Sketchy - Staph Aureus.png|700]]

> [!tip]- Sketchy Symbol Key (Click to expand)
> - **Violet robes (Moses)** → Gram-positive cocci
> - **Golden staff & sand** → *aureus* (golden colonies)
> - **Black cat** → Catalase ⊕
> - **Parting of the Red Sea** → Coagulase ⊕ (fibrinogen → fibrin clot)
> - **Red β-lightbulb** → β-hemolytic
> - **Tall man in yellow** → Ferments **mannitol** (mannitol salt agar turns **yellow**)
> - **Large "A" on Moses' staff** → **Protein A** (binds Fc of IgG)
> - **Sphinx missing its nose** → Colonizes **anterior nares**
> - **Guy pulling camel to its knees:**
>   - Coughing + **patchwork quilt** → **Pneumonia** with patchy infiltrates
>   - **Icosahedral lamps** → Post-viral (post-influenza) bacterial pneumonia
>   - **Bandaged knees** → **Septic arthritis** (#1 in adults)
>   - **Red humps** → Erythematous **abscesses**
> - **Spooked camel on cliff edge** → **Acute** (rapid-onset) bacterial **endocarditis** (clutching chest with hearts)
>   - **Mortar & pestle** → IV drug use
>   - **3 pyramids** → **Tricuspid** valve endocarditis
>   - **Fish bones** → **Osteomyelitis** (#1 in adults)
> - **Red bald man with super-cape** → **Scalded skin syndrome** (red, peeling) + **Toxic Shock Syndrome** (superantigen cape, tampon/packing)
> - **Woman on running camel holding mouth (meats & mayo jar)** → Rapid-onset **food poisoning** (preformed heat-stable toxin, 2–6 hr)
> - **Pharaoh showing "mercy" + Anubis rebuilding pyramids** → **MRSA** via altered PBPs (`mecA`)
> - **Purple caravan ("van")** → **Vancomycin** for MRSA
> - **Pharaoh holding large pencil (Naf)** → **Nafcillin** for MSSA

---

## Quick Self-Test

> [!question]- 1. A 24-year-old woman presents with fever, hypotension, diffuse sunburn-like rash, elevated transaminases, and a retained tampon. What is the mechanism of the responsible toxin?
> **TSST-1** acts as a **superantigen**, cross-linking **MHC II** on antigen-presenting cells to the **TCR** outside the normal antigen-binding cleft, causing polyclonal T-cell activation and a massive cytokine storm (IL-1, IL-2, IFN-γ, TNF-α).

> [!question]- 2. Why is methicillin (and nafcillin) ineffective against MRSA?
> MRSA acquires the **`mecA` gene**, which encodes an **altered penicillin-binding protein (PBP2a)** with low affinity for β-lactams (except 5th-gen cephalosporins like ceftaroline).

> [!question]- 3. Why can't you use daptomycin to treat MRSA pneumonia?
> **Pulmonary surfactant** binds and inactivates daptomycin. Use **vancomycin** or **linezolid** instead.

---

## Sources
- *First Aid for the USMLE Step 1 2025* — Microbiology (pp. 133, 176), Cardiovascular Pathology (p. 318), Dermatology (p. 487) *(text & clinical/lab images)*
- *Sketchy Microbiology* — Bacteria 1.1: *Staphylococcus aureus — The Golden Staff of Moses* *(p. 1 & scene illustration)*
