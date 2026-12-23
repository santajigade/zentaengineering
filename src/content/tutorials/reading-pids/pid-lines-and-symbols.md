---
title: "P&ID Lines and Symbols: Reading Your First Flow Loop"
description: "P&ID lines and symbols for beginners: process and signal lines, instrument bubbles, tag letters and valve fail codes, read step by step on one flow loop."
pubDate: 2026-12-23
reviewedDate: 2026-12-23
discipline: instrumentation-control
series: reading-pids
order: 1
difficulty: beginner
focusKeyword: "P&ID lines and symbols"
image: { src: /images/featured/pid-lines-and-symbols.webp, alt: "P&ID Lines and Symbols: Reading Your First Flow Loop: featured diagram" }
tags: [pid, p-and-id, isa-5-1, instrument-symbols, tag-numbers, process-control]
references:
  - text: "ANSI/ISA-5.1-2024 Instrumentation and Control Symbols and Identification, summary on the ANSI Blog"
    url: "https://blog.ansi.org/ansi-isa-5-1-2024-instrumentation-symbols/"
  - text: "ANSI Blog, Piping and Instrumentation Diagram: What Is It?"
    url: "https://blog.ansi.org/ansi/piping-and-instrumentation-diagram-what-is-it/?amp=1"
  - text: "D. Harrold, How to read P&IDs, Control Engineering (based on ANSI/ISA S5.1)"
    url: "https://www.controleng.com/how-to-read-pids-3/"
  - text: "Woolf (ed.), Chemical Process Dynamics and Controls, 4.2 Piping and Instrumentation Diagram Standard Notation, Engineering LibreTexts"
    url: "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_(Woolf)/04%3A_Piping_and_Instrumentation_Diagrams/4.02%3A_Piping_and_Instrumentation_Diagram_Standard_Notation"
  - text: "P&IDs and Symbols, introduction slides (citing ANSI/ISA-5.1-2009), SkillsCommons"
    url: "https://www.skillscommons.org/bitstream/handle/taaccct/17375/PIDs_and_Symbols_Intro_Slides.pdf?sequence=1"
---

P&ID lines and symbols look like a private language the first time you open a plant drawing. Thick lines, thin lines, dashes, little slashes, circles with letters in them. Yet once you know a handful of rules, a single control loop reads almost like a sentence.

In this first lesson of the Reading P&IDs series you will learn the line types, the instrument bubbles, the tag letters and the valve symbol. Then you will put them together and trace one flow loop from the sensor to the valve.

<div class="key key-sa"><b class="key-t">Short answer</b>

P&ID lines and symbols are the drawing language, set out in ANSI/ISA-5.1, that shows how pipes, instruments, controllers and valves connect.

- Thick solid lines carry process fluid.
- Dashed lines carry electric signals.
- Lines with double slashes carry air signals.
- Circles show instruments; letters tell what they do.

</div>

## What the drawing is for

A piping and instrumentation diagram shows the connectivity of equipment, sensors and valves in a control system. It gives more detail than a process flow diagram, except for process parameters such as flows and temperatures. It is a schematic: it does not show the real size or position of anything in the plant.

The ANSI Blog lists what a good P&ID carries: equipment names and numbers, all valves and their identification, process pipe sizes, flow directions, vents, drains, sampling lines, and control and interlock inputs and outputs.

The symbols come mainly from ANSI/ISA-5.1. Its 2024 edition renamed it "Instrumentation and Control Symbols and Identification". ISO 14617-6 is another standard you will meet.

<details class="zmore"><summary>Why does every drawing set start with a legend sheet?</summary><div class="zmore-b">

One of the course slides we used says plainly that there is no real standard for what must go on a P&ID, and the ISA tables let symbol size change to suit the document. So each project draws a cover or legend sheet with its own common terms, symbols and numbering. When a symbol here does not match your drawing, the legend sheet wins.

</div></details>

## Step 1: sort the lines

Before you look at any instrument, decide what each line carries. A line is either process pipe or a signal, and the signal type tells you how the loop is built.

