---
title: "Mohr's Circle Stress Calculator: Principal Stress in Excel"
description: "Free Mohr's circle stress calculator in Excel: principal stresses, angles, maximum shear and rotated element stresses, with a circle chart and checks."
pubDate: 2026-12-27
reviewedDate: 2026-12-27
focusKeyword: "mohr's circle stress calculator"
discipline: mechanical-engineering
subcategory: strength-of-materials
type: free-tools
math: true
tags: [mohrs-circle, principal-stress, maximum-shear-stress, stress-transformation, plane-stress, excel-calculator, free-tool]
file: { href: /downloads/mohrs-circle-stress-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 15 }
faq:
  - q: "Why is shear plotted downward on the chart?"
    a: "With positive shear plotted downward, a counterclockwise turn of the element is also a counterclockwise turn on the circle, which is the convention in the Purdue ME 323 notes. Plotting it upward is also valid, as Wikipedia notes, but then the turn on the circle runs the other way."
  - q: "Can I use it for 3D stress?"
    a: "Only for plane stress, where the out of plane normal and shear stresses are zero. The absolute maximum shear row already treats that third principal stress as zero. A general 3D state needs three circles."
  - q: "Why does the circle look like an oval?"
    a: "The chart picks its own axis scales, so one MPa across is not always the same length as one MPa down. The numbers in the table and on the Calculator sheet are exact either way."
references:
  - text: "LibreTexts Engineering, Strength of Materials, Chapter 12: Stress Transformation"
    url: "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/12%3A_Stress_Transformation"
  - text: "Purdue University, ME 323 Mechanics of Materials, lecture notes week 12"
    url: "https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2022/04/week12-1.pdf"
  - text: "Wikipedia, Mohr's circle"
    url: "https://en.wikipedia.org/wiki/Mohr%27s_circle"
  - text: "G. Miller, University of Washington, Mechanics of Materials notes, Stress IV"
    url: "https://faculty.washington.edu/gmiller/WebMoM/MoMpdf/StressIV.pdf"
---

This free Mohr's circle stress calculator is an Excel workbook for one job: you know the stresses on a small square element, and you want the stresses on every other plane through that point. Type σx, σy and τxy, and the sheet gives you the circle's centre and radius, the two principal stresses and the planes they act on, the largest shear stress, and the stresses on an element turned by any angle you choose.

It's built for students checking stress transformation homework, and for anyone who has a stress state from hand calculations or a finite element model and wants the principal values without drawing the circle by hand. No macros and no sign up; every formula sits in a cell you can click.

