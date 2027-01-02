---
title: "Natural Convection Heat Transfer Rig with Arduino Sensors"
description: "Build a natural convection heat transfer rig: a heated vertical aluminium plate, DS18B20 sensors on an Arduino, and h and Nu checked against Churchill-Chu."
pubDate: 2027-01-02
reviewedDate: 2027-01-02
discipline: mechanical-engineering
subcategory: heat-transfer
level: undergraduate
focusKeyword: "natural convection heat transfer"
image: { src: /images/featured/natural-convection-heat-transfer-rig.webp, alt: "Natural Convection Heat Transfer Rig with Arduino Sensors: featured diagram" }
math: true
tags: [natural-convection, nusselt-number, churchill-chu, rayleigh-number, ds18b20, arduino, heat-transfer, student-project]
components:
  - name: "Aluminium plates"
    spec: "200 mm tall x 150 mm wide x 5 mm thick, one face of each left bare and polished"
    qty: 2
  - name: "Silicone rubber heater pad"
    spec: "12 V, 20 W (about 7.2 Ω), no larger than 180 x 130 mm so it sits inside the plate edges"
    qty: 1
  - name: "DC bench power supply"
    spec: "Adjustable 0 to 15 V, at least 2 A, with current limit"
    qty: 1
  - name: "Digital multimeters"
    spec: "One on DC volts across the heater, one on the DC amps range in series with it"
    qty: 2
  - name: "DS18B20 digital thermometers, TO-92"
    spec: "For the plate surface: 3.0 to 5.5 V supply, ±0.5 °C from -10 °C to +85 °C, 12 bit resolution"
    qty: 3
  - name: "DS18B20 waterproof probe"
    spec: "Same sensor in a steel sleeve, for the still air temperature"
    qty: 1
  - name: "Pull-up resistor"
    spec: "4.7 kΩ, 0.25 W, between the 1-Wire data line and 5 V"
    qty: 1
  - name: "Arduino Uno"
    spec: "With USB cable, breadboard and jumper wires; logs to the Serial Monitor on a laptop"
    qty: 1
  - name: "Clamping hardware"
    spec: "M4 x 20 bolts with nylon washers through the four corners, plus heat sink paste for the heater faces"
    qty: 4
  - name: "Insulating stand"
    spec: "Hardwood or PTFE blocks on a base board that hold the plate vertical with its lower edge 100 mm above the base"
    qty: 1
  - name: "Draft shield"
    spec: "Three sided box of cardboard or acrylic, about 600 x 600 mm in plan and 900 mm tall, open at the top"
    qty: 1
  - name: "Aluminium foil tape"
    spec: "50 mm wide, to hold the surface sensors flat against the plate"
    qty: 1
references:
  - text: "Analog Devices, DS18B20 Programmable Resolution 1-Wire Digital Thermometer, product page"
    url: "https://www.analog.com/en/products/ds18b20.html"
  - text: "Analog Devices, DS18B20 data sheet, Rev. 6"
    url: "https://www.analog.com/media/en/technical-documentation/data-sheets/DS18B20.pdf"
  - text: "C. Bell, ht: Heat transfer component of Chemical Engineering Design Library, free convection to immersed bodies (Nu_vertical_plate_Churchill)"
    url: "https://ht.readthedocs.io/en/latest/_modules/ht/conv_free_immersed.html"
  - text: "Sandia National Laboratories, Sierra Aria User Manual 5.24, section 4.4.11: Correlation Heat Transfer Coefficient"
    url: "https://www.sandia.gov/files/sierra/Aria_Users_5_24/simulation_setup/advanced_feat/correlation_heat_transfer_coeff_reference.html"
  - text: "University of Waterloo, ECE 309 lecture notes, Chapter 6: Convection Heat Transfer"
    url: "https://www.mhtlab.uwaterloo.ca/courses/ece309_mechatronics/lectures/pdffiles/ch6.pdf"
---

Hold your hand above a warm radiator and you can feel air rising off it, with no fan anywhere. That is natural convection heat transfer. Air next to the hot surface warms up, gets lighter and floats upward, and cooler air slides in to take its place.

