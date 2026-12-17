---
title: "What Is a PLC? Parts and the Scan Cycle Explained"
description: "What is a PLC? Lesson 1 covers the parts of a PLC, the scan cycle step by step, scan time, response time and the IEC 61131-3 languages, with a practice task."
pubDate: 2026-12-01
reviewedDate: 2026-12-01
discipline: automation-robotics
subcategory: plc
series: plc-programming
order: 1
difficulty: beginner
focusKeyword: "what is a PLC"
image: { src: /images/featured/what-is-a-plc.webp, alt: "What Is a PLC? Parts and the Scan Cycle Explained: featured diagram" }
tags: [plc, scan-cycle, iec-61131-3, plc-basics, industrial-automation]
faq:
  - q: "Can a PLC miss an input signal?"
    a: "Yes. The program only sees inputs at the start of each scan, so a pulse that turns on and off between two input reads is never seen. Short pulses need a high-speed counter or interrupt input, or a longer pulse from the sensor."
  - q: "What happens if the PLC scan takes too long?"
    a: "The CPU runs a watchdog timer on every scan. If one scan runs longer than the watchdog setting, for example because of an endless program loop, the CPU raises a fault and stops running the program, and the outputs go to their defined safe state."
  - q: "Is ladder logic the only way to program a PLC?"
    a: "No. IEC 61131-3 defines Ladder Diagram, Function Block Diagram, Structured Text and Sequential Function Chart. Instruction List is still listed in the 2013 edition but marked as deprecated. Many projects mix languages, for example SFC for the sequence and ladder for interlocks."
references:
  - text: "IEC 61131-1:2003 Programmable controllers, Part 1: General information"
  - text: "IEC 61131-3:2013 Programmable controllers, Part 3: Programming languages"
  - text: "F. D. Petruzella, Programmable Logic Controllers, 5th ed., McGraw-Hill"
  - text: "W. Bolton, Programmable Logic Controllers, 6th ed., Newnes"
---

What is a PLC? A PLC (programmable logic controller) is an industrial computer that reads signals from field devices, runs a stored program, and switches outputs to control a machine or process. It repeats this as a loop called the scan cycle, many times a second.

This is lesson 1 of the PLC Programming Tutorial. It covers what a PLC does, what is inside one and how the scan cycle works, and then uses the scan cycle to work out scan time and response time for a small conveyor.

## Step 1: Know what a PLC is and why it exists

IEC 61131-1 describes a PLC as a digital electronic system built for industrial environments. It stores user instructions in programmable memory and uses them for logic, sequencing, timing, counting and arithmetic. It controls machines and processes through digital and analog inputs and outputs.

The PLC sits between the field and the operator. Sensors and switches feed it, and it drives contactors, valves and lamps.

| | Relay panel | PLC |
| --- | --- | --- |
| Changing the logic | Rewire the panel | Edit the program, no rewiring |
| Timers, counters, arithmetic | Extra hardware | Built in |
| Diagnostics | None built in | Status lights for every input and output |
| Communication | None | HMIs, SCADA and other controllers |

<details class="zmore"><summary>Where did PLCs come from?</summary><div class="zmore-b">

PLCs appeared in the late 1960s. The automotive industry, General Motors in particular, wanted to replace hard-wired relay panels. Changing a relay panel meant rewiring it; changing a PLC means editing the program.

</div></details>

## Step 2: Identify the main parts of a PLC

Every PLC, compact or modular, has the same functional blocks.

| Part | Its job |
| --- | --- |
| **CPU** (processor) | Runs the user program and the operating system on a dedicated [microcontroller or microprocessor](/electronics-engineering/microcontroller-vs-microprocessor/) |
| **Memory** | Holds the operating system, the user program and the data tables, including the input and output image tables |
| **Input modules** | Convert field signals (24 V DC from a push button, 4 to 20 mA from a transmitter) into values the CPU can read |
| **Output modules** | Convert CPU results into field signals: relay, transistor or triac switching for discrete loads, or analog signals for drives and valves |
| **Power supply** | Turns the incoming supply into the low DC voltages the CPU and modules need |
| **Programming device** | Usually a laptop with the vendor software, to write, download and monitor the program |

For this lesson, all you need is the data path: field, input module, CPU, output module, field. Sizing these parts for a real project is covered in [PLC hardware selection](/automation-robotics/plc-hardware-selection/).

