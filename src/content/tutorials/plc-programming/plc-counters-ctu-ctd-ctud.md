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

CTUD has all four inputs: CU, CD, R and LD. R wins over LD, and LD wins over counting.

It has two outputs, QU = (CV >= PV) and QD = (CV <= 0). In the plain blocks PV and CV are of type INT. The same library also offers CTU_DINT, CTU_LINT, CTU_UDINT and CTU_ULINT, with matching CTD and CTUD versions, for bigger counts.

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

Open your lesson 4 program and add three counters. Each one gets its own instance name, because the instance holds CV and the edge memory of R_TRIG.

| Instance | Block | PV | Count input | Reset or load | Output used |
| --- | --- | --- | --- | --- | --- |
| C_BOX | CTU | 12 | BOX_EYE on CU | CARTON_AWAY on R | Q stops the infeed |
| C_MAG | CTD | 50 | "carton taken from magazine" pulse on CD | "magazine refilled" push button on LD | Q drives MAG_EMPTY |
| C_BUF | CTUD | 8 | Buffer entry eye on CU, BUF_OUT on CD | none | QU stops the feeding belt, QD drives BUFFER_EMPTY |

<figure>
<svg width="820" height="600" viewBox="0 0 820 600" fill="none" role="img" aria-label="Ladder diagram of the carton station. Rung 1: BOX_EYE on the CU input and CARTON_AWAY on the R input of CTU counter C_BOX with PV 12. Rung 2: a carton taken pulse on CD and a refill button on LD of CTD counter C_MAG with PV 50, whose Q drives the MAG_EMPTY lamp. Rung 3: the buffer entry eye on CU and BUF_OUT on CD of CTUD counter C_BUF with PV 8; QU stops the buffer feed belt and QD drives the BUFFER_EMPTY lamp. Rung 4: the forward motor rung with FWD_PB and its KM1_FWD seal-in, STOP_PB, OL and a new normally closed C_BOX.Q contact before the KM1_FWD coil." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="600" fill="#fff"/>
<text x="410" y="24" font-size="15" fill="#0b2545" text-anchor="middle" font-weight="700">Carton station: three counter rungs and the forward motor rung</text>
<path d="M40 40L40 560" stroke="#0b2545" stroke-width="3"/>
<path d="M780 40L780 560" stroke="#0b2545" stroke-width="3"/>
<path d="M40 95H124" stroke="#0b2545" stroke-width="2"/>
<path d="M124 84V106M136 84V106" stroke="#0b2545" stroke-width="2.4"/>
<text x="130" y="78" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">BOX_EYE</text>
<path d="M136 95H330" stroke="#0b2545" stroke-width="2"/>
<path d="M40 125H214" stroke="#0b2545" stroke-width="2"/>
<path d="M214 114V136M226 114V136" stroke="#0b2545" stroke-width="2.4"/>
<text x="220" y="108" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">CARTON_AWAY</text>
<path d="M226 125H330" stroke="#0b2545" stroke-width="2"/>
<rect x="330" y="70" width="140" height="90" rx="4" fill="#eef6f5" stroke="#13a89e" stroke-width="2"/>
<text x="400.0" y="62" font-size="12" fill="#0b2545" text-anchor="middle" font-weight="700">C_BOX</text>
<text x="400.0" y="150" font-size="11" fill="#4a5a6a" text-anchor="middle">PV = 12</text>
<text x="400.0" y="119.0" font-size="13" fill="#13a89e" text-anchor="middle" font-weight="700">CTU</text>
<text x="336" y="99" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">CU</text>
<text x="336" y="129" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">R</text>
<text x="464" y="99" font-size="11" fill="#0b2545" text-anchor="end" font-weight="700">Q</text>
<path d="M470 95H520" stroke="#0b2545" stroke-width="2"/>
<text x="528" y="99" font-size="11" fill="#4a5a6a" text-anchor="start">C_BOX.Q: used in the forward rung below</text>
<path d="M40 215H124" stroke="#0b2545" stroke-width="2"/>
<path d="M124 204V226M136 204V226" stroke="#0b2545" stroke-width="2.4"/>
<text x="130" y="198" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">carton taken</text>
<path d="M136 215H330" stroke="#0b2545" stroke-width="2"/>
<path d="M40 245H214" stroke="#0b2545" stroke-width="2"/>
<path d="M214 234V256M226 234V256" stroke="#0b2545" stroke-width="2.4"/>
<text x="220" y="228" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">refill button</text>
<path d="M226 245H330" stroke="#0b2545" stroke-width="2"/>
<rect x="330" y="190" width="140" height="90" rx="4" fill="#eef6f5" stroke="#13a89e" stroke-width="2"/>
<text x="400.0" y="182" font-size="12" fill="#0b2545" text-anchor="middle" font-weight="700">C_MAG</text>
<text x="400.0" y="270" font-size="11" fill="#4a5a6a" text-anchor="middle">PV = 50</text>
<text x="400.0" y="239.0" font-size="13" fill="#13a89e" text-anchor="middle" font-weight="700">CTD</text>
<text x="336" y="219" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">CD</text>
<text x="336" y="249" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">LD</text>
<text x="464" y="219" font-size="11" fill="#0b2545" text-anchor="end" font-weight="700">Q</text>
<path d="M470 215H689" stroke="#0b2545" stroke-width="2"/>
<circle cx="700" cy="215" r="11" stroke="#0b2545" stroke-width="2.2" fill="#fff"/>
<text x="700" y="198" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">MAG_EMPTY</text>
<path d="M711 215H780" stroke="#0b2545" stroke-width="2"/>
<path d="M40 335H124" stroke="#0b2545" stroke-width="2"/>
<path d="M124 324V346M136 324V346" stroke="#0b2545" stroke-width="2.4"/>
<text x="130" y="318" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">buffer entry eye</text>
<path d="M136 335H330" stroke="#0b2545" stroke-width="2"/>
<path d="M40 365H214" stroke="#0b2545" stroke-width="2"/>
<path d="M214 354V376M226 354V376" stroke="#0b2545" stroke-width="2.4"/>
<text x="220" y="348" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">BUF_OUT</text>
<path d="M226 365H330" stroke="#0b2545" stroke-width="2"/>
<rect x="330" y="310" width="140" height="90" rx="4" fill="#eef6f5" stroke="#13a89e" stroke-width="2"/>
<text x="400.0" y="302" font-size="12" fill="#0b2545" text-anchor="middle" font-weight="700">C_BUF</text>
<text x="400.0" y="390" font-size="11" fill="#4a5a6a" text-anchor="middle">PV = 8</text>
<text x="400.0" y="359.0" font-size="13" fill="#13a89e" text-anchor="middle" font-weight="700">CTUD</text>
<text x="336" y="339" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">CU</text>
<text x="336" y="369" font-size="11" fill="#0b2545" text-anchor="start" font-weight="700">CD</text>
<text x="464" y="339" font-size="11" fill="#0b2545" text-anchor="end" font-weight="700">QU</text>
<text x="464" y="369" font-size="11" fill="#0b2545" text-anchor="end" font-weight="700">QD</text>
<path d="M470 335H520" stroke="#0b2545" stroke-width="2"/>
<text x="528" y="339" font-size="11" fill="#4a5a6a" text-anchor="start">QU: stops the belt that feeds the buffer</text>
<path d="M470 365H689" stroke="#0b2545" stroke-width="2"/>
<circle cx="700" cy="365" r="11" stroke="#0b2545" stroke-width="2.2" fill="#fff"/>
<text x="700" y="393" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">BUFFER_EMPTY</text>
<path d="M711 365H780" stroke="#0b2545" stroke-width="2"/>
<path d="M40 470H104" stroke="#0b2545" stroke-width="2"/>
<path d="M104 459V481M116 459V481" stroke="#0b2545" stroke-width="2.4"/>
<text x="110" y="453" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">FWD_PB</text>
<path d="M116 470H180" stroke="#0b2545" stroke-width="2"/>
<path d="M62 470L62 515" stroke="#0b2545" stroke-width="2"/>
<path d="M62 515H104" stroke="#0b2545" stroke-width="2"/>
<path d="M104 504V526M116 504V526" stroke="#0b2545" stroke-width="2.4"/>
<text x="110" y="498" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">KM1_FWD</text>
<path d="M116 515H180" stroke="#0b2545" stroke-width="2"/>
<path d="M180 470L180 515" stroke="#0b2545" stroke-width="2"/>
<path d="M180 470H254" stroke="#0b2545" stroke-width="2"/>
<path d="M254 459V481M266 459V481" stroke="#0b2545" stroke-width="2.4"/>
<text x="260" y="453" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">STOP_PB</text>
<path d="M266 470H344" stroke="#0b2545" stroke-width="2"/>
<path d="M344 459V481M356 459V481" stroke="#0b2545" stroke-width="2.4"/>
<text x="350" y="453" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">OL</text>
<path d="M356 470H444" stroke="#0b2545" stroke-width="2"/>
<path d="M444 459V481M456 459V481" stroke="#13a89e" stroke-width="2.4"/>
<path d="M439 481L461 459" stroke="#13a89e" stroke-width="2"/>
<text x="450" y="453" font-size="11" fill="#13a89e" text-anchor="middle" font-weight="700">C_BOX.Q</text>
<path d="M456 470H689" stroke="#0b2545" stroke-width="2"/>
<circle cx="700" cy="470" r="11" stroke="#0b2545" stroke-width="2.2" fill="#fff"/>
<text x="700" y="453" font-size="11" fill="#0b2545" text-anchor="middle" font-weight="700">KM1_FWD</text>
<path d="M711 470H780" stroke="#0b2545" stroke-width="2"/>
<rect x="414" y="428" width="72" height="56" rx="6" fill="none" stroke="#b07400" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="450" y="503" font-size="11" fill="#b07400" text-anchor="middle">opens at box 12</text>
<text x="410" y="552" font-size="11" fill="#4a5a6a" text-anchor="middle">Forward rung from lesson 3, shortened: the interlock and lesson 4 timer contacts are not drawn.</text>
<text x="410" y="588" font-size="12" fill="#1c2b3a" text-anchor="middle">Navy: contacts and coils. Teal: counter blocks and the new normally closed C_BOX.Q contact.</text>
</svg>
<figcaption>The three counter rungs and the forward motor rung. The new normally closed C_BOX.Q contact opens the forward rung when the twelfth box arrives.</figcaption>
</figure>

