---
title: "Orifice Flow Calculator to ISO 5167-2 (Free Excel)"
description: "Free orifice flow calculator in Excel: ISO 5167-2 discharge coefficient, Reynolds number iteration, gas expansibility, pressure loss and limit checks."
pubDate: 2026-12-15
reviewedDate: 2026-12-15
focusKeyword: "orifice flow calculator"
discipline: instrumentation-control
subcategory: process-measurement-principles
type: free-tools
math: true
tags: [orifice-plate, dp-flow, iso-5167, discharge-coefficient, excel-calculator, free-tool]
file: { href: /downloads/orifice-flow-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 12 }
faq:
  - q: "Can the orifice flow calculator size a new orifice bore?"
    a: "Not directly. It works in the direction a meter is read: bore and differential pressure in, flow out. To size a bore, type a trial d, read the flow at your full scale differential pressure, and adjust d until the flow matches your design maximum. Keep beta between 0.10 and 0.75 while you do it."
  - q: "Which density do I type in for a gas?"
    a: "The density at the upstream tap, at the flowing pressure and temperature. The expansibility factor already allows for the gas expanding through the bore, so do not average the upstream and downstream densities yourself."
  - q: "Why does the sheet need six steps to get one answer?"
    a: "C depends on the Reynolds number and the Reynolds number depends on the flow you are solving for. The sheet starts from C = 0.6 and feeds each new C back in. On normal inputs C stops changing by the third step. The other steps are there so that unusual inputs settle too."
references:
  - text: "ISO 5167-2:2003, Measurement of fluid flow by means of pressure differential devices inserted in circular cross-section conduits running full, Part 2: Orifice plates"
  - text: "ISO 5167-1:2003, Part 1: General principles and requirements"
  - text: "ASME MFC-3M-2004, Measurement of Fluid Flow in Pipes Using Orifice, Nozzle, and Venturi"
  - text: "M. J. Reader-Harris, Orifice Plates and Venturi Tubes, Springer, 2015"
  - text: "C. Bell, fluids: open source fluid dynamics library for Python, module flow_meter, version 1.3.1 (implementation and test values of the ISO 5167-2 equations)"
    url: "https://fluids.readthedocs.io/_modules/fluids/flow_meter.html"
---

This free orifice flow calculator is an Excel workbook that turns a differential pressure reading into a flow rate for a square edged orifice plate. You give it the pipe bore, the orifice bore, the tap type, the measured differential pressure and the fluid properties. It gives you mass flow, volume flow, the discharge coefficient C, the pipe Reynolds number and the pressure you lose for good across the plate.

Most quick calculations stop at "take C as 0.6". This one works C out from the Reader-Harris/Gallagher equation in ISO 5167-2, and that is the same equation ASME MFC-3M uses.

It's built for instrumentation students checking a DP flow problem, and for plant engineers who want to look at an orifice data sheet with fresh eyes. It has no macros and no sign up. Every formula sits in a cell you can click on.

![Calculator sheet of the orifice flow workbook showing blue input cells, geometry terms, a six step iteration of C and Reynolds number, results and green PASS checks](/images/resources/orifice-flow-calculator.webp)

## C and the flow chase each other

Here's the problem the sheet solves. The flow equation needs C. C depends on the pipe Reynolds number. The Reynolds number depends on the flow, and the flow is the thing you're trying to find.

The workbook gets round this the way you would by hand. It guesses C = 0.6, works out a flow, takes the Reynolds number from that flow and computes a new C. Then it repeats. Six rows of the iteration table show every pass, so nothing is hidden behind a macro.

The workbook has three sheets:

- **Start Here** explains the tool, the colour key and the limits.
- **Calculator** holds the 9 inputs, the geometry terms, the iteration table, the results and 7 checks.
- **References** lists the standards behind every formula.

Every number input has data validation. Tap type and fluid type are drop down lists, so a typo can't quietly switch the equation. All sheets print on A4.

## Water through a 50 mm bore: the example in the file

The download opens with these values typed in, so your copy shows the same numbers.

