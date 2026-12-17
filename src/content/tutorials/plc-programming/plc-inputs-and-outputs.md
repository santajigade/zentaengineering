---
title: "PLC Inputs and Outputs: Digital and Analog I/O Explained"
description: "PLC inputs and outputs explained: digital input types, 4 to 20 mA analog signals, scaling raw counts to engineering units, with a worked example and task."
pubDate: 2026-12-06
reviewedDate: 2026-12-06
discipline: automation-robotics
subcategory: plc
series: plc-programming
order: 2
difficulty: beginner
focusKeyword: "PLC inputs and outputs"
image: { src: /images/featured/plc-inputs-and-outputs.webp, alt: "PLC Inputs and Outputs: Digital and Analog I/O Explained: featured diagram" }
tags: [plc, plc-io, analog-input, digital-input, 4-20-ma, plc-basics]
faq:
  - q: "Can I connect a 2-wire proximity sensor to any 24 V DC PLC input?"
    a: "No. A 2-wire semiconductor sensor needs a Type 2 or Type 3 input as defined in IEC 61131-2. A Type 1 input is meant for mechanical contacts and 3-wire sensors, and a 2-wire sensor's leakage and current needs may not suit it."
  - q: "Why does a 4 to 20 mA signal start at 4 mA and not at 0 mA?"
    a: "The live zero lets the PLC tell a real zero reading (4 mA) from a broken wire or dead transmitter (near 0 mA). It also leaves enough loop current to power a 2-wire transmitter at the bottom of its range. NAMUR NE 43 uses currents at or below 3.6 mA and at or above 21 mA as failure signals."
  - q: "Is 0 to 27648 the raw range on every PLC?"
    a: "No. It is the nominal range Siemens S7 analog modules use. Other brands use ranges such as 0 to 32767, 0 to 4095 or values already in engineering units. Always read the raw range from your module manual before writing the scaling logic."
references:
  - text: "IEC 61131-2:2017 Programmable controllers, Part 2: Equipment requirements and tests"
  - text: "IEC 60381-1:1982 Analogue signals for process control systems, Part 1: Direct current signals"
  - text: "NAMUR NE 43, Standardization of the signal level for the failure information of digital transmitters"
  - text: "Siemens, Compliance of digital input modules with IEC 61131-2 (Industry Online Support, entry 109477921)"
    url: "https://support.industry.siemens.com/cs/attachments/109477921/109477921_Compliance_IEC_61131-2_DI_module_en.pdf"
  - text: "Siemens, SIMATIC S7-300 Module Data Manual, Chapter 5: Analog value representation"
  - text: "F. D. Petruzella, Programmable Logic Controllers, 5th ed., McGraw-Hill"
  - text: "W. Bolton, Programmable Logic Controllers, 6th ed., Newnes"
---

PLC inputs and outputs are the terminals where the controller meets the machine. Inputs bring in field signals such as a sensor switching on or a transmitter sending 4 to 20 mA, and outputs send commands back to valves, contactors and drives.

In [lesson 1](/tutorials/plc-programming/what-is-a-plc/) you saw that the CPU only works on the input and output image tables. This lesson follows a signal from the field terminal into that table and back out, for both digital and analog I/O, and ends with scaling a real analog reading.

<div class="key key-sa"><b class="key-t">Short answer</b>

PLC inputs and outputs (I/O) are the modules that turn field signals into data and data back into field signals.

- Digital I/O is on or off, for example 24 V DC from a sensor or to a solenoid.
- Analog I/O is a range, usually 4 to 20 mA or 0 to 10 V.
- An analog input gives the program a raw count that you scale to units such as bar or °C.

</div>

## Step 1: Sort every signal into one of four I/O types

Every wire that lands on a PLC belongs to one of four groups. The group decides which module it needs and how the program treats it.

| Type | Direction | Typical field devices | Signal |
| --- | --- | --- | --- |
| Digital input (DI) | Field to PLC | Push buttons, limit switches, proximity sensors | On or off, often 24 V DC |
| Digital output (DO) | PLC to field | Contactor coils, solenoid valves, lamps | On or off |
| Analog input (AI) | Field to PLC | Pressure, level and temperature transmitters | 4 to 20 mA, 0 to 10 V |
| Analog output (AO) | PLC to field | Control valve positioners, drive speed references | 4 to 20 mA, 0 to 10 V |

