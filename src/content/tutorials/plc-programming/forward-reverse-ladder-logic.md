---
title: "Forward and Reverse Ladder Logic: Your First Interlock"
description: "Forward reverse ladder logic for a reversing motor: I/O list, seal-in rungs, software interlock, scan by scan trace and a practice task with answers."
pubDate: 2026-12-11
reviewedDate: 2026-12-11
discipline: automation-robotics
subcategory: plc
series: plc-programming
order: 3
difficulty: beginner
focusKeyword: "forward reverse ladder logic"
image: { src: /images/featured/forward-reverse-ladder-logic.webp, alt: "Forward and Reverse Ladder Logic: Your First Interlock: featured diagram" }
tags: [plc, ladder-logic, interlock, motor-control, seal-in, plc-basics]
references:
  - text: "IEC 61131-3:2013 Programmable controllers, Part 3: Programming languages"
  - text: "IEC 61131-2:2017 Programmable controllers, Part 2: Equipment requirements and tests"
  - text: "IEC 60204-1:2016 Safety of machinery, Electrical equipment of machines, Part 1: General requirements"
  - text: "F. D. Petruzella, Programmable Logic Controllers, 5th ed., McGraw-Hill"
  - text: "W. Bolton, Programmable Logic Controllers, 6th ed., Newnes"
  - text: "J. R. Hackworth and F. D. Hackworth, Programmable Logic Controllers: Programming Methods and Applications, Prentice Hall"
---

Forward reverse ladder logic is the first program where two outputs have to stay out of each other's way. A conveyor that runs both ways, a hoist that goes up and down, a gate that opens and closes: each has two contactors that must never be on together.

[Lesson 1](/tutorials/plc-programming/what-is-a-plc/) covered the scan cycle and [lesson 2](/tutorials/plc-programming/plc-inputs-and-outputs/) followed signals into the image tables. Here you write a complete small program. You start from a job description and finish with two rungs that you have traced scan by scan.

<div class="key key-sa"><b class="key-t">Short answer</b>

Forward reverse ladder logic drives two contactors from two seal-in rungs, and each rung carries a normally closed contact of the other direction's output.

- One running direction blocks the other.
- STOP and overload are wired normally closed.
- Rung order decides which wins if both buttons arrive in one scan.
- Hardware interlocks back up the program.

</div>

## The job we are programming

A short belt conveyor is driven by a three-phase motor through two contactors. KM1 runs it forward and KM2 runs it in reverse by swapping two phases. The operator panel has three push buttons and the motor has an overload relay.

Write the control rules as plain sentences first:

| Rule | What it says |
| --- | --- |
| 1 | FWD starts the belt forward, REV starts it in reverse. Both are momentary buttons. |
| 2 | Once started, the belt keeps running after the button is released. |
| 3 | STOP or an overload trip stops the belt in either direction. |
| 4 | While the belt runs one way, the other button does nothing. To reverse, the operator presses STOP first. |

Each sentence will become one condition on a rung.

## Build the I/O list before drawing a rung

Every field device gets an address and a descriptive tag. The addresses use the I0.0 and Q0.0 style found on several PLC families; tag names only are fine too.

| Tag | Address | Device | Field contact | Bit is 1 when |
| --- | --- | --- | --- | --- |
| FWD_PB | I0.0 | Forward push button | Normally open | Button pressed |
| REV_PB | I0.1 | Reverse push button | Normally open | Button pressed |
| STOP_PB | I0.2 | Stop push button | Normally closed | Button not pressed |
| OL | I0.3 | Overload relay contact | Normally closed | Overload healthy |
| KM1_FWD | Q0.0 | Forward contactor coil | Output | Running forward |
| KM2_REV | Q0.1 | Reverse contactor coil | Output | Running reverse |

Look hard at the last column for STOP_PB and OL. Their bits sit at 1 while everything is healthy, so a broken wire fails safe.

