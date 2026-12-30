---
title: "Column Buckling Calculator: Euler and Johnson in Excel"
description: "Free column buckling calculator in Excel: slenderness ratio, Euler or Johnson critical stress, critical load and factor of safety for 4 end conditions."
pubDate: 2026-12-30
reviewedDate: 2026-12-30
focusKeyword: "column buckling calculator"
discipline: mechanical-engineering
subcategory: strength-of-materials
type: free-tools
math: true
tags: [column-buckling, euler-buckling, johnson-parabola, slenderness-ratio, critical-load, excel-calculator, free-tool]
file: { href: /downloads/column-buckling-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 16 }
faq:
  - q: "Why does the sheet use the smaller second moment of area?"
    a: "A column bends sideways about the axis where it is least stiff. The Washington ME 354 notes take the smallest radius of gyration, from the least I, for that reason. A 20 by 30 mm rectangle uses 30 × 20³ / 12, not 20 × 30³ / 12."
  - q: "Can I use it for a steel column in a building?"
    a: "Use it to learn and to check the order of size. Steel design codes have their own column curves and resistance factors, and they allow for residual stress and out of straightness. This sheet does not follow any code."
  - q: "What happens with a very short column?"
    a: "As KL/r goes toward zero, the Johnson formula gives a critical stress equal to the yield strength. The short column fails by crushing, not buckling."
references:
  - text: "University of Washington, ME 354 Mechanics of Materials Laboratory, Chapter 10: Column Buckling"
    url: "https://courses.washington.edu/me354a/chap10.pdf"
  - text: "University of Michigan, Arch 324 Structures, Lecture 10: Steel Column Analysis"
    url: "https://structures.tcaup.umich.edu/lectures/Lec10/10_324w25_SteelColumnAnalysis.pdf"
  - text: "Wikipedia, Johnson's parabolic formula"
    url: "https://en.wikipedia.org/wiki/Johnson%27s_parabolic_formula"
  - text: "Wikipedia, Euler's critical load"
    url: "https://en.wikipedia.org/wiki/Euler%27s_critical_load"
---

This free column buckling calculator is an Excel workbook that answers one question: how much axial load can a straight column take before it buckles or crushes? Enter the material, the length, the end condition and the section. The sheet works out the slenderness ratio, chooses Euler or the Johnson parabola, and gives you the critical stress, the critical load and the factor of safety.

We made it for students working through column problems in strength of materials, and for anyone sizing a strut, a jack leg or a frame member who wants a fast second check on a hand calculation. It has no macros and needs no sign up. Click any result and you can read its formula.

![Calculator sheet of the column buckling workbook with blue inputs for an aluminium 2024 bar 20 mm in diameter and 250 mm long, Johnson governing at KL/r of 50, a critical load of 73.22 kN and three green PASS checks](/images/resources/column-buckling-calculator.webp)

## Inputs and results on one sheet

| You type | The sheet gives you |
| --- | --- |
| E in GPa and yield strength Sy in MPa | Transition slenderness, √(2π²E / Sy) |
| Length L and end condition | Effective length factor K and effective length KL |
| Section: solid round, hollow round or rectangle | Area A, least second moment of area I, radius of gyration r |
| Axial load P in kN | Slenderness ratio KL/r and which formula governs |
| Required factor of safety | Critical stress, critical load, allowable load, actual factor of safety |

The Checks block gives three PASS or FAIL results: the factor of safety, the slenderness ratio against 200, and section sizes that make sense. The Curve sheet plots critical stress against KL/r for your material and marks your column and the transition point on that line.

## Why there are two formulas

Euler's formula, P = π²EI / (KL)², assumes the column stays elastic until it bows out. Divide by the area and you get the critical stress, π²E / (KL/r)². That stress depends only on stiffness and slenderness. The material's strength never appears.

So for a short column Euler predicts a stress far above yield, and that is wrong. The Washington ME 354 notes split columns into three groups. Short ones yield. Long ones buckle elastically. In between there's an intermediate region where neither model holds on its own, and the notes point out there's no sharp dividing line between yielding and buckling.

John Butler Johnson proposed his parabola in 1893 to cover that middle range. The version in the sheet is:

$$
\sigma_{cr} = S_y\left[1 - \frac{S_y}{4\pi^2E}\left(\frac{KL}{r}\right)^2\right]
$$

At KL/r = 0 it gives Sy. It meets the Euler curve at the transition slenderness:

$$
\left(\frac{KL}{r}\right)_{t} = \sqrt{\frac{2\pi^2E}{S_y}}
$$

At that point both formulas give Sy / 2, and the two curves share the same slope there. This is Equation 10.14 of the Washington notes, written with the transition value in place of the minimum slenderness ratio. The parabola runs from σ = Sy down to Sy / 2 and joins Euler there. Below the transition the sheet uses Johnson, and above it Euler.

