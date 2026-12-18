---
title: "LM317 Adjustable Bench Power Supply from a 15 V Adapter"
description: "Build an LM317 adjustable bench power supply, 1.25 to 11.7 V from a 15 V DC adapter: resistor choice, heat budget, capacitors, build steps, tests and viva."
pubDate: 2026-12-18
reviewedDate: 2026-12-18
discipline: electronics-engineering
subcategory: analog-electronics
level: diploma
focusKeyword: "LM317 adjustable power supply"
tags: [lm317, linear-regulator, bench-power-supply, heat-sink, voltage-regulator, student-project]
components:
  - name: "LM317 adjustable regulator"
    spec: "TO-220 (KCS) package, pin 1 ADJUST, pin 2 OUTPUT (tab), pin 3 INPUT; output 1.25 to 37 V, up to 1.5 A"
    qty: 1
  - name: "DC power adapter"
    spec: "15 V DC regulated, rated 1 A or more (design choice for this build)"
    qty: 1
  - name: "Resistor R1"
    spec: "120 Ω, 0.25 W, 1 % metal film (design choice, see the resistor section)"
    qty: 1
  - name: "Potentiometer R2"
    spec: "1 kΩ linear, panel mount, with a knob (design choice)"
    qty: 1
  - name: "Input capacitor Ci"
    spec: "0.1 µF ceramic, fitted at the INPUT pin"
    qty: 1
  - name: "Output capacitor CO"
    spec: "1 µF ceramic or tantalum, at the OUTPUT pin"
    qty: 1
  - name: "Adjust capacitor CADJ"
    spec: "10 µF, 25 V or higher, from ADJUST to 0 V (positive lead on ADJUST)"
    qty: 1
  - name: "Protection diodes D1 and D2"
    spec: "1N4002"
    qty: 2
  - name: "TO-220 heat sink with insulating pad, screw and washer"
    spec: "Sized from the heat budget section; the tab is at the output voltage"
    qty: 1
  - name: "DC barrel jack, output binding posts (red and black), general purpose PCB, hook-up wire"
    spec: "Jack to match the adapter plug; posts rated above 1.5 A"
    qty: 1
  - name: "Digital multimeter and test resistors"
    spec: "DC voltage and current ranges; resistors for a dummy load (see testing)"
    qty: 1
references:
  - text: "Texas Instruments, LM317 3-Pin Adjustable Regulator datasheet, SLVS044Z, revised April 2025"
    url: "https://www.ti.com/lit/ds/symlink/lm317.pdf"
---

Every electronics bench needs a supply you can turn to the voltage a circuit wants: 3.3 V for a sensor board one day, 5 V for a logic chip the next, 9 V for an op-amp after that. In this LM317 adjustable power supply project you build one from a single regulator chip, two resistors, three capacitors and two diodes, and feed it from an ordinary 15 V DC adapter.

Using an adapter keeps mains voltage out of the project. Everything on your board stays below 15 V. The knob covers about 1.25 V to 11.7 V. Along the way you will work out why the regulator gets hot and how to size a heat sink for it.

<div class="key key-sa"><b class="key-t">Supply at a glance</b>
The LM317 holds 1.25 V between its OUTPUT and ADJUST pins. A 120 Ω resistor and a 1 kΩ potentiometer scale that up to a calculated 1.25 to 11.7 V output from a 15 V adapter. The chip limits its own current and shuts down if it overheats, but at 1 A it dissipates up to about 14 W, so it needs a heat sink.
</div>

## What the finished supply does

These are the targets for this build. The output range comes from the resistor calculation further down. The other figures are from the TI datasheet.

| Item | Value | Where it comes from |
| --- | --- | --- |
| Input | 15 V DC from an adapter | Design choice |
| Output range | 1.25 V to about 11.7 V | Calculated, R1 = 120 Ω, R2 = 0 to 1 kΩ |
| Output current | Up to 1.5 A from the chip, limited by heat in practice | Datasheet: IO 0.01 to 1.5 A |
| Built-in current limit | 1.5 A minimum, 2.2 A maximum (VI minus VO of 15 V or less) | Datasheet |
| Load regulation | Typically 0.1 % of VO, 0.5 % maximum, for VO of 5 V or more at 25 °C | Datasheet |
| Line regulation | Typically 0.01 % per volt at 25 °C | Datasheet |