| Line | How it is drawn | What it means |
| --- | --- | --- |
| Process line | Heavy solid line | Pipework carrying the process fluid |
| Electric signal | Dashed or dotted line | Wired electrical signal |
| Pneumatic signal | Line with double slash marks | Instrument air signal |
| Internal system link | Line with small circles (bubbles) | Software or data link inside a control system |

The ISA list goes further. It also names the connection to process or instrument supply, the undefined signal, capillary tubing (filled system), hydraulic signal, electromagnetic or sonic signal (guided and not guided) and the mechanical link. This lesson does not draw them, so take their exact shapes from your project legend sheet.

<details class="zmore"><summary>What counts as an electromagnetic signal?</summary><div class="zmore-b">

The ISA table footnote, as quoted in the SkillsCommons slides, says electromagnetic phenomena include heat, radio waves, nuclear radiation and light.

</div></details>

Process lines often carry a label as well. LibreTexts gives the usual parts: pipe diameter in inches, the service, the material (CS for carbon steel, SS for stainless steel) and an insulation letter, Y for insulated and N for bare.

## Step 2: read the bubble shape and its bar

ISA-5.1 uses four graphical elements for instruments and functions. The outline tells you what kind of device it is. A bar through the middle tells you where it sits.

| Outline | What it is |
| --- | --- |
| Circle | Discrete instrument, a physical device on its own |
| Circle inside a square | Shared display or shared control, such as a DCS faceplate |
| Hexagon | Computer function |
| Square based PLC symbol | PLC function (check the legend sheet, sources draw it differently) |

| Bar through the symbol | Location |
| --- | --- |
| No line | Field mounted, out in the plant |
| Single solid horizontal bar | Primary location, normally accessible to the operator (main control panel) |
| Double line | Auxiliary location, normally accessible to the operator |
| Dashed horizontal line | Behind the panel, or normally not accessible |

The ANSI Blog puts the same idea in plain words: no line means the field, a solid line means the control room, and a dotted line means the instrument is not directly accessible.

## Step 3: decode the tag letters

The letters inside a bubble form the function identifier. The first letter is the measured or initiating variable. The letters after it say what the device does. The number is the loop number, assigned by the user, and the hyphen between letters and number is optional.

| First letter | Variable | Succeeding letter | Function |
| --- | --- | --- | --- |
| F | Flow rate | I | Indication |
| L | Level | C | Control |
| P | Pressure, vacuum | T | Transmit |
| T | Temperature | R | Record |
| A | Analysis | A | Alarm |
| S | Speed, frequency | V | Valve, damper, louver |
| Z | Position, dimension | Y | Relay, compute, convert |

So FT 101 is a flow transmitter in loop 101, FIC 101 is a flow indicating controller, and TY 101 is a converter. One letter can mean different things by position: T first means temperature, T later means transmit. The slides also note that the letter part should be no more than four upper case characters, as in PDT 102.

<details class="zmore"><summary>Why does TY 101 start with T in a flow loop?</summary><div class="zmore-b">

It is the tag used in the Control Engineering example we followed, where the I/P transducer between the controller and the valve is drawn as TY 101. Y means relay, compute or convert. Read a tag together with the lines that connect it, not on its own.

</div></details>

## Step 4: find the valves and their fail action

A valve on a P&ID looks like a bow tie on the process line. If it is powered, a line runs up from the middle of the bow tie to the actuator shape, such as a half circle, a square or a horizontal line.

Next to a control valve you will usually see its fail action:

| Code | Meaning |
| --- | --- |
| FO | Fail open |
| FC | Fail closed |
| FL | Fail in last position |
| FL/DO | Fail last, drift open |
| FL/DC | Fail last, drift closed |

## Putting it together: one flow loop

