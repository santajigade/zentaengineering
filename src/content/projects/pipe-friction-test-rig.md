---
title: "Pipe Friction Test Rig to Measure the Friction Factor"
description: "Build a pipe friction test rig with a constant head tank, a 10 mm copper tube and two piezometers, then find the Darcy friction factor from timed flow."
pubDate: 2026-12-24
reviewedDate: 2026-12-24
discipline: mechanical-engineering
subcategory: fluid-mechanics
level: diploma
focusKeyword: "pipe friction test rig"
image: { src: /images/featured/pipe-friction-test-rig.webp, alt: "Pipe Friction Test Rig to Measure the Friction Factor: featured diagram" }
math: true
tags: [pipe-friction, darcy-weisbach, friction-factor, piezometer, fluid-mechanics, student-project]
components:
  - name: "Copper tube (test pipe)"
    spec: "12 mm outside diameter, 1 mm wall, so 10 mm bore; 2 m long, straight, with no dents"
    qty: 1
  - name: "Constant head tank"
    spec: "Plastic container of about 20 L with a 25 mm overflow pipe standing inside it"
    qty: 1
  - name: "Supply pump"
    spec: "Small submersible pump that delivers more than 10 L/min at 2 m head, sitting in a sump bucket"
    qty: 1
  - name: "Piezometer tubes"
    spec: "Clear PVC or acrylic, about 8 mm bore, 1.8 m long"
    qty: 2
  - name: "Tapping nipples"
    spec: "Short brass or copper nipples to suit the piezometer tubing, soldered over 1.5 mm holes"
    qty: 2
  - name: "Flow control valve"
    spec: "Ball valve or gate valve for 12 mm tube, fitted downstream of the test length"
    qty: 1
  - name: "Air bleed valve"
    spec: "Small needle valve or tap on top of the pipe near the outlet end"
    qty: 1
  - name: "Back board and scale"
    spec: "Plywood about 2.2 m x 0.6 m, with a 2 m steel tape or printed millimetre scale behind the piezometers"
    qty: 1
  - name: "Measuring bucket"
    spec: "Graduated container of 5 L or more, or a 10 L bucket on a kitchen scale"
    qty: 1
  - name: "Stopwatch and thermometer"
    spec: "Stopwatch reading to 0.1 s; thermometer reading to 1 °C for the water temperature"
    qty: 1
references:
  - text: "Experiment #4: Energy Loss in Pipes, Applied Fluid Mechanics Lab Manual, University of Texas at Arlington"
    url: "https://uta.pressbooks.pub/appliedfluidmechanics/chapter/experiment-4/"
  - text: "C. Wassgren, Chapter 11: Pipe Flows, ME 309 notes, Purdue University"
    url: "https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf"
  - text: "Chapter 8 summary: Flow in Pipes, Fluid Mechanics, McGraw-Hill"
    url: "https://highered.mheducation.com/sites/dl/free/0072472367/211345/chp8_summ.pdf"
---

A pipe friction test rig shows you, with a ruler and a stopwatch, how much head water loses just by rubbing along a pipe wall. You run water through a straight tube at a steady rate, read two water columns a known distance apart, and the difference between them is the friction loss. From that one height and the flow rate you get the Darcy friction factor.

This build uses a 10 mm bore copper tube with tappings 1.0 m apart, fed from a tank whose level never changes. The sizes are our own design choice. They give head losses from about 30 mm to about 290 mm, which you can read on a plain millimetre scale.

## Aim

To build a horizontal pipe rig with a constant head supply, measure the head loss over a 1.0 m test length at ten flow rates, work out the friction factor at each one, and compare it with the Blasius equation for a smooth pipe.

## The rig at a glance

