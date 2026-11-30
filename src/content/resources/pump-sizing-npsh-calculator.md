---
title: "Pump Sizing Calculator with NPSH Check (Free Excel)"
description: "Free pump sizing calculator in Excel: NPSH available vs NPSH3 with margin, hydraulic and shaft power, and a standard motor size. No email needed."
pubDate: 2026-11-30
reviewedDate: 2026-11-30
focusKeyword: "pump sizing calculator"
discipline: mechanical-engineering
subcategory: pumps-compressors-turbines
type: free-tools
math: true
tags: [pump-sizing, npsh, centrifugal-pump, excel-calculator, free-tool]
file: { href: /downloads/pump-sizing-npsh-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 14 }
faq:
  - q: "Does the pump sizing calculator need macros or an internet connection?"
    a: "No. It is a plain .xlsx file with ordinary formulas, so it runs in Excel, LibreOffice Calc or Google Sheets without macros and without a connection."
  - q: "Where do NPSH3 and efficiency come from?"
    a: "From the pump manufacturer's performance curve at your duty flow. NPSH3 is the value at which the first stage head has dropped by 3% in the test, as defined in ISO 9906 and ANSI/HI 9.6.1."
  - q: "Can I use it for liquids other than water?"
    a: "Yes. Set Liquid to Other and type the density and the vapour pressure of your liquid at the pumping temperature. The water table is only used when Liquid is Water."
references:
  - text: "ANSI/HI 9.6.1-2017, Rotodynamic Pumps Guideline for NPSH Margin, Hydraulic Institute"
  - text: "ISO 9906:2012, Rotodynamic pumps, Hydraulic performance acceptance tests, Grades 1, 2 and 3"
  - text: "Y. A. Çengel and J. M. Cimbala, Fluid Mechanics: Fundamentals and Applications, 4th ed., McGraw-Hill (Darcy-Weisbach, minor losses, Table A-3 saturated water)"
  - text: "I. J. Karassik, J. P. Messina, P. Cooper and C. C. Heald, Pump Handbook, 4th ed., McGraw-Hill, 2008"
  - text: "IEC 60072-1, Dimensions and output series for rotating electrical machines, Part 1"
---

This free pump sizing calculator is an Excel workbook for one duty point. It checks NPSH available against the pump's NPSH3 times the margin you need. It also gives hydraulic power, shaft power and the next standard motor size.

It needs no macros and no sign-up or email. Every formula sits in a visible cell, so you can follow the arithmetic and check it by hand.

![Calculator sheet of the pump sizing and NPSH workbook showing blue input cells, the results block and green PASS checks](/images/resources/pump-sizing-npsh-calculator.webp)

## What the pump sizing calculator does

The workbook covers two checks in a centrifugal pump selection: whether the pump will cavitate in this installation, and what motor it needs.

It has five sheets:

- **Start Here:** what the tool does, how to use it and the colour key.
- **Calculator:** inputs in blue cells, then the results with PASS or FAIL checks.
- **Water Properties:** vapour pressure and density of saturated water from 10 to 100 °C.
- **Motor Ratings:** standard rated outputs from 0.75 to 315 kW.
- **References:** the sources behind the formulas and data.

Each input cell has data validation, so a negative flow or an efficiency of 150% is rejected. The sheets are set up to print on A4.

## Who it is for

Mechanical engineering students can use it to check NPSH and pump power homework. It is also a quick first check for plant and maintenance engineers before they ask a supplier for a firm selection.

If the terms are new, read [how a centrifugal pump works](/mechanical-engineering/centrifugal-pump-working-principle/) first. Then read [pump cavitation and NPSH](/mechanical-engineering/pump-cavitation-and-npsh/) for why the margin matters.

## Formulas used in the pump sizing calculator

Suction velocity and friction loss follow the Darcy-Weisbach equation with fitting loss coefficients:

$$
v = \frac{Q}{\pi D^2 / 4}, \qquad h_f = \left(f \frac{L}{D} + \sum K\right)\frac{v^2}{2g}
$$

NPSH available for a pump drawing from a tank:

$$
NPSH_a = \frac{p_s - p_v}{\rho g} + z_s - h_f
$$

Here p_s is the absolute pressure on the liquid surface and p_v the vapour pressure at the pumping temperature. z_s is the height of the liquid surface above the impeller centreline, negative for a suction lift.

The NPSH check passes when NPSHa is at least NPSH3 times the margin ratio you enter. ANSI/HI 9.6.1 defines this margin ratio as NPSHa divided by NPSH3. It recommends larger ratios for pumps with high suction energy.