In this project you build a rig that measures it. A heater sandwiched between two aluminium plates stands upright in still air. You feed it a known electrical power, four DS18B20 sensors on an Arduino log the plate and air temperatures, and from those readings you work out the heat transfer coefficient h and the [Nusselt number](/mechanical-engineering/what-is-nusselt-number/). Then you check your numbers against the Churchill-Chu correlation that textbooks use for a vertical plate.

The plate size, heater rating and voltages below are our own design choices. We picked them so the plate stays under 85 °C, the top of the range where the DS18B20 is specified to ±0.5 °C.

## What you will measure, and why it works

At steady state the plate temperature stops changing. Every watt the heater puts in then leaves through the plate surfaces. If we ignore radiation and the thin edges for now, it all goes out by convection:

$$
P = V I = h\,A\,(T_s - T_\infty)
$$

Rearrange for the one unknown:

$$
h = \frac{V I}{A\,(T_s - T_\infty)}
$$

Here A is both broad faces, 2 x 0.20 x 0.15 = 0.06 m². T_s is the mean plate temperature and T∞ the still air temperature away from the plate. The Nusselt number uses the plate height L = 0.20 m as its length, because the air climbs the plate from bottom to top:

$$
Nu_L = \frac{h\,L}{k}
$$

k is the thermal conductivity of air. The Waterloo notes call Nu "the dimensionless heat transfer coefficient", and that is how you should read it here: h scaled by the plate height and by how well still air conducts.

<details class="zmore"><summary>Why a sandwich of two plates and not one plate on insulation?</summary><div class="zmore-b">

With a single plate, some heat would leak out of the back through the insulation and you would have to estimate it. Putting the heater between two identical plates makes the rig symmetric. Both faces sit at the same temperature, so both shed heat the same way and every face you count in A is a face that convects.

Aluminium spreads heat well, so each 5 mm plate stays close to one temperature over its height. That matters because the Churchill-Chu formula in the ht library is written for an isothermal plate. Three sensors at different heights let you check how close you get.

</div></details>

## How the rig is laid out

