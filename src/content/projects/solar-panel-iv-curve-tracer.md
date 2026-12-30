---
title: "Solar Panel I-V Curve Tracer with Arduino and INA219"
description: "Build an I-V curve tracer for a small solar panel: a capacitor load, an INA219 board and an Arduino sweep the panel from short circuit to open circuit."
pubDate: 2026-12-30
reviewedDate: 2026-12-30
discipline: renewable-energy
subcategory: solar-pv
level: undergraduate
focusKeyword: "I-V curve tracer"
image: { src: /images/featured/solar-panel-iv-curve-tracer.webp, alt: "Solar Panel I-V Curve Tracer with Arduino and INA219: featured diagram" }
tags: [iv-curve-tracer, solar-panel, ina219, arduino, fill-factor, capacitor-load, student-project]
components:
  - name: "Arduino Uno"
    spec: "5 V logic board; I2C to the INA219, two outputs for the relays, USB link to a laptop"
    qty: 1
  - name: "INA219 current sensor breakout (Adafruit 904 or equivalent)"
    spec: "0.1 Ω 1 % shunt, up to ±3.2 A with 0.8 mA resolution, up to 26 V bus, 12-bit ADC, I2C address 0x40 by default"
    qty: 1
  - name: "Electrolytic capacitor (the load)"
    spec: "4700 µF, 100 V; two in parallel give 9400 µF and a slower sweep"
    qty: 1
  - name: "Power resistor (discharge)"
    spec: "47 Ω wirewound, rated well above 8.5 W peak, on a heatsink"
    qty: 1
  - name: "Relay module"
    spec: "2 channel, 5 V coil, 10 A contacts: channel 1 connects the panel, channel 2 discharges the capacitor"
    qty: 1
  - name: "Inline fuse and holder"
    spec: "In the panel positive lead, rated just above the panel's short circuit current"
    qty: 1
  - name: "Small solar panel"
    spec: "Any panel whose open circuit voltage is below 26 V and short circuit current below 3.2 A in full sun"
    qty: 1
  - name: "Wiring and terminals"
    spec: "Insulated wire sized for the panel current, screw terminals or banana sockets, jumper wires for I2C"
    qty: 1
references:
  - text: "Texas Instruments, INA219 Zero-Drift, Bidirectional Current/Power Monitor With I2C Interface, datasheet SBOS448G"
    url: "https://www.ti.com/document-viewer/INA219/datasheet"
  - text: "Adafruit Learning System, Adafruit INA219 Current Sensor Breakout"
    url: "https://learn.adafruit.com/adafruit-ina219-current-sensor-breakout"
  - text: "Adafruit, INA219 High Side DC Current Sensor Breakout, 26V ±3.2A Max, product 904"
    url: "https://www.adafruit.com/products/904"
  - text: "Trazador de curvas I-V con carga capacitiva (capacitive load I-V curve tracer), espadaser, 2015"
    url: "https://espadaser.github.io/2015/iv.html"
  - text: "Low-cost I-V curve tracer for PV modules, Micromachines, vol. 15, article 896 (White Rose Research Online copy)"
    url: "https://eprints.whiterose.ac.uk/214597/1/micromachines-15-00896.pdf"
  - text: "Low-Cost Arduino-Based I-V Curve Tracer with Automated Load Switching for PV Panel Characterization, Preprints 202507.0222"
    url: "https://www.preprints.org/manuscript/202507.0222"
---

A solar panel label gives you two numbers you can check with a multimeter: the open circuit voltage and the short circuit current. Everything between them, the knee of the curve where the panel actually makes its power, is invisible to a meter. An **I-V curve tracer** draws that whole curve in one go.

This one uses a trick that needs no adjustable load at all. An empty capacitor looks like a short circuit to the panel. As it charges, its voltage climbs until the panel runs out of push at open circuit. If you read voltage and current fast enough on the way up, you have the curve. An INA219 board does the reading and an Arduino Uno runs the show.