<figure class="anim">
<svg width="760" height="470" viewBox="0 0 760 470" fill="none" role="img" aria-label="Pipe friction test rig: a constant head tank with an overflow feeds a pipe that drops down and runs horizontally; two piezometer tubes rise from tappings 1.0 m apart, the downstream column standing lower by the head loss hL; a flow control valve after the test length leads to an outlet over a measuring bucket timed with a stopwatch">
<rect x="40" y="70" width="150" height="80" fill="#dbeefa" />
<rect x="40" y="40" width="150" height="110" stroke="#0b2545" stroke-width="2" />
<path d="M70 70H190" stroke="#1f6fb2" stroke-width="2" />
<path d="M168 150V66" stroke="#0b2545" stroke-width="5" />
<path d="M168 150V178" stroke="#0b2545" stroke-width="5" />
<path class="anim-flow" d="M168 68V178" stroke="#ffffff" stroke-width="1.5" />
<path d="M168 190L162 178H174Z" fill="#1f6fb2" />
<path d="M10 22H120V40" stroke="#0b2545" stroke-width="5" />
<path class="anim-flow" d="M10 22H120V40" stroke="#ffffff" stroke-width="1.5" />
<path d="M100 150V360H660V400" stroke="#0b2545" stroke-width="10" stroke-linejoin="round" />
<path d="M100 150V360H660V400" stroke="#9cc9ee" stroke-width="5" stroke-linejoin="round" />
<path class="anim-flow" d="M100 152V360H660V398" stroke="#ffffff" stroke-width="1.5" />
<rect x="256" y="60" width="8" height="295" fill="#ffffff" stroke="#0b2545" stroke-width="1.5" />
<rect x="257" y="150" width="6" height="205" fill="#5aa9e6" />
<rect x="496" y="60" width="8" height="295" fill="#ffffff" stroke="#0b2545" stroke-width="1.5" />
<rect x="497" y="230" width="6" height="125" fill="#5aa9e6" />
<path d="M190 70H560" stroke="#5b7085" stroke-width="1.2" stroke-dasharray="6 5" />
<path d="M264 150H560" stroke="#c0392b" stroke-width="1.2" stroke-dasharray="4 4" />
<path d="M504 230H560" stroke="#c0392b" stroke-width="1.2" stroke-dasharray="4 4" />
<path d="M548 158V222" stroke="#c0392b" stroke-width="2" />
<path d="M548 150L543 160H553ZM548 230L543 220H553Z" fill="#c0392b" />
<path d="M585 348L615 372V348L585 372Z" fill="#f4c96b" stroke="#0b2545" stroke-width="2" />
<path d="M600 360V334M590 334H610" stroke="#0b2545" stroke-width="2" />
<path d="M612 405H708L700 445H620Z" fill="#dbeefa" stroke="#0b2545" stroke-width="2" />
<circle cx="728" cy="350" r="18" fill="#ffffff" stroke="#0b2545" stroke-width="2" />
<path d="M728 350L736 340M728 328V322M722 322H734" stroke="#0b2545" stroke-width="2" />
<g stroke="#0b2545" stroke-width="1.2"><path d="M100 380V398M260 372V398M500 372V398M104 390H256M264 390H496" /></g>
<path d="M260 390L250 386V394ZM500 390L490 386V394ZM100 390L110 386V394ZM260 390L270 386V394" fill="#0b2545" />
<g font-family="Open Sans Variable, Arial, sans-serif" font-size="13" font-weight="600" fill="#0b2545">
<text x="12" y="14">Supply from pump</text>
<text x="115" y="104" text-anchor="middle">Constant</text>
<text x="115" y="120" text-anchor="middle">head tank</text>
<text x="176" y="208">Overflow to sump</text>
<text x="260" y="52" text-anchor="middle">Piezometer 1</text>
<text x="500" y="52" text-anchor="middle">Piezometer 2</text>
<text x="380" y="88" text-anchor="middle" fill="#5b7085">Tank level (zero flow)</text>
<text x="556" y="196" fill="#c0392b">hL</text>
<text x="180" y="414" text-anchor="middle">Inlet run 0.5 m</text>
<text x="380" y="414" text-anchor="middle">Test length L = 1.0 m</text>
<text x="600" y="326" text-anchor="middle">Control valve</text>
<text x="660" y="463" text-anchor="middle">Measuring bucket</text>
<text x="728" y="390" text-anchor="middle">Stopwatch</text>
<text x="380" y="345" text-anchor="middle">10 mm bore copper tube</text>
</g>
</svg>
<figcaption>Water flows from the constant head tank through a 0.5 m inlet run and the 1.0 m test length, then through the control valve into the bucket. The drop between the two piezometer columns is the friction head loss hL. The column heights are drawn larger than life.</figcaption>
</figure>

The overflow keeps the tank level fixed, so the flow through the pipe depends only on the valve setting. The valve sits after the test length on purpose: the test pipe then stays full and under pressure, and air cannot get in through the tappings.

Both piezometers are taller than the tank level. At zero flow both columns rise to that level, so they can never overflow.

## Why two water columns give the friction factor

