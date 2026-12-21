---
title: "Beam Deflection Test Rig to Find Young's Modulus"
description: "Build a beam deflection test rig with a 25 x 6 mm steel bar and a dial gauge, then find Young's modulus from the slope of load against deflection."
pubDate: 2026-12-21
reviewedDate: 2026-12-21
discipline: mechanical-engineering
subcategory: strength-of-materials
level: diploma
focusKeyword: "beam deflection test rig"
math: true
tags: [beam-deflection, youngs-modulus, dial-gauge, strength-of-materials, three-point-bending, student-project]
components:
  - name: "Mild steel flat bar"
    spec: "25 mm wide, 6 mm thick, 700 mm long, straight and free of rust"
    qty: 1
  - name: "Base board"
    spec: "Plywood or MDF, 18 mm thick, about 800 x 200 mm"
    qty: 1
  - name: "Support block"
    spec: "Hardwood or steel, about 60 mm wide, 250 mm high, both cut to the same height"
    qty: 2
  - name: "Steel round rod"
    spec: "10 mm diameter, 60 mm long, fixed across the top of each support block"
    qty: 2
  - name: "Dial indicator"
    spec: "Plunger type, 0 to 10 mm range, 0.01 mm graduation, rotating bezel"
    qty: 1
  - name: "Indicator stand"
    spec: "Magnetic base with post and arm, plus a small steel plate screwed to the board for it to grip"
    qty: 1
  - name: "Hanger yoke"
    spec: "Steel strip about 3 mm thick bent into a stirrup, inside width 27 mm, flat top, hook below"
    qty: 1
  - name: "Slotted weights with carrier"
    spec: "Five 1 kg weights on a carrier of about 0.5 kg"
    qty: 1
  - name: "Vernier caliper"
    spec: "0.02 mm least count, to measure the bar width and thickness"
    qty: 1
  - name: "Steel rule and bench scale"
    spec: "1 m rule for the span, scale reading to 5 g or better for the weights"
    qty: 1
faq:
  - q: "Can I use an aluminium bar in the same rig?"
    a: "Yes. The University of Washington lab sheet lists 69,000 MPa for 6061-T6 aluminium, about a third of the steel value, so the same bar size bends nearly three times as far: about 7.1 mm at 5 kg. That still fits a 10 mm dial, but set the plunger at least 8 mm in and check the stress against the yield strength of your own alloy."
  - q: "Do I have to include the weight of the bar?"
    a: "Not in the slope. The bar's own weight and the empty carrier have already bent it before you set the dial to zero, and they do not change during the test. They do count in the stress check."
references:
  - text: "T. Hao, Beam deflection experiment (EXP1), California State University, Northridge"
    url: "https://www.csun.edu/sites/default/files/EXP1.pdf"
  - text: "J. Thomas, Beam Deflection laboratory procedures, Missouri University of Science and Technology"
    url: "https://web.mst.edu/jthomas/classes/2211/lessons/deflection/assignment/procedures/index.html"
  - text: "J. Thomas, Beam Deflection laboratory instructions, Missouri University of Science and Technology"
    url: "https://web.mst.edu/jthomas/classes/2211/lessons/deflection/instructions/index.html"
  - text: "Beam deflection table, Missouri University of Science and Technology"
    url: "https://web.mst.edu/jthomas/classes/2210/formulas/mst_beam_table.pdf"
  - text: "Experiment 2: Static Response of a Beam, AOE 3054, Virginia Tech"
    url: "https://www.aoe.vt.edu/instruction/aoe3054/expt2.html"
  - text: "Deflection of Beams laboratory manual, The Hashemite University"
    url: "https://eis.hu.edu.jo/ACUploads/11255/Manual%20-%20Deflection%20of%20Beams.pdf"
  - text: "D. Roylance, Beam Displacements, MIT, 2000"
    url: "https://web.mit.edu/course/3/3.11/www/modules/bdisp.pdf"
  - text: "ME 354 bending laboratory, University of Washington"
    url: "https://courses.washington.edu/me354a/Lab1bend.pdf"
  - text: "AZoM, ASTM A36 Mild/Low Carbon Steel"
    url: "https://www.azom.com/article.aspx?ArticleID=6117"
  - text: "RS PRO metric dial indicator, 10 mm range, 0.01 mm resolution, stock 841-2561"
    url: "https://uk.rs-online.com/web/p/dial-indicators/8412561?gb=a"
---

A beam deflection test rig is a flat bar on two supports, some weights and a dial gauge. With those you can measure Young's modulus of steel on a classroom table, without a tensile testing machine. You hang weights at the middle of the bar, read how far it sinks, and the slope of that graph gives you E.

