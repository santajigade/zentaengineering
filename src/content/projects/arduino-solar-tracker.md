---
title: "Arduino Solar Tracker with Two LDRs and a Servo"
description: "Build a single-axis Arduino solar tracker with two GL5528 LDRs and an SG90 servo: block diagram, wiring, full code, tuning, testing and viva questions."
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: renewable-energy
subcategory: solar-pv
level: diploma
focusKeyword: "Arduino solar tracker"
tags: [arduino, solar-tracker, ldr, sg90-servo, solar-pv, student-project]
components:
  - name: "Arduino Uno R3"
    spec: "ATmega328P, 16 MHz, 5 V operating voltage, 7 to 12 V recommended input, 6 analog inputs with 10-bit resolution, 32 KB flash"
    qty: 1
  - name: "SG90 micro servo"
    spec: "9 g, 4.8 V (about 5 V) operating voltage, stall torque 1.8 kgf·cm, 0.1 s per 60 degrees, dead band 10 µs, about 180 degrees of travel"
    qty: 1
  - name: "GL5528 light dependent resistor (LDR)"
    spec: "5 mm CdS photocell, roughly 55 kΩ at 1 lux and 3 kΩ at 100 lux on the data sheet curve"
    qty: 2
  - name: "Resistor"
    spec: "10 kΩ, 0.25 W, lower leg of each LDR voltage divider (buy a matched pair or pick two that read the same)"
    qty: 2
  - name: "5 V DC supply for the servo"
    spec: "Regulated 5 V, 2 A, with screw terminal or barrel adapter"
    qty: 1
  - name: "Electrolytic capacitor"
    spec: "470 µF, 16 V, across the servo supply close to the servo connector"
    qty: 1
  - name: "Mini solar panel"
    spec: "Small module of about 5 to 6 V and 1 W or less, light enough for the SG90 horn"
    qty: 1
  - name: "Shade fin and mounting plate"
    spec: "Opaque card, plastic or thin plywood, about 4 cm tall, glued between the two LDRs on the panel edge"
    qty: 1
  - name: "Breadboard and jumper wires"
    spec: "Half-size breadboard, male to male and male to female jumpers"
    qty: 1
  - name: "USB cable"
    spec: "USB A to B, for programming, power on the bench and the Serial Monitor"
    qty: 1
  - name: "Digital multimeter"
    spec: "DC volts range, for checking the dividers and reading the panel voltage"
    qty: 1
faq:
  - q: "Can I use this design to move a full size rooftop panel?"
    a: "No. The SG90 is rated at only 1.8 kgf·cm of stall torque and has plastic gears. A real tracker needs a geared motor or linear actuator sized for the panel weight and wind load, end stops and a proper structure. The sensing idea and the control code carry over; the mechanics do not."
  - q: "Why use two LDRs and a fin instead of one LDR?"
    a: "One LDR only tells you how bright it is, not where the sun is. Two LDRs with a fin between them give a difference signal: equal readings mean the panel faces the sun, and the side that reads higher shows which way to turn."
  - q: "Does the tracker work on a cloudy day?"
    a: "On an overcast day the light is diffuse, both LDRs read nearly the same and the panel simply stays where it is. That is fine, because there is no bright direction to point at. The dark threshold in the code also parks the panel facing east at night."
references:
  - text: "Arduino, Arduino Uno R3 board overview and technical specifications (Arduino Uno reference document)"
  - text: "Tower Pro, SG90 9 g Micro Servo specification sheet"
  - text: "Arduino, Servo library for Arduino, Servo.h (attach, write, pulse width limits 544 µs and 2400 µs, 20 ms refresh)"
    url: "https://github.com/arduino-libraries/Servo"
  - text: "Q. Gaudillere, LightDependentResistor library for Arduino (GL55xx photocell curves from the SparkFun GL5528 data sheet)"
    url: "https://github.com/QuentinCG/Arduino-Light-Dependent-Resistor-Library"
---

An Arduino solar tracker turns a small solar panel so it keeps facing the sun as it crosses the sky. You build a single-axis version here. Two light dependent resistors (LDRs) sit on either side of a small shade fin, the Arduino compares their readings, and an SG90 servo turns the panel toward the brighter side until both read the same.