## Aim

To build a capacitor-load I-V curve tracer for a small solar panel, record the panel's curve from short circuit to open circuit, and work out Isc, Voc, the maximum power point and the fill factor from the data.

## The circuit on one page

Two relays decide what the capacitor is doing. Relay 1 connects the panel for a sweep. Relay 2 connects the 47 Ω resistor afterwards, so the capacitor empties before the next run. The INA219 sits in the positive line, on the high side, so it sees both the current and the capacitor voltage.

<figure class="anim">
<svg width="760" height="450" viewBox="0 0 760 450" fill="none" role="img" aria-label="Block diagram of a solar panel I-V curve tracer with a capacitor load. The panel positive lead runs through a fuse and the contact of relay 1 into VIN+ of the INA219 board, across its 0.1 ohm shunt to VIN-, and on to the positive of a 4700 microfarad capacitor. The capacitor negative, the panel negative and the Arduino ground share one ground rail. A second branch from the capacitor positive runs through relay 2 and a 47 ohm power resistor to ground to discharge the capacitor. The Arduino Uno reads the INA219 over SDA and SCL and drives relay 1 from pin D7 and relay 2 from pin D8. Current flows from the panel into the capacitor during a sweep." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="20" y="80" width="120" height="120" rx="4" fill="#dbeafe" stroke="#0b2545" stroke-width="2" />
<path d="M60 80V200 M100 80V200 M20 120H140 M20 160H140" stroke="#7aa7d9" stroke-width="1.5" />
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="80" y="58" font-weight="700" font-size="14">Solar panel</text>
<text x="80" y="74">+ lead on the right</text>
<text x="80" y="222">Voc under 26 V</text>
<text x="80" y="238">Isc under 3.2 A</text>
</g>
<path d="M140 100H240" stroke="#b42318" stroke-width="3" />
<rect x="168" y="92" width="36" height="16" rx="3" fill="#fff7e0" stroke="#0b2545" stroke-width="2" />
<text x="186" y="84" font-size="12" fill="#0b2545" text-anchor="middle">fuse</text>
<rect x="240" y="72" width="90" height="56" rx="5" fill="#eef1f6" stroke="#0b2545" stroke-width="2" />
<g font-size="12" fill="#0b2545" text-anchor="middle"><text x="285" y="94" font-weight="700">Relay 1</text><text x="285" y="112">charge</text></g>
<path d="M330 100H370" stroke="#b42318" stroke-width="3" />
<rect x="370" y="52" width="150" height="110" rx="6" fill="#fff7e0" stroke="#0b2545" stroke-width="2" />
<g font-size="12" fill="#0b2545" text-anchor="middle"><text x="445" y="72" font-weight="700" font-size="14">INA219 board</text><text x="445" y="140">0.1 Ω shunt, 12-bit ADC</text></g>
<g font-size="11" fill="#0b2545" font-weight="700"><text x="378" y="92">VIN+</text><text x="512" y="92" text-anchor="end">VIN-</text></g>
<path d="M370 106H405L410 96L418 116L426 96L434 116L442 96L450 116L458 96L466 116L474 96L480 106H520" stroke="#b42318" stroke-width="2.5" />
<path d="M520 106H600" stroke="#b42318" stroke-width="3" />
<path d="M600 106V190" stroke="#b42318" stroke-width="3" />
<path d="M578 190H622 M578 204H622" stroke="#0b2545" stroke-width="4" />
<path d="M600 204V300" stroke="#0b2545" stroke-width="3" />
<g font-size="12" fill="#0b2545"><text x="560" y="180" text-anchor="end" font-weight="700">Capacitor</text><text x="560" y="196" text-anchor="end">4700 µF, 100 V</text><text x="606" y="184">+</text></g>
<path class="anim-flow" d="M140 100H240 M330 100H370 M520 106H600V188" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 5" />
<path d="M600 106H690V146" stroke="#6b7280" stroke-width="3" />
<rect x="650" y="146" width="80" height="50" rx="5" fill="#eef1f6" stroke="#0b2545" stroke-width="2" />
<g font-size="12" fill="#0b2545" text-anchor="middle"><text x="690" y="166" font-weight="700">Relay 2</text><text x="690" y="184">discharge</text></g>
<path d="M690 196V216" stroke="#6b7280" stroke-width="3" />
<rect x="676" y="216" width="28" height="56" fill="#fde2e1" stroke="#0b2545" stroke-width="2" />
<text x="712" y="240" font-size="12" fill="#0b2545" font-weight="700">47 Ω</text>
<text x="712" y="256" font-size="12" fill="#0b2545">power</text>
<path d="M690 272V300" stroke="#6b7280" stroke-width="3" />
<path d="M132 200V300 M60 300H700" stroke="#0b2545" stroke-width="3" />
<g font-size="12" fill="#0b2545"><text x="64" y="320">common ground</text><text x="64" y="336">(panel -, capacitor -, GND)</text></g>
<rect x="230" y="350" width="240" height="80" rx="6" fill="#e6f6f4" stroke="#0b2545" stroke-width="2" />
<g font-size="12" fill="#0b2545" text-anchor="middle"><text x="350" y="378" font-weight="700" font-size="14">Arduino Uno</text><text x="350" y="398">USB to laptop: Serial data</text><text x="350" y="416">D7, D8, SDA, SCL, 5V, GND</text></g>
<path d="M285 350V128" stroke="#d99a00" stroke-width="2" stroke-dasharray="6 4" />
<path d="M430 350V162 M450 350V162" stroke="#2f80ed" stroke-width="2" />
<path class="anim-flow" d="M450 350V162" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" />
<path d="M470 390H752V171H730" stroke="#d99a00" stroke-width="2" stroke-dasharray="6 4" />
<g font-size="11" fill="#0b2545"><text x="291" y="250">D7</text><text x="420" y="250" text-anchor="end">SDA</text><text x="456" y="250">SCL</text><text x="744" y="384" text-anchor="end">D8</text></g>
</svg>
<figcaption>The I-V curve tracer: the panel charges the capacitor through relay 1 and the INA219 shunt, then relay 2 empties it through 47 Ω. The Arduino reads the INA219 over I2C and switches both relays.</figcaption>
</figure>

