---
title: "PLC Timers: TON, TOF and TP on a Real Conveyor"
description: "PLC timers TON, TOF and TP explained with a timing diagram, three conveyor rungs for jam alarm, restart lockout and horn, and a practice task with answers."
pubDate: 2026-12-14
reviewedDate: 2026-12-14
discipline: automation-robotics
subcategory: plc
series: plc-programming
order: 4
difficulty: beginner
focusKeyword: "PLC timers"
image: { src: /images/featured/plc-timers-ton-tof-tp.webp, alt: "PLC Timers: TON, TOF and TP on a Real Conveyor: featured diagram" }
tags: [plc, plc-timers, ton, tof, tp, ladder-logic, plc-basics]
references:
  - text: "IEC 61131-3:2013 Programmable controllers, Part 3: Programming languages"
  - text: "Siemens, STEP 7 (TIA Portal) help: TP Start pulse timer (S7-1200, S7-1500)"
    url: "https://docs.tia.siemens.cloud/r/en-us/v20/fbd-s7-1200-s7-1500/timer-operations-s7-1200-s7-1500/tp-start-pulse-timer-s7-1200-s7-1500"
  - text: "Siemens, STEP 7 (TIA Portal) help: Using IEC timers and counters (S7-1200, S7-1500)"
    url: "https://docs.tia.siemens.cloud/r/en-us/v21/programming-recommendations-s7-1200-s7-1500/using-iec-timers-and-counters-s7-1200-s7-1500"
  - text: "Siemens, STEP 7 (TIA Portal) help: TON Generate on-delay (S7-1200, S7-1500)"
    url: "https://docs.tia.siemens.cloud/r/en-us/v20/fbd-s7-1200-s7-1500/timer-operations-s7-1200-s7-1500/ton-start-on-delay-timer-s7-1200-s7-1500"
  - text: "Siemens, STEP 7 (TIA Portal) help: TOF Generate off-delay (S7-1200, S7-1500)"
    url: "https://docs.tia.siemens.cloud/r/en-us/v20/fbd-s7-1200-s7-1500/timer-operations-s7-1200-s7-1500/tof-start-off-delay-timer-s7-1200-s7-1500"
  - text: "F. D. Petruzella, Programmable Logic Controllers, 5th ed., McGraw-Hill"
  - text: "W. Bolton, Programmable Logic Controllers, 6th ed., Newnes"
---

PLC timers are where a program stops reacting only to what is true right now and starts caring about how long it has been true. A photo-eye that is blocked for half a second is a box going past. The same eye blocked for five seconds is a jam.

In [lesson 3](/tutorials/plc-programming/forward-reverse-ladder-logic/) you built a reversing conveyor with two seal-in rungs and an interlock. In this lesson you give that conveyor three new jobs, each needing a different timer: a jam alarm, a lockout so it cannot restart while it is still coasting, and a short horn blast at every start.

<div class="key key-sa"><b class="key-t">Short answer</b>

PLC timers are function blocks named in IEC 61131-3 that switch an output Q after a preset time PT, with ET as the elapsed time.

- TON delays the switch on.
- TOF delays the switch off.
- TP gives a fixed pulse on a rising edge.
- Each timer needs its own instance.
- On S7-1200 the preset is a TIME value.

</div>

## Three jobs for the conveyor

Here is the new job description. Read it once and try to guess which timer each line needs before you read on.

| Requirement | What the program must notice | Timer |
| --- | --- | --- |
| Raise a jam alarm and stop the belt if the photo-eye stays blocked for 5 s | An input that has been on for a long time | TON, on delay |
| Refuse any new start for 3 s after the belt stops, so it is not reversed while still moving | An input that went off only a short time ago | TOF, off delay |
| Sound the horn for 2 s every time the belt starts | The moment an input turns on | TP, pulse |

Two new I/O points join the list from lesson 3. JAM_EYE on I0.4 is a photo-eye that reads 1 when its beam is blocked. HORN on Q0.3 drives a warning horn.

## How each timer reacts to the same input

All three blocks have the same pins. IN is the Boolean that starts the timing, PT is the preset time, Q is the Boolean output and ET is the elapsed time. On a Siemens S7-1200 the duration input is of type TIME, and an S7-1500 accepts TIME or LTIME. In this lesson presets are written as T#3s, meaning 3 seconds.

The best way to tell them apart is to feed all three the same input and draw what comes out. In the diagram every timer has PT = T#3s. IN is true for a short 2 s burst from 1 s to 3 s, then for a long 5 s stretch from 5 s to 10 s.