It all runs on 5 V and fits on a bench. The working parts are a voltage divider, an ADC reading, a closed control loop with a dead band, and a servo driven by pulse width. They turn up again in much bigger systems.

## What the tracker should do

Build a tracker that:

- turns a small panel east or west until it faces the brightest part of the sky,
- holds still while the two sensors are within a set band of each other, so the servo does not hunt,
- stays inside safe angle limits, and
- parks facing east when it gets dark, ready for sunrise.

## Why follow the sun at all

The sun's direct beam hits a flat panel at an angle. Only the part of that beam square to the panel does useful work, so the share you collect falls with the cosine of the angle between the beam and the panel's facing direction.

At 15 degrees off, cos 15° is 0.966, so you lose about 3.4 % of the direct beam. At 45 degrees off, cos 45° is 0.707 and almost 30 % is gone. A fixed panel is badly aligned for a large part of every morning and afternoon. A tracker removes most of that angle error.

The sun moves 360 degrees in 24 hours, which is 15 degrees per hour or 0.25 degrees per minute. The tracker therefore never has to move fast. An SG90 is rated at 0.1 s per 60 degrees, so even a 150 degree swing takes it a quarter of a second. The harder job is keeping the panel still between moves.

For the panel side of the story, see [how solar PV systems work](/renewable-energy/how-solar-pv-systems-work/) and what sets [solar panel efficiency](/renewable-energy/solar-panel-efficiency/).

## Block diagram of the Arduino solar tracker

<figure class="anim">
<svg width="760" height="440" viewBox="0 0 760 440" fill="none" role="img" aria-label="Block diagram of an Arduino solar tracker. Two LDR and 10 kilohm voltage dividers, east and west, feed analog inputs A0 and A1 of an Arduino Uno R3, which is powered by USB or 7 to 12 V. Pin D9 sends a 50 Hz pulse signal to an SG90 servo that turns a mini solar panel on its horn. A separate 5 V, 2 A supply powers the servo, with its ground joined to the Arduino ground. An inset shows the sun to the east lighting the east LDR while the shade fin puts the west LDR in shadow." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#0b2545" stroke-width="2">
<rect x="20" y="40" width="170" height="60" rx="6" fill="#fff7e0" />
<rect x="20" y="140" width="170" height="60" rx="6" fill="#fff7e0" />
<rect x="290" y="70" width="180" height="110" rx="6" fill="#e6f6f4" />
<rect x="580" y="90" width="150" height="60" rx="6" fill="#eef1f6" />
<rect x="580" y="210" width="150" height="60" rx="6" fill="#d6e8fb" />
<rect x="290" y="220" width="110" height="50" rx="6" fill="#ffe9e7" />
<rect x="580" y="330" width="150" height="50" rx="6" fill="#ffe9e7" />
<rect x="20" y="250" width="250" height="150" rx="6" fill="#ffffff" />
</g>
<g stroke="#0b2545" stroke-width="2.5"><path d="M190 70H240V100H290M190 170H240V150H290M470 120H580" /></g>
<path d="M655 150V210" stroke="#0b2545" stroke-width="5" />
<g stroke="#b42318" stroke-width="2.5"><path d="M730 355H745V120H730M345 220V180" /></g>
<path d="M580 365H440V180" stroke="#333333" stroke-width="2.5" />
<g stroke="#ffffff" stroke-width="2.5"><path class="anim-flow" d="M190 70H240V100H290M190 170H240V150H290M470 120H580" /><path class="anim-flow-slow" d="M730 355H745V120H730M345 220V180" /></g>
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="105" y="65" font-weight="700">LDR East + 10 kΩ</text><text x="105" y="84">divider, fed from 5 V</text>
<text x="105" y="165" font-weight="700">LDR West + 10 kΩ</text><text x="105" y="184">divider, fed from 5 V</text>
<text x="380" y="112" font-weight="700" font-size="13">Arduino Uno R3</text><text x="380" y="132">compare, dead band,</text><text x="380" y="150">angle limits</text>
<text x="655" y="116" font-weight="700">SG90 servo</text><text x="655" y="134">4.8 V, 1.8 kgf·cm</text>
<text x="655" y="236" font-weight="700">Mini solar panel</text><text x="655" y="254">on the servo horn</text>
<text x="345" y="242" font-weight="700">USB or</text><text x="345" y="259">7 to 12 V</text>
<text x="655" y="353" font-weight="700">5 V, 2 A supply</text><text x="655" y="370">servo power</text>
<text x="525" y="112">D9, 50 Hz pulses</text>
<text x="265" y="93">A0</text><text x="265" y="143">A1</text>
<text x="510" y="358">Common GND</text>
</g>
<g font-size="11" fill="#0b2545" text-anchor="middle">
<text x="145" y="270" font-weight="700">Sun to the east of the panel axis</text>
</g>
<path d="M146 322L200 342V372H146Z" fill="#c9d3df" />
<circle class="anim-pulse" cx="55" cy="300" r="14" fill="#ffc94d" stroke="#b7791f" stroke-width="2" />
<g stroke="#e0a100" stroke-width="2"><path d="M70 312L114 356M74 304L143 328" /></g>
<rect x="143" y="315" width="4" height="57" fill="#0b2545" />
<path d="M85 372H205" stroke="#0b2545" stroke-width="3" />
<circle cx="120" cy="364" r="7" fill="#ffe08a" stroke="#0b2545" stroke-width="2" />
<circle cx="172" cy="364" r="7" fill="#ffe08a" stroke="#0b2545" stroke-width="2" />
<g font-size="11" fill="#0b2545" text-anchor="middle"><text x="120" y="391">E: lit</text><text x="178" y="391">W: shaded</text><text x="232" y="330">fin</text></g>
<path d="M222 327H150" stroke="#0b2545" stroke-width="1" />
<g stroke-width="3"><path d="M300 420H330" stroke="#0b2545" /><path d="M420 420H450" stroke="#b42318" /><path d="M560 420H590" stroke="#333333" /></g>
<g font-size="12" fill="#0b2545" text-anchor="start"><text x="336" y="424">Signal</text><text x="456" y="424">Power</text><text x="596" y="424">Ground</text></g>
</svg>
<figcaption>Block diagram of the Arduino solar tracker. The inset shows how the fin shades one LDR when the sun is off to one side.</figcaption>
</figure>