## The circuit, part by part

<figure class="anim">
<svg width="760" height="470" viewBox="0 0 760 470" fill="none" role="img" aria-label="Circuit of an LM317 adjustable bench power supply. A 15 V DC adapter feeds the INPUT pin (pin 3) of an LM317 through a top rail, with a 0.1 microfarad capacitor Ci from the input to 0 V. Diode D1 (1N4002) runs from the OUTPUT side back to the INPUT side over the top of the regulator, cathode at the input. The OUTPUT pin (pin 2) feeds the output rail to a red output terminal, with a 1 microfarad capacitor CO to 0 V. R1, 120 ohm, connects the output rail to the ADJUST node. Diode D2 (1N4002) is in parallel with R1, anode at ADJUST and cathode at the output. The ADJUST pin (pin 1) joins the ADJUST node, which goes to 0 V through a 1 kilohm potentiometer R2 and through a 10 microfarad capacitor CADJ. The black output terminal is 0 V. A note gives VOUT = 1.25 V times (1 + R2 / R1) plus IADJ times R2, which is 1.25 V to 11.7 V." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#b42318" stroke-width="2.5">
<path d="M40 110H250" />
<path d="M400 110H720" />
</g>
<g stroke="#0b2545" stroke-width="2.5"><path d="M40 420H720" /></g>
<path class="anim-flow" d="M40 110H250" stroke="#ffc9c4" stroke-width="1.5" />
<path class="anim-flow" d="M400 110H720" stroke="#ffc9c4" stroke-width="1.5" />
<text x="34" y="96" font-size="14" font-weight="700" fill="#b42318">+15 V in</text>
<text x="34" y="444" font-size="14" font-weight="700" fill="#0b2545">0 V</text>
<text x="34" y="462" font-size="12" fill="#3e4c59">from the 15 V DC adapter</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M150 110V250M150 262V420" />
<path d="M136 250H164M136 262H164" />
</g>
<text x="170" y="252" font-size="13" font-weight="700" fill="#0b2545">Ci</text>
<text x="170" y="268" font-size="12" fill="#3e4c59">0.1 µF</text>
<rect x="250" y="80" width="150" height="70" rx="6" fill="#e8f4f2" stroke="#0b2545" stroke-width="2" />
<text x="325" y="112" font-size="17" font-weight="700" fill="#0b2545" text-anchor="middle">LM317</text>
<text x="325" y="132" font-size="11" fill="#3e4c59" text-anchor="middle">TO-220</text>
<text x="256" y="100" font-size="11" font-weight="700" fill="#0d7a6f">IN 3</text>
<text x="394" y="100" font-size="11" font-weight="700" fill="#0d7a6f" text-anchor="end">OUT 2</text>
<text x="333" y="166" font-size="11" font-weight="700" fill="#0d7a6f">ADJ 1</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M220 110V40H302M326 40H430V110" />
<path d="M326 28L302 40L326 52Z" fill="#0b2545" />
<path d="M302 28V52" />
</g>
<text x="314" y="22" font-size="13" font-weight="700" fill="#0b2545" text-anchor="middle">D1 1N4002</text>
<circle cx="220" cy="110" r="4" fill="#b42318" />
<circle cx="430" cy="110" r="4" fill="#b42318" />
<g stroke="#0b2545" stroke-width="2">
<path d="M325 150V240" />
<path d="M325 240H560" />
<path d="M500 110V150M500 210V240" />
<rect x="488" y="150" width="24" height="60" rx="3" fill="#eef1f6" />
<path d="M560 110V164M560 188V240" />
<path d="M548 188L560 164L572 188Z" fill="#0b2545" />
<path d="M548 164H572" />
</g>
<circle cx="500" cy="110" r="4" fill="#b42318" />
<circle cx="560" cy="110" r="4" fill="#b42318" />
<circle cx="500" cy="240" r="4" fill="#0b2545" />
<circle cx="325" cy="240" r="4" fill="#0b2545" />
<text x="424" y="178" font-size="13" font-weight="700" fill="#0b2545">R1</text>
<text x="410" y="194" font-size="12" fill="#3e4c59">120 Ω</text>
<text x="580" y="172" font-size="13" font-weight="700" fill="#0b2545">D2</text>
<text x="580" y="188" font-size="12" fill="#3e4c59">1N4002</text>
<text x="338" y="232" font-size="12" font-weight="700" fill="#0d7a6f">ADJUST node</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M325 240V315M325 327V420" />
<path d="M311 315H339" />
<path d="M311 331Q325 321 339 331" />
<path d="M430 240V290M430 370V420" />
<rect x="418" y="290" width="24" height="80" rx="3" fill="#fff7e0" />
<path d="M470 360L404 300" />
<path d="M404 300l3 10M404 300l10 3" />
</g>
<circle cx="430" cy="240" r="4" fill="#0b2545" />
<text x="252" y="314" font-size="13" font-weight="700" fill="#0b2545">CADJ</text>
<text x="252" y="330" font-size="12" fill="#3e4c59">10 µF</text>
<text x="310" y="310" font-size="12" font-weight="700" fill="#0b2545">+</text>
<text x="478" y="324" font-size="13" font-weight="700" fill="#0b2545">R2</text>
<text x="478" y="340" font-size="12" fill="#3e4c59">1 kΩ pot</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M640 110V250M640 262V420" />
<path d="M626 250H654M626 262H654" />
</g>
<text x="660" y="252" font-size="13" font-weight="700" fill="#0b2545">CO</text>
<text x="660" y="268" font-size="12" fill="#3e4c59">1 µF</text>
<circle cx="640" cy="110" r="4" fill="#b42318" />
<circle cx="720" cy="110" r="9" fill="#fff" stroke="#b42318" stroke-width="2.5" />
<circle cx="720" cy="420" r="9" fill="#fff" stroke="#0b2545" stroke-width="2.5" />
<text x="740" y="96" font-size="13" font-weight="700" fill="#b42318" text-anchor="end">OUT +</text>
<text x="740" y="446" font-size="13" font-weight="700" fill="#0b2545" text-anchor="end">OUT 0 V</text>
<circle class="anim-pulse" cx="500" cy="180" r="40" stroke="#0d7a6f" stroke-width="2" />
<text x="470" y="30" font-size="12" fill="#0b2545">VOUT = 1.25 V × (1 + R2/R1) + IADJ × R2</text>
<text x="470" y="50" font-size="12" font-weight="700" fill="#0d7a6f">≈ 1.25 V to 11.7 V</text>
</svg>
<figcaption>The LM317 keeps 1.25 V across R1 (circled). The current that flows through R1 also flows through R2, so turning R2 up raises the output. D1 and D2 protect the chip when the capacitors discharge.</figcaption>
</figure>