| From | To | Note |
| --- | --- | --- |
| Panel + | Fuse, then relay 1 COM | Relay 1 NO goes on to INA219 VIN+ |
| INA219 VIN- | Capacitor + | Current flows VIN+ to VIN- through the shunt |
| Capacitor - | Common ground | Mind the polarity of the electrolytic |
| Panel - | Common ground | Lets the INA219 read the capacitor voltage |
| Capacitor + | Relay 2 COM | Relay 2 NO goes to the 47 Ω resistor, then ground |
| INA219 VIN, GND | Uno 5V, GND | Adafruit: match VIN to the board's logic level |
| INA219 SDA, SCL | Uno SDA, SCL | The board has 10 kΩ pull-ups on both |
| Relay inputs 1 and 2 | Uno D7, D8 | Never switch both on together |

Adafruit's wiring is the same idea: VIN+ to the supply's positive, VIN- to the load's positive, and a wire from the supply's negative to GND so the chip can measure the load voltage as well as the current.

## What the INA219 can and cannot see

The Adafruit board puts a 0.1 Ω, 1 % shunt between VIN+ and VIN-. The INA219's amplifier accepts up to ±320 mV across it, so by Ohm's law the board reads up to ±3.2 A. Adafruit gives the resolution at that range as 0.8 mA.

On the voltage side, the TI datasheet says the chip senses bus voltages from 0 to 26 V. Its 32 V range setting does not change that, because the datasheet adds that no more than 26 V should ever be applied. Those two limits set the panel you can test:

| Limit | Value | Where it comes from |
| --- | --- | --- |
| Panel open circuit voltage | under 26 V | INA219 bus voltage limit |
| Panel short circuit current | under 3.2 A | ±320 mV across 0.1 Ω |
| Bus voltage step | 4 mV | Datasheet bus LSB |
| Shunt voltage step | 10 µV | Datasheet shunt LSB |
| Chip supply | 3 to 5.5 V | Datasheet |

<details class="zmore"><summary>Why read the shunt voltage instead of trusting the current register?</summary><div class="zmore-b">

The current register depends on a calibration value written into the chip. The shunt voltage register does not. Read the shunt voltage in millivolts and divide by 0.1 Ω and you get the current with no hidden setting.

Check that your library sets the shunt range to ±320 mV (PGA /8) and the bus range to 32 V. With the 16 V bus range, a 20 V panel would read wrong.

</div></details>

## Why a capacitor traces the curve

Connect an empty capacitor and its voltage is zero, so the panel delivers its short circuit current. That current charges the capacitor, the voltage rises and the panel slides along its curve. Near open circuit the current falls towards zero and the charging slows right down. The capacitor ends up sitting at Voc.

So the capacitor itself is the sweep. espadaser's tracer uses exactly this, with two 4700 µF, 100 V capacitors in parallel, and the White Rose paper describes the same family of tracers as ones that store the energy the module produces during the measurement.

### How long does a sweep take?

The capacitor law gives I = C dV/dt. If the current stayed at Isc the whole way, the time to reach Voc would be C × Voc / Isc. The real current falls near the knee, so the true sweep is longer. This is our own estimate, not a figure from the sources:

| Capacitor | Panel (illustration) | C × Voc / Isc |
| --- | --- | --- |
| 4700 µF | Voc 20 V, Isc 1 A | 0.094 s |
| 9400 µF | Voc 20 V, Isc 1 A | 0.188 s |

### How many points does that give?

At 12 bits, one INA219 conversion takes 532 µs typical and 586 µs maximum. A point needs two conversions, shunt and bus, so about 1.06 ms. In 0.094 s that is about 88 points, or 80 at the maximum time. Doubling the capacitor to 9400 µF gives about 176.

Lower resolution is faster: 9 bits converts in 84 µs typical. You trade fewer counts per reading for more points on the curve. For a first build, stay at 12 bits and use the bigger capacitor.

<details class="zmore"><summary>Why does the curve start a little above 0 V?</summary><div class="zmore-b">

At the first instant the capacitor is at 0 V, but the panel still pushes its current through the shunt and the wiring. At 1 A the 0.1 Ω shunt alone drops 0.1 V. So the first point is near Isc, not exactly at it. The White Rose paper notes that capacitive tracers can struggle to reach zero load for this reason.

espadaser's tracer gets round it with a negative pre-charge circuit run from two batteries, so the sweep starts just below zero volts. Our simple version skips that and reads the current at the lowest voltage it reaches.

</div></details>

## Building the tracer

<div class="zsteps">

1. **Mount the power parts.** Fix the capacitor, the 47 Ω resistor on its heatsink, the relay module and the fuse holder on an insulating board. Keep the panel leads on screw terminals.

2. **Wire the power path.** Panel + to the fuse, the fuse to relay 1 COM, relay 1 NO to VIN+, VIN- to capacitor +, capacitor - to the ground bar. Use wire sized for the panel current.

3. **Wire the discharge path.** Capacitor + to relay 2 COM, relay 2 NO to the 47 Ω resistor, the resistor to the ground bar.

4. **Join the grounds.** Panel -, capacitor -, INA219 GND, relay module GND and Uno GND all go to the same bar.

5. **Wire the logic.** INA219 VIN to 5V and SDA, SCL to the Uno. Relay inputs to D7 and D8, relay supply from 5V.