## How the two LDRs find the sun

### A divider turns light into a voltage

An LDR's resistance falls as the light on it rises. The GL5528 data sheet curve, as used by the LightDependentResistor library, passes through about 55 kΩ at 1 lux and 3 kΩ at 100 lux. Put the LDR from 5 V to the analog pin and a 10 kΩ resistor from the pin to ground, and the pin voltage rises with light:

`V_pin = 5 × 10 kΩ / (10 kΩ + R_LDR)`

At 3 kΩ this gives 3.85 V. At 55 kΩ it gives 0.77 V. The Uno's analog inputs have 10-bit resolution (1024 values from 0 to 5 V), so those voltages read as about 787 and 157 counts. The same divider idea is behind [Ohm's law and Kirchhoff's laws](/electrical-engineering/ohms-law-kirchhoffs-laws/) problems you have already solved.

### The fin makes a difference signal

The two LDRs sit side by side, east and west, with an opaque fin between them. When the panel faces the sun squarely, the fin casts almost no shadow and both read alike. If the sun drifts west, the fin shades the east LDR, its reading drops, and the code sees a negative error.

`error = reading_east - reading_west`

A positive error means turn east, a negative error means turn west, and an error near zero means stay. This is a simple closed loop, the same pattern as the [sensors and actuators](/automation-robotics/sensors-and-actuators/) in any automatic system.

### Why a dead band

Two real LDRs and two real resistors never match exactly, and a passing cloud makes the readings flicker. If the servo moved on every count of error, it would twitch all day and wear its gears. So the code ignores any error smaller than DEADBAND counts. The default of 20 counts is about 0.1 V (20 × 5 / 1023).

### How the servo is driven