<figure>
<svg width="820" height="420" viewBox="0 0 820 420" fill="none" role="img" aria-label="PLC block diagram and scan cycle. Top: field inputs such as push buttons, sensors and switches feed an input module, which feeds the CPU and memory containing the input image table, the user program and the output image table; the output module drives field outputs such as contactors, valves and lamps. Bottom: the scan cycle loop of four stages, 1 read inputs, 2 execute program, 3 write outputs, 4 housekeeping, repeating while the PLC is in RUN mode." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="420" fill="#ffffff"/>
<text x="410" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">PLC hardware and data flow</text>
<g stroke="#0b2545" stroke-width="2">
<rect x="10" y="50" width="120" height="90" rx="6" fill="#eef3f8"/>
<rect x="150" y="65" width="90" height="60" rx="6" fill="#ffffff"/>
<rect x="260" y="40" width="300" height="110" rx="8" fill="#eef3f8"/>
<rect x="272" y="72" width="90" height="62" rx="5" fill="#ffffff"/>
<rect x="375" y="72" width="70" height="62" rx="5" fill="#ffffff"/>
<rect x="458" y="72" width="90" height="62" rx="5" fill="#ffffff"/>
<rect x="580" y="65" width="90" height="60" rx="6" fill="#ffffff"/>
<rect x="690" y="50" width="120" height="90" rx="6" fill="#eef3f8"/>
</g>
<g stroke="#13a89e" stroke-width="2.5">
<path d="M130 95H142M240 95H264M362 103H367M445 103H450M670 95H682M548 95H572"/>
</g>
<g fill="#13a89e">
<path d="M142 89L150 95L142 101Z"/><path d="M264 89L272 95L264 101Z"/><path d="M367 98L375 103L367 108Z"/><path d="M450 98L458 103L450 108Z"/><path d="M572 89L580 95L572 101Z"/><path d="M682 89L690 95L682 101Z"/>
</g>
<g font-size="12" fill="#1c2b3a" text-anchor="middle">
<text x="70" y="70" font-weight="700" fill="#0b2545">Field inputs</text>
<text x="70" y="92">Push buttons</text>
<text x="70" y="110">Sensors</text>
<text x="70" y="128">Switches</text>
<text x="195" y="91" font-weight="700" fill="#0b2545">Input</text>
<text x="195" y="107" font-weight="700" fill="#0b2545">module</text>
<text x="410" y="60" font-weight="700" fill="#0b2545">CPU and memory</text>
<text x="317" y="98">Input</text>
<text x="317" y="114">image table</text>
<text x="410" y="98">User</text>
<text x="410" y="114">program</text>
<text x="503" y="98">Output</text>
<text x="503" y="114">image table</text>
<text x="625" y="91" font-weight="700" fill="#0b2545">Output</text>
<text x="625" y="107" font-weight="700" fill="#0b2545">module</text>
<text x="750" y="70" font-weight="700" fill="#0b2545">Field outputs</text>
<text x="750" y="92">Contactors</text>
<text x="750" y="110">Valves</text>
<text x="750" y="128">Lamps</text>
</g>
<text x="410" y="186" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">Scan cycle (repeats while in RUN)</text>
<g stroke="#0b2545" stroke-width="2" fill="#ffffff">
<rect x="130" y="205" width="220" height="56" rx="8"/>
<rect x="470" y="205" width="220" height="56" rx="8"/>
<rect x="470" y="335" width="220" height="56" rx="8"/>
<rect x="130" y="335" width="220" height="56" rx="8"/>
</g>
<g stroke="#13a89e" stroke-width="2.5">
<path d="M350 233H460M580 261V325M470 363H360M240 335V271"/>
</g>
<g fill="#13a89e">
<path d="M460 227L470 233L460 239Z"/><path d="M574 325L580 335L586 325Z"/><path d="M360 357L350 363L360 369Z"/><path d="M234 271L240 261L246 271Z"/>
</g>
<g font-size="13" font-weight="700" fill="#0b2545" text-anchor="middle">
<text x="240" y="228">1. Read inputs</text>
<text x="580" y="228">2. Execute program</text>
<text x="580" y="358">3. Write outputs</text>
<text x="240" y="358">4. Housekeeping</text>
</g>
<g font-size="11.5" fill="#1c2b3a" text-anchor="middle">
<text x="240" y="248">Copy input terminals to image</text>
<text x="580" y="248">Solve rungs top to bottom</text>
<text x="580" y="378">Copy output image to terminals</text>
<text x="240" y="378">Comms, diagnostics, watchdog</text>
<text x="410" y="292">One scan =</text>
<text x="410" y="310">stages 1 + 2 + 3 + 4</text>
</g>
</svg>
<figcaption>The PLC data path (top) and the four stages of one scan (bottom). The program works on the image tables, not directly on the terminals.</figcaption>
</figure>