Write the energy equation between the two tappings, as the UTA manual does:

$$
\frac{p_{in}}{\gamma} + \frac{v_{in}^2}{2g} + z_{in} = \frac{p_{out}}{\gamma} + \frac{v_{out}^2}{2g} + z_{out} + h_L
$$

The pipe is horizontal and has one bore, so z and v are the same at both tappings. All that is left is the drop in pressure head, which is exactly the difference between the two columns:

$$
h_L = \frac{p_{in} - p_{out}}{\gamma}
$$

The [Darcy-Weisbach equation](/mechanical-engineering/what-is-darcy-weisbach-equation/) ties that loss to the flow:

$$
h_L = f\,\frac{L}{D}\,\frac{v^2}{2g} \quad\Rightarrow\quad f = \frac{2\,g\,D\,h_L}{L\,v^2}
$$

The velocity comes from the timed volume, v = Q / (πD²/4), and the [Reynolds number](/mechanical-engineering/reynolds-number/) from Re = vD/ν. Two reference curves are then plotted for comparison:

- **Laminar flow:** f = 64/Re, the Hagen-Poiseuille result. The Purdue notes give laminar flow below Re of about 2300.
- **Smooth pipe, turbulent:** the Blasius equation, f = 0.316 Re to the power of minus 0.25.

Between about 2300 and 4000 the flow is transitional, and neither curve holds.

<details class="zmore"><summary>Why does the inlet run need to be 0.5 m?</summary><div class="zmore-b">

Water coming out of the tank needs some distance before its velocity profile settles. The Purdue notes give this entrance length as about 4.4 Re^(1/6) diameters for turbulent flow. At Re = 14,000 that is about 22 diameters, or 0.22 m in our tube, so 0.5 m (50 diameters) is enough with room to spare.

Laminar flow needs much more: about 0.06 Re diameters, which is 1.2 m at Re = 2000. That is one reason this rig is meant for the turbulent range.

</div></details>

## Building it

<div class="zsteps">

1. **Cut the tube.** Cut a 2 m length of 12 x 1 mm copper and deburr the ends inside and out, so nothing disturbs the flow.

2. **Mark the tappings.** Mark the first tapping 0.5 m from the inlet end and the second exactly 1.0 m further on. Measure between the hole centres.

3. **Drill clean holes.** Drill 1.5 mm holes square to the tube, then remove every burr from the inside with a fine round file. A burr at a tapping changes the reading.

4. **Fit the nipples.** Solder a short nipple over each hole and check that solder has not run into the bore.

5. **Mount the board.** Fix the board upright and clamp the tube horizontally about 0.3 m above its lower edge. Check it with a spirit level.

6. **Set the tank.** Mount the tank so its overflow lip is about 1.5 m above the tube centreline, and join its outlet to the inlet end with a vertical drop pipe.

7. **Fit the piezometers.** Push the clear tubes onto the nipples, run them straight up the board and fix the scale behind them with zero at the tube centreline.

8. **Finish the outlet.** Fit the control valve after the test length, the air bleed on top of the pipe near the outlet, and a short downturned spout over the bucket.

9. **Close the loop.** Put the pump in the sump, run its delivery into the tank top and route the overflow back to the sump.

</div>

## Test procedure

<div class="zsteps">

1. **Fill and purge.** Start the pump, open the valve and let water run until no bubbles leave the spout. Open the air bleed to clear trapped air, then close it.

2. **Take the zero reading.** Close the control valve. Both columns should settle at the tank level. Any difference now is an offset to subtract later.

3. **Set the highest flow.** Open the valve fully and wait for the columns to stop moving. Read both columns.

4. **Time the flow.** Collect water for a measured time, or time how long the bucket takes to reach 5 L.

5. **Step down.** Close the valve a little at a time to get ten flow rates in all, from the highest down to the one where hL is about 30 mm, as the UTA manual suggests.

6. **Record the temperature.** Read the water temperature at the start and end, and use it to look up the kinematic viscosity.

</div>

If you use a differential pressure gauge in place of the piezometers, convert with 1 bar = 10.2 m of water.

### Your readings

| Run | Volume (L) | Time (s) | Column 1 (mm) | Column 2 (mm) | hL (mm) | v (m/s) | Re | f measured | f Blasius |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | | |
| 2 | | | | | | | | | |
| 3 | | | | | | | | | |
| ... | | | | | | | | | |
| 10 | | | | | | | | | |

## What the numbers should look like