<figure class="anim">
<svg width="760" height="500" viewBox="0 0 760 500" fill="none" role="img" aria-label="Natural convection heat transfer rig block diagram: a DC bench supply feeds a heater pad clamped between two vertical aluminium plates through an ammeter in series, with a voltmeter across the heater; warm air rises along the plate inside a three sided draft shield; three DS18B20 sensors at the bottom, middle and top of the plate and one air probe share a 1-Wire data line with a 4.7 kilohm pull-up to an Arduino Uno, which sends readings over USB to a laptop">
<rect x="20" y="20" width="720" height="460" rx="10" fill="#f7fbff" />
<rect x="40" y="60" width="150" height="80" rx="8" fill="#dbeefa" stroke="#0b2545" stroke-width="2" />
<text x="115" y="95" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">DC bench supply</text>
<text x="115" y="118" text-anchor="middle" font-size="13" fill="#0b2545">0 to 15 V, 2 A</text>
<circle cx="160" cy="200" r="22" fill="#ffffff" stroke="#0b2545" stroke-width="2" />
<text x="160" y="206" text-anchor="middle" font-size="17" font-weight="700" fill="#0b2545">A</text>
<path d="M160 140V178M160 222V250H300" stroke="#c0392b" stroke-width="2.5" />
<path class="anim-flow" d="M160 140V178M160 222V250H300" stroke="#ffffff" stroke-width="1.2" />
<path d="M300 340H70V140" stroke="#0b2545" stroke-width="2.5" />
<path class="anim-flow" d="M300 340H70V140" stroke="#ffffff" stroke-width="1.2" />
<circle cx="205" cy="295" r="22" fill="#ffffff" stroke="#0b2545" stroke-width="2" />
<text x="205" y="301" text-anchor="middle" font-size="17" font-weight="700" fill="#0b2545">V</text>
<path d="M205 250V273M205 317V340" stroke="#0b2545" stroke-width="1.5" stroke-dasharray="4 3" />
<circle cx="205" cy="250" r="3.5" fill="#0b2545" />
<circle cx="205" cy="340" r="3.5" fill="#0b2545" />
<text x="75" y="372" font-size="13" fill="#0b2545">Return lead</text>
<rect x="230" y="60" width="200" height="400" stroke="#5b7a99" stroke-width="2" stroke-dasharray="8 5" />
<text x="330" y="50" text-anchor="middle" font-size="13" fill="#5b7a99">Draft shield, open top</text>
<rect x="300" y="150" width="14" height="250" fill="#c9d3dd" stroke="#0b2545" stroke-width="2" />
<rect x="314" y="165" width="6" height="220" fill="#e67e22" />
<rect x="320" y="150" width="14" height="250" fill="#c9d3dd" stroke="#0b2545" stroke-width="2" />
<text x="317" y="428" text-anchor="middle" font-size="13" fill="#0b2545">Plates and heater</text>
<text x="317" y="446" text-anchor="middle" font-size="13" fill="#0b2545">L = 200 mm tall</text>
<path d="M285 390V150" stroke="#e67e22" stroke-width="2" marker-end="url(#ncAr)" />
<path class="anim-flow-slow" d="M285 390V160" stroke="#ffffff" stroke-width="1.2" />
<path d="M349 390V150" stroke="#e67e22" stroke-width="2" marker-end="url(#ncAr)" />
<path class="anim-flow-slow" d="M349 390V160" stroke="#ffffff" stroke-width="1.2" />
<path d="M285 140C285 115 300 100 310 80M349 140C349 115 334 100 324 80" stroke="#e67e22" stroke-width="2" stroke-dasharray="5 4" />
<text x="424" y="84" text-anchor="end" font-size="12" fill="#b45309">warm air rises</text>
<circle class="anim-pulse" cx="334" cy="370" r="6" fill="#13a89e" />
<circle class="anim-pulse anim-d1" cx="334" cy="275" r="6" fill="#13a89e" />
<circle class="anim-pulse anim-d2" cx="334" cy="180" r="6" fill="#13a89e" />
<text x="354" y="364" font-size="13" fill="#0b2545">S1</text>
<text x="354" y="269" font-size="13" fill="#0b2545">S2</text>
<text x="354" y="174" font-size="13" fill="#0b2545">S3</text>
<rect x="392" y="412" width="26" height="10" rx="3" fill="#13a89e" />
<text x="405" y="440" text-anchor="middle" font-size="13" fill="#0b2545">S4 air</text>
<path d="M340 370H395V180H340M395 275H340M405 412V230" stroke="#13a89e" stroke-width="2" />
<path d="M395 230H520" stroke="#13a89e" stroke-width="2.5" />
<path class="anim-flow" d="M395 230H520" stroke="#ffffff" stroke-width="1.2" />
<text x="477" y="220" text-anchor="middle" font-size="13" fill="#0b2545">1-Wire DQ</text>
<rect x="470" y="268" width="40" height="14" fill="#ffffff" stroke="#0b2545" stroke-width="1.5" />
<text x="490" y="304" text-anchor="middle" font-size="12" fill="#0b2545">4.7 kΩ to 5 V</text>
<path d="M490 230V268" stroke="#0b2545" stroke-width="1.5" />
<rect x="520" y="180" width="110" height="100" rx="8" fill="#0e3a5c" />
<text x="575" y="222" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Arduino</text>
<text x="575" y="244" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Uno</text>
<path d="M630 230H660" stroke="#0b2545" stroke-width="2.5" />
<path class="anim-flow" d="M630 230H660" stroke="#ffffff" stroke-width="1.2" />
<rect x="660" y="190" width="70" height="80" rx="6" fill="#dbeefa" stroke="#0b2545" stroke-width="2" />
<text x="695" y="226" text-anchor="middle" font-size="13" font-weight="700" fill="#0b2545">Laptop</text>
<text x="695" y="244" text-anchor="middle" font-size="12" fill="#0b2545">USB log</text>
<defs><marker id="ncAr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#e67e22" /></marker></defs>
</svg>
<figcaption>The supply drives the heater pad between the two aluminium plates. The ammeter in series and the voltmeter across the heater give P = VI. Warm air rises up both faces inside the draft shield. Sensors S1 to S3 sit at the bottom, middle and top of one face, S4 reads the still air, and all four share one 1-Wire line into the Arduino.</figcaption>
</figure>

