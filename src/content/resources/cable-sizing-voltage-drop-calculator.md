---
title: "Cable Sizing Calculator with Voltage Drop (Free Excel)"
description: "Free cable sizing calculator in Excel: IEC current ratings with derating, voltage drop and short circuit checks for one circuit. No email needed."
pubDate: 2026-12-03
reviewedDate: 2026-12-03
focusKeyword: "cable sizing calculator"
discipline: electrical-engineering
subcategory: wiring-installation
type: free-tools
math: true
tags: [cable-sizing, voltage-drop, derating, excel-calculator, free-tool]
file: { href: /downloads/cable-sizing-voltage-drop-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 16 }
faq:
  - q: "Does the cable sizing calculator need macros or an internet connection?"
    a: "No. It is a plain .xlsx file with ordinary formulas, so it works in Excel, LibreOffice Calc or Google Sheets with no macros and no connection."
  - q: "Can I use it for single-phase circuits or aluminium cables?"
    a: "Not as it stands. The current ratings are the copper, three loaded conductor values from IEC 60364-5-52, and the voltage drop formula is set up for three-phase circuits. For other cases use the full tables in the standard or the manufacturer's data."
  - q: "Why does the sheet use resistance at the conductor's maximum temperature?"
    a: "A fully loaded PVC cable runs at up to 70 °C and an XLPE cable at up to 90 °C, and copper resistance rises with temperature. Using the resistance at that temperature gives a voltage drop on the safe side."
references:
  - text: "IEC 60364-5-52:2009, Low-voltage electrical installations, Part 5-52: Selection and erection of electrical equipment, Wiring systems (Tables B.52.4, B.52.5, B.52.14, B.52.17 and Annex G)"
  - text: "IEC 60364-4-43:2008, Low-voltage electrical installations, Part 4-43: Protection for safety, Protection against overcurrent (Ib ≤ In ≤ Iz, adiabatic equation, k values)"
  - text: "IEC 60228:2004, Conductors of insulated cables (Table 2 Class 2 conductor resistance, Annex B temperature correction)"
  - text: "BS 7671:2018+A2:2022, Requirements for Electrical Installations, IET Wiring Regulations, Appendix 4"
---

This free cable sizing calculator is an Excel workbook for one three-phase copper circuit. It derates the IEC 60364-5-52 current rating for your installation and checks it against the protective device. It also checks voltage drop against your limit and short circuit withstand with the adiabatic equation.

You don't need macros, a sign-up or an email address. Every formula sits in a visible cell, so you can follow the arithmetic and check it by hand.

![Calculator sheet of the cable sizing and voltage drop workbook showing blue input cells, the results block and green PASS checks](/images/resources/cable-sizing-voltage-drop-calculator.webp)

## What the cable sizing calculator does

A low voltage cable has to pass four checks at once. It must carry the design current after derating, and it must be protected by a suitable fuse or breaker. Its voltage drop has to stay within your limit, and it must survive the fault current until the device trips.

The workbook runs all four for the size you pick. It also tries every size from 1.5 to 95 mm² and shows the smallest one that passes.

It has five sheets:

- **Start Here:** what the tool does, how to use it and the colour key.
- **Calculator:** inputs in blue cells, then the results with PASS or FAIL checks.
- **Cable Data:** current ratings from IEC 60364-5-52 Tables B.52.4 (PVC) and B.52.5 (XLPE), plus IEC 60228 conductor resistance, with a formula row for each size.
- **Correction Factors:** ambient temperature factors (Table B.52.14) and grouping factors (Table B.52.17, item 1).
- **References:** the sources behind the formulas and data.

Each input cell has data validation, so the sheet rejects a power factor of 1.5 or an ambient temperature that is not in the table. All sheets are set up to print on A4.

## Who it is for

Electrical engineering students can use it to check cable sizing homework and see how each factor changes the answer. It also gives site and design engineers a quick first check before they open the cable manufacturer's catalogue.

