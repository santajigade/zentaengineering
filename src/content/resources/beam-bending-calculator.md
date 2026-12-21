---
title: "Beam Bending Calculator: Stress and Deflection in Excel"
description: "Free beam bending calculator in Excel: moment, bending stress and deflection for five load cases and five sections, with pass or fail checks."
pubDate: 2026-12-21
reviewedDate: 2026-12-21
focusKeyword: "beam bending calculator"
discipline: civil-engineering
subcategory: structural-analysis
type: free-tools
math: true
tags: [beam-bending, deflection, bending-stress, moment-of-inertia, section-modulus, excel-calculator, free-tool]
file: { href: /downloads/beam-bending-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 16 }
faq:
  - q: "Can I combine a point load and a uniform load?"
    a: "Not in one run, because the sheet takes one load case at a time. For a simply supported beam with a centre point load and a uniform load, run both cases and add the two moments, stresses and deflections. Both peaks sit at midspan, so the sums are exact. With an off-centre load the peaks fall at different points and adding them gives a safe upper value."
  - q: "Does the calculator include the weight of the beam?"
    a: "No. Add the self weight to w yourself, and leave it out of the imposed part of the load."
  - q: "Why does the deflection check use only part of the load?"
    a: "The limits in the table we used are written for deflection due to imposed load. Set the imposed part to 100% if your code checks the total load."
references:
  - text: "Missouri University of Science and Technology, Beam deflection table"
    url: "https://web.mst.edu/jthomas/classes/2210/formulas/mst_beam_table.pdf"
  - text: "University of Illinois, Mechanics Reference, Bending"
    url: "https://mechref.engr.illinois.edu/sol/bending.html"
  - text: "Wikipedia, List of second moments of area"
    url: "https://en.wikipedia.org/wiki/List_of_second_moments_of_area"
  - text: "University of Michigan, Structures 1, Bending stress lecture"
    url: "https://structures1.tcaup.umich.edu/lectures/Lec21/314F24_21_BendingStress.pdf"
  - text: "Buildings Department, Hong Kong, SUOS2011, Section 5 Serviceability limit states, Table 5.1"
    url: "https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/suos2011/SUOS2011_section_05.pdf"
  - text: "Wikipedia, Deflection (engineering)"
    url: "https://en.wikipedia.org/wiki/Deflection_(engineering)"
  - text: "AZoM, ASTM A36 Mild/Low Carbon Steel"
    url: "https://www.azom.com/article.aspx?ArticleID=6117"
  - text: "Engineering ToolBox, Young's Modulus values for common materials"
    url: "https://www.engineeringtoolbox.com/young-modulus-d_417.html"
  - text: "University of Washington, ME 354 Lab 1, beam bending"
    url: "https://courses.washington.edu/me354a/Lab1bend.pdf"
---

This free beam bending calculator is an Excel workbook that answers two questions about a beam: is it strong enough, and is it stiff enough? You pick how the beam is held and loaded, type the section sizes, and the sheet returns the maximum moment, the bending stress and the deflection with a PASS or FAIL beside each.

Students can use it to check homework and lab predictions. If you're choosing a section for a frame or a bracket, it also tells you the section modulus and second moment you need, so you know how far off a failed section is. There are no macros and no sign up.

![Calculator sheet of the beam bending workbook with blue input cells for load, section and material, the results for a 4 m I section beam and five green PASS checks](/images/resources/beam-bending-calculator.webp)

## Five ways to load it, five shapes to try

The load case drop down covers the beams you meet first in class. If you need a refresher on the supports, see [types of beams](/civil-engineering/types-of-beams/).

| Load case in the list | Maximum moment | Maximum deflection |
| --- | --- | --- |
| Simply supported, centre point load | PL / 4 | PL³ / 48EI |
| Simply supported, uniform load | wL² / 8 | 5wL⁴ / 384EI |
| Simply supported, off-centre point load | Pab / L | Pc(L² - c²)^1.5 / (9√3 LEI) |
| Cantilever, end point load | PL | PL³ / 3EI |
| Cantilever, uniform load | wL² / 2 | wL⁴ / 8EI |

Here a and b are the distances from the load to the two supports, and c is the smaller of the two. The section can be a rectangle, a solid round, a hollow rectangle, a round tube or a symmetric I section.

Before publishing, we ran all 25 combinations of load case and section through the workbook. We compared every one with a separate Python script that adds up the section in thin strips and integrates the bending moment twice. Every result agreed within 0.1%.

## Checking a 4 m floor beam in A36 steel

These are the numbers already typed in when you open the file.

**Given:** a simply supported beam, span L = 4 m, carrying w = 12 kN/m in total, of which 75% is imposed load. The section is an I shape 100 mm wide and 200 mm deep, with 10 mm flanges and a 6 mm web. A36 steel has E = 200 GPa and a yield strength of 250 MPa.

**Find:** the maximum bending stress and the imposed load deflection, and whether both are acceptable.

**Assumptions:** the 12 kN/m includes the beam's own weight. Allowable stress is 0.6 × yield. The beam carries a brittle finish, so the limit is span / 360. The top flange is held against sideways buckling.

**Solution:**