<details class="zmore"><summary>Why does a broken stop wire stop the motor?</summary><div class="zmore-b">

STOP_PB and OL are normally closed in the field, so their input bits sit at 1 while everything is healthy. If a stop wire breaks, the bit drops to 0 exactly as if STOP had been pressed, and the motor stops.

</div></details>

<details class="zmore"><summary>Why is a normally closed button tested with a normally open contact?</summary><div class="zmore-b">

A contact in ladder logic is a test on a bit, not a picture of the switch. The normally open contact on STOP_PB asks "is this bit 1?", and the answer is yes while nobody is pressing STOP.

</div></details>

## Writing the two rungs

Draw them one condition at a time and check each against the rules above. The finished rungs are in the diagram below the steps.

<div class="zsteps">

1. **Start contact:** normally open FWD_PB on the left, KM1_FWD coil on the right.
2. **Seal-in (rule 2):** normally open KM1_FWD contact in parallel with FWD_PB.
3. **Stop and overload (rule 3):** normally open STOP_PB and OL contacts after the parallel branch.
4. **Interlock (rule 4):** normally closed KM2_REV contact in series, just before the coil.
5. **Rung 2:** REV_PB, KM2_REV seal-in, the same STOP_PB and OL, and a normally closed KM1_FWD contact before the KM2_REV coil.
6. **One rung per coil:** KM1_FWD and KM2_REV are each written by one rung only. Their contacts can be used as often as you like.

</div>

<details class="zmore"><summary>Why each contact is there</summary><div class="zmore-b">

- **Step 1 alone** only runs the motor while the button is held.
- **Seal-in:** when the coil turns on, its own contact holds the rung true after the button is released.
- **Stop and overload:** if either bit goes to 0, the series path opens, the coil drops, and the seal-in contact opens with it.
- **Interlock:** forward can now only energise while reverse is off. That covers rule 4 for one direction, and rung 2 covers the other.

</div></details>

