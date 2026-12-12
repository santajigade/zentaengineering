---
title: "CSTR vs PFR Simulator: Conversion and Reactor Volume"
seoTitle: "CSTR vs PFR Simulator Online: Compare Conversion Free"
description: "Free CSTR vs PFR simulator. Change the rate constant, residence time and reaction order and compare conversion and the reactor volume each type needs."
focusKeyword: "cstr vs pfr simulator"
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: chemical-engineering
sim: reactor
level: Intermediate
changes: ["Rate constant k", "Residence time τ", "Reaction order", "Target conversion"]
article: /chemical-engineering/cstr-vs-pfr/
featured: false
tags: [cstr, pfr, reactor-design, conversion]
intro:
  - "Continuous reactors come in two ideal types. A CSTR is a stirred tank where everything is perfectly mixed. A PFR is a long tube where the fluid moves as a plug without back mixing."
  - "For the same volume the two reach different conversions, and for the same target conversion they need very different sizes. That choice affects cost, mixing and temperature control in real plants."
  - "The simulator below compares both for a liquid reaction. Change the rate constant, residence time and reaction order and see the conversion and the reactor volume each needs."
faq:
  - q: "Why does a PFR give higher conversion than a CSTR of the same size?"
    a: "A CSTR is perfectly mixed, so the whole tank runs at the low outlet concentration and reacts slowly. In a PFR the reactant is concentrated at the inlet and reacts fast there. For any positive order reaction, the PFR wins."
  - q: "When is a CSTR still the better choice?"
    a: "When the reaction needs good mixing or tight temperature control, when it is liquid phase and slow, or when a large tank is cheaper than a long tube. Several CSTRs in series also come close to PFR performance."
  - q: "What is residence time?"
    a: "τ = V ÷ v0, the reactor volume divided by the feed flow. With the 1 m³/min feed used here, τ in minutes equals the reactor volume in m³."
  - q: "What does the startup animation show?"
    a: "The CSTR outlet approaches steady state gradually as the tank contents turn over. The PFR outlet shows nothing until the first fluid has spent one full residence time in the tube."
references:
  - text: "H. S. Fogler, Elements of Chemical Reaction Engineering, 6th ed., Pearson"
  - text: "O. Levenspiel, Chemical Reaction Engineering, 3rd ed., Wiley"
---

## What is a CSTR vs PFR simulator?

A **CSTR vs PFR simulator** compares the two ideal flow reactors side by side. Set the reaction rate and residence time and see the conversion each one reaches, plus the reactor volume each needs to hit your target conversion.

## How it works

Both reactors take 1 m³/min of feed with 1 kmol/m³ of reactant A, at constant temperature.

- **CSTR:** the tank is perfectly mixed, so the outlet equals the tank contents.
- **PFR:** fluid moves through the tube as a plug with no back mixing, so it behaves like a batch reactor moving along the tube.

Press ▶ to watch both reactors start up. The tube colour changes from feed blue to product orange along its length.

## Try this

1. Keep the default. At τ = 10 min the CSTR reaches 66.7 % and the PFR 86.5 %.
2. Read the volume needed for 90 %: 45 m³ for the CSTR against 11.5 m³ for the PFR.
3. Press **Second order**. The gap between the reactors grows.
4. Press **Low conversion**. At low conversion the two curves nearly meet, so the cheaper CSTR may be fine.
5. Drag the white marker on the graph to change τ.

## Formulas used

| Quantity | First order | Second order (Da = k·τ·CA0) |
| --- | --- | --- |
| CSTR conversion | X = kτ ÷ (1 + kτ) | X = ((2Da + 1) − √(4Da + 1)) ÷ (2Da) |
| PFR conversion | X = 1 − e^(−kτ) | X = Da ÷ (1 + Da) |
| CSTR τ for target X | τ = X ÷ (k·(1 − X)) | τ = X ÷ (k·CA0·(1 − X)²) |
| PFR τ for target X | τ = −ln(1 − X) ÷ k | τ = X ÷ (k·CA0·(1 − X)) |
| Volume | V = τ·v0 | V = τ·v0 |

## Worked example (the default settings)

First order, k = 0.2 /min, τ = 10 min, so kτ = 2.

X_CSTR = 2 ÷ 3 = 66.7 %. X_PFR = 1 − e^(−2) = 86.5 %.

For 90 % conversion: τ_CSTR = 0.9 ÷ (0.2 × 0.1) = 45 min, so 45 m³. τ_PFR = ln(10) ÷ 0.2 = 11.5 min, so 11.5 m³. The CSTR needs 3.9 times the volume.

| Case | X CSTR | X PFR |
| --- | --- | --- |
| Default (k 0.2, τ 10, first order) | 66.7 % | 86.5 % |
| Second order (Da = 2) | 50.0 % | 66.7 % |
| Slow reaction (k 0.05) | 33.3 % | 39.3 % |
| Low conversion (τ 2) | 28.6 % | 33.0 % |

For 95 %, the PFR needs 15.0 m³ while the CSTR needs 95 m³.

## Practical tips

- The higher the target conversion, the bigger the CSTR penalty. Above 90 %, prefer a PFR or CSTRs in series.
- Real tubes have some back mixing, so real PFRs fall a little short of the ideal curve.
- Exothermic reactions can run away in a PFR hot spot. A CSTR spreads the heat over the whole tank.