A digital signal is stored as one bit in the image table. An analog signal is stored as a number, usually a 16-bit word.

How many modules of each kind a project needs, and how much spare to add, is worked through in [PLC hardware selection](/automation-robotics/plc-hardware-selection/).

<figure class="anim">
<svg width="820" height="490" viewBox="0 0 820 490" fill="none" role="img" aria-label="PLC inputs and outputs wiring diagram. A PNP proximity sensor sends a 24 V DC signal to a digital input module and a 2-wire pressure transmitter sends 4 to 20 mA to an analog input module with an analog to digital converter. Both feed the CPU, which drives a digital output module wired to a 24 V DC solenoid valve and an analog output module sending 4 to 20 mA to a control valve positioner. Below, a scaling graph shows 4 mA giving 0 counts and 20 mA giving 27648 counts, with 12.8 mA giving 15206 counts, which is 5.50 bar for a 0 to 10 bar transmitter." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="490" fill="#ffffff"/>
<text x="410" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">PLC inputs and outputs: signal path</text>
<rect x="240" y="40" width="340" height="250" rx="10" fill="#eef3f8" stroke="#0b2545" stroke-width="2"/>
<text x="410" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2545">PLC</text>
<g stroke="#0b2545" stroke-width="2" fill="#ffffff">
<rect x="20" y="75" width="150" height="60" rx="6"/>
<rect x="20" y="195" width="150" height="60" rx="6"/>
<rect x="650" y="75" width="150" height="60" rx="6"/>
<rect x="650" y="195" width="150" height="60" rx="6"/>
<rect x="252" y="75" width="90" height="60" rx="5"/>
<rect x="252" y="190" width="90" height="70" rx="5"/>
<rect x="372" y="80" width="76" height="180" rx="5" fill="#0b2545"/>
<rect x="478" y="75" width="90" height="60" rx="5"/>
<rect x="478" y="190" width="90" height="70" rx="5"/>
</g>
<g stroke="#13a89e" stroke-width="3">
<path d="M170 105H252M170 225H252M342 105H372M342 225H372M448 105H478M448 225H478M568 105H650M568 225H650"/>
</g>
<g fill="#13a89e">
<path d="M244 99L252 105L244 111ZM244 219L252 225L244 231ZM364 99L372 105L364 111ZM364 219L372 225L364 231ZM470 99L478 105L470 111ZM470 219L478 225L470 231ZM642 99L650 105L642 111ZM642 219L650 225L642 231Z"/>
</g>
<g stroke="#ffffff" stroke-width="1.4">
<path class="anim-flow" d="M170 105H252M170 225H252M342 105H372M342 225H372M448 105H478M448 225H478M568 105H650M568 225H650"/>
</g>
<g font-size="12" fill="#1c2b3a" text-anchor="middle">
<text x="95" y="100" font-weight="700" fill="#0b2545">Proximity sensor</text>
<text x="95" y="118">PNP, 3-wire</text>
<text x="95" y="220" font-weight="700" fill="#0b2545">Pressure transmitter</text>
<text x="95" y="238">2-wire, 0 to 10 bar</text>
<text x="725" y="100" font-weight="700" fill="#0b2545">Solenoid valve</text>
<text x="725" y="118">24 V DC coil</text>
<text x="725" y="220" font-weight="700" fill="#0b2545">Control valve</text>
<text x="725" y="238">positioner</text>
<text x="297" y="101" font-weight="700" fill="#0b2545">DI module</text>
<text x="297" y="119">1 bit</text>
<text x="297" y="216" font-weight="700" fill="#0b2545">AI module</text>
<text x="297" y="234">ADC</text>
<text x="297" y="250">16-bit word</text>
<text x="523" y="101" font-weight="700" fill="#0b2545">DO module</text>
<text x="523" y="119">1 bit</text>
<text x="523" y="216" font-weight="700" fill="#0b2545">AO module</text>
<text x="523" y="234">DAC</text>
<text x="523" y="250">16-bit word</text>
<text x="410" y="160" font-weight="700" fill="#ffffff">CPU</text>
<text x="410" y="178" fill="#9fd9d4">image</text>
<text x="410" y="194" fill="#9fd9d4">tables</text>
</g>
<g font-size="11" fill="#0b2545" text-anchor="middle">
<text x="211" y="96">24 V DC</text>
<text x="211" y="216">4 to 20 mA</text>
<text x="609" y="96">24 V DC</text>
<text x="609" y="216">4 to 20 mA</text>
</g>
<text x="410" y="320" text-anchor="middle" font-size="14" font-weight="700" fill="#0b2545">Analog input scaling: 4 to 20 mA to raw counts</text>
<g stroke="#0b2545" stroke-width="1.5">
<path d="M150 440H560M150 440V335"/>
</g>
<path d="M150 440L550 330" stroke="#13a89e" stroke-width="3"/>
<g stroke="#f5a400" stroke-width="1.5" stroke-dasharray="4 4">
<path d="M370 440V379.5M150 379.5H370"/>
</g>
<circle class="anim-pulse" cx="370" cy="379.5" r="6" fill="#f5a400"/>
<g font-size="11.5" fill="#1c2b3a">
<text x="150" y="458" text-anchor="middle">4 mA</text>
<text x="370" y="458" text-anchor="middle">12.8 mA</text>
<text x="550" y="458" text-anchor="middle">20 mA</text>
<text x="142" y="444" text-anchor="end">0</text>
<text x="142" y="383" text-anchor="end">15206</text>
<text x="142" y="334" text-anchor="end">27648</text>
<text x="355" y="478" text-anchor="middle" font-weight="700" fill="#0b2545">Input current (mA)</text>
<text x="70" y="390" text-anchor="middle" font-weight="700" fill="#0b2545" transform="rotate(-90 70 390)">Raw counts</text>
</g>
<g font-size="12.5" fill="#0b2545">
<rect x="600" y="345" width="200" height="86" rx="8" fill="#eef3f8" stroke="#0b2545" stroke-width="1.5"/>
<text x="616" y="370" font-weight="700">Raw value 15206</text>
<text x="616" y="392">= 12.80 mA</text>
<text x="616" y="414">= 5.50 bar (0 to 10 bar)</text>
</g>
</svg>
<figcaption>Top: one signal of each I/O type passing through its module to the CPU image tables. Bottom: the straight-line scaling that turns 4 to 20 mA into raw counts, with the worked example reading marked.</figcaption>
</figure>