### The three readings that matter

| Quantity | Measured with | Used for |
| --- | --- | --- |
| Heater power P | Voltmeter and ammeter, P = V x I | Heat leaving the plate |
| Plate temperature T_s | Mean of S1, S2 and S3 | Surface side of the driving difference |
| Air temperature T∞ | S4, level with mid plate, 250 mm to one side | Far field side of the driving difference |

The DS18B20 is a good fit for this job. Its 1-Wire interface needs only one port pin, so one Arduino pin reads all four. At 12 bit resolution it reads in 0.0625 °C steps and needs up to 750 ms per conversion, which is quick enough for a thick plate that warms up slowly.

## The formula you compare against

The Churchill-Chu correlation for an isothermal vertical plate, as coded in the ht library and listed by Sandia, is:

$$
Nu_L = \left[0.825 + \frac{0.387\,Ra_L^{1/6}}{\left[1 + (0.492/Pr)^{9/16}\right]^{8/27}}\right]^2
$$

The Rayleigh number is the Grashof number times the Prandtl number, Ra = Gr Pr. Written out, as in the Waterloo notes:

$$
Ra_L = \frac{g\,\beta\,(T_s - T_\infty)\,L^3}{\nu\,\alpha}
$$

Take the air properties k, ν, α and Pr at the film temperature, the mean of plate and air, T_f = (T_s + T∞)/2. For β we treat air as an ideal gas and use 1/T_f, with T_f in kelvin.

<details class="zmore"><summary>Why Churchill-Chu and not a simpler power law?</summary><div class="zmore-b">

The ht library notes that this form gives a smooth transition from laminar to turbulent, so you do not have to choose a regime first. For this rig Ra stays near 10⁷, well in the laminar range.

Sandia also lists a laminar only Churchill-Chu form for Ra below 10⁹, built on Ra^(1/4) with a leading 0.68. Working both and comparing them is a good extra exercise.

</div></details>

Before trusting your spreadsheet, test it on a published case. The ht library example uses Pr = 0.69 and Gr = 2.63 x 10⁹ and returns Nu = 147.16. If your formula gives the same, it is typed in correctly.

## Building the rig

<div class="zsteps">

1. **Prepare the plates.** Cut two 200 x 150 x 5 mm aluminium plates, deburr the edges and polish the faces that will face outward. Drill a 4.5 mm hole 10 mm in from each corner.

2. **Make the sandwich.** Spread a thin layer of heat sink paste on both faces of the heater pad, centre it on one plate, lay the second plate on top and clamp the corners with M4 bolts and nylon washers. Bring the heater leads out at the bottom edge.

3. **Fix the surface sensors.** Put a dab of paste on the flat face of each TO-92 DS18B20 and tape it to the outer face of one plate with foil tape, on the centre line at 50, 100 and 150 mm from the bottom edge.

4. **Stand it up.** Mount the sandwich on the hardwood or PTFE blocks so it is vertical, with the 200 mm side upright and the lower edge 100 mm above the base. Check it with a spirit level.

5. **Place the air probe.** Clamp the waterproof DS18B20 at mid plate height, 250 mm to one side of the plate, so it reads air the plume has not reached.

6. **Wire the 1-Wire bus.** Join all four sensor grounds to Arduino GND and all four VDD pins to 5 V. Join all four DQ pins to digital pin 2, with the 4.7 kΩ resistor from pin 2 to 5 V. Do not use parasite power mode.

7. **Wire the heater circuit.** Connect the supply positive through the ammeter to one heater lead and the other lead back to the supply negative. Connect the voltmeter directly across the heater leads at the plate.

8. **Build the draft shield.** Place the three sided box around the plate with the open side toward the wall and the top open, so the warm plume can leave and the room air stays calm.

