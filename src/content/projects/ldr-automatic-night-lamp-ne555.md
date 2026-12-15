---
title: "LDR Automatic Night Lamp Using NE555 Timer"
description: "Build an LDR automatic night lamp with an NE555 and a 12 V relay: circuit diagram, divider sizing from datasheet values, build steps, tests and viva."
pubDate: 2026-12-15
reviewedDate: 2026-12-15
discipline: electronics-engineering
subcategory: analog-electronics
level: diploma
focusKeyword: "LDR automatic night lamp"
tags: [ne555, ldr, night-lamp, relay, schmitt-trigger, student-project]
components:
  - name: "NE555 timer IC"
    spec: "8 pin DIP (P package), recommended supply 4.5 to 16 V, output sink or source up to 200 mA"
    qty: 1
  - name: "LDR (light dependent resistor)"
    spec: "GL5528, 3 to 20 kΩ at 10 lux, dark resistance 1.0 MΩ minimum, gamma 0.7, 100 mW, 150 V max"
    qty: 1
  - name: "Relay"
    spec: "Songle SRD-12VDC-SL-C, 12 V coil, 400 Ω, 30 mA, 0.36 W, pick-up 75 % of nominal, SPDT contacts"
    qty: 1
  - name: "Diode"
    spec: "1N4007, fitted across the relay coil"
    qty: 1
  - name: "Trimmer potentiometer"
    spec: "100 kΩ, multi-turn or single-turn, for the light level setting"
    qty: 1
  - name: "Resistor"
    spec: "1 kΩ, 0.25 W, end stop in series with the trimmer"
    qty: 1
  - name: "Ceramic capacitor"
    spec: "0.1 µF, one across the supply at pin 8 and one from pin 5 (CONT) to 0 V"
    qty: 2
  - name: "LED lamp"
    spec: "12 V DC LED lamp, current 1 A or less"
    qty: 1
  - name: "DC power adapter"
    spec: "12 V DC regulated, rated above the lamp current plus about 60 mA for the circuit"
    qty: 1
  - name: "8 pin IC socket, general purpose PCB, screw terminals and hook-up wire"
    spec: "Socket for the NE555, two-way screw terminals for supply and lamp"
    qty: 1
  - name: "Digital multimeter"
    spec: "DC voltage and resistance ranges, for testing"
    qty: 1
references:
  - text: "Texas Instruments, NE555, SA555, SE555 Precision Timers datasheet, SLFS022K"
    url: "https://www.ti.com/lit/ds/symlink/ne555.pdf"
  - text: "Seeed Studio, GL5528 photoresistor (LDR) datasheet, DigiKey HTML copy"
    url: "https://www.digikey.sg/htmldatasheets/production/2014143/0/0/1/gl5528.html"
  - text: "Songle Relay, SRD series miniature PCB relay datasheet"
    url: "https://cdn.shopify.com/s/files/1/0695/1347/8453/files/SRDsongle.pdf"
---

An LDR automatic night lamp switches a lamp on when it gets dark and off again when daylight returns, with nobody touching a switch. In this project a GL5528 light dependent resistor senses the light, an NE555 timer decides when to switch, and a 12 V relay turns the lamp on or off.

There is no microcontroller and no code. The 555 is used as a comparator with two switching points, so the lamp does not flicker at dusk. Everything runs on 12 V DC, which makes it a safe first project on a bench.

<div class="key key-sa"><b class="key-t">Project at a glance</b>
An LDR and a trimmer form a voltage divider. When the divider voltage falls below 4 V the NE555 output goes high and the relay lights the lamp. When it rises above 8 V the output goes low and the lamp goes off. Supply 12 V DC, relay coil current 30 mA.
</div>

## What the circuit has to do

Build and test a 12 V lamp controller that:

1. turns the lamp on below a light level you can set with a trimmer,
2. turns it off only at a clearly brighter level, so passing clouds or a car's headlights do not make it chatter,
3. drives the relay straight from the 555 output, with no extra transistor, and
4. stays inside every datasheet limit of the three main parts.

## The circuit at a glance