## Step 3: Follow one scan cycle stage by stage

In RUN mode the CPU repeats the same four stages, in this order, without stopping.

<div class="zsteps">

1. **Read inputs.** Every input state (or analog value) is copied into the input image table.
2. **Execute the program.** Rungs are solved top to bottom, each rung left to right, using the input image. Results go to the output image table.
3. **Write outputs.** The output image is copied to the output modules. Only now do contactors, valves and lamps change.
4. **Housekeeping.** Communication with the programming device, HMI and network, self diagnostics and a watchdog reset. Then back to stage 1.

</div>

<details class="zmore"><summary>Why does the program not see a terminal change mid-scan?</summary><div class="zmore-b">

After stage 1 the program works on the snapshot in the input image table. Even if a terminal changes in the meantime, the program only sees the new state after the next input read.

</div></details>

<details class="zmore"><summary>Why does rung order matter?</summary><div class="zmore-b">

Because rungs are solved in order, a bit written in one rung is already new when a rung below it reads it. A rung above it only sees the new value on the next scan. The [PLC ladder logic](/automation-robotics/plc-ladder-logic/) lesson uses this when it explains seal-in circuits and why a coil should be written in only one rung.

</div></details>

## Step 4: Understand scan time and the watchdog

Scan time is the time for one full cycle, stages 1 to 4 together. It is usually measured in milliseconds. It depends mainly on:

- program length and the instructions used (maths and data handling take longer than simple contacts);
- the number of I/O modules to read and write;
- communication load in the housekeeping stage;
- CPU speed.

<details class="zmore"><summary>Why is scan time not fixed?</summary><div class="zmore-b">

It changes when different parts of the program run. For example, a branch of logic may only be executed during a fault.

</div></details>

The CPU guards each scan with a **watchdog timer**. If a scan runs longer than the watchdog setting, the CPU declares a fault and stops executing the program. This protects the machine from a CPU stuck in a loop.

## Step 5: See how scan time affects response time

The I/O response time runs from a field input changing to the field output reacting. It has three parts:

| Part | What it is |
| --- | --- |
| Input module delay | Its filter time |
| Scan cycle | Time spent waiting for and running the scan |
| Output module delay | A relay output is slower than a transistor output |

**Worst case:** roughly the input delay, plus two scan times, plus the output delay.

<figure>
<svg width="820" height="250" viewBox="0 0 820 250" fill="none" role="img" aria-label="Worst-case PLC response time timeline. After the input filter delay, the input changes just after the stage 1 input read of scan n, so scan n misses it. Scan n plus 1 reads it, solves the program and writes the output. The input filter delay comes before and the output module delay comes after, so the worst case is input delay plus two scan times plus output delay." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="250" fill="#ffffff"/>
<text x="410" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">Worst-case response: the change just misses an input read</text>
<g stroke="#0b2545" stroke-width="2">
<rect x="40" y="90" width="110" height="44" rx="6" fill="#eef3f8"/>
<rect x="150" y="90" width="250" height="44" rx="6" fill="#ffffff"/>
<rect x="400" y="90" width="250" height="44" rx="6" fill="#ffffff"/>
<rect x="650" y="90" width="130" height="44" rx="6" fill="#eef3f8"/>
</g>
<g fill="#13a89e"><rect x="152" y="92" width="22" height="40"/><rect x="402" y="92" width="22" height="40"/></g>
<g font-size="12.5" font-weight="700" fill="#0b2545" text-anchor="middle">
<text x="95" y="117">Input delay</text>
<text x="287" y="117">Scan n</text>
<text x="537" y="117">Scan n + 1</text>
<text x="715" y="117">Output delay</text>
</g>
<g font-size="11.5" fill="#1c2b3a" text-anchor="middle">
<text x="287" y="156">misses the change</text>
<text x="537" y="156">reads, solves, writes</text>
<text x="95" y="156">filter time</text>
<text x="715" y="156">relay or transistor</text>
</g>
<path d="M190 70V88" stroke="#c0392b" stroke-width="2"/><path d="M185 82L190 90L195 82Z" fill="#c0392b"/>
<text x="190" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c0392b">filtered input changes here</text>
<text x="163" y="82" text-anchor="middle" font-size="10" fill="#13a89e" font-weight="700">read</text>
<text x="413" y="82" text-anchor="middle" font-size="10" fill="#13a89e" font-weight="700">read</text>
<path d="M40 190H780" stroke="#0b2545" stroke-width="1.5"/>
<path d="M40 182V198M150 182V198M650 182V198M780 182V198" stroke="#0b2545" stroke-width="1.5"/>
<g font-size="12" fill="#0b2545" text-anchor="middle" font-weight="700">
<text x="95" y="215">input delay</text>
<text x="400" y="215">+ 2 scan times</text>
<text x="715" y="215">+ output delay</text>
</g>
</svg>
<figcaption>Why the worst case is about two scans: a change that lands just after the input read waits almost a full scan, then needs one more scan to be solved and written out.</figcaption>
</figure>