</div>

### A sketch to log the sensors

This sketch uses the OneWire and DallasTemperature libraries from the Arduino Library Manager. It prints one line every 2 s.

```cpp
#include <OneWire.h>
#include <DallasTemperature.h>

OneWire bus(2);
DallasTemperature sensors(&bus);

void setup() {
  Serial.begin(9600);
  sensors.begin();
  sensors.setResolution(12);
}

void loop() {
  sensors.requestTemperatures();            // up to 750 ms at 12 bit
  Serial.print(millis() / 1000);
  for (int i = 0; i < 4; i++) {
    Serial.print(",");
    Serial.print(sensors.getTempCByIndex(i), 2);
  }
  Serial.println();
  delay(1250);
}
```

Touch each sensor with a finger once to see which index is which, then label S1 to S4 in your notes.

### Before you power it

- [ ] Plate is vertical and at least 100 mm clear of the base and the shield walls
- [ ] All four sensors read within 0.5 °C of each other with the heater off
- [ ] Supply current limit set to 2 A and output at 0 V
- [ ] Voltmeter leads on the heater terminals, not at the supply
- [ ] No fans, open windows or people walking past the shield

## Running a test

<div class="zsteps">

1. **Set the first voltage.** Turn the supply up to 6.0 V and note the current.

2. **Wait for steady state.** Watch the log until every sensor changes by less than 0.2 °C over 10 minutes. Be patient: two 5 mm aluminium plates take a long time to settle.

3. **Record the set.** Average the last 5 minutes of S1, S2, S3 and S4, and write down V and I at the same time.

4. **Step up.** Repeat at 8, 10 and 12 V. Stop at 12 V: the plate must stay below 85 °C to keep the ±0.5 °C accuracy.

5. **Cool down.** Turn the supply to zero and leave the plate to cool before you touch it.

</div>

| Run | V (V) | I (A) | S1 (°C) | S2 (°C) | S3 (°C) | T_s mean (°C) | T∞ (°C) | h (W/m²K) | Nu measured | Nu Churchill-Chu |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 6 | | | | | | | | | |
| 2 | 8 | | | | | | | | | |
| 3 | 10 | | | | | | | | | |
| 4 | 12 | | | | | | | | | |

## What to expect before you switch on

This table is **calculated, not measured**. It assumes a 7.2 Ω heater, air at 25 °C, and every watt leaving by convection at the rate Churchill-Chu predicts. For simplicity we held the air properties at one set of typical values near a 40 °C film temperature: k = 0.0271 W/mK, ν = 1.70 x 10⁻⁵ m²/s, α = 2.40 x 10⁻⁵ m²/s, so Pr = 0.708. These are assumptions for planning. In your own report, look up the properties at each run's film temperature.

| V (V) | I (A) | P (W) | Predicted ΔT (K) | Predicted T_s (°C) | Ra | Nu | h (W/m²K) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | 0.83 | 5.0 | 18.8 | 43.8 | 1.2 x 10⁷ | 32.7 | 4.4 |
| 8 | 1.11 | 8.9 | 29.5 | 54.5 | 1.8 x 10⁷ | 37.0 | 5.0 |
| 10 | 1.39 | 13.9 | 41.9 | 66.9 | 2.5 x 10⁷ | 40.7 | 5.5 |
| 12 | 1.67 | 20.0 | 55.9 | 80.9 | 3.3 x 10⁷ | 44.0 | 6.0 |

Two things to notice. The hottest run stays under 85 °C, which is why the test stops at 12 V. And h only creeps up from 4.4 to 6.0 W/m²K as the power quadruples, because a bigger temperature difference drives a faster plume. Every value sits inside the 3 to 20 W/m²K range the Waterloo notes give for natural convection in gases.

### One run worked through

These are example readings, used here to show the arithmetic.