Power at the duty point:

$$
P_h = \rho g Q H, \qquad P_s = \frac{P_h}{\eta}
$$

The motor power needed is the shaft power times one plus your motor margin. The suggested motor is the next rating in the IEC 60072-1 output series at or above that value.

| Quantity | Formula | Symbols and units |
| --- | --- | --- |
| Suction velocity | v = Q / (π D² / 4) | Q in m³/s, D in m, v in m/s |
| Suction friction loss | h_f = (f L / D + ΣK) v² / 2g | f Darcy friction factor, L in m, K loss coefficients |
| NPSH available | (p_s − p_v) / (ρg) + z_s − h_f | p in Pa absolute, ρ in kg/m³, g = 9.80665 m/s², heads in m |
| Hydraulic power | P_h = ρ g Q H | H total head in m, P_h in W |
| Shaft power | P_s = P_h / η | η pump efficiency as a fraction |

## Worked example

The download opens with these values typed in, so your copy shows the same results.

**Given:** clean water at 40 °C pumped at 50 m³/h against a total head of 30 m. Pump efficiency is 72% and NPSH3 is 3.5 m, both read from the pump curve at 50 m³/h. The tank is open at sea level (101.325 kPa absolute), and the water surface is 2.0 m below the impeller centreline. The suction pipe has an inside diameter of 100 mm and is 8 m long.

**Assumed for the example:** Darcy friction factor 0.020 and total fitting loss coefficient 3.0 for this suction line. Required margin ratio 1.3 and motor margin 15%. Use your own project values in practice.

**Find:** NPSHa, the NPSH check, shaft power and motor size.

**Solution:**

1. Water at 40 °C from Table A-3: p_v = 7.3851 kPa and ρ = 992.1 kg/m³.
2. Q = 50 / 3600 = 0.013889 m³/s. Pipe area = π × 0.1² / 4 = 0.007854 m², so v = 1.768 m/s.
3. Velocity head = 1.768² / (2 × 9.80665) = 0.1594 m.
4. h_f = (0.020 × 8 / 0.1 + 3.0) × 0.1594 = 4.6 × 0.1594 = 0.733 m.
5. Pressure head = (101 325 − 7385) / (992.1 × 9.80665) = 9.655 m.
6. NPSHa = 9.655 − 2.0 − 0.733 = 6.92 m.
7. Needed NPSHa = 3.5 × 1.3 = 4.55 m. The actual ratio is 6.92 / 3.5 = 1.98, so the NPSH check passes.
8. P_h = 992.1 × 9.80665 × 0.013889 × 30 = 4054 W, or 4.05 kW.
9. P_s = 4.05 / 0.72 = 5.63 kW. With a 15% margin the motor needs 6.47 kW, so the next standard rating is 7.5 kW.

**Answer:** NPSHa = 6.92 m (PASS against 4.55 m), shaft power 5.63 kW, motor 7.5 kW.

**Limitations:** the result holds only at this duty point. At higher flow NPSH3 rises and NPSHa falls, so repeat the check at the highest flow the pump will see.

## How to use it step by step

1. Download the file and open the Calculator sheet. Change only the blue cells.
2. Enter flow and total head at the duty point. Total head comes from your system curve.
3. Read efficiency and NPSH3 from the pump curve at that same flow and enter them.
4. Enter the NPSH margin ratio. Take it from ANSI/HI 9.6.1 for your service, or ask the pump supplier.
5. Pick Water and a temperature, or pick Other and type density and vapour pressure.
6. Enter the suction side: surface pressure, liquid level relative to the impeller, pipe diameter and length, friction factor and the sum of K values.
7. Enter your motor margin, then read the results. Fix any FAIL before you go further.

If the NPSH check fails, raise the liquid level or lower the pump. You can also shorten or enlarge the suction line, cool the liquid, or choose a pump with a lower NPSH3. The [Bernoulli equation](/mechanical-engineering/bernoulli-equation/) shows why a faster suction flow costs pressure.

## Limitations

- One steady duty point and a single liquid phase. Transients, gas entrainment and slurries are outside its scope.
- The water table steps every 10 °C. For other temperatures choose Other and enter values from a steam table.
- You supply the friction factor from a Moody chart or the Colebrook equation; the sheet does not calculate it.
- It is a first check. It does not replace the pump supplier's selection, which covers suction energy, minimum flow and the full curve.