<figure class="anim">
<svg width="760" height="450" viewBox="0 0 760 450" fill="none" role="img" aria-label="Circuit of the LDR automatic night lamp. A 12 V supply feeds a top rail and a 0 V bottom rail with a 0.1 microfarad bypass capacitor across them. On the left an LDR (GL5528) runs from 12 V down to a sense node, and a 100 kilohm trimmer in series with a 1 kilohm resistor runs from the sense node to 0 V. The sense node connects to pins 2 (TRIG) and 6 (THRES) of an NE555. Pin 8 (VCC) and pin 4 (RESET) go to 12 V, pin 1 goes to 0 V, pin 5 (CONT) has a 0.1 microfarad capacitor to 0 V and pin 7 is not connected. Pin 3 (OUT) drives a 12 V relay coil to 0 V with a 1N4007 diode across the coil, cathode on the pin 3 side. The relay NO contact switches 12 V to a 12 V LED lamp. Notes show the lamp turning on when the sense node falls below 4 V and off when it rises above 8 V." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#b42318" stroke-width="2.5"><path d="M40 50H720" /></g>
<g stroke="#0b2545" stroke-width="2.5"><path d="M40 410H720" /></g>
<text x="44" y="40" font-size="14" font-weight="700" fill="#b42318">+12 V</text>
<text x="44" y="432" font-size="14" font-weight="700" fill="#0b2545">0 V</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M80 50V215M80 245V410" />
<path d="M66 215H94M66 245H94" />
</g>
<text x="20" y="270" font-size="12" fill="#3e4c59">0.1 µF</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M180 50V80M180 160V200M180 200V225M180 285V310M180 350V410" />
<rect x="166" y="80" width="28" height="80" rx="3" fill="#fff7e0" />
<rect x="166" y="225" width="28" height="60" rx="3" fill="#eef1f6" />
<rect x="166" y="310" width="28" height="40" rx="3" fill="#eef1f6" />
<path d="M210 270L190 250" />
<path d="M190 250l3 9M190 250l9 3" />
</g>
<g stroke="#e0a100" stroke-width="2"><path d="M128 98l26 14M128 126l26 14" /><path d="M154 112l-9 1M154 112l-5 -8M154 140l-9 1M154 140l-5 -8" /></g>
<text x="202" y="112" font-size="13" font-weight="700" fill="#0b2545">LDR</text>
<text x="202" y="128" font-size="12" fill="#3e4c59">GL5528</text>
<text x="214" y="262" font-size="12" fill="#3e4c59">100 kΩ trim</text>
<text x="202" y="334" font-size="12" fill="#3e4c59">1 kΩ</text>
<circle cx="180" cy="200" r="4" fill="#0b2545" />
<text x="96" y="196" font-size="12" font-weight="700" fill="#13a89e">sense node</text>
<g stroke="#13a89e" stroke-width="2"><path d="M180 200H260V180H300M260 200V220H300" /></g>
<rect x="300" y="120" width="140" height="210" rx="6" fill="#e6f6f4" stroke="#0b2545" stroke-width="2" />
<text x="385" y="290" font-size="18" font-weight="700" fill="#0b2545" text-anchor="middle">NE555</text>
<text x="306" y="184" font-size="11" fill="#0b2545">2 TRIG</text>
<text x="306" y="224" font-size="11" fill="#0b2545">6 THRES</text>
<text x="340" y="140" font-size="11" fill="#0b2545" text-anchor="middle">8 VCC</text>
<text x="400" y="140" font-size="11" fill="#0b2545" text-anchor="middle">4 RST</text>
<text x="340" y="320" font-size="11" fill="#0b2545" text-anchor="middle">1 GND</text>
<text x="400" y="320" font-size="11" fill="#0b2545" text-anchor="middle">5 CONT</text>
<text x="434" y="184" font-size="11" fill="#0b2545" text-anchor="end">7 NC</text>
<text x="434" y="264" font-size="11" fill="#0b2545" text-anchor="end">3 OUT</text>
<g stroke="#0b2545" stroke-width="2">
<path d="M340 50V120M400 50V120M340 330V410M400 330V355M400 375V410" />
<path d="M386 355H414M386 375H414" />
</g>
<text x="420" y="370" font-size="11" fill="#3e4c59">0.1 µF</text>
<g stroke="#0b2545" stroke-width="2.5"><path d="M440 260H540V290M540 360V410M540 260H600V300M600 350V410" /></g>
<rect x="522" y="290" width="36" height="70" rx="4" fill="#fff7e0" stroke="#0b2545" stroke-width="2" />
<text x="540" y="330" font-size="11" fill="#0b2545" text-anchor="middle">coil</text>
<path d="M588 336H612L600 316Z" fill="#0b2545" />
<path d="M588 314H612" stroke="#0b2545" stroke-width="2.5" />
<path d="M600 336V350" stroke="#0b2545" stroke-width="2" />
<text x="470" y="390" font-size="11" fill="#3e4c59">12 V relay</text>
<text x="614" y="370" font-size="11" fill="#3e4c59">1N4007</text>
<g stroke="#0b2545" stroke-width="2.5"><path d="M680 50V140M680 190V230M680 290V410" /></g>
<path d="M680 140L700 182" stroke="#0b2545" stroke-width="2.5" />
<circle cx="680" cy="140" r="3" fill="#0b2545" />
<circle cx="680" cy="190" r="3" fill="#0b2545" />
<text x="700" y="160" font-size="11" fill="#0b2545">NO</text>
<path d="M558 300H640V166H688" stroke="#7b8794" stroke-width="1.5" stroke-dasharray="4 3" />
<circle cx="680" cy="260" r="26" fill="#fff7e0" stroke="#0b2545" stroke-width="2" />
<path d="M662 242L698 278M698 242L662 278" stroke="#0b2545" stroke-width="2" />
<text x="716" y="256" font-size="11" fill="#0b2545">LED</text>
<text x="716" y="270" font-size="11" fill="#0b2545">lamp</text>
<circle class="anim-pulse" cx="680" cy="260" r="34" stroke="#e0a100" stroke-width="2" />
<path class="anim-flow" d="M440 260H540V290" stroke="#bfe9e4" stroke-width="1.5" />
<path class="anim-flow" d="M680 190V230" stroke="#ffd98a" stroke-width="1.5" />
<rect x="470" y="70" width="150" height="62" rx="6" fill="#ffffff" stroke="#13a89e" stroke-width="1.5" />
<text x="480" y="90" font-size="12" fill="#0b2545">node below 4 V: lamp ON</text>
<text x="480" y="108" font-size="12" fill="#0b2545">node above 8 V: lamp OFF</text>
<text x="480" y="124" font-size="11" fill="#3e4c59">(1/3 and 2/3 of 12 V)</text>
</svg>
<figcaption>Circuit of the LDR night lamp: the LDR and trimmer form a divider that feeds pins 2 and 6, and the 555 output drives the relay coil.</figcaption>
</figure>

