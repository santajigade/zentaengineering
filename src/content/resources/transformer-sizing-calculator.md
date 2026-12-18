---
title: "Transformer Sizing Calculator from a Load List (Free Excel)"
description: "Free transformer sizing calculator in Excel: kVA from a load list with ku and ks, growth margin, standard rating, rated currents and LV fault current."
pubDate: 2026-12-18
reviewedDate: 2026-12-18
focusKeyword: "transformer sizing calculator"
discipline: electrical-engineering
subcategory: transformers
type: free-tools
math: true
tags: [transformer, kva-sizing, short-circuit-current, maximum-demand, excel-calculator, free-tool]
file: { href: /downloads/transformer-sizing-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 13 }
faq:
  - q: "Why does the sheet use 410 V and not 400 V on the LV side?"
    a: "The guide's table of standard ratings gives the LV rated currents at 410 V, the no-load voltage U20 of a transformer for a 400 V network, and In is worked out from U20. Type the U20 from your own nameplate if it differs, for example 420 V."
  - q: "Can I use the transformer sizing calculator for a single large motor?"
    a: "It will give you a rating from the running kVA, but it does not check the voltage dip while the motor starts. Check the starting case separately with the motor and transformer data before you fix the rating."
  - q: "What if the required kVA is above 3150?"
    a: "The first check shows FAIL, because the standard ratings in the sheet stop at 3150 kVA. Split the load over two or more transformers and size each one from its own load list."
references:
  - text: "Schneider Electric, Electrical Installation Guide, Power loading of an installation (factors ku and ks)"
    url: "https://www.electrical-installation.org/enwiki/Power_loading_of_an_installation"
  - text: "Schneider Electric, Electrical Installation Guide, Estimation of actual maximum kVA demand (ks for distribution boards, Fig. A13)"
    url: "https://www.electrical-installation.org/enwiki/Estimation_of_actual_maximum_kVA_demand"
  - text: "Schneider Electric, Electrical Installation Guide, Choice of transformer rating (standard ratings, Fig. A16)"
    url: "https://www.electrical-installation.org/enwiki/Choice_of_transformer_rating"
  - text: "Schneider Electric, Electrical Installation Guide, Short-circuit current at the secondary terminals of a MV/LV distribution transformer (usc, Fig. G33)"
    url: "https://www.electrical-installation.org/enwiki/Short-circuit_current_at_the_secondary_terminals_of_a_MV/LV_distribution_transformer"
---

This free transformer sizing calculator is an Excel workbook that starts where a real design starts: with a list of loads. You type in each group of motors, heaters or lights. The sheet turns them into a maximum demand in kVA, adds a margin for growth and picks the next standard rating. Then it works out the current on each side and the short-circuit current your LV main breaker has to clear.

It's for electrical students who need to show the working behind "we chose 400 kVA", and for site engineers checking a consultant's load schedule. There are no macros and no sign up. Click any black number and you'll see its formula.

![Calculator sheet of the transformer sizing workbook with blue input cells, a load list of five groups, the demand kVA column and the selected 400 kVA rating](/images/resources/transformer-sizing-calculator.webp)

## Why adding up nameplates gives the wrong answer

Add the nameplate kW of every machine in a workshop and you get a figure no transformer will ever see. Motors rarely run at full output, and they don't all run at the same moment. The Electrical Installation Guide handles this with two factors:

- **ku, the factor of maximum utilization**, scales each load to the power it actually draws in normal service. The guide gives 0.75 for motors as an industrial average, and 1 for incandescent lighting. For other loads ku is your own estimate.
- **ks, the factor of simultaneity**, scales a whole group for the fact that not every load peaks together. Its value falls as the number of circuits rises. For mainly lighting loads the guide says it is prudent to take ks close to 1.

The sheet applies ku row by row and ks to the total. The growth margin comes last, and you choose it.

The workbook has four sheets:

| Sheet | What is on it |
| --- | --- |
| Start Here | the purpose, the colour key, the steps and the limits |
| Calculator | 7 supply inputs, a 12 row load list, results, the LV short-circuit current and 4 checks |
| Ratings | standard ratings from 100 to 3150 kVA with usc for oil immersed and cast resin units |
| References | the sources behind every formula and table |

Inputs carry data validation, and the transformer type is a drop down list. Every sheet prints on A4.

## A machine shop at 11 kV: the example in the file

The download opens with this example typed in, so your copy shows the same numbers.

**Given:** a machine shop fed from an 11 kV supply through an oil immersed transformer with U20 = 410 V. The loads are:

| Load group | Quantity | Rated kW | Power factor | Efficiency | ku | Demand kVA |
| --- | --- | --- | --- | --- | --- | --- |
| Machine tool motors | 10 | 15 | 0.85 | 0.91 | 0.75 | 145.44 |
| Air compressors | 2 | 55 | 0.87 | 0.94 | 0.75 | 100.88 |
| Cooling water pumps | 4 | 11 | 0.85 | 0.90 | 0.75 | 43.14 |
| Lighting | 1 | 40 | 0.95 | 1.00 | 1.00 | 42.11 |
| Process heaters | 2 | 30 | 1.00 | 1.00 | 1.00 | 60.00 |

The LV main breaker is rated Icu = 25 kA.

**Find:** the transformer rating, the rated currents and the LV short-circuit current.

**Assumptions:** five load groups on one board, so ks = 0.8 from the table. ku = 0.75 for the motor rows, as the guide suggests, and ku = 1 for the lighting and the heaters, our own assumption for this example. A 20% growth margin, the designer's choice. MV network impedance negligible for the fault level.

**Solution:**