If the method is new to you, start with [cable sizing: current rating and voltage drop explained](/electrical-engineering/cable-sizing/). It walks through the same five steps, one at a time.

## Data included, and what was left out

The data is kept small on purpose. Every value comes from the standards in the table:

| Data | Source | Range in the workbook |
| --- | --- | --- |
| Current rating It, PVC (70 °C) | IEC 60364-5-52 Table B.52.4 | Copper, three loaded conductors, methods B1 and C, 1.5 to 95 mm² |
| Current rating It, XLPE (90 °C) | IEC 60364-5-52 Table B.52.5 | Copper, three loaded conductors, methods B1 and C, 1.5 to 95 mm² |
| Ambient factor Ca | IEC 60364-5-52 Table B.52.14 | Air, 10 to 60 °C in 5 °C steps, reference 30 °C |
| Grouping factor Cg | IEC 60364-5-52 Table B.52.17, item 1 | Bunched or enclosed, 1 to 9, 12, 16 and 20 circuits |
| Conductor resistance R20 | IEC 60228 Table 2 | Class 2 plain copper, maximum DC value at 20 °C |
| Adiabatic factor k | IEC 60364-4-43 | 115 for copper PVC, 143 for copper XLPE |

Method B1 covers insulated conductors in conduit on a wall. Method C covers a cable clipped direct to a wall. Aluminium, single-phase circuits, buried cables and the other installation methods are not included.

## Worked example

The download opens with these values typed in, so your copy shows the same results.

**Given:** a 22 kW three-phase motor on a 400 V supply, power factor 0.86 and efficiency 92% at full load. It is protected by a 50 A breaker. The cable is a copper multicore with PVC insulation, clipped direct (method C) and bunched with two other loaded circuits, so three circuits in total. Ambient air is 40 °C and the route is 90 m long. The prospective fault current is 6 kA, and the breaker clears it in 0.1 s.

**Find:** the smallest cable size that passes the current, voltage drop and short circuit checks.

**Assumptions:** a 5% voltage drop limit (IEC 60364-5-52 Annex G, other uses, public supply). There's no thermal insulation, so Ci = 1. Reactance is 0.08 mΩ/m, the Annex G value. Resistance is taken at 70 °C, the maximum for PVC.

**Solution:**

1. Design current: Ib = 22 000 / (√3 × 400 × 0.86 × 0.92) = 22 000 / 548.2 = 40.1 A. The 50 A breaker is at least Ib, so the device check passes.
2. Correction factors: Ca = 0.87 for PVC at 40 °C and Cg = 0.70 for three bunched circuits. Combined factor = 0.87 × 0.70 × 1 = 0.609.
3. Required tabulated rating: It ≥ 50 / 0.609 = 82.1 A.
4. From Table B.52.4, method C, 16 mm² is rated 76 A, which is too low. 25 mm² is rated 96 A, so Iz = 96 × 0.609 = 58.5 A, which is at least In = 50 A.
5. Resistance of 25 mm²: R20 = 0.727 Ω/km, so R70 = 0.727 × (234.5 + 70) / 254.5 = 0.870 Ω/km. sin φ = √(1 − 0.86²) = 0.510.
6. Voltage drop per phase: u = 40.1 × 90 × (0.870 × 0.86 + 0.08 × 0.510) / 1000 = 3612 × 0.789 / 1000 = 2.85 V. Line to line, that's √3 × 2.85 = 4.94 V.
7. Percentage: U0 = 400 / √3 = 230.9 V, so Δu = 2.85 / 230.9 = 1.23%. That's within 5%.
8. Short circuit: S min = √(6000² × 0.1) / 115 = 1897 / 115 = 16.5 mm². 25 mm² is larger, so the check passes.

**Answer:** 25 mm² copper PVC cable. Iz = 58.5 A (PASS against 50 A), voltage drop 1.23% (PASS against 5%), S min = 16.5 mm² (PASS).

**Limitations:** here the current rating sets the size, not voltage drop. The example does not check motor starting voltage drop or earth fault loop impedance, and both must be checked separately for a real motor circuit.