**Given:** a 100 mm bore pipe with a 50 mm concentric square edged orifice and flange taps. The transmitter reads 25 kPa. The liquid has ρ = 998 kg/m³ and μ = 1.0 mPa s. These are example property values, so use your own fluid data.

**Find:** the discharge coefficient, the mass and volume flow and the permanent pressure loss.

**Assumptions:** steady, single phase flow in a full pipe with the straight lengths ISO 5167-2 asks for. A liquid, so ε = 1.

**Solution:**

1. β = 50 / 100 = 0.5, so β⁴ = 0.0625.
2. Velocity of approach factor: E = 1 / √(1 − 0.0625) = 1.0328.
3. Bore area: a = π × 0.05² / 4 = 0.0019635 m².
4. √(2 Δp ρ) = √(2 × 25 000 × 998) = 7064.0.
5. Flange taps put L1 = L2′ = 25.4 / 100 = 0.254, so M2′ = 2 × 0.254 / (1 − 0.5) = 1.016.
6. First pass with C = 0.6: qm = 0.6 × 1.0328 × 0.0019635 × 7064.0 = 8.595 kg/s. Then Re_D = 4 × 8.595 / (π × 0.1 × 0.001) = 109 435, and the equation gives C = 0.6060.
7. Second pass with C = 0.6060: qm = 8.681 kg/s and Re_D = 110 529, giving C = 0.605979. From the third pass on, C doesn't change in the sixth decimal place.
8. Final flow: qm = 8.681 kg/s, or 31 250 kg/h. Divided by density, that is 31.31 m³/h. Pipe velocity is 1.11 m/s.
9. Permanent pressure loss with C = 0.6060 and β = 0.5: 18.31 kPa, which is 73.2% of the 25 kPa reading.

**Answer:** C = 0.6060, qm = 8.681 kg/s (31.31 m³/h), Re_D = 110 525 and a permanent loss of 18.3 kPa. All six limit checks pass. The gas check shows N/A.

**Limitations:** the result is only as good as the bore measurement, the density and the installation. The sheet can't see a worn plate edge, a bent plate or a short straight run.

### What a calculated C changes

The [Bernoulli equation in flow measurement](/instrumentation-control/bernoulli-equation-flow-measurement/) article works out a 60 mm bore in the same pipe with the same 25 kPa, and there it simply assumes C = 0.61. Type d = 60 into this workbook and it finds C = 0.6093 with flange taps. The flow comes out at 47.05 m³/h against 47.1 m³/h with the assumed value, about 0.1% apart.

So 0.61 is a good guess at β = 0.6. The calculated C still matters, for three reasons. C moves with β and with the Reynolds number. It shifts again at low flow. And the tap type changes it too. For the same 60 mm plate, corner taps give 0.6088 and D and D/2 taps give 0.6102.

The permanent loss also deserves a look. ISO 5167-2 gives an exact expression and a short approximation, (1 − β^1.9) Δp. At β = 0.5 the approximation gives 18.30 kPa against 18.31 kPa from the full expression. Three quarters of the reading is lost for good, and a pump has to make up that pressure for as long as the meter is in the line.

## Using the sheet on your own meter

1. Take the orifice data sheet. Note the pipe bore D, the orifice bore d (both at flowing temperature if you can) and the tap type.
2. Type D and d in mm. Pick Flange, Corner, or D and D/2 from the list.
3. Type the differential pressure in kPa. For a transmitter, that is the reading at the flow you want to check, not its span.
4. Type the density at the upstream tap and the dynamic viscosity in mPa s (the same number as cP).
5. For steam or gas, set Fluid type to Gas and fill in the absolute upstream pressure and the isentropic exponent κ.
6. Check the seven results under "Checks" first. Read the flow only once every line shows PASS or N/A.
7. If the meter is a DP transmitter with square root extraction, compare the result with the flow your control system shows at the same DP. A large gap usually means the range or the flow constant in the DCS doesn't match the plate.

## The ISO 5167-2 equations inside the orifice flow calculator

Mass flow, from ISO 5167-1 and ISO 5167-2:

$$
q_m = \frac{C}{\sqrt{1-\beta^4}}\,\varepsilon\,\frac{\pi}{4}d^2\sqrt{2\,\Delta p\,\rho_1}
$$