The rig here uses a 25 x 6 mm mild steel bar over a 600 mm span. At 5 kg the middle should move about 2.45 mm, which is easy to read on a 0.01 mm dial and keeps the steel far below yield.

## Aim: one material constant from one straight line

To build a simply supported beam rig, record midspan deflection for loads from 0 to 5 kg while loading and unloading, find Young's modulus from the least squares slope, and then change the span to test the claim that deflection grows with the cube of L.

## What the beam deflection test rig looks like

<figure class="anim">
<svg width="760" height="480" viewBox="0 0 760 480" fill="none" role="img" aria-label="Front view of a beam deflection test rig: a steel flat bar rests on two round rods 600 mm apart, a hanger yoke at midspan carries slotted weights below the bar, and a dial indicator on a stand touches the flat top of the yoke from above to read the midspan deflection">
<g stroke="#0b2545" stroke-width="2">
<rect x="60" y="410" width="640" height="18" fill="#efe3cf" />
<rect x="512" y="396" width="56" height="14" fill="#c9d3de" />
<rect x="535" y="90" width="10" height="306" fill="#c9d3de" />
<rect x="418" y="104" width="127" height="10" fill="#c9d3de" />
<rect x="135" y="256" width="50" height="154" fill="#e6f6f4" />
<rect x="575" y="256" width="50" height="154" fill="#e6f6f4" />
</g>
<path d="M130 235H630" stroke="#5b7085" stroke-width="1.5" stroke-dasharray="6 5" />
<path d="M130 229L160 235Q380 279 600 235L630 229" stroke="#0b2545" stroke-width="12" />
<path d="M131 229.2L160 235Q380 279 600 235L629 229.2" stroke="#8fb3d9" stroke-width="8" />
<g stroke="#0b2545" stroke-width="2"><circle cx="160" cy="249" r="8" fill="#5b7085" /><circle cx="600" cy="249" r="8" fill="#5b7085" /></g>
<g stroke="#0b2545" stroke-width="2">
<rect x="366" y="245" width="28" height="60" rx="2" fill="#f4c96b" />
<rect x="377" y="305" width="6" height="20" fill="#5b7085" />
<rect x="345" y="325" width="70" height="13" fill="#5b7085" /><rect x="345" y="338" width="70" height="13" fill="#5b7085" /><rect x="345" y="351" width="70" height="13" fill="#5b7085" />
</g>
<g stroke="#0b2545" stroke-width="2">
<rect x="374" y="146" width="12" height="42" fill="#c9d3de" />
<rect x="377.5" y="188" width="5" height="52" fill="#ffffff" />
<circle cx="380" cy="241" r="4" fill="#0b2545" />
<circle cx="380" cy="109" r="40" fill="#ffffff" />
</g>
<g stroke="#0b2545" stroke-width="1.5"><path d="M380 74V81M380 137V144M345 109H352M408 109H415" /></g>
<path d="M380 109L403 91" stroke="#c0392b" stroke-width="2.5" /><circle cx="380" cy="109" r="4" fill="#c0392b" />
<path class="anim-flow" d="M380 366V390" stroke="#c0392b" stroke-width="3" /><path d="M380 403L373 390H387Z" fill="#c0392b" />
<path class="anim-flow" d="M160 395V295" stroke="#13a89e" stroke-width="3" /><path d="M160 281L153 295H167Z" fill="#13a89e" />
<path class="anim-flow" d="M600 395V295" stroke="#13a89e" stroke-width="3" /><path d="M600 281L593 295H607Z" fill="#13a89e" />
<path d="M330 210V228M330 283V265" stroke="#c0392b" stroke-width="2" /><path d="M330 235L326 226H334ZM330 256L326 265H334Z" fill="#c0392b" />
<g stroke="#0b2545" stroke-width="1.5"><path d="M160 432V460M600 432V460M168 452H592" /></g>
<path d="M160 452L170 448V456ZM600 452L590 448V456Z" fill="#0b2545" />
<g font-family="Open Sans Variable, Arial, sans-serif" font-size="14" font-weight="600" fill="#0b2545">
<text x="380" y="58" text-anchor="middle">Dial indicator, 0.01 mm</text>
<text x="556" y="150">Stand</text>
<text x="205" y="222" text-anchor="middle">Unloaded line</text>
<text x="318" y="203" text-anchor="end" fill="#c0392b">Deflection δ</text>
<text x="650" y="240">Flat bar</text>
<text x="405" y="292">Yoke, flat top</text>
<text x="427" y="349">Weights</text>
<text x="394" y="398" fill="#c0392b">P</text>
<text x="196" y="340" fill="#0b7d75">P/2</text>
<text x="636" y="340" fill="#0b7d75">P/2</text>
<text x="127" y="275" text-anchor="end">Rod</text>
<text x="380" y="472" text-anchor="middle">Span L = 600 mm</text>
</g>
</svg>
<figcaption>Front view of the rig, with the deflection drawn much larger than life. The load P pulls down at midspan and each rod pushes up with P/2. The gauge sits above the bar and touches the flat top of the yoke, so it never meets the weights.</figcaption>
</figure>