<figure class="anim">
<svg width="820" height="420" viewBox="0 0 820 420" fill="none" role="img" aria-label="Timing diagram of the three IEC 61131-3 PLC timers TON, TOF and TP with a preset time of 3 seconds, all fed the same input: true from 1 to 3 seconds and from 5 to 10 seconds. TON: Q is true only from 8 to 10 seconds, because the first burst of input is shorter than the preset. TOF: Q is true from 1 to 13 seconds without a break, because the input returns before the 3 seconds run out. TP: Q gives two 3 second pulses, from 1 to 4 seconds and from 5 to 8 seconds, and the first pulse outlasts the input." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="420" fill="#ffffff"/>
<text x="410" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">Same input, three timers, PT = 3 s</text>
<g fill="#13a89e" fill-opacity="0.16">
<rect class="anim-blink anim-d1" x="486" y="94" width="84" height="22"/>
<rect class="anim-blink anim-d2" x="192" y="204" width="504" height="22"/>
<rect class="anim-blink anim-d3" x="192" y="314" width="126" height="22"/>
<rect class="anim-blink anim-d3" x="360" y="314" width="126" height="22"/>
</g>
<g font-size="13" font-weight="700" fill="#0b2545"><text x="20" y="54">TON  on delay</text><text x="20" y="164">TOF  off delay</text><text x="20" y="274">TP  pulse</text></g>
<g font-size="12" fill="#4a5a6a" text-anchor="end"><text x="138" y="80">IN</text><text x="138" y="115">Q</text><text x="138" y="190">IN</text><text x="138" y="225">Q</text><text x="138" y="300">IN</text><text x="138" y="335">Q</text></g>
<g stroke="#0b2545" stroke-width="2" fill="none">
<path d="M150 80H192V62H276V80H360V62H570V80H738"/>
<path d="M150 190H192V172H276V190H360V172H570V190H738"/>
<path d="M150 300H192V282H276V300H360V282H570V300H738"/>
</g>
<g stroke="#13a89e" stroke-width="2.4" fill="none">
<path d="M150 115H486V97H570V115H738"/>
<path d="M150 225H192V207H696V225H738"/>
<path d="M150 335H192V317H318V335H360V317H486V335H738"/>
</g>
<g stroke="#f5a400" stroke-width="1.5" stroke-dasharray="4 4"><path d="M360 62V115M486 97V115M570 172V225M696 207V225M192 282V335M318 317V335M360 282V335M486 317V335"/></g>
<g font-size="11" fill="#b07400" text-anchor="middle"><text x="423" y="132">3 s from 5 s</text><text x="633" y="242">3 s after IN falls</text><text x="255" y="352">3 s pulse</text><text x="423" y="352">3 s pulse</text></g>
<g stroke="#0b2545" stroke-width="1.5"><path d="M150 370H738"/><path d="M150 366V374M234 366V374M318 366V374M402 366V374M486 366V374M570 366V374M654 366V374M738 366V374"/></g>
<g font-size="11" fill="#1c2b3a" text-anchor="middle"><text x="150" y="388">0</text><text x="234" y="388">2</text><text x="318" y="388">4</text><text x="402" y="388">6</text><text x="486" y="388">8</text><text x="570" y="388">10</text><text x="654" y="388">12</text><text x="738" y="388">14 s</text></g>
<g font-size="12" fill="#1c2b3a"><text x="40" y="410">Navy: IN. Teal: Q, shaded while true. The 2 s burst is too short for TON, is bridged by TOF and becomes a full pulse in TP.</text></g>
</svg>
<figcaption>PLC timers TON, TOF and TP driven by the same input with PT = 3 s. Only the long stretch of input switches the TON output on.</figcaption>
</figure>

### TON waits for the input to stay true

When IN turns true, the timer starts. If IN drops before the preset runs out, as it does at 3 s, the timer is reset and Q stays at 0. The next rising edge starts it again from the beginning. On the long stretch IN has stayed true for 3 s at 8 s, so Q turns on, and it goes back to 0 when IN drops at 10 s.

### TOF holds the output after the input drops

Q turns on the moment IN turns on. The timer only runs after IN falls. At 3 s the input drops and the timer starts, but IN comes back at 5 s, before the 3 s are up, so the timer is reset and Q never drops. After the input falls at 10 s, Q stays on while the timer runs and falls at 13 s.

### TP fires once on a rising edge

A rising edge on IN starts a pulse of exactly PT, and the input cannot shorten it. The first pulse runs from 1 s to 4 s although IN fell at 3 s. The second runs from 5 s to 8 s although IN stays true until 10 s. A new rising edge during a running pulse does not affect it, so TP is not retriggerable. Q is 1 while the pulse runs and 0 once it has expired.

## Building the three rungs

Open your lesson 3 program and add the rungs below. Give each timer its own instance, because the instance is the memory that holds the timing state.