1. One machine tool motor draws 15 / (0.91 × 0.85) = 19.39 kVA. Ten of them at ku = 0.75 give 145.44 kVA. The other rows work the same way.
2. Sum of demand kVA: 145.44 + 100.88 + 43.14 + 42.11 + 60.00 = 391.57 kVA.
3. Maximum demand: 391.57 × 0.8 = 313.25 kVA.
4. With the margin: 313.25 × 1.2 = 375.90 kVA. The next standard rating is **400 kVA**, loaded to 313.25 / 400 = 78.3% today.
5. Secondary rated current: 400 × 1000 / (410 × √3) = 563.3 A. Primary: 400 × 1000 / (11 000 × √3) = 21.0 A.
6. usc for a 400 kVA oil immersed unit is 4%, so Isc = 563.3 × 100 / 4 = 14 082 A, or 14.08 kA.

**Answer:** a 400 kVA transformer, 21.0 A primary and 563.3 A secondary, and 14.08 kA at the LV terminals. All four checks pass, because the 25 kA breaker is above 14.08 kA.

Two quick cross checks from the guide. Its shortcut for 400 V networks, In = kVA × 1.4, gives 560 A, close to the 563.3 A above. And its own example, a 400 kVA unit at 420 V no load with usc = 4%, gives In = 550 A and Isc = 13.7 kA. Type 420 V into U20 and the sheet shows 549.9 A and 13.75 kA.

**Limitations:** the ku, ks and margin values decide the answer more than any formula does. Change ks from 0.8 to 0.9 and the required rating rises to 422.9 kVA, which tips the choice to 500 kVA.

## Filling in your own load list

1. Write down the supply. Type the primary line voltage and the secondary no-load voltage U20 from the nameplate or the enquiry.
2. Group identical loads. One row for ten identical motors is easier to check than ten rows. Leave unused rows at quantity 0.
3. Type rated output kW, power factor and efficiency from each data sheet. For a resistive load, power factor and efficiency are both 1.
4. Set ku for each row. The guide gives 0.75 for motors and 1 for incandescent lighting; for anything else use your own measurements or judgement.
5. Count the groups (the sheet shows it under the ks table) and type the matching ks.
6. Type your growth margin, the transformer type and the breaker breaking capacity. If you have the nameplate usc, type it, otherwise leave 0 and the Ratings sheet value is used.
7. Read the checks first. Then read the rating and the currents.

## The formulas inside the transformer sizing calculator

Input kVA of one load and the demand of a row:

$$
S_{in} = \frac{P}{\eta \cos\varphi}, \qquad S_{row} = n \, S_{in} \, k_u
$$

Maximum demand and the required rating:

$$
S_{max} = k_s \sum S_{row}, \qquad S_{req} = S_{max}\,(1 + m)
$$

Rated currents on each side, and the short-circuit current at the LV terminals:

$$
I_1 = \frac{S_n \times 10^3}{U_1\sqrt{3}}, \qquad I_n = \frac{S_n \times 10^3}{U_{20}\sqrt{3}}, \qquad I_{sc} = \frac{I_n \times 100}{u_{sc}}
$$

Sn is in kVA and the voltages in volts. The short-circuit formula takes the impedance of the MV network as negligible.

The ks values on the Calculator sheet come from the guide's table for distribution boards (Fig. A13, which refers to IEC 61439-2):

| Circuits on the board | ks |
| --- | --- |
| 2 and 3 | 0.9 |
| 4 and 5 | 0.8 |
| 6 to 9 | 0.7 |
| 10 or more | 0.6 |

The standard ratings come from the guide's Fig. A16: 100, 160, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500 and 3150 kVA. The short-circuit voltages come from Fig. G33, for MV windings up to 20 kV:

| Rating (kVA) | usc oil immersed | usc cast resin |
| --- | --- | --- |
| 50 to 750 | 4% | 6% |
| 800 to 3200 | 6% | 6% |

## What each check is telling you

| Check | Passes when | What to do on FAIL |
| --- | --- | --- |
| Rating found | required kVA is 3150 or less | split the load over two transformers |
| Loading | maximum demand is not above Sn | pick a larger rating or lower the margin only if you are sure |
| Breaker | Icu of the LV main breaker is at least Isc | choose a breaker with a higher breaking capacity |
| ks | ks is above 0 and not above 1 | correct ks |

Notice how the breaker check links the two halves of the job. A bigger transformer gives more headroom for growth, but it also raises Isc, and a cast resin unit with 6% usc gives a lower Isc than an oil unit of the same size with 4%. For the background on breaking capacity, see [MCB vs MCCB vs ACB](/electrical-engineering/mcb-vs-mccb-vs-acb/).

## Where the workbook stops

- Only three-phase, two winding distribution transformers up to 3150 kVA.
- Isc takes the MV network impedance as negligible and leaves out the cables, so it is the highest current the transformer alone can deliver at its terminals.
- No voltage drop, no motor starting dip, no harmonic derating and no ambient temperature correction.
- The ku values for anything other than motors and incandescent lighting, the ks you choose and the growth margin are yours. The guide lists anticipated extensions as something to allow for but gives no percentage.

For the feeders below the transformer, the [cable sizing and voltage drop calculator](/resources/free-tools/cable-sizing-voltage-drop-calculator/) does the next step.

For the theory behind the machine itself, read [transformer losses and efficiency](/electrical-engineering/transformer-losses-and-efficiency/) and the [transformer working principle](/electrical-engineering/transformer-working-principle/). The [power factor](/electrical-engineering/power-factor/) article explains why the same kW needs more kVA when cos φ is low.