<figure class="anim">
<svg width="820" height="470" viewBox="0 0 820 470" fill="none" role="img" aria-label="Forward and reverse motor ladder logic, two rungs. Rung 1: FWD push button I0.0 in parallel with a KM1 seal-in contact Q0.0, in series with STOP_PB I0.2, overload OL I0.3 and a normally closed KM2 contact Q0.1, driving coil KM1 Q0.0. Rung 2: REV push button I0.1 in parallel with a KM2 seal-in contact Q0.1, in series with STOP_PB, OL and a normally closed KM1 contact, driving coil KM2 Q0.1. Rung 1 is shown true, with power flowing through the seal-in branch to the KM1 coil while the motor runs forward." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="470" fill="#ffffff"/>
<text x="410" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">Forward and reverse rungs, shown while running forward</text>
<path d="M40 50V400M780 50V400" stroke="#0b2545" stroke-width="4"/>
<g font-size="12" font-weight="700" fill="#0b2545"><text x="700" y="68">Rung 1</text><text x="700" y="248">Rung 2</text></g>
<g stroke="#0b2545" stroke-width="2" fill="none">
<path d="M40 110H100M114 110H200M214 110H290M304 110H380M394 110H622M658 110H780"/>
<path d="M70 110V180H100M114 180H150V110"/>
<path d="M100 95V125M114 95V125"/>
<path d="M200 95V125M214 95V125"/>
<path d="M290 95V125M304 95V125"/>
<path d="M100 165V195M114 165V195"/>
<path d="M380 95V125M394 95V125"/><path d="M376 124L398 96"/>
</g>
<circle class="anim-pulse" cx="640" cy="110" r="18" fill="#13a89e" stroke="#0b2545" stroke-width="2"/>
<g stroke="#f5a400" stroke-width="2.4" fill="none"><path class="anim-flow" d="M40 110H70V180H100M114 180H150V110H200M214 110H290M304 110H380M394 110H622"/></g>
<g font-size="12" text-anchor="middle"><text x="107" y="68" font-weight="700" fill="#0b2545">FWD_PB</text><text x="107" y="82" fill="#4a5a6a">I0.0</text><text x="207" y="68" font-weight="700" fill="#0b2545">STOP_PB</text><text x="207" y="82" fill="#4a5a6a">I0.2</text><text x="297" y="68" font-weight="700" fill="#0b2545">OL</text><text x="297" y="82" fill="#4a5a6a">I0.3</text><text x="387" y="68" font-weight="700" fill="#0b2545">KM2</text><text x="387" y="82" fill="#4a5a6a">Q0.1 (NC)</text><text x="640" y="68" font-weight="700" fill="#0b2545">KM1 FWD</text><text x="640" y="82" fill="#4a5a6a">Q0.0</text><text x="107" y="214" font-weight="700" fill="#0b2545">KM1 seal</text><text x="107" y="228" fill="#4a5a6a">Q0.0</text></g>
<g stroke="#0b2545" stroke-width="2" fill="none">
<path d="M40 290H100M114 290H200M214 290H290M304 290H380M394 290H622M658 290H780"/>
<path d="M70 290V360H100M114 360H150V290"/>
<path d="M100 275V305M114 275V305"/>
<path d="M200 275V305M214 275V305"/>
<path d="M290 275V305M304 275V305"/>
<path d="M100 345V375M114 345V375"/>
<path d="M380 275V305M394 275V305"/><path d="M376 304L398 276"/>
</g>
<circle cx="640" cy="290" r="18" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<g font-size="12" text-anchor="middle"><text x="107" y="248" font-weight="700" fill="#0b2545">REV_PB</text><text x="107" y="262" fill="#4a5a6a">I0.1</text><text x="207" y="248" font-weight="700" fill="#0b2545">STOP_PB</text><text x="207" y="262" fill="#4a5a6a">I0.2</text><text x="297" y="248" font-weight="700" fill="#0b2545">OL</text><text x="297" y="262" fill="#4a5a6a">I0.3</text><text x="387" y="248" font-weight="700" fill="#0b2545">KM1</text><text x="387" y="262" fill="#4a5a6a">Q0.0 (NC)</text><text x="640" y="248" font-weight="700" fill="#0b2545">KM2 REV</text><text x="640" y="262" fill="#4a5a6a">Q0.1</text><text x="107" y="394" font-weight="700" fill="#0b2545">KM2 seal</text><text x="107" y="408" fill="#4a5a6a">Q0.1</text></g>
<g font-size="12" fill="#1c2b3a"><text x="40" y="428">STOP and OL are normally closed in the field, so their bits read 1 while healthy and the program tests them as normally open.</text>
<text x="40" y="448">The normally closed KM contacts are the software interlock: one direction blocks the other. Orange line: true path.</text></g>
</svg>
<figcaption>Forward and reverse ladder logic. The motor is running forward: the seal-in contact holds rung 1 true, and the KM1 normally closed contact holds rung 2 false.</figcaption>
</figure>

## Tracing the program scan by scan

The PLC reads all inputs, solves the rungs from top to bottom, then writes the outputs. Tracing that order by hand proves the logic before it meets a real motor. In the table 1 means the bit is on; STOP_PB and OL stay at 1 unless the row says otherwise.

| Event | FWD_PB | REV_PB | STOP_PB | Rung 1 result KM1 | Rung 2 result KM2 |
| --- | --- | --- | --- | --- | --- |
| At rest | 0 | 0 | 1 | 0 | 0 |
| FWD pressed | 1 | 0 | 1 | 1 | 0 |
| FWD released | 0 | 0 | 1 | 1 (sealed in) | 0 |
| REV pressed while running forward | 0 | 1 | 1 | 1 | 0 (blocked by KM1) |
| STOP pressed | 0 | 0 | 0 | 0 | 0 |
| REV pressed | 0 | 1 | 1 | 0 (blocked by KM2) | 1 |