Read the diagram in three parts. On the left, the LDR from +12 V and the trimmer with its 1 kΩ end stop to 0 V make the sensing divider. In the middle, the NE555 has its TRIG (pin 2) and THRES (pin 6) inputs tied together to that divider. 

On the right, pin 3 drives the relay coil, and the relay's normally open (NO) contact switches 12 V to the lamp.

RESET (pin 4) goes to +12 V. The [TI NE555 datasheet](https://www.ti.com/lit/ds/symlink/ne555.pdf) says a low on RESET overrides every other input, so it must be tied to VCC when you do not use it. DISCH (pin 7) is left open because nothing has to be timed here.

## Why two pins on one node give a clean switch

The NE555 holds two comparators. The CONT pin sits at 2/3 of VCC, and the datasheet describes the two inputs against that voltage:

- TRIG below half of CONT (1/3 of VCC) sets the output high.
- THRES above CONT (2/3 of VCC) sets the output low.

Tie both inputs to the same node and the chip behaves as an inverting Schmitt trigger. With VCC = 12 V the two switching points are 12/3 = 4 V and 2 × 12/3 = 8 V. Between 4 V and 8 V the output simply keeps its last state. That 4 V gap is the hysteresis that stops flicker.

The datasheet tables agree with these fractions. At VCC = 15 V the typical TRIG level is 5 V and THRES is 10 V; at 5 V they are 1.67 V and 3.3 V. Both pairs are 1/3 and 2/3 of the supply.

The tables also give a spread: at 15 V, THRES can be anywhere from 8.8 V to 11.2 V on a given chip. The trimmer takes care of that spread, because you set the switching light level on the finished board.

### How the LDR moves the node

The LDR sits on top of the divider. Call the trimmer plus 1 kΩ resistance R<sub>b</sub>. The node voltage is

V<sub>node</sub> = 12 × R<sub>b</sub> / (R<sub>LDR</sub> + R<sub>b</sub>)

In daylight the LDR resistance is low, so the node sits high and the lamp is off. As it gets dark the LDR resistance rises, the node falls, and at 4 V the output switches high and the lamp comes on.

From the divider equation, the two thresholds land at simple resistance ratios:

- Lamp ON when V<sub>node</sub> < 4 V, that is when R<sub>LDR</sub> > 2 R<sub>b</sub>.
- Lamp OFF when V<sub>node</sub> > 8 V, that is when R<sub>LDR</sub> < R<sub>b</sub>/2.

So the LDR resistance has to fall by a factor of 4 between switch-on and switch-off.

## Choosing the divider from the GL5528 datasheet

The [GL5528 datasheet](https://www.digikey.sg/htmldatasheets/production/2014143/0/0/1/gl5528.html) gives three numbers that matter here: a resistance of 3 to 20 kΩ at 10 lux, a dark resistance of at least 1.0 MΩ, and a gamma of 0.7 (±0.1) between 10 and 100 lux. Gamma links resistance to light:

γ = log(R<sub>10</sub>/R<sub>100</sub>) / log(100/10)

so a gamma of 0.7 means the resistance falls by a factor of 10<sup>0.7</sup>, about 5, when the light rises tenfold. Run that the other way and a factor of 4 in resistance needs a factor of 4<sup>1/0.7</sup> ≈ 7.2 in light. That is the width of the gap between switch-on and switch-off.

Take a trimmer setting of R<sub>b</sub> = 10 kΩ as the starting point. The lamp then switches on when the LDR passes 20 kΩ and off when it falls below 5 kΩ. Because the 10 lux resistance can be anywhere from 3 to 20 kΩ, the same setting gives different light levels on different LDRs:

| LDR sample (R at 10 lux) | Lamp ON at (LDR > 20 kΩ) | Lamp OFF at (LDR < 5 kΩ) |
|---|---|---|
| 20 kΩ (high end of range) | about 10 lux | about 72 lux |
| 3 kΩ (low end of range) | about 0.7 lux | about 4.8 lux |

The light levels below 10 lux are an extrapolation, because the datasheet only states gamma from 10 to 100 lux. The table makes the practical point: the 10 kΩ value is only a starting guess, and you set the real switching level with the trimmer at dusk. A 100 kΩ trimmer gives R<sub>b</sub> from 1 kΩ to 101 kΩ, which covers the whole 3 to 20 kΩ spread.

Three checks close the divider design:

- In full dark, with the LDR at its 1.0 MΩ minimum dark value, V<sub>node</sub> = 12 × 10 / (1000 + 10) ≈ 0.12 V. That is far below 4 V, so the lamp is certainly on at night.
- The LDR dissipates the most when its resistance equals R<sub>b</sub>, and then P = 12²/(4 R<sub>b</sub>). With the trimmer turned right down to the 1 kΩ end stop, P = 144/4000 = 36 mW, inside the 100 mW rating. Without the 1 kΩ resistor a fully bright LDR and a zero-ohm trimmer setting could take much more, which is why the end stop is there.
- The LDR never sees more than 12 V, against a 150 V maximum.

## Can the 555 drive the relay directly?

The SRD-12VDC-SL-C coil is 400 Ω and draws 12/400 = 30 mA at its nominal 12 V. The NE555 output is rated for 200 mA, so the coil uses only 15 % of it. No driver transistor is needed.

The harder question is voltage. A 555 output does not reach the full supply when it sources current. The datasheet gives the high-level output at VCC = 15 V and 100 mA: typically 13.3 V, and at least 12.75 V. That is a drop of 1.7 V typical and 2.25 V worst case.

It lists no figure for 12 V, so apply the same drop as a cautious estimate (our 30 mA is well below the 100 mA test current):

| Case | Coil voltage | Coil current | Relay pick-up limit |
|---|---|---|---|
| Typical drop, 1.7 V | 10.3 V | about 26 mA | 9 V (75 % of 12 V) |
| Worst listed drop, 2.25 V | 9.75 V | about 24 mA | 9 V |

Even in the worst case the coil sees 0.75 V more than it needs to pull in. When the output goes low, the datasheet gives at most 0.75 V at 50 mA sink (VCC 15 V). That is below the relay's 1.2 V drop-out voltage (10 % of 12 V), so the relay always releases.

The coil may take up to 130 % of nominal, 15.6 V, and the NE555 is recommended up to 16 V, so a regulated 12 V adapter keeps both well inside their limits.

The relay operates and releases within 10 ms at nominal voltage, which is instant for a lamp.

### The diode across the coil

A relay coil is an inductor. When the 555 output switches off, the coil current needs somewhere to go. The 1N4007 across the coil, with its cathode on the pin 3 side, gives it that path and stops a voltage spike from reaching the 555.

This is standard practice for any relay coil. The TI datasheet itself does not discuss relay loads, so treat the diode as a design choice rather than a datasheet requirement.

### Supply current

At 15 V the NE555 draws 10 mA typical and 15 mA maximum with its output low, and 9 mA typical and 13 mA maximum with it high, with no load.

Add 30 mA for the coil and the divider current, which is 0.8 mA at the 10 kΩ setting and can never exceed 12 V / 1 kΩ = 12 mA because of the end stop. In the worst case the circuit needs 15 + 30 + 12 = 57 mA, so allow about 60 mA. The adapter must supply that plus the lamp current.

## Building it on a general purpose PCB

1. Put the IC socket in the middle, the divider on the left, the relay and diode on the right, and screw terminals for 12 V in and lamp out on the edge. Run the +12 V and 0 V rails along the top and bottom, as in the diagram.
2. Solder the socket, not the chip. Fit the NE555 only after the wiring is checked, with the notch matching pin 1.
3. Wire pin 8 and pin 4 to +12 V and pin 1 to 0 V. Solder one 0.1 µF ceramic capacitor right next to pins 8 and 1. The TI datasheet notes that a 0.1 µF ceramic is enough for supply bypassing.
4. Fit the second 0.1 µF from pin 5 to 0 V to keep noise off the 2/3 VCC reference.
5. Wire the LDR from +12 V to the sense node, then the 100 kΩ trimmer (wiper tied to one end so it works as a variable resistor) and the 1 kΩ resistor in series down to 0 V. Join pins 2 and 6 and take them to the sense node.
6. Connect pin 3 to one end of the coil and the other end to 0 V. Solder the 1N4007 across the coil with the banded cathode on the pin 3 end. A diode fitted the wrong way round shorts the 555 output every time it goes high.
7. Take +12 V to the relay common (COM) and the NO contact to the lamp terminal; the lamp's other wire goes to 0 V.
8. Mount the LDR facing the sky, away from the lamp. If the lamp shines on its own LDR, it switches itself off, the room goes dark, and it switches on again. A short black tube over the LDR or mounting it on the far side of the box prevents this.
9. Check for solder bridges between adjacent IC pins and measure between +12 V and 0 V with the meter on resistance; it must not read near zero.

## Testing and what the meter should show

Do the first tests with the lamp disconnected, so you can hear the relay without any load. Before you power up, turn the trimmer until the trimmer plus 1 kΩ reads 10 kΩ on the meter. The expected readings below follow from the design equations, so if yours differ, something in the build is off.

| Test | How | Expected result |
|---|---|---|
| Supply | 12 V adapter connected, meter across pins 8 and 1 | 12 V |
| CONT reference | Pin 5 to 0 V | About 8 V (2/3 of 12 V); TI's table at 15 V gives 9 to 11 V for 10 V nominal, so a few percent either way is normal |
| Lamp on point | Cover the LDR slowly with your hand, watch the node voltage | Relay clicks on as the node passes about 4 V |
| Lamp off point | Shine a torch on the LDR, watch the node | Relay releases as the node passes about 8 V |
| Hysteresis | Hold the node between 4 V and 8 V | Relay stays as it was, on or off |
| Coil voltage | Relay on, meter across the coil | About 10 V; at least 9.75 V by the worst datasheet drop, above the 9 V pick-up |
| LDR at the switching points | Power off, LDR held at each switching light level, meter across the LDR | About 20 kΩ at switch-on and 5 kΩ at switch-off (2 R<sub>b</sub> and R<sub>b</sub>/2) |
| Full dark | LDR covered with black tape | Node near 0.1 V, lamp on |

The last but one test is the best check that the circuit behaves as designed. If the LDR resistances at the two switching points are in the ratio of about 4 to 1, the 555 thresholds and the divider are doing exactly what the equations predict.

Finally, connect the lamp, take the board outdoors or to a window at dusk, and turn the trimmer until the lamp comes on at the light level you want. Turning it toward a higher R<sub>b</sub> makes the lamp switch on later, in darker conditions, because the LDR has to reach a higher resistance.

## Safety on the bench and beyond

- Keep this build at 12 V DC. The relay contacts carry mains ratings in the [Songle SRD datasheet](https://cdn.shopify.com/s/files/1/0695/1347/8453/files/SRDsongle.pdf), but switching a mains lamp needs an enclosed board, proper creepage, a fuse and a qualified person. That is not a student bench job.
- Keep the lamp current at 1 A or less. The relay datasheet gives its contact resistance as 100 mΩ, measured at 1 A and 6 V DC, so the contact drop stays near 0.1 V at that current.
- Use a regulated 12 V adapter. An unregulated one can rise well above its label at light load, and the NE555 is recommended for no more than 16 V.
- Put a fuse rated just above the lamp current in the +12 V lead so a shorted lamp wire cannot overheat the wiring.
- Use the trimmer's 1 kΩ end stop. It is what keeps the LDR under its 100 mW rating at every setting.
- Outdoors, put the board in a closed weatherproof box with only the LDR window open to the sky.

## Viva questions

**1. Why are pins 2 and 6 tied together in this circuit?**
Joined, TRIG and THRES watch the same voltage. Below 1/3 VCC the output goes high; above 2/3 VCC it goes low; between them it holds its state. That turns the 555 into an inverting Schmitt trigger, a comparator with two switching points.

**2. What would happen without hysteresis?**
With a single switching point, small changes in light near that level, or the lamp's own light, would switch the relay on and off repeatedly. The 4 V to 8 V gap at 12 V supply needs the LDR resistance to change by a factor of 4 before the output changes back.

**3. Why is the LDR placed at the top of the divider?**
With the LDR on top, darkness raises its resistance and pulls the node voltage down. A low node gives a high 555 output, which is exactly what is needed to energise the relay in the dark. Swapping the LDR and trimmer would make the lamp come on in daylight.

**4. How much of the 555's output capacity does the relay use?**
The 400 Ω coil draws 30 mA at 12 V. The NE555 output is rated for 200 mA, so the coil uses 15 % of it, and no transistor driver is needed.

**5. Why is the reset pin connected to +12 V?**
RESET is active low and overrides all other inputs. Left floating it could pick up noise and force the output low. The TI datasheet says to tie it to VCC when it is not used.

**6. What does the gamma value of an LDR tell you?**
Gamma describes how fast the resistance falls as light rises: γ = log(R<sub>10</sub>/R<sub>100</sub>) / log(100/10). For the GL5528, γ = 0.7, so a tenfold rise in light lowers the resistance by about five times.

**7. Why is a 1 kΩ resistor placed in series with the trimmer?**
It limits the lowest divider resistance to 1 kΩ. That caps the divider current at 12 mA and keeps the LDR's dissipation to 36 mW at most, inside its 100 mW rating, whatever the trimmer setting.

**8. Your lamp turns on and off every few seconds at dusk. What is the likely cause?**
Lamp light is reaching the LDR. When the lamp comes on, the LDR sees more light and the circuit switches it off, then the cycle repeats. Shield the LDR or move it so it sees only daylight.

## Where to read more

The divider and coil current calculations use [Ohm's law and Kirchhoff's laws](/electrical-engineering/ohms-law-kirchhoffs-laws/). The flyback diode is explained in [what a diode is and how it works](/electronics-engineering/what-is-a-diode/). 

If you want to drive a larger relay later, [how a transistor works](/electronics-engineering/transistor-working-principle/) covers the switch you would add. The 555's internal set and reset latch is a close cousin of the circuits in [flip-flops explained](/electronics-engineering/flip-flops-explained/), and [sensors and actuators](/automation-robotics/sensors-and-actuators/) puts the LDR and relay in a wider context.