Read the circuit from left to right. The adapter's 15 V reaches pin 3 (INPUT). The regulated voltage leaves on pin 2 (OUTPUT), which is also the metal tab. Pin 1 (ADJUST) sits on the node between R1 and R2.

Ci, CO and CADJ do three different jobs, and the datasheet treats each one separately. So do D1 and D2. The table below sums them up before we size anything.

| Part | Job in this circuit | Datasheet note |
| --- | --- | --- |
| Ci 0.1 µF | Keeps the input steady at the chip | 0.1 µF or 1 µF ceramic or tantalum is enough; needed if the chip is more than 6 inches from the input filter |
| CO 1 µF | Better response to sudden load steps | Improves transient response, not needed for stability |
| CADJ 10 µF | Better ripple rejection | 120 Hz ripple rejection rises from 57 dB to a typical 64 dB at VOUT 10 V |
| D1 1N4002 | Discharges CO if the input is shorted | Recommended when CO is used |
| D2 1N4002 | Discharges CADJ if the output is shorted | Recommended when CADJ is used |

<details class="zmore"><summary>Why do the capacitors need diodes at all?</summary><div class="zmore-b">

A charged capacitor is a small energy store. If the input is shorted, CO would try to push current back into the OUTPUT pin. If the output is shorted, CADJ would try to discharge through the ADJUST pin. The datasheet adds D1 and D2 to give each capacitor a low impedance discharge path around the chip instead of through it.