<div class="zsteps">

1. **C_BOX:** NO BOX_EYE contact on CU, NO CARTON_AWAY contact on R, PV = 12.
2. **Stop the infeed:** NC C_BOX.Q contact in the series part of the forward rung, next to STOP_PB and OL.
3. **Restart:** CARTON_AWAY clears the count, then the operator presses FWD.
4. **C_MAG:** carton taken pulse on CD, refill button on LD, PV = 50, Q to MAG_EMPTY.
5. **C_BUF:** entry eye on CU, BUF_OUT on CD, PV = 8, QU stops the feeding belt, QD to BUFFER_EMPTY.

</div>

<details class="zmore"><summary>Why does the belt stop at box 12, and why does it not restart by itself?</summary><div class="zmore-b">

At the twelfth box C_BOX.Q turns on. The NC contact opens the series path and the seal-in drops.

When the operator pushes the carton away, CARTON_AWAY goes to 1, C_BOX is held at CV = 0 and Q drops. The belt does not restart by itself, because its seal-in opened. The operator presses FWD for the next carton.

</div></details>

### Before you run it

- [ ] **Load the magazine counter once.** A CTD starts at CV = 0, so Q is already on before any carton has been taken. Press the refill button once after commissioning, or the lamp will claim an empty magazine.
- [ ] **Each instance in one rung only.** C_BOX, C_MAG and C_BUF each sit in one rung.

<details class="zmore"><summary>Why must each instance appear only once?</summary><div class="zmore-b">

Two rungs calling the same instance would give it two different CU signals in one scan. It is the counter version of the duplicate coil from lesson 3.

</div></details>

### What CTUD does with two edges at once

Look again at the buffer. If a box enters at the exact moment another leaves, both CU and CD have a rising edge in the same scan. The reference code checks for this case and does nothing: CV stays where it was. That is the right answer, since the buffer still holds the same number of boxes.

R and LD have an order too. In CTUD, R is tested first, then LD. If both are 1 in the same scan, CV ends at 0.

## A quick check on the numbers

Say the buffer starts empty. Seven boxes enter and three leave, with no two edges in the same scan. CV = 0 + 7 minus 3 = 4. QU is off because 4 is below 8, and QD is off because 4 is above 0.

Now five more boxes enter and none leave. CV would reach 9, but the code only adds one while CV is below PV, so in this library CV stops at 8 and QU turns on.

The fifth box is still physically on the belt. That is why QU must stop the feeding belt before the buffer overflows, and why you should check whether your own PLC counts past PV.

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