Notice the fourth row. REV is on, but the normally closed KM1_FWD contact in rung 2 is false, so reverse cannot energise until the operator stops first (rule 4).

<details class="zmore"><summary>What happens in the last row, scan by scan?</summary><div class="zmore-b">

Rung 1 is solved first, while KM2_REV is still 0 from the scan before, so the forward interlock is still true. Rung 1 stays off only because FWD_PB is 0 and the seal-in contact is open.

Rung 2 then turns KM2_REV on, and from the next scan the normally closed KM2 contact in rung 1 also blocks forward.

</div></details>

### When both buttons land in the same scan

If FWD and REV both read 1 in the same input scan, **forward wins**, purely because its rung sits higher in the program. That is safe, since only one contactor turns on, but it is not obvious to the operator.

<details class="zmore"><summary>Why forward wins, and how to make neither start</summary><div class="zmore-b">

Rung 1 is solved first. KM2_REV is 0, so the interlock is true and KM1_FWD turns on. Rung 2 is solved next, and it sees KM1_FWD already at 1 because rungs below read the new value straight away. Reverse is blocked.

If you want neither to start, add a normally closed REV_PB contact to rung 1 and a normally closed FWD_PB contact to rung 2. With this push button interlock in place, pressing both together starts neither direction.

</div></details>

## Why the program is not the whole interlock

Before this program drives a real motor, check these points:

- [ ] **Hardware interlock fitted.** The software interlock only checks bits in memory. No input here reports what the contactor did, so the PLC cannot tell whether the main contacts really opened. Opposing outputs such as forward and reverse contactors are interlocked in the program and in hardware.
- [ ] **Hardware interlock in the contactor circuit.** It sits in the contactor circuit itself, so it keeps working whatever the program does.
- [ ] **Emergency stop handled separately.** The STOP button in this lesson is an ordinary operational stop. IEC 60204-1 sets stop categories and asks for safety related control built with suitably rated hardware or a safety PLC.

## Practice task: add a run lamp and find the bug

Use the program from this lesson and answer three questions.

1. Add a green lamp on Q0.2 that is on whenever the belt runs in either direction. Describe the rung.
2. A colleague adds a third rung at the bottom: a normally open STOP_PB contact driving KM1_FWD, meant as a test. What happens to forward running, and why?
3. The OL wire comes loose from its input terminal while the belt runs in reverse. What does the program do?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. Two normally open contacts in parallel, one for KM1_FWD and one for KM2_REV, driving the lamp coil Q0.2. Parallel contacts make an OR, so the lamp is on if either contactor bit is 1.
2. KM1_FWD is now written by two rungs, and the last rung solved in each scan decides the output. STOP_PB is 1 while the stop button is not pressed, so the bottom rung turns KM1_FWD on every scan. The forward contactor runs with no button pressed, the interlock in rung 2 then blocks reverse, and this is the duplicate coil mistake from step 6: delete the test rung.
3. The OL bit drops to 0, the same as an overload trip. The series path in rung 2 opens, KM2_REV turns off, and its seal-in contact opens. The belt stops and stays stopped, which is the fail safe result the normally closed wiring was chosen for.

</div></details>

## Where to go next

- [PLC ladder logic basics with examples](/automation-robotics/plc-ladder-logic/) covers timers and counters, which you will need to add a delay before a direction change.
- [Lesson 2: PLC inputs and outputs](/tutorials/plc-programming/plc-inputs-and-outputs/) explains how the push buttons and contactor coils are wired to the modules.
- [Induction motor working principle](/electrical-engineering/induction-motor-working-principle/) shows why swapping two phases reverses the motor.
- [PLC hardware selection](/automation-robotics/plc-hardware-selection/) helps you size the I/O for a real panel.
- [Logic gates](/electronics-engineering/logic-gates/) maps AND, OR and NOT onto the rung patterns used here.