The 64 dB against 57 dB figure is worth a quick sum. A 7 dB gain is a voltage ratio of 10 to the power 7/20, about 2.2. So CADJ cuts the ripple that reaches the output to less than half.

</div></details>

## How one resistor pair sets any voltage

The LM317 has no ground pin. It works by holding a reference voltage, VREF, between OUTPUT and ADJUST. The datasheet gives VREF as 1.25 V typical, with 1.2 V minimum and 1.3 V maximum.

R1 sits exactly across that 1.25 V. So the current through R1 is fixed at VREF / R1, whatever the knob does. That same current flows on down through R2 to 0 V, joined by a small current out of the ADJUST pin itself, IADJ, typically 50 µA and 100 µA at most.

Add the two voltage drops and you get the datasheet equation:

VOUT = VREF × (1 + R2 / R1) + IADJ × R2

With R2 turned to zero the output is just VREF, 1.25 V. Turn R2 up and the output rises in proportion. The IADJ term is the small error the datasheet keeps in the formula.

## Choosing 120 Ω and 1 kΩ

The datasheet's typical application uses R1 = 240 Ω, and its first page example shows a 5 kΩ R2. That pair is not right for this build, for two reasons.

<div class="zsteps">

1. **Too much range for a 15 V input.** With 240 Ω and 5 kΩ the formula gives a calculated 27.5 V at full knob. The datasheet recommends at least 3 V between input and output, so a 15 V adapter can only regulate up to 12 V. Most of the knob's travel would be wasted.

2. **Minimum load current.** The LM317 needs a minimum load current to stay in regulation: 3.5 mA typical, 10 mA maximum. With nothing plugged in, the only load is the current through R1. At 240 Ω that is 1.25 / 240 = 5.2 mA. That meets the typical figure but not the 10 mA maximum.

3. **Halve R1.** At 120 Ω the R1 current is 1.25 / 120 = 10.4 mA, and still 10.0 mA if VREF is at its 1.2 V minimum. The supply now regulates with no load on the terminals.

4. **Pick R2 for the 12 V ceiling.** With R1 = 120 Ω, a 1 kΩ pot gives VOUT = 1.25 × (1 + 1000/120) + 0.00005 × 1000 = 11.67 + 0.05 = 11.7 V at full turn. That leaves 3.3 V of headroom from 15 V.

</div>

Here are the calculated settings worth knowing before you build. They use the typical VREF and IADJ.

| Wanted output | R2 needed (calculated) | Notes |
| --- | --- | --- |
| 1.25 V | 0 Ω | Knob fully anticlockwise |
| 3.3 V | about 196 Ω | Sensor and microcontroller boards |
| 5 V | about 358 Ω | Logic and USB level circuits |
| 11.7 V | 1 kΩ | Knob fully clockwise |

<details class="zmore"><summary>Why can the top end land anywhere from 11.25 V to 12.2 V?</summary><div class="zmore-b">

VREF and IADJ both have a spread. With VREF at 1.2 V and IADJ at its typical 50 µA, full knob gives 11.25 V. With VREF at 1.3 V and IADJ at its 100 µA maximum, it gives 12.2 V. In that worst case only 2.8 V is left between input and output, a little under the recommended 3 V. So with a heavy load, the last few degrees of knob may not regulate cleanly on some chips. That comes from the spread in the datasheet figures, not from a fault in your build.

</div></details>

## Where the heat goes

A linear regulator is a variable resistor in series with the load. Whatever voltage the load does not use is dropped across the chip and turned into heat. The datasheet gives the dissipation as:

PD = (VIN - VOUT) × IL + VIN × IG

For the LM317 the second term is only the tiny adjust pin current: 15 V × 50 µA = 0.75 mW. The first term is what matters.