![Calculator sheet of the Mohr's circle workbook with blue inputs for sigma x, sigma y, tau xy and the rotation angle, results for the LibreTexts example and three green PASS checks](/images/resources/mohrs-circle-stress-calculator.webp)

## What comes out of the sheet

| Result | Formula in the sheet |
| --- | --- |
| Centre of the circle, C | (σx + σy) / 2 |
| Radius, R | √(((σx − σy)/2)² + τxy²) |
| Principal stresses | σ1 = C + R, σ2 = C − R |
| Angle of the σ1 plane, θp1 | half of ATAN2(σx − σy, 2τxy) |
| Maximum in-plane shear | R, with normal stress C on those planes |
| Absolute maximum shear (σ3 = 0) | half the spread of σ1, σ2 and 0 |
| Stresses on the rotated element | σx′, σy′ and τx′y′ at your angle θ |

A second sheet, Circle, plots 37 points round the circle together with the points for the original faces and the rotated faces, so you can see the rotation happen when you change θ.

## The LibreTexts element, step by step

The workbook opens with Example 12.4 from the LibreTexts Strength of Materials text already typed in.

**Given:** σx = −60 MPa, σy = 15 MPa, τxy = 30 MPa. The element is then turned 40° clockwise, so θ = −40°.

**Find:** the principal stresses and their planes, the maximum shear stress, and the stresses on the turned element.

**Assumptions:** plane stress, tension positive, angles counterclockwise positive from the x axis.

**Solution:**

1. Centre: C = (−60 + 15) / 2 = −22.5 MPa.
2. Radius: R = √(37.5² + 30²) = √2306.25 = 48.02 MPa.
3. Principal stresses: σ1 = −22.5 + 48.02 = 25.52 MPa and σ2 = −22.5 − 48.02 = −70.52 MPa.
4. Principal angle: tan 2θp = 2 × 30 / (−60 − 15) = −0.8. Because σx − σy is negative and τxy positive, 2θp1 sits in the second quadrant, at 141.34°, so θp1 = 70.67°. The σ2 plane is at 70.67° − 90° = −19.33°.
5. Maximum in-plane shear: 48.02 MPa on the plane at θs = 25.67°, with a normal stress of −22.5 MPa.
6. Absolute maximum shear: σ1 is tensile and σ2 compressive, so it is (25.52 + 70.52) / 2 = 48.02 MPa, the same as the in-plane value.
7. Turned element, with 2θ = −80°: σx′ = −22.5 + (−37.5)(0.1736) + 30(−0.9848) = −58.56 MPa, σy′ = 13.56 MPa and τx′y′ = −(−37.5)(−0.9848) + 30(0.1736) = −31.72 MPa.

**Answer:** σ1 = 25.52 MPa at 70.67°, σ2 = −70.52 MPa at −19.33°, maximum shear 48.02 MPa, and on the turned element σx′ = −58.56 MPa, σy′ = 13.56 MPa, τx′y′ = −31.72 MPa.

**Limitations:** the answer is the stress state at one point. It says nothing about how the stresses change across the part.

LibreTexts gives the same centre, radius, principal stresses and angles, and −58.6, 13.57 and −31.7 MPa for the turned element. The small difference in σy′ is rounding: the sheet carries full precision. With the example allowable shear stress of 60 MPa typed in, the check reads PASS.

## Using the Mohr's circle stress calculator on your own element

1. **Stresses:** type σx, σy and τxy in MPa. Compression is negative. τxy is positive when it acts in the +y direction on the +x face, which is the LibreTexts sign rule.
2. **Angle:** type θ in degrees, counterclockwise positive. A clockwise turn of 40° is −40.
3. **Allowable shear:** replace the example 60 MPa with the limit from your course or design code.
4. **Results:** read σ1, σ2, θp1 and the maximum shear values. The row "Case used" tells you which rule set the absolute maximum shear.
5. **Checks:** three PASS cells confirm the shear limit, that σx′ + σy′ still equals σx + σy, and that the turned point lies on the circle.
6. **Chart:** open the Circle sheet and change θ to watch the rotated diameter swing round.

## How the angles are handled

The transformation equations in the sheet are the double angle forms from LibreTexts equation 12.2:

$$
\sigma_{x'} = \frac{\sigma_x + \sigma_y}{2} + \frac{\sigma_x - \sigma_y}{2}\cos 2\theta + \tau_{xy}\sin 2\theta
$$

$$
\tau_{x'y'} = -\frac{\sigma_x - \sigma_y}{2}\sin 2\theta + \tau_{xy}\cos 2\theta
$$

The principal angle comes from tan 2θp = 2τxy / (σx − σy). A plain arctangent can't tell which of the two principal planes it found, so the sheet uses ATAN2, which looks at the signs of both terms and always returns the plane carrying σ1. That angle is reported between −90° and +90°, and the σ2 plane is 90° away.

On the circle every angle doubles: turning the element by θ moves the point by 2θ round the circle. The Circle sheet plots shear positive downward, as in the Purdue ME 323 notes, so both turns run the same way.

For the absolute maximum shear, the Purdue notes split plane stress into three cases with σ3 = 0:

| Signs of σ1 and σ2 | Absolute maximum shear |
| --- | --- |
| Both tensile | σ1 / 2 |
| Both compressive | the magnitude of σ2, divided by 2 |
| Opposite signs | (σ1 − σ2) / 2, equal to R |

In the first two cases the absolute value is larger than the in-plane maximum R.

## Where the sheet stops

It transforms the stresses you type; it doesn't work them out from loads, so you still need bending, torsion or pressure formulas first. It covers plane stress only, assumes the material is linear elastic, and gives the state at a single point. The shear check compares one number with one limit and isn't a full yield or fatigue assessment.

The circle itself goes back to Karl Culmann, who first drew stresses graphically in 1866, and Christian Otto Mohr, who extended the idea in 1882. To see why the circle works, read our guide to [Mohr's circle for plane stress](/mechanical-engineering/what-is-mohrs-circle/). For the stresses you'll feed into it, start with [stress and strain](/mechanical-engineering/stress-and-strain/) and [shaft design for torsion and bending](/mechanical-engineering/shaft-design-basics/), and when you compare the result with a limit, the [factor of safety](/mechanical-engineering/factor-of-safety/) guide explains how much margin to keep.