The SG90 sets its angle from the width of a pulse. Its sheet gives 1.5 ms for the middle position, about 2 ms for one end and about 1 ms for the other. The Arduino Servo library sends these pulses in the background, refreshed every 20 ms, so you only call `write()` with an angle from 0 to 180. By default it maps that range to 544 µs to 2400 µs.

The library takes over a hardware timer when the first servo attaches, and `analogWrite()` stops working on the pins tied to that timer. This sketch uses no `analogWrite()`, so nothing is lost. If you want to know why a servo was picked over a stepper for a slow, light positioning job like this, read [servo vs stepper motor](/automation-robotics/servo-vs-stepper-motor/).

## Wiring table

| From | To | Note |
| --- | --- | --- |
| Uno 5V | One leg of each LDR | Divider supply |
| East LDR, other leg | Uno A0, and 10 kΩ to GND | East divider |
| West LDR, other leg | Uno A1, and 10 kΩ to GND | West divider |
| Servo signal wire | Uno D9 | Pulse input |
| Servo + wire | External 5 V supply + | Servo power |
| Servo ground wire | External supply 0 V | Servo return |
| External supply 0 V | Uno GND | Common ground, needed for the signal |
| 470 µF capacitor | Across servo + and GND | Plus side to + |
| USB or 7 to 12 V adapter | Uno | Board power |

Don't run the servo from the Uno's 5V pin. A moving servo draws current in bursts, which can pull the board's 5 V rail down and reset it. On USB the whole board is also behind a 500 mA fuse. A separate 5 V supply with a shared ground avoids both problems.

Wire colours vary between servo makers, so check which lead is which on the sheet that came with yours.

## Building it, step by step

1. Glue the two LDRs on a small strip about 2 cm apart, both facing the same way as the panel's front.
2. Glue the fin upright between them, about 4 cm tall. It must be opaque.
3. Fix the strip to the top edge of the panel so the LDRs and panel always point the same way.
4. Screw the panel, or a light plate carrying it, to the servo horn. Keep its centre of mass close to the servo shaft.
5. Mount the servo so its shaft points straight up out of a heavy base, with the panel swinging east to west.
6. Wire the dividers, servo and supplies as in the table. Leave the servo supply off for now.
7. Upload the sketch below by USB. Open the Serial Monitor at 9600 baud and cover each LDR in turn. The covered side's reading should drop.
8. Switch on the servo supply. With a torch held to the east side, the panel should turn toward the torch. If it turns away, set DIR to -1.

## Arduino code

Only the standard Servo library is needed.

```cpp
// Arduino solar tracker: two LDRs + SG90 servo, single axis (east to west)
#include <Servo.h>

const byte LDR_EAST  = A0;
const byte LDR_WEST  = A1;
const byte SERVO_PIN = 9;

const int  DIR        = 1;     // set to -1 if the panel turns away from the light
const int  DEADBAND   = 20;    // counts, about 0.1 V
const int  OFFSET     = 0;     // trim for unmatched LDRs, from the calibration test
const int  DARK_LEVEL = 60;    // both below this = night
const int  ANGLE_MIN  = 15;    // keep clear of the mechanical end stops
const int  ANGLE_MAX  = 165;
const int  ANGLE_EAST = ANGLE_MIN;   // park position for the night
const int  STEP_DEG   = 1;
const unsigned long LOOP_MS = 100;

Servo tracker;
int angle = 90;

int readAvg(byte pin) {               // average of 8 readings to calm flicker
  long sum = 0;
  for (byte i = 0; i < 8; i++) {
    sum += analogRead(pin);
    delay(2);
  }
  return sum / 8;
}

void setup() {
  Serial.begin(9600);
  tracker.attach(SERVO_PIN);
  tracker.write(angle);
  delay(500);
}

void loop() {
  int east = readAvg(LDR_EAST);
  int west = readAvg(LDR_WEST);
  int error = (east - west) + OFFSET;

  if (east < DARK_LEVEL && west < DARK_LEVEL) {
    angle = ANGLE_EAST;               // night: park facing east
  } else if (error > DEADBAND) {
    angle -= DIR * STEP_DEG;          // east side brighter: turn east
  } else if (error < -DEADBAND) {
    angle += DIR * STEP_DEG;          // west side brighter: turn west
  }

  angle = constrain(angle, ANGLE_MIN, ANGLE_MAX);
  tracker.write(angle);

  Serial.print("East: ");   Serial.print(east);
  Serial.print("  West: "); Serial.print(west);
  Serial.print("  Error: ");Serial.print(error);
  Serial.print("  Angle: ");Serial.println(angle);

  delay(LOOP_MS);
}
```