## Step 2: Wire digital inputs to the right input type

IEC 61131-2 defines three types of 24 V DC digital input. Each has its own on-state voltage and current window.

| IEC 61131-2 type | On voltage | On current | Suits |
| --- | --- | --- | --- |
| Type 1 | 15 to 30 V | 2 to 15 mA | Mechanical contacts, 3-wire sensors |
| Type 2 | 11 to 30 V | 6 to 30 mA | 2-wire semiconductor sensors |
| Type 3 | 11 to 30 V | 2 to 15 mA | 2-wire and 3-wire sensors, lower heat |

Before you land a sensor wire, check three things:

<div class="zsteps">

1. **Input type:** the sensor matches the type in the table above.
2. **Current direction:** PNP sensor to a sinking input, NPN sensor to a sourcing input.
3. **Filter delay:** count it in the response time you calculated in lesson 1.

</div>

<details class="zmore"><summary>Why does the current window matter as much as the voltage?</summary><div class="zmore-b">

A 2-wire sensor takes its own supply from the same two wires, so it leaks a small current even when off. The input must not read that as on.

Each type has its own window so that a sensor and an input card from different makers work together.

</div></details>

<details class="zmore"><summary>Why does a PNP sensor need a sinking input?</summary><div class="zmore-b">

A PNP sensor sources current, so the input must sink it. An NPN sensor works the other way round and needs a sourcing input. The [hardware selection FAQ](/automation-robotics/plc-hardware-selection/) explains the pairing.