<details class="zmore"><summary>Why can a short pulse be missed completely?</summary><div class="zmore-b">

If an input pulse turns on and off between two input reads, the program never sees it. A pulse is only reliably caught if it lasts longer than one scan plus the input filter time. For short pulses, PLCs use high-speed counter modules, interrupt inputs or immediate I/O instructions that read the terminal directly.

</div></details>

## Step 6: Meet the IEC 61131-3 languages

IEC 61131-3:2013 defines the PLC programming languages. Vendor software follows it to different degrees, so a program rarely moves to another brand unchanged, but the concepts carry over.

| Language | What it looks like | Typical use |
| --- | --- | --- |
| Ladder Diagram (LD) | Contacts and coils between two power rails, based on relay drawings | Discrete logic |
| Function Block Diagram (FBD) | Blocks wired together | Common in process control |
| Structured Text (ST) | High-level text with IF, CASE and loops | Calculations |
| Sequential Function Chart (SFC) | Steps and transitions | Sequences |
| Instruction List (IL) | Low-level text | Kept in the 2013 edition but marked as deprecated |

<details class="zmore"><summary>How does the standard organise a program?</summary><div class="zmore-b">

Code is written as program organisation units: functions, function blocks and programs. Programs are assigned to tasks, which can run cyclically at a set interval or when an event occurs. A configuration and its resources describe the PLC hardware that runs those tasks.

</div></details>

## Practice task: scan time and response time for a conveyor

A box detector on a conveyor stops a pusher motor. Use the scan cycle to check how fast the PLC can react. The values below are assumptions for the exercise, not from any datasheet.

**Given**

- Input read (stage 1): 0.3 ms
- Program: 6000 instructions at an average of 0.4 µs each
- Output write (stage 3): 0.3 ms
- Housekeeping and communication (stage 4): 1.0 ms
- Input filter delay: 3 ms
- Output: relay module with 10 ms switching delay
- Conveyor speed: 0.5 m/s
- The detector gives a 3 ms pulse when a narrow part passes

**Find**

1. The scan time.
2. The worst-case I/O response time.
3. How far the conveyor moves in that time.
4. Whether the 3 ms pulse will always be seen by the program.

**Assumptions:** scan time is constant, and the worst case is an input change just after stage 1.

**Solution**

<div class="zsteps">

1. Program time = 6000 × 0.4 µs = 2400 µs = 2.4 ms. Scan time = 0.3 + 2.4 + 0.3 + 1.0 = 4.0 ms.
2. Worst-case response = input delay + 2 × scan + output delay = 3 + 2 × 4.0 + 10 = 21 ms.
3. Distance = 0.5 m/s × 0.021 s = 0.0105 m = 10.5 mm.
4. The 3 ms pulse is shorter than the 4.0 ms scan, so it can fall entirely between two input reads. It will not always be seen.

</div>

**Answer:** scan time 4.0 ms, worst-case response 21 ms, conveyor travel 10.5 mm, and the 3 ms pulse can be missed. Wire that detector to a high-speed counter or interrupt input, or make the pulse longer than the scan plus the filter time.

**Limitations:** real scan times vary from scan to scan and instruction times differ between instructions and CPUs. Use the manufacturer's figures for a real design. The 10 ms relay delay, the 3 ms filter delay and the 2 × scan rule are estimates for teaching.

## Where to go after lesson 1

- [PLC ladder logic basics with examples](/automation-robotics/plc-ladder-logic/)
- [PLC hardware selection: CPU, I/O modules and power supply](/automation-robotics/plc-hardware-selection/)
- [PLC vs DCS: differences and how to choose](/automation-robotics/plc-vs-dcs/)
- [SCADA system architecture explained](/automation-robotics/scada-system-architecture/)
- [Logic gates: types and truth tables](/electronics-engineering/logic-gates/)
- [Microcontroller vs microprocessor](/electronics-engineering/microcontroller-vs-microprocessor/)