The gauge position needs some thought, because the hanger and the gauge both want the same point. The Hashemite University manual rests its gauge pin on the flattened part of the rider bolt that carries the load. Our yoke does the same job: its flat top gives the plunger a landing exactly at midspan, and the hook hangs below.

The bar moves away from the plunger as it bends. So the plunger must start pushed in, and it extends as you add weight.

## From a sagging bar to Young's modulus

For a simply supported beam with a point load P at the centre, the deflection at midspan is:

$$
\delta = \frac{P L^3}{48 E I}, \qquad I = \frac{b h^3}{12}
$$

Plot δ against P and you get a straight line through zero. Call its slope s, in mm per newton. Put I into the formula and turn it around:

$$
E = \frac{L^3}{48\,I\,s} = \frac{L^3}{4\,b\,h^3\,s}
$$

With L, b and h in mm and s in mm/N, E comes out in N/mm², which is MPa. For our bar, I = 25 × 6³ / 12 = 450 mm⁴. If you want to know where I comes from, read about the [moment of inertia](/civil-engineering/what-is-moment-of-inertia/) first.

The formula assumes a long, slender bar, small slopes and an elastic material. Our span is 100 times the thickness, and the end slope at 5 kg is only 0.0135. Shear adds about 0.03% to the deflection by our calculation, so we ignore it.

## Will 5 kg damage the bar?

Check this before you hang anything. The [bending moment](/civil-engineering/shear-force-and-bending-moment/) at midspan has two parts, one from the hung mass and one from the bar's own weight.

- **Hung mass:** five 1 kg weights and a 0.5 kg carrier, so P = 5.5 × 9.81 = 53.96 N and PL/4 = 8,093 N mm.
- **Bar weight:** at 7.85 g/cm³ the 600 mm between the supports weighs 0.707 kg, which adds 520 N mm.
- **Section modulus:** Z = bh²/6 = 25 × 6² / 6 = 150 mm³.

The highest bending stress is (8,093 + 520) / 150 = **57.4 MPa**. AZoM lists a yield strength of 250 MPa for ASTM A36 mild steel, so the factor against yield is about 4.35. The bar springs back fully every time. For another bar size, the [beam bending calculator](/resources/free-tools/beam-bending-calculator/) runs the same check.

## Building the rig

1. Cut both support blocks to the same height and square the ends. A difference in height tilts the bar.
2. Cut a shallow groove across the top of each block and fix a 10 mm rod in it. The bar must rest on the rod along a line, free to turn.
3. Screw the blocks to the base board so that the rod centres are 600 mm apart. Measure this at the front and the back edge.
4. Bend the strip into a stirrup that slides over the bar with about 1 mm of clearance each side. File the top flat and fit the hook below.
5. Mark the bar at its centre and 300 mm each side of it. Lay it on the rods with 50 mm hanging over at each end.
6. Slide the yoke to the centre mark and hang the carrier. Check that the weights clear the base board by at least 50 mm.
7. Screw the steel plate behind the bar, stand the magnetic base on it, and bring the gauge over the centre with its plunger vertical.

## Running the test

1. Measure b and h with the caliper at three places along the bar and take the average. Measure the span between the rod centres.
2. Weigh the carrier and each weight. Write down the real masses.
3. Hang the empty carrier. Lower the gauge until the plunger is pushed in by about 5 mm, lock the arm, tap the stand lightly and turn the bezel to zero. The Missouri S&T procedure also zeroes its dials with the weight hanger already on the beam.
4. Add 1 kg gently, let the bar settle and read the dial. Repeat up to 5 kg.
5. Take the weights off one at a time and read the dial at every step again.
6. Check that the dial comes back to zero. If it does not, something slipped or stuck, so find it and repeat the run.
7. Average the loading and unloading readings, then find the slope.

The Missouri S&T instructions suggest about ten equal increments. If you have 0.5 kg weights, use them and get ten steps instead of five.

### Your readings go here

| Added mass (kg) | P (N) | δ loading (mm) | δ unloading (mm) | Mean δ (mm) |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0.00 | | |
| 1 | 9.81 | | | |
| 2 | 19.62 | | | |
| 3 | 29.43 | | | |
| 4 | 39.24 | | | |
| 5 | 49.05 | | | |

Use all six points for the least squares slope, with n = 6:

$$
s = \frac{n\sum P\delta - \sum P \sum \delta}{n\sum P^2 - \left(\sum P\right)^2}
$$