</div></details>

## Step 3: Choose the digital output for the load

A digital output module switches a load on or off when its bit in the output image table changes. The three common switching elements are:

| Output | Switches | Strength | Weakness |
| --- | --- | --- | --- |
| Relay | AC or DC | Isolated | Slower, wears out |
| Transistor | DC only | Fast, long life | No AC |
| Triac | AC loads | No contact wear | No DC |

The per-point and per-group current checks are in [PLC hardware selection](/automation-robotics/plc-hardware-selection/).

For programming, the rule from lesson 1 still holds: the terminal only changes at the output write stage of the scan, after the rung has been solved.

## Step 4: Understand the 4 to 20 mA analog input

The most common process signal is a 4 to 20 mA DC current, the range IEC 60381-1 sets for process control signals.

| Current | Meaning |
| --- | --- |
| 4 mA | Bottom of the transmitter range (live zero) |
| 20 mA | Top of the range |
| 3.6 mA or below | Failure signal (NAMUR NE 43) |
| 21 mA or above | Failure signal (NAMUR NE 43) |

A 2-wire transmitter is powered by the loop itself. The 24 V DC supply, the transmitter and the PLC input sit in one series circuit, and the transmitter sets the current.

<figure>
<svg width="640" height="250" viewBox="0 0 640 250" fill="none" role="img" aria-label="2-wire 4 to 20 mA loop. A 24 V DC supply, a 2-wire pressure transmitter and a PLC analog input are wired in one series circuit, so the same current flows through all three. The transmitter sets the current between 4 mA at the bottom of its range and 20 mA at the top." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="640" height="250" fill="#ffffff"/>
<path d="M150 60H490V190H150Z" stroke="#13a89e" stroke-width="3"/>
<g fill="#13a89e">
<path d="M300 54L310 60L300 66Z"/>
<path d="M200 184L190 190L200 196Z"/>
</g>
<g stroke="#0b2545" stroke-width="2" fill="#ffffff">
<rect x="80" y="95" width="140" height="60" rx="6"/>
<rect x="420" y="95" width="140" height="60" rx="6"/>
<rect x="250" y="160" width="140" height="60" rx="6" fill="#eef3f8"/>
</g>
<g font-size="12" fill="#1c2b3a" text-anchor="middle">
<text x="150" y="120" font-weight="700" fill="#0b2545">24 V DC supply</text>
<text x="150" y="138">powers the loop</text>
<text x="490" y="120" font-weight="700" fill="#0b2545">2-wire transmitter</text>
<text x="490" y="138">sets 4 to 20 mA</text>
<text x="320" y="185" font-weight="700" fill="#0b2545">PLC analog input</text>
<text x="320" y="203">measures the current</text>
</g>
<text x="320" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0b2545">One series loop: the same current flows through all three</text>
<text x="320" y="240" text-anchor="middle" font-size="11.5" fill="#1c2b3a">Cable resistance does not change the reading</text>
</svg>
<figcaption>The 2-wire loop from this step: supply, transmitter and PLC input in series, so the PLC reads the current the transmitter sets.</figcaption>
</figure>

<details class="zmore"><summary>Why current and not voltage?</summary><div class="zmore-b">

The same current flows all round a series loop, so cable resistance does not change the reading.

</div></details>

<details class="zmore"><summary>Why does the range start at 4 mA?</summary><div class="zmore-b">

The 4 mA live zero has a second job: fault detection. Because NAMUR NE 43 treats 3.6 mA or below, and 21 mA or above, as failure signals, the program can raise a wire break or transmitter fault alarm instead of reading a false zero.

</div></details>

## Step 5: Scale raw counts to engineering units

Inside the analog input module an analog to digital converter (ADC) turns the current into a number. The program sees that number, the raw value, not milliamps or bar.

The raw range depends on the module. Siemens S7 analog modules, for example, represent the nominal 4 to 20 mA range as 0 to 27648, with higher values kept for overrange. The scaling is a straight line through two points:

```
Value = Low + (Raw - RawMin) / (RawMax - RawMin) × (High - Low)
```

