---
title: "PLC Counters: CTU, CTD and CTUD on a Carton Packing Line"
description: "PLC counters CTU, CTD and CTUD explained with the IEC 61131-3 code, a timing chart and a carton packing station you build step by step, with a practice task."
pubDate: 2026-12-17
reviewedDate: 2026-12-17
discipline: automation-robotics
subcategory: plc
series: plc-programming
order: 5
difficulty: beginner
focusKeyword: "PLC counters"
image: { src: /images/featured/plc-counters-ctu-ctd-ctud.webp, alt: "PLC Counters: CTU, CTD and CTUD on a Carton Packing Line: featured diagram" }
tags: [plc, plc-counters, ctu, ctd, ctud, ladder-logic, plc-basics]
references:
  - text: "IEC 61131-3:2013 Programmable controllers, Part 3: Programming languages"
  - text: "matiec IEC 61131-3 compiler, standard library counter.txt (CTU, CTD, CTUD and their DINT, LINT, UDINT and ULINT versions), based on the final draft of IEC 61131-3 2nd edition, as shipped in OpenPLC v3"
    url: "https://github.com/thiagoralves/OpenPLC_v3/blob/master/utils/matiec_src/lib/counter.txt"
  - text: "matiec IEC 61131-3 compiler, standard library edge_detection.txt (R_TRIG and F_TRIG), as shipped in OpenPLC v3"
    url: "https://github.com/thiagoralves/OpenPLC_v3/blob/master/utils/matiec_src/lib/edge_detection.txt"
  - text: "matiec IEC 61131-3 compiler, standard_FB.txt, list of the standard function blocks, as shipped in OpenPLC v3"
    url: "https://github.com/thiagoralves/OpenPLC_v3/blob/master/utils/matiec_src/lib/standard_FB.txt"
---

PLC counters answer a question timers cannot: how many times has this happened? A photo-eye on a packing line sees a box, then sees nothing, then sees the next box. The program has to turn that flicker into a number it can act on, such as "twelve boxes, the carton is full".

In [lesson 4](/tutorials/plc-programming/plc-timers-ton-tof-tp/) you gave the conveyor a jam alarm and a start horn. Now the same belt feeds a carton station. You will add three counters, one of each IEC type, and you will see exactly what they do inside by reading their code.

<div class="key key-sa"><b class="key-t">Short answer</b>

PLC counters are IEC 61131-3 function blocks that change a count value CV by one on each rising edge of an input.

- CTU counts up; Q is on when CV reaches PV.
- CTD counts down from PV; Q is on at zero.
- CTUD does both, with QU and QD.
- Each counter needs its own instance.

</div>

## The carton station, in three sentences

Boxes arrive one at a time and drop into an open carton. After 12 boxes the carton is full, the infeed belt stops and the operator pushes the carton away. Empty cartons come from a magazine that holds 50, and a short buffer belt in front of the station holds at most 8 boxes.

Each sentence hides a counting job, and each job suits a different block:

| Job | What is counted | Block | Preset |
| --- | --- | --- | --- |
| Stop the infeed when the carton holds 12 boxes | Boxes into the carton | CTU | PV = 12 |
| Warn when the carton magazine is empty | Cartons taken out of a full magazine | CTD | PV = 50 |
| Know whether the buffer is full or empty | Boxes in, boxes out | CTUD | PV = 8 |

Three new inputs join the I/O list from lessons 3 and 4. BOX_EYE on I0.5 reads 1 while a box blocks its beam at the carton. CARTON_AWAY on I0.6 is a sensor that reads 1 once the full carton has left. BUF_OUT on I0.7 is a photo-eye at the exit of the buffer belt.

## Why a counter must see an edge

A box takes a fraction of a second to pass BOX_EYE, but your PLC scans every few milliseconds. The eye is therefore 1 for many scans in a row. If the counter added one on every scan where the input is 1, a single box would count as dozens.

So every IEC counter counts only on a rising edge: the one scan where the input changes from 0 to 1. Inside the block this job is done by a standard function block called R_TRIG. Its whole program is two lines:

```
Q := CLK AND NOT M;
M := CLK;
```

M remembers the input from the previous call. Q is true only when the input is 1 now and was 0 last time, and that happens in one scan only. A counter that is called once per scan therefore adds one per box, however long the box sits under the eye.

There is a catch hidden in this. The eye must be seen at 0 in at least one scan between two boxes. If the gap between boxes is shorter than a scan, two boxes merge into one long pulse and the count comes out low.

## Reading the CTU code line by line

The counter blocks in the open source matiec compiler, which is used by OpenPLC, were written from the final draft of IEC 61131-3, 2nd edition. Here is the body of CTU:

```
CU_T(CU);
IF R THEN CV := 0;
ELSIF CU_T.Q AND (CV < PV) THEN CV := CV + 1;
END_IF;
Q := (CV >= PV);
```

Four things follow from those five lines.

1. The count input CU goes through an R_TRIG instance named CU_T, so only rising edges count.
2. R is checked first. While R is 1 the counter is held at zero, and count pulses in those scans are ignored.
3. In this code CV stops rising once it equals PV. Vendor blocks may let CV run past PV up to the limit of their data type, so check your PLC manual before you rely on either behaviour.
4. Q is a comparison, worked out on every call. It is 1 whenever CV is at or above PV, and it drops as soon as CV falls below.

CTD mirrors CTU. Its inputs are CD and LD instead of CU and R. LD loads CV with PV, a rising edge on CD subtracts one while CV is above 0, and Q is CV <= 0.

CTUD has all four inputs: CU, CD, R and LD. R wins over LD, and LD wins over counting. It has two outputs, QU = (CV >= PV) and QD = (CV <= 0). In the plain blocks PV and CV are of type INT. The same library also offers CTU_DINT, CTU_LINT, CTU_UDINT and CTU_ULINT, with matching CTD and CTUD versions, for bigger counts.

The timing chart shows a CTU with PV = 4 doing exactly what the code says.

<figure class="anim">
<svg width="820" height="400" viewBox="0 0 820 400" fill="none" role="img" aria-label="Timing chart of an IEC 61131-3 CTU up counter with preset PV equal to 4. The count input CU gives four pulses; CV steps from 0 to 1, 2, 3 and 4 on each rising edge. Output Q turns on when CV reaches 4. A pulse on the reset input R sets CV back to 0 and Q turns off. Two more CU pulses then take CV to 1 and 2 while Q stays off." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="400" fill="#ffffff"/>
<text x="410" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">CTU with PV = 4: count, reach preset, reset</text>
<g font-size="13" font-weight="700" fill="#0b2545" text-anchor="end"><text x="130" y="76">CU</text><text x="130" y="146">R</text><text x="130" y="250">CV</text><text x="130" y="326">Q</text></g>
<g font-size="11" fill="#4a5a6a" text-anchor="end"><text x="130" y="90">count input</text><text x="130" y="160">reset</text><text x="130" y="264">count value</text><text x="130" y="340">CV &gt;= PV</text></g>
<g fill="#13a89e" fill-opacity="0.16"><rect class="anim-blink anim-d2" x="400" y="302" width="100" height="22"/></g>
<g stroke="#0b2545" stroke-width="2" fill="none">
<path d="M150 82H190V62H220V82H260V62H290V82H330V62H360V82H400V62H430V82H580V62H610V82H650V62H680V82H760"/>
<path d="M150 152H500V132H530V152H760"/>
</g>
<g stroke="#13a89e" stroke-width="2.4" fill="none">
<path d="M150 270H190V255H260V240H330V225H400V210H500V270H580V255H650V240H760"/>
<path d="M150 324H400V304H500V324H760"/>
</g>
<g stroke="#f5a400" stroke-width="1.5" stroke-dasharray="4 4"><path d="M190 62V270M260 62V255M330 62V240M400 62V324M500 132V324M580 62V270M650 62V255"/></g>
<g font-size="12" font-weight="700" fill="#0b2545" text-anchor="middle"><text x="170" y="264">0</text><text x="225" y="249">1</text><text x="295" y="234">2</text><text x="365" y="219">3</text><text x="450" y="204">4</text><text x="540" y="264">0</text><text x="615" y="249">1</text><text x="705" y="234">2</text></g>
<g font-size="11" fill="#b07400"><text x="408" y="114">4th edge: CV = PV</text><text x="493" y="141" text-anchor="end">R sets CV = 0</text></g>
<g stroke="#0b2545" stroke-width="1.5"><path d="M150 358H760"/></g>
<g font-size="11" fill="#1c2b3a" text-anchor="middle"><text x="455" y="374">scans, left to right (not to scale)</text></g>
<g font-size="12" fill="#1c2b3a"><text x="40" y="394">Navy: inputs. Teal: CV and Q. Dashed lines mark the rising edges that change CV. Q is shaded while true.</text></g>
</svg>
<figcaption>A CTU up counter with PV = 4. Each rising edge of CU adds one to CV, Q turns on at the fourth edge, and the reset pulse clears both.</figcaption>
</figure>

## Building the carton station rungs

Open your lesson 4 program and add the counters below. Give each one its own instance name, because the instance holds CV and the edge memory of R_TRIG.