## How to use it step by step

1. Download the file and open the Calculator sheet. Change only the blue cells.
2. Enter the supply line voltage and the load power. For a motor, enter the rated output with its power factor and efficiency from the nameplate. For other loads, enter the input power and set efficiency to 100%.
3. Enter the rating In of the fuse or breaker. [MCB vs MCCB vs ACB](/electrical-engineering/mcb-vs-mccb-vs-acb/) compares the breaker types.
4. Pick PVC or XLPE, method B1 or C, the ambient air temperature and the number of grouped circuits. Enter any other correction factor, such as one for thermal insulation, or leave it at 1.00.
5. Enter the route length and your voltage drop limit.
6. Enter the prospective fault current and the clearing time from the device curve.
7. Choose a conductor size and read the checks. Then compare it with the two "smallest size" results at the bottom. Fix any FAIL before you go further.

If the cable capacity check fails, try a larger size or a better installation method, or spread the circuits so fewer are grouped. If the voltage drop check fails, a larger size or a shorter route helps. Improving the [power factor](/electrical-engineering/power-factor/) of the load also lowers the current.

## Formulas used in the cable sizing calculator

Design current for a three-phase load:

$$
I_b = \frac{P}{\sqrt{3}\, U \cos\varphi \; \eta}
$$

Derated capacity and the coordination rule from IEC 60364-4-43:

$$
I_z = I_t \, C_a \, C_g \, C_i, \qquad I_b \le I_n \le I_z
$$

Voltage drop per phase, in the form of IEC 60364-5-52 Annex G with b = 1 for three-phase:

$$
u = I_b \, L \left( R \cos\varphi + X \sin\varphi \right), \qquad \Delta u = 100 \, \frac{u}{U_0}
$$

Annex G uses a fixed resistivity for R. The workbook uses the IEC 60228 maximum resistance at 20 °C instead, corrected to the insulation's maximum operating temperature with the IEC 60228 Annex B factor for copper. That gives a slightly higher, safer voltage drop.

Short circuit withstand from the adiabatic equation:

$$
S \ge \frac{\sqrt{I^2 t}}{k}
$$

| Quantity | Formula | Symbols and units |
| --- | --- | --- |
| Design current | Ib = P / (√3 U cos φ η) | P in W, U line voltage in V, η as a fraction |
| Derated capacity | Iz = It × Ca × Cg × Ci | It tabulated rating in A, factors from the tables |
| Coordination | Ib ≤ In ≤ Iz | In protective device rating in A |
| Resistance at θ | R = R20 × (234.5 + θ) / 254.5 | R in Ω/km, θ = 70 °C (PVC) or 90 °C (XLPE) |
| Voltage drop per phase | u = Ib L (R cos φ + X sin φ) / 1000 | L in m, R in Ω/km, X = 0.08 mΩ/m, u in V |
| Voltage drop percent | Δu = 100 u / U0 | U0 = U / √3, phase to neutral |
| Minimum size for the fault | S = √(I² t) / k | I in A, t in s (up to 5 s), k = 115 or 143 |

## Limitations

- Copper only, three loaded conductors (three-phase), methods B1 and C, sizes 1.5 to 95 mm². Everything else needs the full tables in the standard or the manufacturer's data.
- Grouping uses the bunched row of Table B.52.17. That's on the safe side for a single layer on a wall or tray, where the standard allows higher factors.
- It does not check earth fault loop impedance or disconnection time, motor starting drop, harmonic currents in the neutral or the [protective earth conductor](/electrical-engineering/electrical-earthing/) size.
- Voltage drop is for this circuit only. Add the drop in the upstream circuits to get the total at the load. To choose the transformer that feeds the board, use the [transformer sizing calculator](/resources/free-tools/transformer-sizing-calculator/).
- Local wiring rules and project specifications may set other limits. Treat the result as a first check, not a design to your national rules.

For a motor feeder, read [how an induction motor works](/electrical-engineering/induction-motor-working-principle/) for the nameplate data the calculator needs.