1. Second moment of area: I = (100 × 200³ - 94 × 180³) / 12 = 20 982 667 mm⁴, or 2098.3 cm⁴.
2. Section modulus: Z = 20 982 667 / 100 = 209 827 mm³, or 209.8 cm³.
3. Maximum moment: M = 12 × 4² / 8 = 24 kNm.
4. Bending stress: 24 × 10⁶ / 209 827 = 114.4 MPa. The allowable stress is 0.6 × 250 = 150 MPa.
5. Deflection under the whole load: 5 × 12 × 4000⁴ / (384 × 200 000 × 20 982 667) = 9.53 mm.
6. Imposed part: 9.53 × 0.75 = 7.15 mm. The limit is 4000 / 360 = 11.11 mm.

**Answer:** 114.4 MPa against 150 MPa and 7.15 mm against 11.11 mm. Both checks pass.

**Limitations:** this checks bending only. Lateral buckling, web shear and the support connections still need their own checks.

Now change the span to 5 m and leave everything else alone. The stress climbs to 178.7 MPa and the imposed load deflection to 17.45 mm, past its 13.89 mm limit, so both checks fail. Moment grows with the square of the span, and deflection under a uniform load grows with the fourth power.

## Same steel, five shapes

The Compare sheet puts five sections under the load from the Calculator sheet. The sizes we typed in all have an area of about 3080 mm², so each beam uses the same amount of steel per metre.

| Shape | Size (mm) | I (cm⁴) | Stress (MPa) | Imposed deflection (mm) | Result |
| --- | --- | --- | --- | --- | --- |
| Solid round | 62.62 diameter | 75.5 | 995.6 | 198.73 | both fail |
| Rectangle on edge | 22 × 140 | 503.1 | 334.0 | 29.82 | both fail |
| Round tube | 150 diameter, 6.85 wall | 790.9 | 227.6 | 18.97 | both fail |
| Hollow rectangle | 100 × 200, 5.32 wall | 1610.4 | 149.0 | 9.31 | both pass |
| I section | 100 × 200, 10 flange, 6 web | 2098.3 | 114.4 | 7.15 | both pass |

From the solid bar to the I section, I rises almost 28 times with no extra steel. The metal counts more the further it sits from the neutral axis, which is the idea behind the [moment of inertia of a section](/civil-engineering/what-is-moment-of-inertia/). The first two stresses are above the 250 MPa yield strength, so read them only as "fails": the elastic formulas no longer describe that beam.

## Working through the sheet

1. **Load case:** pick it from the list, then type the span in mm.
2. **Load:** type P for a point load case or w for a uniform one. The other cell is ignored.
3. **Imposed part:** type the share of the load that is imposed, or 100% to check all of it.
4. **Section:** choose the shape and fill in the sizes. The size guide at the bottom says which cells each shape reads.
5. **Material:** type E and the yield strength. The Materials sheet lists A36 steel, aluminium and 6061-T6 aluminium.
6. **Limits:** set the allowable factor and the span divisor.
7. **Checks:** if one fails, compare your Z and I with the needed values at the end of the results.

## Which formulas the beam bending calculator uses

For an I section of width b, depth h, flange thickness t and web thickness t_w, the sheet takes the full rectangle and removes the two side openings:

$$
I = \frac{b h^3 - (b - t_w)(h - 2t)^3}{12}, \qquad Z = \frac{I}{h/2}
$$

Stress comes from the flexure formula, and the results block turns it around to give the section you need:

$$
\sigma_{max} = \frac{M}{Z}, \qquad Z_{needed} = \frac{M}{k F_y}, \qquad I_{needed} = I\,\frac{\delta_{imposed}}{L/n}
$$

Here k is the allowable factor and n the span divisor. The University of Michigan notes give 0.6 to 0.66 of yield for steel, depending on the bracing, and the sheet starts at 0.6.

The deflection limits come from Table 5.1 of the Hong Kong document, for imposed load:

| Beam | Limit |
| --- | --- |
| Cantilever | length / 180 |
| Beam carrying plaster or another brittle finish | span / 360 |
| Other beams, except purlins and sheeting rails | span / 200 |

Your own code may differ, so type its number.

## What a FAIL is telling you

| Check | What to change |
| --- | --- |
| Bending stress | Go deeper before going wider. Or use a stronger grade, because the allowable stress rises with yield strength. |
| Deflection | Raise I or shorten the span. A stronger steel doesn't help, because E stays the same. |
| Section sizes | The walls are thicker than the section allows, or a size is zero. |
| Load position | Keep a between 0 and L. |
| Slender beam | L / h is 10 or less, so shear adds deflection that these formulas leave out. |

## Before you rely on the answer

The formulas assume a straight, uniform beam, linear elastic material and small deflections, with bending about the horizontal axis. Wikipedia's summary puts them within 5% of the actual deflection for long, slender beams. The sheet doesn't check lateral buckling, web shear and bearing, connections, fatigue or moving loads, so treat it as a study and checking tool rather than a finished design.

To see where the maximum moments come from, draw them yourself with our guide to [shear force and bending moment diagrams](/civil-engineering/shear-force-and-bending-moment/). To test the deflection formula on a real bar, build the [beam deflection test rig](/projects/beam-deflection-test-rig/).