6. **Install the library.** Add "Adafruit INA219" from the Arduino Library Manager and load the getcurrent example once to see the board answer at 0x40.

7. **Upload the tracer sketch.** Use the outline below, open the Serial Monitor at 115200 baud and send any character to start a sweep.

</div>

## The sketch, in outline

The sketch empties the capacitor first, then connects the panel and reads as fast as it can into arrays. It prints only after the sweep, because printing during the sweep would slow the sampling.

```cpp
// Capacitor-load I-V curve tracer (Adafruit_INA219 library)
#include <Wire.h>
#include <Adafruit_INA219.h>

Adafruit_INA219 ina219;          // default address 0x40
const uint8_t RELAY_CHARGE = 7;  // relay 1: panel to capacitor
const uint8_t RELAY_DUMP   = 8;  // relay 2: capacitor to 47 ohm
const float   SHUNT_OHM    = 0.1;
const int     N = 150;           // points stored per sweep
float v[N], i[N];

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_CHARGE, OUTPUT);
  pinMode(RELAY_DUMP, OUTPUT);
  digitalWrite(RELAY_CHARGE, LOW);   // check whether your relay module is active low
  digitalWrite(RELAY_DUMP, LOW);
  ina219.begin();
  // make sure the library uses the 32 V bus range and the 320 mV shunt range
}

void discharge() {
  digitalWrite(RELAY_CHARGE, LOW);   // never both relays on
  delay(50);
  digitalWrite(RELAY_DUMP, HIGH);
  delay(2000);                       // more than 5 time constants of 47 ohm x 4700 uF
  digitalWrite(RELAY_DUMP, LOW);
  delay(50);
}

void loop() {
  if (!Serial.available()) return;
  while (Serial.available()) Serial.read();

  discharge();
  digitalWrite(RELAY_CHARGE, HIGH);  // the sweep starts here
  for (int k = 0; k < N; k++) {
    float shunt_mV = ina219.getShuntVoltage_mV();
    float bus_V    = ina219.getBusVoltage_V();
    i[k] = shunt_mV / 1000.0 / SHUNT_OHM;   // amps, from Ohm's law
    v[k] = bus_V + shunt_mV / 1000.0;       // panel side voltage, as in the Adafruit example
  }
  digitalWrite(RELAY_CHARGE, LOW);
  discharge();

  Serial.println("V,I,P");
  for (int k = 0; k < N; k++) {
    Serial.print(v[k], 3); Serial.print(',');
    Serial.print(i[k], 4); Serial.print(',');
    Serial.println(v[k] * i[k], 3);
  }
}
```

The line v = bus + shunt / 1000 comes from the Adafruit example, where it is called the load voltage. Here it is the voltage on the panel side of the shunt. Copy the printed lines into a spreadsheet to plot I against V and P against V.

## Testing it and reading the results

<div class="zsteps">

1. **Dry run.** With the panel covered, start a sweep. Current should stay near zero and the relays should click in order: dump, charge, dump.

2. **First sweep.** Uncover the panel in steady sun and sweep. The first points should show the highest current, the last ones the highest voltage.

3. **Check the ends.** Compare the first current with a multimeter short circuit reading and the last voltage with an open circuit reading, both taken quickly at the same time.

4. **Find the peak.** In the spreadsheet, find the largest V × I. That row gives Pmax, Vmp and Imp.

5. **Work out the fill factor.** FF = Pmax / (Voc × Isc). Our [fill factor](/renewable-energy/what-is-fill-factor/) article explains what the number tells you.

6. **Repeat.** Sweep three times in a row. The curves should lie on top of each other if the sun did not change.

</div>

Before you run it:

- [ ] Panel Voc below 26 V and Isc below 3.2 A
- [ ] Capacitor polarity checked, + towards VIN-
- [ ] Fuse fitted in the panel positive lead
- [ ] Sketch never turns on both relays at once
- [ ] Capacitor discharged before you touch the wiring