<figure class="anim">
<svg width="820" height="470" viewBox="0 0 820 470" fill="none" role="img" aria-label="P&amp;ID of a simple flow control loop. A heavy solid process line runs left to right with a flow arrow. Flow transmitter FT 101, a field mounted circle with no bar, connects to the line through an orifice. A dashed electric signal runs from FT 101 to FIC 101, a circle inside a square with a single horizontal bar for the main control panel. A second dashed electric signal runs from FIC 101 to TY 101, an I/P converter in a field circle. A pneumatic signal line with double slash marks runs from TY 101 down to the diaphragm actuator of control valve FV 101, a bow tie on the process line marked FC for fail closed. A legend at the bottom shows the three line types." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="470" fill="#ffffff"/>
<text x="410" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">Flow loop 101: transmitter, controller, I/P converter and valve</text>
<path d="M40 320H560M620 320H780" stroke="#0b2545" stroke-width="5"/>
<path class="anim-flow" d="M40 320H560M620 320H780" stroke="#9fd8f5" stroke-width="2" stroke-dasharray="8 10"/>
<path d="M760 312L780 320L760 328Z" fill="#0b2545"/>
<text x="60" y="350" font-size="12" fill="#4a5a6a">process line</text>
<path d="M170 300V340" stroke="#0b2545" stroke-width="2"/>
<path d="M162 300H178M162 340H178" stroke="#0b2545" stroke-width="2"/>
<text x="170" y="362" text-anchor="middle" font-size="11" fill="#4a5a6a">orifice</text>
<path d="M170 212V300" stroke="#0b2545" stroke-width="1.6"/>
<circle cx="170" cy="180" r="32" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<text x="170" y="178" text-anchor="middle" font-size="14" font-weight="700" fill="#0b2545">FT</text>
<text x="170" y="196" text-anchor="middle" font-size="13" fill="#0b2545">101</text>
<text x="170" y="134" text-anchor="middle" font-size="11" fill="#4a5a6a">field mounted</text>
<path d="M202 180H340" stroke="#13a89e" stroke-width="2.2" stroke-dasharray="7 5"/>
<path class="anim-flow" d="M202 180H340" stroke="#0b2545" stroke-width="1" stroke-dasharray="2 12"/>
<text x="270" y="170" text-anchor="middle" font-size="11" fill="#4a5a6a">electric</text>
<rect x="340" y="142" width="76" height="76" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<circle cx="378" cy="180" r="34" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<path d="M344 180H412" stroke="#0b2545" stroke-width="2"/>
<text x="378" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="#0b2545">FIC</text>
<text x="378" y="200" text-anchor="middle" font-size="13" fill="#0b2545">101</text>
<text x="378" y="128" text-anchor="middle" font-size="11" fill="#4a5a6a">shared display, main panel</text>
<path d="M416 180H558" stroke="#13a89e" stroke-width="2.2" stroke-dasharray="7 5"/>
<path class="anim-flow" d="M416 180H558" stroke="#0b2545" stroke-width="1" stroke-dasharray="2 12"/>
<text x="487" y="170" text-anchor="middle" font-size="11" fill="#4a5a6a">electric</text>
<circle cx="590" cy="180" r="32" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<text x="590" y="178" text-anchor="middle" font-size="14" font-weight="700" fill="#0b2545">TY</text>
<text x="590" y="196" text-anchor="middle" font-size="13" fill="#0b2545">101</text>
<text x="640" y="160" font-size="11" fill="#4a5a6a">I/P converter</text>
<path d="M590 212V262" stroke="#e07a1f" stroke-width="2"/>
<path class="anim-flow" d="M590 212V262" stroke="#ffffff" stroke-width="1" stroke-dasharray="2 8"/>
<path d="M582 226L598 218M582 234L598 226M582 246L598 238M582 254L598 246" stroke="#e07a1f" stroke-width="1.6"/>
<text x="606" y="236" font-size="11" fill="#4a5a6a">pneumatic</text>
<path d="M566 280A24 18 0 0 1 614 280Z" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<path d="M590 280V320" stroke="#0b2545" stroke-width="2"/>
<path d="M560 304L560 336L620 304L620 336Z" fill="#ffffff" stroke="#0b2545" stroke-width="2"/>
<text x="640" y="258" font-size="13" font-weight="700" fill="#0b2545">FV 101</text>
<text x="640" y="276" font-size="12" fill="#0b2545">FC</text>
<text x="640" y="292" font-size="11" fill="#4a5a6a">fail closed</text>
<rect x="40" y="392" width="740" height="62" rx="6" fill="#f4f7fa" stroke="#c9d6e2"/>
<path d="M60 423H130" stroke="#0b2545" stroke-width="5"/>
<text x="140" y="427" font-size="12" fill="#0b2545">process</text>
<path d="M270 423H340" stroke="#13a89e" stroke-width="2.2" stroke-dasharray="7 5"/>
<text x="350" y="427" font-size="12" fill="#0b2545">electric signal</text>
<path d="M510 423H580" stroke="#e07a1f" stroke-width="2"/>
<path d="M535 431L543 415M541 431L549 415M555 431L563 415M561 431L569 415" stroke="#e07a1f" stroke-width="1.6"/>
<text x="590" y="427" font-size="12" fill="#0b2545">pneumatic signal</text>
</svg>
<figcaption>A flow loop drawn with ISA-5.1 style symbols. Colours are added here only to make the line types easy to tell apart.</figcaption>
</figure>