1. **Box counter with CTU.** Put a normally open BOX_EYE contact on the CU input of a CTU instance named C_BOX, with PV = 12. Wire a normally open CARTON_AWAY contact to its R input.
2. **Stop the infeed when the carton is full.** Add a normally closed C_BOX.Q contact in the series part of the forward motor rung from lesson 3, next to STOP_PB and OL. At the twelfth box Q turns on, the series path opens and the seal-in drops.
3. **Let the reset clear the stop.** When the operator pushes the carton away, CARTON_AWAY goes to 1, C_BOX is held at CV = 0 and Q drops. The belt does not restart by itself, because its seal-in opened. The operator presses FWD for the next carton.
4. **Magazine counter with CTD.** Feed a pulse that marks "carton taken from magazine" into the CD input of a CTD instance named C_MAG, with PV = 50. Put a "magazine refilled" push button on LD. Drive a MAG_EMPTY lamp from C_MAG.Q.
5. **Buffer counter with CTUD.** Instance C_BUF, PV = 8. Connect the buffer entry eye to CU and BUF_OUT to CD. Use C_BUF.QU to stop the belt that feeds the buffer, and drive a BUFFER_EMPTY lamp from C_BUF.QD.
6. **Load the magazine counter at power up.** A CTD starts at CV = 0, so Q is already on before any carton has been taken. Press the refill button once after commissioning, or the lamp will claim an empty magazine.
7. **Check each instance appears once.** C_BOX, C_MAG and C_BUF each sit in one rung only. Two rungs calling the same instance would give it two different CU signals in one scan, the counter version of the duplicate coil from lesson 3.

### What CTUD does with two edges at once

Look again at the buffer. If a box enters at the exact moment another leaves, both CU and CD have a rising edge in the same scan. The reference code checks for this case and does nothing: CV stays where it was. That is the right answer, since the buffer still holds the same number of boxes.

R and LD have an order too. In CTUD, R is tested first, then LD. If both are 1 in the same scan, CV ends at 0.

## A quick check on the numbers

Say the buffer starts empty. Seven boxes enter and three leave, with no two edges in the same scan. CV = 0 + 7 minus 3 = 4. QU is off because 4 is below 8, and QD is off because 4 is above 0.

Now five more boxes enter and none leave. CV would reach 9, but the code only adds one while CV is below PV, so in this library CV stops at 8 and QU turns on. The fifth box is still physically on the belt. That is why QU must stop the feeding belt before the buffer overflows, and why you should check whether your own PLC counts past PV.

## Practice task: count the cartons

Use the program you have just built and the reference code above.

1. During one carton, a box stops under BOX_EYE for 2 s before it drops in. How many counts does C_BOX add for that box?
2. The operator pushes a full carton away while a new box is already blocking BOX_EYE, and CARTON_AWAY and BOX_EYE are both 1 in the same scan. What is C_BOX.CV after that scan?
3. A technician refills the magazine and presses the refill button, then 18 cartons are taken out. What is C_MAG.CV, and is MAG_EMPTY on?
4. At the buffer, 6 boxes have entered and 6 have left since start up, and none of the edges coincided. State CV, QU and QD.

**Answer**

1. One. The eye goes from 0 to 1 once, and R_TRIG gives a single scan of Q. The 2 s it then stays at 1 add nothing.
2. Zero. R is tested before CU in the code, so the reset wins and that count is lost. When the eye goes to 0 and back to 1 for the next box, counting starts again, but the box that arrived during the reset is missing. A cleaner design resets C_BOX only while BOX_EYE is clear.
3. LD sets CV to 50. Eighteen rising edges on CD take it to 50 minus 18 = 32. Q is CV <= 0, which is false, so MAG_EMPTY is off.
4. CV = 0 + 6 minus 6 = 0. QD = (CV <= 0) is on, QU = (CV >= 8) is off. The buffer is empty.

## Where to go next

- [PLC ladder logic basics with examples](/automation-robotics/plc-ladder-logic/) shows counters next to timers, compare and math instructions.
- [Lesson 4: PLC timers](/tutorials/plc-programming/plc-timers-ton-tof-tp/) built the jam alarm on the same conveyor.
- [Lesson 2: PLC inputs and outputs](/tutorials/plc-programming/plc-inputs-and-outputs/) explains how a photo-eye such as BOX_EYE is wired to a digital input.
- [Sensors and actuators](/automation-robotics/sensors-and-actuators/) covers the photo-eyes that feed most counters.
- [HMI design best practices](/automation-robotics/hmi-design-best-practices/) helps you show CV and the magazine alarm to the operator.