- **Low, High:** the engineering range of the transmitter.
- **RawMin, RawMax:** the counts at 4 mA and 20 mA.
- **Analog output:** run the same line backwards to get the raw value for a command.

Most PLCs have a scaling instruction for this, and the [ladder logic lesson](/automation-robotics/plc-ladder-logic/) shows where compare and math instructions sit in a rung.

## Step 6: Work out the resolution you really have

Resolution is the change in the measured value for one count. You can work it out from the scaling line for any module and transmitter.

| One count of 0 to 27648 | Calculation | Value |
| --- | --- | --- |
| In current (16 mA span) | 16 / 27648 | 0.000579 mA, about 0.58 µA |
| On a 0 to 10 bar transmitter | 10 / 27648 | 0.000362 bar, or 0.36 mbar |

<details class="zmore"><summary>Is resolution the same as accuracy?</summary><div class="zmore-b">

No. Resolution is the display step. The overall accuracy also depends on the transmitter, the module accuracy figure in its datasheet and the installation, so quote it from those documents.

</div></details>

## Worked example: reading a pressure transmitter

**Given:** a 2-wire pressure transmitter, range 0 to 10 bar, output 4 to 20 mA, on an analog input that maps 4 to 20 mA to 0 to 27648 counts. The input image table shows a raw value of 15206.

**Find:** the loop current and the pressure.

**Assumptions:** linear transmitter and module, no offset or calibration error, signal inside the nominal range.

**Solution**

<div class="zsteps">

1. Fraction of span = 15206 / 27648 = 0.54999.
2. Current = 4 + 0.54999 × 16 = 12.80 mA.
3. Pressure = 0 + 0.54999 × (10 - 0) = 5.50 bar.
4. Check: 12.8 mA should give (12.8 - 4) / 16 × 27648 = 15206.4 counts, and the module stores the whole number 15206. The result agrees.

</div>

**Answer:** the loop carries 12.80 mA and the pressure is 5.50 bar.

**Limitations:** real modules have offset, gain and linearity errors listed in their datasheets, and the raw range differs between PLC makers. Use your module manual for the actual counts.

## Practice task: temperature input and valve output

A temperature transmitter has a range of 0 to 150 °C and a 4 to 20 mA output. It is wired to the same type of analog input (4 to 20 mA = 0 to 27648). An analog output with the same raw range drives a 4 to 20 mA control valve positioner.

1. The input raw value is 20736. What are the current and the temperature?
2. The program wants the valve at 60 % open. What raw value must it write, and what current flows?
3. A 2-wire inductive proximity sensor must be added. Which IEC 61131-2 input types can take it?

**Answer**

1. 20736 / 27648 = 0.75. Current = 4 + 0.75 × 16 = 16.0 mA. Temperature = 0.75 × 150 = 112.5 °C.
2. Raw = 0.60 × 27648 = 16588.8, so write 16589. Current = 4 + 0.60 × 16 = 13.6 mA.
3. Type 2 or Type 3. Type 1 is for mechanical contacts and 3-wire sensors.

## Wiring and scaling faults that fool the I/O card

| Fault | What you see |
| --- | --- |
| PNP sensor on a sourcing input | Sensor lamp lights, PLC input never turns on |
| Assuming 0 to 32767 on a 0 to 27648 module | Every reading about 16 % low |
| Ignoring the live zero | A broken wire reads as 0 bar, no alarm |
| Relay output for fast DC pulsing | Slow, and it wears out quickly |

## Where to go next

- [Lesson 1: What is a PLC? Parts and the scan cycle](/tutorials/plc-programming/what-is-a-plc/)
- [PLC hardware selection: CPU, I/O modules and power supply](/automation-robotics/plc-hardware-selection/)
- [PLC ladder logic basics with examples](/automation-robotics/plc-ladder-logic/)
- [PID controller explained](/automation-robotics/pid-controller/)
- [Sampling theorem](/electronics-engineering/sampling-theorem/)
- [Ohm's law and Kirchhoff's laws](/electrical-engineering/ohms-law-kirchhoffs-laws/)