The table below is **calculated, not measured**. It shows what this rig should read if the tube behaves as a smooth pipe and follows Blasius. We assume water at about 20 °C with ν = 1.0 x 10⁻⁶ m²/s; use the value for your own measured temperature.

| Re | v (m/s) | Q (L/min) | Time for 5 L (s) | f Blasius | hL over 1.0 m (mm) |
| --- | --- | --- | --- | --- | --- |
| 4,000 | 0.40 | 1.89 | 159.2 | 0.0397 | 32.4 |
| 6,000 | 0.60 | 2.83 | 106.1 | 0.0359 | 65.9 |
| 8,000 | 0.80 | 3.77 | 79.6 | 0.0334 | 109.0 |
| 10,000 | 1.00 | 4.71 | 63.7 | 0.0316 | 161.1 |
| 12,000 | 1.20 | 5.66 | 53.1 | 0.0302 | 221.6 |
| 14,000 | 1.40 | 6.60 | 45.5 | 0.0291 | 290.2 |

The lowest row gives about 32 mm, close to the 30 mm lower limit. The highest gives under 0.3 m, so the drop always fits on the board.

### Working one run through

These are example readings, used to show the calculation.

- **Given:** 5.0 L collected in 64.0 s; hL = 160 mm; D = 10 mm; L = 1.0 m; ν = 1.0 x 10⁻⁶ m²/s.
- **Flow:** Q = 0.005 / 64.0 = 7.81 x 10⁻⁵ m³/s.
- **Velocity:** area = π x 0.01² / 4 = 7.854 x 10⁻⁵ m², so v = 0.995 m/s.
- **Reynolds number:** Re = 0.995 x 0.01 / 1.0 x 10⁻⁶ = 9,950, turbulent.
- **Friction factor:** f = 2 x 9.81 x 0.01 x 0.160 / (1.0 x 0.995²) = 0.0317.
- **Blasius at the same Re:** 0.316 x 9,950 to the power of minus 0.25 = 0.0316.

The two agree within about 0.3%, as they should for a smooth drawn tube. The Purdue roughness table gives 0.0015 mm for drawn tubing, so ε/D here is only 0.00015.

Plot f against Re on log scales for all ten runs, and draw the Blasius line on the same axes. In the UTA manual the report also asks you to fit your own f = K Re^n and compare K and n with Blasius.

## Safety notes

- Keep the pump, its cable and the socket away from the sump and the spout. Use an RCD protected socket.
- Mount the tank firmly. Twenty litres at 1.5 m height is heavy enough to hurt someone if it falls.
- Mop up spills straight away so nobody slips on a wet floor.
- Do not use a mercury manometer. The UTA lab swapped its water over mercury manometers for a pressure gauge because mercury is hazardous.
- Let soldered joints cool before you handle the tube.

## Viva questions

<details class="zmore"><summary>Show the questions and answers</summary><div class="zmore-b">

**1. Why does the drop between the columns equal the friction loss?**
The pipe is horizontal and has one bore, so elevation and velocity head are the same at both tappings. Only the pressure head changes, and the columns show pressure head directly.

**2. Why is the control valve after the test length?**
So the test pipe stays full and above atmospheric pressure. A valve before it could leave the pipe partly empty and let air in at the tappings.

**3. Why must the air be purged?**
A bubble in a piezometer line or at a tapping gives a false column height.

**4. What happens to f as Re rises in a smooth pipe?**
It falls. Blasius gives 0.0397 at Re = 4,000 and 0.0291 at Re = 14,000.

**5. Why can this rig not test laminar flow well?**
At Re = 1,500 the loss over 1.0 m would be only about 5 mm, too small to read, and the flow would need about 1.2 m of inlet run to develop.

**6. Why is the zero reading taken with the valve closed?**
With no flow, there is no loss, so both columns must match. Any difference is a reading offset to correct.

</div></details>

## Limits of this rig

The rig gives f for one smooth tube over roughly Re = 4,000 to 14,000. It cannot show the fully rough zone of the Moody chart, where the Purdue notes say f depends strongly on relative roughness and weakly on Re. To see that, you would need a rough pipe such as galvanized iron, which the same table lists at 0.15 mm.

Timing by hand limits accuracy at the high flows. Collect for at least 45 s, and repeat each run to check the result. For the theory behind the energy balance, read the [Bernoulli equation](/mechanical-engineering/bernoulli-equation/) article.