| Setting (from 15 V) | Load current | PD, calculated |
| --- | --- | --- |
| 12 V | 0.5 A | 1.5 W |
| 5 V | 1 A | 10.0 W |
| 1.25 V | 1 A | 13.75 W |

The worst case is low voltage at high current, for example running an LED string or a small motor at 3 V.

### How much can it take with no heat sink?

The datasheet lists junction to ambient thermal resistance RthJA as 23.5 °C/W for the TO-220 (KCS) package, and a recommended maximum junction temperature of 125 °C. The allowed temperature rise is TR(MAX) = TJ(MAX) - TA(MAX).

Take a warm room or a closed box at 40 °C as our design ambient. Then TR = 125 - 40 = 85 °C, and the chip can shed 85 / 23.5 = 3.6 W in free air. At 13.75 V across it (1.25 V output), that is only 0.26 A. At 5 V output it is 0.36 A. Above those currents, you need a heat sink.

### Sizing the heat sink

For 5 V at 1 A, PD is 10 W, so the whole path from junction to air must be 85 / 10 = 8.5 °C/W or less. The datasheet splits that path into parts:

θHA ≤ RthJA(required) - (θCH + RthJC)

θHA is the heat sink to air resistance you shop for. θCH is the case to heat sink interface (pad and grease). RthJC is the junction to case resistance from the datasheet thermal table.

<details class="zmore"><summary>Which junction to case figure should you use?</summary><div class="zmore-b">

The KCS thermal table lists RthJC(top) as 15.9 °C/W. That is measured at the top of the plastic body, not at the metal tab that bolts to the heat sink. Put 15.9 into the sum above and θHA comes out negative, which would mean no heat sink could ever do the job. It is the wrong path. Heat leaves through the tab, so look up the junction to case figure for the tab side of your exact part before you pick a heat sink, and use the heat sink maker's θHA and pad values in the sum.

Until you have done that sum, keep the dissipation under the 3.6 W free air figure. A lower input voltage also helps: every volt you take off the adapter is a watt less at 1 A.

</div></details>

The chip protects itself if you get this wrong. It has a current limit and thermal shutdown, so an overloaded LM317 drops its output rather than dying. Size the heat sink so normal use never gets there.

## Building it

<div class="zsteps">

1. **Plan the layout.** Put the LM317 at the board edge so its tab can bolt to the heat sink. Keep Ci within 6 inches of the chip, and ideally right at pin 3.

2. **Fit the heat sink first.** Bolt the LM317 to it through the insulating pad and washer. The tab is at the output voltage, so it must not touch a grounded case.

3. **Solder the regulator legs.** Pin 1 ADJUST, pin 2 OUTPUT, pin 3 INPUT. Check the pin numbering against the datasheet package drawing before you solder.

4. **Fit R1 directly between pin 2 and pin 1.** Short leads here keep the 1.25 V reference tight and the output steady.

5. **Add the capacitors.** Ci from pin 3 to 0 V, CO from pin 2 to 0 V, CADJ from pin 1 to 0 V with its positive lead on pin 1.

6. **Add the diodes.** D1 with its cathode band on the INPUT side and anode on OUTPUT. D2 with its anode on ADJUST and cathode band on OUTPUT.

7. **Wire the pot.** One end and the wiper to the ADJUST node, the other end to 0 V. Turning clockwise should increase resistance, so the output rises clockwise.

8. **Wire the jack and posts.** Barrel jack to Ci and the 0 V rail. Red post to OUTPUT, black post to 0 V.

</div>

Before you run it:

- [ ] Pin order checked against the datasheet: 1 ADJUST, 2 OUTPUT, 3 INPUT
- [ ] Tab insulated from any metal case
- [ ] CADJ polarity: positive on ADJUST
- [ ] D1 band towards INPUT, D2 band towards OUTPUT
- [ ] No load on the output posts for the first power-up

## Testing: what the meter should read

These are calculated expectations from the datasheet figures, not measurements. Your readings show whether the build matches them.

