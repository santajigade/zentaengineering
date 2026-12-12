---
title: "Heat Exchanger LMTD Calculator with F Factor (Free Excel)"
description: "Free heat exchanger LMTD calculator in Excel: duty from both streams, counterflow and parallel flow LMTD, the 1-2 shell F factor and the area needed."
pubDate: 2026-12-12
reviewedDate: 2026-12-12
focusKeyword: "heat exchanger LMTD calculator"
discipline: chemical-engineering
subcategory: heat-exchangers
type: free-tools
math: true
tags: [heat-exchanger, lmtd, f-correction-factor, shell-and-tube, excel-calculator, free-tool]
file: { href: /downloads/heat-exchanger-lmtd-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 11 }
faq:
  - q: "Does the heat exchanger LMTD calculator need macros or an internet connection?"
    a: "No. It is a plain .xlsx file with ordinary formulas. It runs in Excel, LibreOffice Calc or Google Sheets with no macros and no connection."
  - q: "Can I use it for a condenser or an evaporator?"
    a: "Not as it stands. The duty cells use mass flow times specific heat times temperature change, and that does not hold for a stream that changes phase. You can still type in your own duty-matched temperatures to get a counterflow LMTD, but the energy balance check will not mean anything."
  - q: "Which value of U should I type in?"
    a: "At the start of a design, use a trial value from the tables in Sinnott or Perry's for your pair of fluids. Light oil cooled by water, for example, is 350 to 900 W/m²K. Once you have worked out the film coefficients and fouling resistances, replace it with your calculated U and read the area again."
references:
  - text: "F. P. Incropera, D. P. DeWitt, T. L. Bergman and A. S. Lavine, Fundamentals of Heat and Mass Transfer, 7th ed., Wiley, Chapter 11: Heat Exchangers"
  - text: "D. Q. Kern, Process Heat Transfer, McGraw-Hill"
  - text: "R. A. Bowman, A. C. Mueller and W. M. Nagle, Mean Temperature Difference in Design, Transactions of the ASME, Vol. 62, 1940, pp. 283 to 294"
  - text: "Equinor NeqSim, Class LMTDcorrectionFactor (F correction factor for 1 shell pass, even number of tube passes), API documentation"
    url: "https://equinor.github.io/neqsimhome/javadoc/site/apidocs/neqsim/process/mechanicaldesign/heatexchanger/LMTDcorrectionFactor.html"
  - text: "R. K. Sinnott, Coulson and Richardson's Chemical Engineering, Vol. 6: Chemical Engineering Design, 4th ed., Elsevier Butterworth-Heinemann"
  - text: "Standards of the Tubular Exchanger Manufacturers Association (TEMA), 10th ed., 2019"
---

This free heat exchanger LMTD calculator is an Excel workbook for two liquid streams that exchange heat without changing phase. You give it both flows, both specific heats, the four end temperatures and an overall coefficient U. It works out the duty from each stream and checks they agree. Then it gives you the log mean temperature difference and the area for three layouts: pure counterflow, parallel flow and a shell with 1 shell pass and 2 tube passes.

It's meant for two kinds of reader. Students can check a heat transfer homework problem cell by cell. Plant and design engineers can get a quick first look at an exchanger before they start the full thermal design. It has no macros and you don't sign up for anything. Every formula sits in a cell you can click on.

![Calculator sheet of the heat exchanger LMTD workbook showing blue input cells, duty, counterflow, parallel flow and 1-2 exchanger results with green PASS checks](/images/resources/heat-exchanger-lmtd-calculator.webp)

## Three answers from one set of temperatures

You type the four temperatures in once. The sheet then reads them three ways.

- **Counterflow.** The hot inlet meets the cold outlet. This gives the largest LMTD and the smallest area. Double pipe exchangers usually run this way.
- **Parallel flow.** Both inlets are at the same end. The LMTD is smaller and the cold outlet can never get above the hot outlet. If your temperatures ask for that, the sheet says NOT POSSIBLE and gives no area.
- **1 shell pass, 2 tube passes.** This is the common shell and tube layout. Part of the flow runs parallel, so the counterflow LMTD gets multiplied by a correction factor F, which is always 1 or less.