Trace it with the four steps you have just learned:

<div class="zsteps">

1. **Process line:** the heavy line carries the fluid left to right, through the orifice and the valve.

2. **FT 101:** a plain circle, no bar, so a flow transmitter mounted in the field at the orifice.

3. **Dashed line to FIC 101:** an electric signal into a circle in a square with one bar, a shared display controller on the main panel.

4. **Dashed line to TY 101:** the controller output goes as an electric signal to the I/P converter in the field.

5. **Slashed line to FV 101:** TY 101 sends an air signal to the diaphragm actuator. The bow tie is the valve, FC says it closes on failure.

</div>

<details class="zmore"><summary>Why is a converter needed between the controller and the valve?</summary><div class="zmore-b">

The controller output leaves on a dashed line, so it is electric. The valve actuator is fed by a slashed line, so it works on air. Something has to turn one into the other, and that is the job of the I/P transducer TY 101 in the Control Engineering example.

</div></details>

### Before you mark up a real drawing

- [ ] **Open the legend sheet first.** Check line styles, bubble shapes and the numbering system.
- [ ] **Find the flow arrows.** Read the process lines before any signal.
- [ ] **Read each bubble twice.** Outline and bar first, then the letters and loop number.
- [ ] **Follow one loop number at a time.** All the devices of loop 101 share the number.

## Practice task: read four tags

Use the tables above.

1. A circle with no bar is tagged LT 205. What is it, and where is it?
2. A circle inside a square has a single solid bar and the tag TIC 310. What is it, and where is it shown?
3. A line from a converter to a valve actuator has pairs of short slashes. What does it carry?
4. A control valve is marked FO. The air supply is lost. What does the valve do?
5. A bubble has a dashed horizontal line through it. Can the operator reach it?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. L is level, T is transmit: a level transmitter in loop 205, mounted in the field.
2. A temperature indicating controller in loop 310, a shared display function on the main panel, normally accessible to the operator.
3. A pneumatic (instrument air) signal.
4. FO means fail open, so the valve goes fully open.
5. No. A dashed bar means behind the panel or normally not accessible.

</div></details>

## Where to go next

- [P&ID symbols explained](/chemical-engineering/pid-symbols/) covers more equipment and valve shapes.
- [PFD vs P&ID](/chemical-engineering/pfd-vs-pid/) shows what the simpler flow diagram leaves out.
- [The PID controller](/automation-robotics/pid-controller/) explains what FIC 101 does with its signal.
- [Bernoulli equation and flow measurement](/instrumentation-control/bernoulli-equation-flow-measurement/) explains how an orifice like the one at FT 101 measures flow.
- [DCS architecture](/automation-robotics/dcs-architecture/) shows where shared display functions live.