| Test | How | Expected (calculated) |
| --- | --- | --- |
| Minimum output | Knob fully anticlockwise, no load | 1.2 V to 1.3 V (VREF spread) |
| Maximum output | Knob fully clockwise, no load | 11.25 V to 12.2 V, about 11.7 V typical |
| No-load current | Meter in series with the adapter | At least the 10.4 mA through R1 and R2 |
| 5 V setting | Set 5.00 V, then add a 50 Ω, 1 W resistor (0.1 A) | Drop of about 5 mV typical, 25 mV at most (0.1 % and 0.5 % of 5 V) |
| Heat check | 5 V into a 0.36 A load (for example 14 Ω, 5 W) for ten minutes | About 3.6 W in the chip; the heat sink gets warm |

<details class="zmore"><summary>Why load at only 0.1 A for the regulation test?</summary><div class="zmore-b">

At 0.1 A the chip dissipates about (15 - 5) × 0.1 = 1 W, well under the 3.6 W free air figure. So the regulation test is not mixed up with heating effects. Once the heat sink sum is done, repeat the test at higher current.

</div></details>

## Safety at the bench

- The tab carries the output voltage. Insulate it from the heat sink if the heat sink can touch anything else.
- A hot regulator at 10 W or more will burn a finger. Let it cool before touching, and keep the heat sink away from wires.
- The built-in current limit is 1.5 A to 2.2 A. That will still damage a delicate circuit, so start every new circuit at low voltage and watch the current.
- Never short the output with the knob at maximum while CADJ is fitted and D2 is missing.
- Use only a DC adapter that keeps the input to output difference under the 40 V absolute maximum. A 15 V adapter does this with a wide margin.

## Viva questions

**1. What voltage does the LM317 keep between OUTPUT and ADJUST?**
The reference voltage, VREF: 1.25 V typical, between 1.2 V and 1.3 V. The rest of the circuit only scales it up through the resistor divider.

**2. Why did we use 120 Ω for R1 instead of the 240 Ω in the datasheet example?**
The chip needs up to 10 mA of minimum load current to regulate. With no external load, R1 carries the only load current. At 120 Ω that is 10.4 mA; at 240 Ω it is only 5.2 mA.

**3. What sets the top of the output range here?**
Two limits. The resistor formula gives about 11.7 V with a 1 kΩ pot. The recommended 3 V of headroom from a 15 V input sets a ceiling of 12 V. The pot was chosen to stay just under it.

**4. At which setting does the chip run hottest?**
At the lowest output voltage and the highest current, because the most voltage is dropped across the chip. From 15 V, 1.25 V at 1 A means 13.75 W.

**5. What does CADJ do, and why does it need D2?**
It bypasses ripple on the ADJUST pin, raising 120 Hz ripple rejection from 57 dB to a typical 64 dB at 10 V output. If the output is shorted, D2 lets CADJ discharge without going through the chip.

**6. Is CO needed for the LM317 to be stable?**
No. The datasheet says the 1 µF output capacitor improves transient response but is not needed for stability.

**7. Why is a linear regulator a poor choice for a 12 V to 1.25 V, 1 A supply?**
Almost 90 percent of the input power becomes heat in the chip. A [buck converter](/electronics-engineering/buck-converter/) switches instead of dropping the voltage, so it wastes far less.

**8. The output collapses after a few minutes at full current and comes back when the chip cools. Why?**
Thermal shutdown. The heat sink is too small for the dissipation, so the junction reaches its limit and the chip protects itself. Reduce the current, lower the input voltage or fit a larger heat sink.

## Going further

The R1 and R2 sums are plain [Ohm's law and Kirchhoff's laws](/electrical-engineering/ohms-law-kirchhoffs-laws/). The protection diodes are explained in [what a diode is and how it works](/electronics-engineering/what-is-a-diode/). Heat flow from the junction through the tab and heat sink to the air is conduction and convection in series, covered in [modes of heat transfer](/mechanical-engineering/modes-of-heat-transfer/).

When you move this circuit from stripboard to a real board, [PCB design basics](/electronics-engineering/pcb-design-basics/) shows how to route the high current path and keep the capacitors close to the pins.