Before any of that, the sheet works out the duty from the hot side and again from the cold side. If your flows and temperatures are consistent, the two come out almost the same. A big gap usually means a mistyped flow or the wrong specific heat, and it's better to find that before you trust any area.

The workbook has three sheets. Start Here explains the tool and the colour key. Calculator holds the 10 inputs and every result. References lists the books behind each formula. Each input has data validation, so a negative flow or a 2000 °C inlet is refused. All sheets are set up to print on A4.

## An oil cooler worked through by hand

The download opens with these values typed in, so your copy shows the same numbers.

**Given:** lube oil at 4 kg/s, cp = 2.3 kJ/kgK, is cooled from 120 °C to 70 °C. Cooling water at 5.5 kg/s, cp = 4.18 kJ/kgK, is heated from 30 °C to 50 °C. Trial U = 400 W/m²K, which sits inside the 350 to 900 W/m²K range given for light oil cooled by water.

**Find:** the duty, the energy balance, and the LMTD and area for counterflow, parallel flow and a 1-2 shell and tube exchanger.

**Assumptions:** steady state, no heat lost to the surroundings, constant specific heats and the same U everywhere in the exchanger. The specific heats and U are example values. Use your own fluid data.

**Solution:**

1. Hot side duty: Q_h = 4 × 2.3 × (120 − 70) = 460.0 kW.
2. Cold side duty: Q_c = 5.5 × 4.18 × (50 − 30) = 459.8 kW. The gap is 0.2 kW, or 0.04%, well inside the 5% tolerance. The sheet uses Q = 460 kW from here on.
3. Counterflow end differences: 120 − 50 = 70 K and 70 − 30 = 40 K. LMTD = (70 − 40) / ln(70 / 40) = 30 / 0.5596 = 53.61 K.
4. Counterflow area: A = 460 000 / (400 × 53.61) = 21.45 m².
5. Parallel flow end differences: 120 − 30 = 90 K and 70 − 50 = 20 K. LMTD = (90 − 20) / ln(90 / 20) = 70 / 1.5041 = 46.54 K.
6. Parallel flow area: A = 460 000 / (400 × 46.54) = 24.71 m².
7. Ratios for the 1-2 exchanger: R = (120 − 70) / (50 − 30) = 2.5 and P = (50 − 30) / (120 − 30) = 0.2222.
8. Correction factor from the formula below: F = 0.938, which is above 0.75.
9. 1-2 exchanger: F × LMTD = 0.938 × 53.61 = 50.28 K, so A = 460 000 / (400 × 50.28) = 22.87 m².

**Answer:** Q = 460 kW. Counterflow needs 21.5 m², the 1-2 shell and tube exchanger 22.9 m² and parallel flow 24.7 m². All five checks pass, and there is no temperature cross.

**Limitations:** this is the same trial area a designer gets at step 4 of a shell and tube design. U still has to be worked out from the film coefficients and fouling for the real geometry. Pressure drop isn't checked at all.

Look at what the three areas say. Parallel flow needs about 15% more surface than counterflow for the same duty. Two tube passes cost only about 7% more, and that is why the 1-2 shell is so common. The [shell and tube heat exchanger design](/chemical-engineering/shell-and-tube-heat-exchanger-design/) article takes a similar oil cooler on to tube count and layout.

## Filling in the blue cells

1. Download the file and open the Calculator sheet. Change only the blue cells.
2. Enter the hot stream: mass flow in kg/s, mean specific heat in kJ/kgK, inlet T1 and outlet T2 in °C.
3. Enter the cold stream the same way: flow, specific heat, inlet t1 and outlet t2.
4. Enter U in W/m²K. If you don't have one yet, take a trial value for your two fluids from Sinnott or Perry's.
5. Leave the energy balance tolerance at 5% unless you have a reason to change it.
6. Read the five checks before anything else. Green means PASS. Red means the result below it is not valid yet.
7. Compare the three areas and pick the layout. For a shell and tube unit, read F and the 1-2 area.

If you only know three of the four temperatures, get the fourth from an [energy balance](/chemical-engineering/energy-balance/) first. Then type all four in, and the balance check confirms your arithmetic.

## The equations inside the heat exchanger LMTD calculator