- **Given:** V = 10.0 V, I = 1.39 A, T_s = 63.5 °C (mean of S1 to S3), T∞ = 25.0 °C, A = 0.06 m², L = 0.20 m, and the property values above.
- **Power:** P = 10.0 x 1.39 = 13.9 W.
- **Temperature difference:** ΔT = 63.5 - 25.0 = 38.5 K.
- **Measured h:** h = 13.9 / (0.06 x 38.5) = 6.02 W/m²K.
- **Measured Nu:** Nu = 6.02 x 0.20 / 0.0271 = 44.4.
- **Film temperature and β:** T_f = (63.5 + 25.0)/2 = 44.25 °C = 317.4 K, so β = 1/317.4 = 0.00315 per K.
- **Rayleigh number:** Ra = 9.81 x 0.00315 x 38.5 x 0.20³ / (1.70 x 10⁻⁵ x 2.40 x 10⁻⁵) = 2.33 x 10⁷.
- **Churchill-Chu:** Ra^(1/6) = 16.90 and the Prandtl bracket is 1.193, so Nu = (0.825 + 0.387 x 16.90 / 1.193)² = 39.8.
- **Comparison:** the measured Nu is 11.6% above the correlation.

In this example, a measured value above the prediction is the direction you would expect. The heater power also leaves by radiation and through the plate edges, and the simple energy balance books all of it as convection. Estimate both losses before you call that gap an error.

## Safety notes

- The plate reaches about 80 °C at 12 V. Treat it as hot for at least 30 minutes after switching off.
- Set the supply current limit before you connect the heater, so a short at the pad cannot draw more than 2 A.
- Keep paper, the cardboard shield and the laptop cable clear of the plate faces.
- Never run the heater pad in free air without the plates clamped on. A pad that cannot shed its heat can overheat.
- Keep the whole rig on low voltage DC. Do not power the heater straight from the mains.

## Viva questions

<details class="zmore"><summary>Show the questions and answers</summary><div class="zmore-b">

**1. What moves the air in natural convection?**
Buoyancy. Air next to the hot plate expands, becomes lighter and rises. No fan or pump is involved, which is why h is small.

**2. Why is the plate height used as the length in Nu and Ra?**
The boundary layer starts at the bottom edge and grows as the air climbs, so the height is the distance the flow develops over.

**3. What does Ra tell you that ΔT alone does not?**
It combines buoyancy, plate size and the viscous and thermal diffusion of air into one number. Two rigs with the same Ra and Pr should give the same Nu.

**4. Why must the air probe be away from the plate?**
T∞ is the undisturbed air temperature. A probe in the warm plume would read too high and make h look too large.

**5. Why stop at 12 V?**
At 12 V the predicted plate temperature is about 81 °C. Above 85 °C the DS18B20 is only specified to ±1 °C, not ±0.5 °C.

**6. Measured Nu came out higher than Churchill-Chu. Name two likely reasons.**
Radiation from the faces and heat lost through the plate edges both add to the heater power, but the calculation counts all of it as convection.

**7. Why is 12 bit resolution fine here even though it is the slowest setting?**
A 750 ms conversion is short compared with the time the plate takes to settle, and the 0.0625 °C step gives smooth curves.

</div></details>

## Where this rig falls short

**Radiation is not subtracted.** The energy balance treats the whole heater power as convection. A real plate also radiates to the room, more so if its surface is dull or painted, so keep the faces bare and polished. If you want to correct for it, you will need the surface emissivity and the wall temperature.

**Edges and bolts add area.** The four 5 mm edges and the bolt heads lose some heat that A does not include. Sensor bodies taped to one face also disturb the boundary layer slightly, which is why they sit on one side only.

**Properties change with temperature.** The expected results use one set of air properties for all four runs. Your report should look up k, ν and α at each film temperature.

**The room is never perfectly still.** The draft shield helps, but doors and people nearby still stir the air. Repeat each run on another day and compare.

For the wider picture of how conduction, convection and radiation share the work, read [modes of heat transfer](/mechanical-engineering/modes-of-heat-transfer/). The conduction through the plates follows [Fourier's law](/mechanical-engineering/fouriers-law-of-heat-conduction/), and the [thermocouple vs RTD](/instrumentation-control/thermocouple-vs-rtd/) comparison explains the other ways you could measure the plate temperature.