1. **Jam alarm with TON.** Put a normally open JAM_EYE contact on the IN side of a TON block named T_JAM with PT = T#5s. Now add a normally closed T_JAM.Q contact into the series part of both motor rungs from lesson 3, next to STOP_PB and OL. When the eye has been blocked for 5 s, Q turns on, both series paths open and the seal-in drops.
2. **Make a running bit.** Write a rung with two normally open contacts in parallel, KM1_FWD and KM2_REV, driving an internal bit called RUN_ANY. You will use it twice.
3. **Restart lockout with TOF.** Feed RUN_ANY into a TOF block named T_COAST with PT = T#3s. While the belt runs, T_COAST.Q is on, and it stays on for 3 s after the belt stops.
4. **Place the lockout contact carefully.** Add a normally closed T_COAST.Q contact in series with FWD_PB only, inside the start branch, not in the series part after it. Do the same with REV_PB in rung 2. The seal-in branch then bypasses the lockout while the belt runs.
5. **Start horn with TP.** Feed RUN_ANY into a TP block named T_HORN with PT = T#2s, and drive HORN from T_HORN.Q. Each time the belt starts, RUN_ANY gives one rising edge and the horn sounds for 2 s, however long the belt then runs.
6. **Check each instance is called once.** T_JAM, T_COAST and T_HORN each appear in one rung only. Calling the same instance from two rungs is the timer version of the duplicate coil mistake from lesson 3.

Step 4 is the easy one to get wrong. T_COAST.Q is true the whole time the belt runs, so a normally closed contact of it anywhere in the series path would stop the belt in the very next scan. You will prove that in the practice task.

The jam rung also shows something useful about how alarms behave. When the eye clears, T_JAM.Q drops again, but the belt does not restart on its own. Its seal-in contact opened when the coil dropped, so the operator has to press a start button.

## What the scan does to your preset

Your program only reads a timer's Q when it solves the rung that uses it, once per scan. So the program can react a little later than the preset, by up to about one scan time.

For a 5 s jam alarm that does not matter. It does matter for very short presets, so check your scan time from [lesson 1](/tutorials/plc-programming/what-is-a-plc/) before you trust a preset of a few milliseconds.

Where the instance lives depends on the brand. On a Siemens S7-1200 it can be a data block or a local static tag, with data types IEC_TIMER, TP_TIME, TON_TIME or TOF_TIME. An S7-1500 adds IEC_LTIMER and LTIME versions. If a timer runs as a multi-instance, do not set its IN parameter beforehand, or the timer will not see the rising edge.

Siemens also still offers the older S5 timers, which cannot time beyond 9990 s. The three IEC blocks in this lesson are the ones to use in new programs.

## Practice task: three scans that go wrong

Use the program you have just built. Assume a scan time of a few milliseconds.

1. A carton jams under the photo-eye for 4 s, then frees itself. Does the belt stop? What is T_JAM.Q just after the carton clears?
2. The operator presses STOP while the belt runs forward, then presses REV 1.5 s later and keeps holding it. What happens, and when?
3. A colleague moves the normally closed T_COAST.Q contact out of the start branch and puts it in the series part of rung 1, next to OL. The belt is at rest and has been for a minute. The operator presses FWD and releases it. Trace what happens.

**Answer**

1. No. The eye is blocked for 4 s, less than the 5 s preset, so Q stays off. When the eye clears, IN goes false and the timer is reset. The next carton that sticks starts the timing again from the beginning, which is exactly the TON behaviour in the diagram between 1 s and 3 s.
2. For the first 1.5 s nothing happens, because T_COAST.Q is still on and its normally closed contact blocks the REV_PB branch. At 3 s after the stop, T_COAST.Q drops, the start branch goes true while REV is still held, and the belt starts in reverse. The horn sounds for 2 s as it starts.
3. In the first scan the belt has been stopped for a minute, so T_COAST.Q is off and rung 1 turns KM1_FWD on. When the TOF rung is solved, RUN_ANY is true and T_COAST.Q turns on. In the next scan the normally closed T_COAST.Q contact in the series path opens, so KM1_FWD drops after one scan. T_COAST.Q then stays on for 3 s, which also blocks any new start. The contactor never really pulls in, and the belt seems dead. Move the contact back into the start branch.

## Where to go next

- [PLC ladder logic basics with examples](/automation-robotics/plc-ladder-logic/) puts timers next to counters, compare and math instructions.
- [Lesson 3: forward and reverse ladder logic](/tutorials/plc-programming/forward-reverse-ladder-logic/) has the two motor rungs this lesson adds to.
- [Lesson 2: PLC inputs and outputs](/tutorials/plc-programming/plc-inputs-and-outputs/) explains how a photo-eye like JAM_EYE is wired to a digital input.
- [Sensors and actuators](/automation-robotics/sensors-and-actuators/) covers the photo-eyes and horns that timers usually sit between.
- [HMI design best practices](/automation-robotics/hmi-design-best-practices/) shows how to present an alarm such as the jam alarm to the operator.