### What a published tracer measured

The White Rose paper tested several modules with its own linear tracer. Two of its rows at about 711 W/m² show what to expect, and the fill factors are our calculation from their printed values:

| Module | Voc (V) | Isc (A) | Pmax (W) | Voc × Isc (W) | Fill factor |
| --- | --- | --- | --- | --- | --- |
| Mono-Si A | 19.94 | 0.24 | 2.95 | 4.79 | 0.62 |
| Mono-Si B | 20.65 | 3.81 | 44.79 | 78.68 | 0.57 |

Mono-Si A fits this tracer easily. Mono-Si B does not: 3.81 A is above the board's 3.2 A, so the shunt would run out of range near short circuit. Test a module like that in weaker light or pick a smaller one.

For context, that paper reports a sweep under 1 s and a mean relative error below 3 %. The Preprints tracer, which switches eight power resistors with relays, takes 45 s for 23 points and reports a 4.40 % mean absolute percentage error. The capacitor sweep is far quicker than either, which matters when clouds move.

## Safety notes

The capacitor holds energy after every sweep. At 20 V a 4700 µF capacitor stores ½CV² = 0.94 J, and at the 26 V limit it is 1.59 J. Two in parallel at 26 V hold 3.18 J. Always discharge before touching the board.

- **Discharge resistor heat.** At 20 V the first instant through 47 Ω is 0.43 A and 8.5 W. The time constant 47 Ω × 4700 µF is 0.22 s, so after 5 time constants, 1.1 s, it is essentially empty. espadaser runs its 47 Ω resistors on heatsinks.
- **Insulation.** espadaser notes that its 100 V, 10 A design needs proper insulation of the parts. Ours runs lower, but keep every power joint covered and the board in a box.
- **Fuse.** Fit it in the panel lead, rated just above Isc. espadaser also fuses its power circuit.
- **Panels in sun are always live.** Cover the panel while you wire it.

## Viva questions

<details class="zmore"><summary>Show the questions and answers</summary><div class="zmore-b">

**1. Why does an empty capacitor act as a short circuit to the panel?**
Its voltage is zero at the start, so the panel sees no voltage across its terminals and delivers its short circuit current.

**2. What sets the time of a sweep?**
From I = C dV/dt, roughly C × Voc / Isc, made longer by the falling current near the knee. A bigger capacitor gives a slower sweep and more points.

**3. Why is the INA219 placed on the high side?**
So it can measure both the current through the shunt and the voltage of the load to ground. Adafruit's guide wires it this way.

**4. What limits the panel you can test?**
The 26 V bus voltage limit of the INA219 and the ±320 mV shunt range, which is ±3.2 A on a 0.1 Ω shunt.

**5. Why must the two relays never be on together?**
The panel would feed the 47 Ω resistor directly, so the capacitor would not empty and the resistor would take the panel's power.

**6. How long should the discharge last?**
At least 5 time constants. With 47 Ω and 4700 µF, τ = 0.22 s, so about 1.1 s; the sketch allows 2 s.

**7. How do you get the fill factor from the data?**
Find the largest V × I product, Pmax, and divide by Voc × Isc. See [how solar PV systems work](/renewable-energy/how-solar-pv-systems-work/) for where the panel's curve fits in a full system.

**8. Why can the curve miss the true Isc?**
At the first instant the shunt and wiring still drop some voltage, so the panel is not quite at 0 V. A negative pre-charge, as in the espadaser design, solves it.

</div></details>

## Taking it further

The I2C bus also suits more sensors. Our [UART, SPI and I2C](/electronics-engineering/uart-vs-spi-vs-i2c/) comparison explains the bus. The Adafruit board has A0 and A1 jumpers that give addresses 0x40, 0x41, 0x44 and 0x45, so up to four boards can share it.

A neat upgrade is to sweep twice, minutes apart, and plot both curves. Clouds and panel temperature move the curve, and you will see the knee shift.
