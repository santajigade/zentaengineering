---
title: "Beam Bending Simulator: Shear Force, Bending Moment and Deflection"
seoTitle: "Beam Bending Simulator Online: SFD, BMD and Deflection Free"
description: "Free beam bending simulator for a simply supported steel beam. Move a point load, add a UDL, pick an ISMB section, see reactions, SFD, BMD and deflection."
focusKeyword: "beam bending simulator"
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: civil-engineering
sim: beam
level: Beginner
changes: ["Point load", "Load position", "UDL", "ISMB section"]
article: /civil-engineering/shear-force-and-bending-moment/
featured: false
tags: [beam, bending-moment, shear-force, deflection]
intro:
  - "When a beam carries load it bends. The supports push back with reactions, and inside the beam the load is carried as shear force and bending moment, which change along the span."
  - "Engineers draw these as shear force and bending moment diagrams to find the most stressed section. They also check deflection, because a beam can be strong enough and still sag too much for floors, finishes and machines."
  - "Use the simulator below to move a point load along a simply supported steel beam, add a uniform load and pick an ISMB section. Reactions, diagrams and deflection update at once."
faq:
  - q: "Where is the bending moment largest?"
    a: "Under a single point load the moment peaks right under the load. For a uniform load it peaks at midspan. Shear force changes sign at the point of maximum moment, which you can see by comparing the two diagrams."
  - q: "Why does a deeper section deflect so much less?"
    a: "Deflection is inversely proportional to the moment of inertia I, and I grows roughly with the cube of depth. Going from ISMB 200 to ISMB 250 raises I from 2235 to 5132 cm⁴ and cuts deflection by more than half."
  - q: "What is the L/250 limit?"
    a: "It is a common serviceability limit for beams: deflection should not exceed span divided by 250. For a 6 m span that is 24 mm. Codes such as IS 800 give the exact limit for each type of member and load."
  - q: "Does this check bending stress?"
    a: "No. The simulator checks deflection only. A real design also checks bending and shear strength, lateral torsional buckling and web bearing under the load."
references:
  - text: "R. C. Hibbeler, Mechanics of Materials, 10th ed., Pearson"
  - text: "IS 800:2007 General Construction in Steel: Code of Practice, Bureau of Indian Standards"
  - text: "IS 808:2021 Hot Rolled Steel Beam, Column, Channel and Angle Sections: Dimensions and Properties"
---

## What is a beam bending simulator?

A **beam bending simulator** shows how a beam carries load. Place a point load or a uniform load on a simply supported 6 m steel beam, pick a section, and see the support reactions, the shear force diagram (SFD), the bending moment diagram (BMD) and the deflected shape update at once.

## How it works

The reactions come from statics: moments about one support give the other reaction. The shear force and bending moment follow along the span. The deflection is found by integrating M ÷ EI twice, with zero deflection at both supports.

Press ▶ to roll the point load from one end to the other and watch the diagrams and deflection change.

## Try this

1. Press **Mid-span load**. The BMD is a triangle with its peak of 30 kN·m under the load.
2. Press **Load at L/4**. The near support now takes 15 kN and the peak moment drops to 22.5 kN·m.
3. Press **UDL only**. The BMD becomes a parabola and the SFD a sloping line.
4. Press **Overloaded**. ISMB 150 deflects 93 mm, almost four times the limit.
5. Drag the red arrow along the beam and see where deflection is worst.

## Formulas used

| Quantity | Formula |
| --- | --- |
| Reactions (point load P at a) | RA = P·(L − a) ÷ L, RB = P·a ÷ L |
| Reactions (UDL w) | RA = RB = w·L ÷ 2 |
| Max moment (P at midspan) | M = P·L ÷ 4 |
| Max moment (UDL) | M = w·L² ÷ 8 |
| Deflection (P at midspan) | δ = P·L³ ÷ (48·E·I) |
| Deflection (UDL) | δ = 5·w·L⁴ ÷ (384·E·I) |
| Serviceability limit | δ ≤ L ÷ 250 = 24 mm |

## Worked example (the default settings)

P = 20 kN at midspan of a 6 m ISMB 200 beam, I = 2235.4 cm⁴, E = 200 GPa.

RA = RB = 10 kN. M = 20 × 6 ÷ 4 = 30 kN·m. δ = 20 000 × 6³ ÷ (48 × 200×10⁹ × 2235.4×10⁻⁸) = 20.1 mm, inside the 24 mm limit.

For a 30 kN load at midspan:

| Section | I (cm⁴) | Deflection | L/250 check |
| --- | --- | --- | --- |
| ISMB 150 | 726.4 | 92.9 mm | Fails |
| ISMB 200 | 2235.4 | 30.2 mm | Fails |
| ISMB 250 | 5131.6 | 13.2 mm | Passes |
| ISMB 300 | 8603.6 | 7.8 mm | Passes |

ISMB 250 is the lightest section that passes. A 6 kN/m UDL on ISMB 200 gives 27 kN·m and 22.7 mm.

## Practical tips

- Deflection often governs long, lightly loaded beams. Strength often governs short, heavily loaded ones.
- Doubling the span with the same load raises deflection eight times.
- Add self weight as a UDL. ISMB 250 weighs about 0.37 kN/m.
- For other support types see [types of beams](/civil-engineering/types-of-beams/).