The code assumes a smaller servo angle points the panel east. If your servo is mounted the other way round, set DIR to -1 and change ANGLE_EAST to ANGLE_MAX, so the night park still faces east.

One degree every 100 ms is far faster than the sun's 0.25 degrees per minute. It lets you test with a torch on the bench and still settles quietly outdoors, because the dead band stops the movement once the panel lines up.

## Tests to run and what you should see

Write down your own readings. Every LDR pair and room lighting is different.

| Test | How to do it | What you should see |
| --- | --- | --- |
| Divider voltages | Multimeter on A0 and A1 in room light, then with each LDR covered | Voltage drops a lot when covered, and A0 and A1 read close to each other uncovered |
| LDR matching | Both LDRs uncovered, fin removed, Serial Monitor running | Error close to zero. If it stays offset, set OFFSET to minus that value |
| Direction | Torch at about 1 m to the east, then to the west | Panel turns toward the torch each time |
| Dead band | Torch straight ahead, then move it a little | Panel stays still for small moves, then follows larger ones |
| Limits | Torch far to one side | Angle stops at 15 or 165 degrees, with no buzzing at the end |
| Night park | Cover both LDRs | Panel swings to the east park angle |
| Outdoor run | Place outside on a clear day for an hour, log angle every 10 minutes | Angle changes in small steps as the sun moves west |
| Panel output | Multimeter on the panel, tracker on, then with the servo unpowered and panel turned away | Higher voltage when tracking. Record both values |

If the panel shakes back and forth, raise DEADBAND or the fin height. If it lags behind a torch, lower DEADBAND.

## Safety notes

- Never look at the sun while aligning the tracker. Use a torch indoors, and outdoors judge the alignment from the Serial Monitor readings.
- Keep everything at 5 V and 12 V or below. No mains wiring anywhere in this project.
- Unplug both supplies before changing any wire, and connect the common ground first.
- Keep fingers clear of the panel when the servo is powered. It can move suddenly when the light changes.
- Outdoors, keep the Uno, breadboard and supply in a dry box, and weigh down the base so wind cannot tip it over.

## Viva questions and answers

**1. Why do you need two LDRs and not one?**
One LDR measures only brightness. Two LDRs with a fin give a difference signal that shows which side the sun is on.

**2. What does the 10 kΩ resistor do?**
It forms a voltage divider with the LDR, so the changing resistance becomes a changing voltage the ADC can read.

**3. What is the resolution of the Uno's analog input, and what is one count worth?**
10 bits, or 1024 values over 0 to 5 V. One count is about 4.9 mV.

**4. Why does the code have a dead band?**
The two sensors never match exactly and light flickers. Without a band, the servo would move on every tiny error and hunt all day.

**5. How is the servo angle set?**
By pulse width. The SG90 sheet gives 1.5 ms for the middle and about 1 ms and 2 ms for the two ends. The Servo library refreshes the pulse every 20 ms.

**6. Why should the servo not be powered from the Uno's 5V pin?**
Its current comes in bursts that can drag the board supply down and reset it. A separate 5 V supply with a common ground is safer.

**7. How fast does the sun move across the sky?**
360 degrees in 24 hours, which is 15 degrees per hour or 0.25 degrees per minute.

**8. How much direct beam does a panel lose if it points 45 degrees away from the sun?**
It collects cos 45°, or 0.707 of the beam, so it loses about 29 %.

**9. How would you turn this into a dual-axis tracker?**
Add a second pair of LDRs above and below a horizontal fin, a second servo for tilt, and a second error and dead band in the code.

The [Arduino water level controller](/projects/arduino-water-level-controller/) and the [Arduino temperature controlled fan](/projects/arduino-temperature-controlled-fan/) use the same Uno with different sensors and outputs. They make good next builds if you want more practice with closed loops.