Check it against the Wikipedia example for aluminium 2024, with Sy = 324 MPa and E = 73.1 GPa. The transition comes out at √(2 × 9.8696 × 73,100 / 324) = 66.7, the value the page gives.

## Effective length and the end condition

How the ends are held changes the buckled shape, and so the length that counts. The sheet uses the theoretical factors from the Wikipedia Johnson table:

| End condition | K | Effective length |
| --- | --- | --- |
| Pinned at both ends | 1.0 | L |
| Fixed at both ends | 0.5 | 0.5L |
| Fixed at one end, pinned at the other | 0.7 | 0.7L |
| Fixed at one end, free at the other | 2.0 | 2L |

Real connections are never perfectly fixed or perfectly free. The Michigan steel column notes give a range of 0.5 to 1.0 for a braced frame and more than 1.0 for a frame that can sway. If your course or code gives a design K, change that end condition's value in the K table at the bottom of the Calculator sheet.

## The aluminium bar the workbook opens with

**Given:** a solid round bar of aluminium 2024, Sy = 324 MPa and E = 73.1 GPa, diameter D = 20 mm, length L = 250 mm, pinned at both ends. It carries an axial load P = 20 kN, and we want a factor of safety of at least 2.

**Find:** the slenderness ratio, which formula governs, the critical load and the factor of safety.

**Assumptions:** straight bar, load through the centroid, uniform section, elastic material up to the critical stress, K = 1.

**Solution:**

1. Area: A = π × 20² / 4 = 314.16 mm².
2. Second moment of area: I = π × 20⁴ / 64 = 7,853.98 mm⁴.
3. Radius of gyration: r = √(7,853.98 / 314.16) = 5.00 mm, which is D / 4 for a solid round.
4. Slenderness: KL/r = 1 × 250 / 5 = 50.0.
5. Transition: √(2π² × 73,100 / 324) = 66.7. Since 50.0 is below 66.7, Johnson governs.
6. Critical stress: σcr = 324 × [1 − 324 × 50² / (4π² × 73,100)] = 324 × (1 − 0.2807) = 233.06 MPa.
7. Critical load: Pcr = 233.06 × 314.16 / 1000 = 73.22 kN.
8. Factor of safety: 73.22 / 20 = 3.66. The allowable load at a factor of 2 is 36.61 kN.

**Answer:** Johnson governs, σcr = 233.06 MPa, Pcr = 73.22 kN, factor of safety 3.66. The check reads PASS.

**Limitations:** this is an ideal column. Any bow in the bar or offset in the load lowers the real capacity.

Euler alone would have given π² × 73,100 / 50² = 288.59 MPa, 24% above the Johnson value.

Now make the same bar 500 mm long. KL/r becomes 100, which is above the transition, so Euler governs: σcr = 72.15 MPa and Pcr = 22.67 kN. The factor of safety falls to 1.13 and the check reads FAIL. Doubling the length cut the capacity to less than a third.

## Using the column buckling calculator on your own member

1. **Material:** type E in GPa and Sy in MPa from your data sheet. The example values are for aluminium 2024.
2. **Length and ends:** type the unbraced length L in mm, the distance between points that stop sideways movement, and pick the end condition from the list.
3. **Section:** pick solid round, hollow round or rectangle and fill in its sizes. Cells the shape doesn't use are ignored.
4. **Load and margin:** type the axial load in kN and the factor of safety you need.
5. **Read the results:** look at "Formula that governs" first, then the critical load and the actual factor of safety.
6. **Checks and curve:** fix any FAIL or WARNING, then open the Curve sheet to see where your column sits on the line.

## What the sheet leaves out

It treats the ideal column of the Euler derivation: initially straight, loaded through the centroid, uniform and homogeneous, with no residual stress and no side load. It does not cover eccentric loads, local buckling of thin walls, flexural torsional buckling or combined bending and compression.

The slenderness limit of 200 is the recommended upper value from the Michigan steel column notes. Above it the sheet still computes a result but shows a WARNING. The Washington notes add that the design load should stay well below the critical load. That's why the factor of safety is an input, not a fixed number.

For the margin itself, read our guide to the [factor of safety](/mechanical-engineering/factor-of-safety/), and for E and yield strength go back to [stress and strain](/mechanical-engineering/stress-and-strain/) and the [stress strain curve](/materials-engineering/stress-strain-curve/). The [moment of inertia](/civil-engineering/what-is-moment-of-inertia/) guide explains why the weak axis controls. For members that carry bending rather than axial load, use the free [beam bending calculator](/resources/free-tools/beam-bending-calculator/).