In Excel this is `=SLOPE(deflection_range, load_range)`. Don't work out E from a single reading, because then any error in the zero goes straight into your answer.

## What theory predicts for this bar

These numbers are **calculated, not measured**. They use E = 200 GPa, the AZoM value for A36 steel, with b = 25 mm, h = 6 mm and L = 600 mm exactly.

| Added mass (kg) | P (N) | Calculated δ (mm) | Stress from the added mass (MPa) |
| --- | --- | --- | --- |
| 1 | 9.81 | 0.491 | 9.81 |
| 2 | 19.62 | 0.981 | 19.62 |
| 3 | 29.43 | 1.472 | 29.43 |
| 4 | 39.24 | 1.962 | 39.24 |
| 5 | 49.05 | 2.453 | 49.05 |

The slope is 0.050 mm/N. Put it back into the formula as a check: E = 600³ / (4 × 25 × 6³ × 0.050) = 200,000 MPa. Your own line will have a slightly different slope, and that difference is what your report should discuss.

## Where the error in E comes from

L and h are cubed in the formula, so a small mistake in either counts three times. This budget is our own estimate for the tools in the parts list.

| Quantity | Assumed uncertainty | Effect on E |
| --- | --- | --- |
| Thickness h | 0.02 mm in 6 mm | 3 × 0.33% = 1.0% |
| Deflection | two readings at ±0.008 mm each, over 2.45 mm | 0.65% |
| Span L | 1 mm in 600 mm | 3 × 0.17% = 0.5% |
| Masses | 5 g in 1 kg | 0.5% |
| Width b | 0.02 mm in 25 mm | 0.08% |

If every error pushed the same way, the total would be 2.7%. Combined as a root sum of squares it is about 1.4%. The ±0.008 mm is the accuracy RS lists for its 10 mm dial indicator.

Measure the thickness yourself. If the bar is really 5.9 mm thick and you type 6 mm, your E comes out 4.9% too low, more than everything in the table put together.

The gauge matters too. Virginia Tech's manual warns that the indicator spindle presses on the beam and that indicators can stick, which is why you tap the stand and read in both directions.

## Second experiment: prove the cube law

Move the blocks closer, keep the same bar and 5 kg, and compare. The values are again calculated for E = 200 GPa.

| Setup | δ at 5 kg (mm) | Compared with the first test |
| --- | --- | --- |
| Span 600 mm, bar flat | 2.453 | 1 |
| Span 500 mm, bar flat | 1.419 | 0.579 |
| Span 400 mm, bar flat | 0.727 | 0.296 |
| Span 600 mm, bar on edge | 0.141 | 0.058 |

Plot δ against L³ for the three spans and look for a straight line. In the last row the bar stands on its 6 mm edge, so its depth is 25 mm and I rises from 450 to 7,812.5 mm⁴. The same steel is now 17.4 times stiffer.

Treat the on-edge test as a demonstration. The movement is only 14 dial divisions, too few for a good E, and the bar needs side guides that stop it falling over without gripping it. The yoke also has to be remade for the taller section.

## Keep your feet out of the way

- Wear closed shoes and put a tray of sand or a folded cloth under the weights.
- Add weights by hand, one at a time. A dropped weight can overload the bar and the gauge.
- Fix the board to the table with two clamps so the rig cannot tip.
- File the cut ends of the bar and the yoke.
- Don't go above 5 kg without repeating the stress check, and stop before the dial reaches the end of its travel.

## Questions the examiner may ask

**1. Why do you use the slope and not one reading?**
The slope uses every point and does not depend on the zero. A wrong zero shifts the whole line up or down but leaves the slope alone.

**2. Why do you take readings while unloading?**
If the bar is elastic and nothing sticks, both sets agree. A gap between them points to friction, a slipping support or a sticky gauge.

**3. Which dimension must be measured most carefully?**
The thickness. It is cubed, and it is also the smallest length, so the same 0.02 mm matters far more on 6 mm than on 25 mm.

**4. Why does the bar rest on round rods?**
A simple support must let the beam rotate. If the ends were clamped, the bar would be stiffer and the 48 in the formula would be wrong.

**5. What happens to the deflection if the span is doubled?**
It becomes eight times as large, because δ depends on L³.

**6. Would a stronger steel bend less?**
No. Deflection depends on E, not on yield strength. See [stress and strain](/mechanical-engineering/stress-and-strain/) for the difference.

## What this rig cannot tell you

The rig gives E in bending for one bar, and it assumes the thickness is uniform along the length. It says nothing about yield strength, because the test stops well short of it. A board that flexes or a stand that leans also adds to the reading, so press the empty board near the stand and see whether the dial moves before you trust your results.