Duty from each stream, as in Incropera Chapter 11:

$$
Q_h = \dot m_h c_{p,h} (T_1 - T_2), \qquad Q_c = \dot m_c c_{p,c} (t_2 - t_1)
$$

Log mean temperature difference, with ΔT₁ and ΔT₂ the differences at the two ends:

$$
\Delta T_{lm} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}
$$

For counterflow, ΔT₁ = T₁ − t₂ and ΔT₂ = T₂ − t₁. For parallel flow, ΔT₁ = T₁ − t₁ and ΔT₂ = T₂ − t₂. When the two end differences are equal the formula gives 0/0, so the sheet uses ΔT₁ itself, which is the limit.

The F factor for 1 shell pass and 2 or more tube passes, from Bowman, Mueller and Nagle (1940) in the form given by the NeqSim LMTD correction factor documentation:

$$
R = \frac{T_1 - T_2}{t_2 - t_1}, \qquad P = \frac{t_2 - t_1}{T_1 - t_1}
$$

$$
F = \frac{\sqrt{R^2+1}\,\ln\left[\frac{1-P}{1-RP}\right]}{(R-1)\ln\left[\frac{2-P\left(R+1-\sqrt{R^2+1}\right)}{2-P\left(R+1+\sqrt{R^2+1}\right)}\right]}
$$

At R = 1 the top and bottom both go to zero. The sheet then replaces the top with its limit, √2 × P / (1 − P), so equal heat capacity rates still give a number.

Area for any of the three layouts, with F = 1 for pure counterflow and parallel flow:

$$
A = \frac{Q}{U \, F \, \Delta T_{lm}}
$$

| Quantity | Formula | Symbols and units |
| --- | --- | --- |
| Duty | Q = ṁ cp ΔT | Q in kW, ṁ in kg/s, cp in kJ/kgK, ΔT in K |
| Imbalance | abs(Q_h − Q_c) / Q_h | compared with the tolerance |
| LMTD | (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂) | ΔT in K |
| Ratios | R = (T₁ − T₂) / (t₂ − t₁), P = (t₂ − t₁) / (T₁ − t₁) | T hot stream, t cold stream |
| Area | A = Q / (U F ΔT_lm) | A in m², U in W/m²K, Q in W |

## When a check turns red

**Energy balance FAIL.** The two duties differ by more than your tolerance. Check the units of flow, check that each specific heat matches its fluid, and check that no temperature has been typed into the wrong cell.

**Counterflow FAIL.** One end difference is zero or negative. Heat can't flow from cold to hot, so no exchanger of any size can do this duty.

**Parallel flow NOT POSSIBLE.** The cold outlet is at or above the hot outlet. Counterflow or a multipass shell may still work. Parallel flow never will.

**Temperature cross YES.** The cold outlet is hotter than the hot outlet. That's fine in pure counterflow, but in a 1-2 shell F drops fast as the cross grows. The F result needs a close look.

**Log arguments FAIL or F below 0.75.** One 1-2 shell can't do the duty reliably. Below about 0.75, F changes steeply with small changes in temperature, so the design becomes unreliable. The usual fix is two or more shells in series. You can also redesign towards pure counterflow, such as hairpin units, and the [heat exchanger types](/chemical-engineering/heat-exchanger-types/) article compares those options.

## Where the numbers stop being trustworthy

- Specific heat and U are taken as constant along the exchanger.
- No phase change. Condensers, boilers and evaporators need a different duty calculation.
- The F formula covers 1 shell pass with an even number of tube passes. It doesn't cover 2 shell passes, cross flow or plate exchangers.
- The sheet doesn't work out film coefficients, fouling resistances, tube count or pressure drop. TEMA and Kern cover those steps.
- The area is the clean thermal minimum for your U. Any margin or fouling allowance is your call.

For a quick single LMTD without the workbook, the [LMTD calculator on ZentaCalculator](https://zentacalculator.com/engineering/lmtd/) runs in the browser. To see where conduction and convection come into U, read [modes of heat transfer](/mechanical-engineering/modes-of-heat-transfer/). For heat recovery across many exchangers at once, see [pinch analysis](/chemical-engineering/pinch-analysis/).