Discharge coefficient, the Reader-Harris/Gallagher equation:

$$
\begin{aligned}
C ={}& 0.5961 + 0.0261\beta^2 - 0.216\beta^8 + 0.000521\left(\frac{10^6\beta}{Re_D}\right)^{0.7} \\
&+ (0.0188 + 0.0063A)\,\beta^{3.5}\left(\frac{10^6}{Re_D}\right)^{0.3} \\
&+ \left(0.043 + 0.080e^{-10L_1} - 0.123e^{-7L_1}\right)(1 - 0.11A)\frac{\beta^4}{1-\beta^4} \\
&- 0.031\left(M_2' - 0.8M_2'^{\,1.1}\right)\beta^{1.3}
\end{aligned}
$$

with A = (19 000 β / Re_D)^0.8 and M2′ = 2 L2′ / (1 − β). For pipes smaller than 71.12 mm the standard adds 0.011 (0.75 − β)(2.8 − D/25.4), with D in mm.

Expansibility factor for gas and steam (ε = 1 for liquids):

$$
\varepsilon = 1 - \left(0.351 + 0.256\beta^4 + 0.93\beta^8\right)\left[1 - \left(\frac{p_2}{p_1}\right)^{1/\kappa}\right]
$$

Permanent pressure loss:

$$
\Delta\varpi = \frac{\sqrt{1-\beta^4(1-C^2)} - C\beta^2}{\sqrt{1-\beta^4(1-C^2)} + C\beta^2}\,\Delta p
$$

| Tap type | L1 | L2′ |
| --- | --- | --- |
| Corner | 0 | 0 |
| Flange | 25.4 / D (D in mm) | 25.4 / D |
| D and D/2 | 1 | 0.47 |

Before publishing, we checked the C formula against a test value published with the open source fluids library. For D = 73.91 mm, d = 22.2 mm, flange taps, ρ = 1.165 kg/m³, μ = 1.85 × 10⁻⁵ Pa s and 0.12 kg/s, both give C = 0.59903.

## Reading the seven checks

| Check | Limit in the sheet | What a FAIL means |
| --- | --- | --- |
| Iteration converged | C changes by less than 0.000001 | the inputs give a flow that doesn't settle |
| Diameter ratio | 0.10 ≤ β ≤ 0.75 | the equation is outside its tested range |
| Orifice bore | d ≥ 12.5 mm | the plate is too small for the standard |
| Pipe bore | 50 to 1000 mm | the pipe is outside the standard |
| Reynolds number | flange: Re_D ≥ 5000 and ≥ 170 β² D; corner and D and D/2: ≥ 5000, or ≥ 16 000 β² when β > 0.56 | the flow is too slow for the equation |
| Differential pressure | below 250 kPa | above the range the standard covers |
| Gas pressure ratio | p2/p1 ≥ 0.80 (gas only) | the expansibility equation is used outside the range it was fitted on |

A FAIL doesn't stop the sheet from giving a number. It tells you the number has no standard behind it. At low flow the Reynolds number check usually fails first. The [turndown ratio](/instrumentation-control/what-is-turndown-ratio/) article explains why DP meters struggle at the bottom of their range. For the meaning of Re_D itself, see the [Reynolds number](/mechanical-engineering/reynolds-number/) article.

## What the calculator leaves to you

- Only concentric square edged plates. Eccentric, segmental and quarter circle plates use other equations.
- Single phase, steady flow in a full round pipe. Wet gas and pulsating flow are not covered.
- Straight lengths, plate flatness, edge sharpness and pipe roughness all have their own limits in ISO 5167-2. The sheet assumes your installation meets them.
- The sheet gives no uncertainty figure. Custody transfer meters need a full uncertainty budget to the standard.
- Density, viscosity and κ come from you. A wrong density moves the flow by about half its own error, because flow goes with the square root of density.

For a single quick result in the browser, the [orifice flow calculator on ZentaCalculator](https://zentacalculator.com/engineering/orifice-flow/) does a one line calculation. The general [Bernoulli equation](/mechanical-engineering/bernoulli-equation/) article shows where the square root in the flow equation comes from.
