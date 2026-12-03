---
title: "Arduino Water Level Controller with Ultrasonic Sensor"
description: "Build an Arduino water level controller with an HC-SR04 sensor and relay: block diagram, wiring, full code, testing, safety notes and viva questions."
pubDate: 2026-12-03
reviewedDate: 2026-12-03
discipline: electronics-engineering
subcategory: embedded-systems
level: diploma
focusKeyword: "Arduino water level controller"
tags: [arduino, water-level-controller, hc-sr04, relay-module, embedded-systems, student-project]
components:
  - name: "Arduino Uno R3"
    spec: "ATmega328P, 16 MHz, 5 V logic, 7 to 12 V recommended input, 14 digital I/O, 6 analog inputs, 32 KB flash"
    qty: 1
  - name: "HC-SR04 ultrasonic sensor"
    spec: "5 V DC, 15 mA, 40 kHz, range 2 to 400 cm, 15 degree measuring angle, 10 µs trigger pulse"
    qty: 1
  - name: "Single-channel relay module"
    spec: "5 V coil (SRD-05VDC-SL-C type), contacts 10 A 250 VAC and 10 A 30 VDC, on-board driver transistor and flyback diode"
    qty: 1
  - name: "DC water pump"
    spec: "12 V DC mini submersible pump, running current below the adapter and fuse rating"
    qty: 1
  - name: "DC power adapter"
    spec: "12 V DC, 2 A, 2.1 mm barrel plug, centre positive"
    qty: 1
  - name: "Fuse with inline holder"
    spec: "Glass fuse rated just above the pump running current, in the 12 V pump line"
    qty: 1
  - name: "LED, 5 mm"
    spec: "One green (pump running), one red (fault)"
    qty: 2
  - name: "Resistor"
    spec: "220 Ω, 0.25 W, LED current limiting"
    qty: 2
  - name: "Plastic containers"
    spec: "About 30 cm deep, one as the overhead tank and one as the sump"
    qty: 2
  - name: "Tubing"
    spec: "Silicone or PVC tube to fit the pump outlet, about 1 m"
    qty: 1
  - name: "Breadboard and jumper wires"
    spec: "Half-size breadboard, male to male and male to female jumpers"
    qty: 1
  - name: "USB cable"
    spec: "USB A to B, for programming and the Serial Monitor"
    qty: 1
faq:
  - q: "Can I use this controller for the overhead tank at home?"
    a: "Not as built. The model switches a 12 V DC pump. A house pump runs on mains and must be switched by a contactor with motor overload protection, fitted by a qualified electrician. The relay module would then only switch the contactor coil, and the electronics must sit in a closed, dry enclosure."
  - q: "Why use an ultrasonic sensor instead of float switches?"
    a: "An ultrasonic sensor gives a continuous level reading with no moving parts in the water, so you can set the start and stop levels in code. Float switches are simpler and very reliable but give only fixed on or off points. Many field controllers use float switches for exactly that reason."
  - q: "Why does my distance reading jump around?"
    a: "The usual causes are echoes from the tank wall, ripples on the water surface, or a sensor that is not square to the surface. The HC-SR04 beam spreads at about 15 degrees, so mount it near the middle of the lid, pointing straight down, and keep the median filter in the code."
references:
  - text: "Arduino, Arduino UNO R3 product documentation and technical specifications"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
  - text: "Microchip Technology, ATmega328P datasheet"
    url: "https://www.microchip.com/en-us/product/ATmega328P"
  - text: "ElecFreaks, HC-SR04 Ultrasonic Ranging Module user guide"
    url: "https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf"
  - text: "Songle Relay, SRD series miniature relay datasheet (SRD-05VDC-SL-C)"
  - text: "M. Margolis, B. Jepson and N. R. Weldin, Arduino Cookbook, 3rd ed., O'Reilly Media, 2020"
  - text: "D. Halliday, R. Resnick and J. Walker, Fundamentals of Physics, 10th ed., Wiley (speed of sound in air)"
---

An Arduino water level controller measures the water level in a tank and switches a pump on and off by itself. In this project an HC-SR04 ultrasonic sensor on the tank lid measures the distance to the water, and an Arduino Uno switches the pump through a relay module.

The pump starts at 25 % and stops at 90 %. A sensor fault or an overlong pump run stops it. The model runs on 12 V DC, so it is safe to build on a bench.

## Aim of the project

To build and test a controller that measures tank level without touching the water, starts and stops a pump at two different levels (hysteresis), and shuts the pump off with a fault light if the sensor fails or the pump runs too long.

## Block diagram of the Arduino water level controller

The 12 V adapter powers the Arduino and the pump circuit. The Arduino reads the sensor and drives the relay and two LEDs. The relay's normally open (NO) contact switches 12 V to the pump, which lifts water from the sump to the overhead tank.

<figure class="anim">
<svg width="760" height="420" viewBox="0 0 760 420" fill="none" role="img" aria-label="Block diagram of an Arduino water level controller. A 12 V DC adapter powers the Arduino Uno R3 and feeds 12 V to the COM terminal of a relay module. An HC-SR04 ultrasonic sensor on the overhead tank lid sends sound pulses down to the water surface and connects to Arduino pins D9 (trigger) and D10 (echo). The Arduino drives status LEDs on D5 and D6 and the relay input on D7. The relay NO contact switches 12 V to a pump in the sump, which pumps water up a pipe into the overhead tank. Marks on the tank show the pump OFF level at 90 % and ON level at 25 %." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#0b2545" stroke-width="2">
<rect x="20" y="30" width="150" height="56" rx="6" fill="#ffe9e7" />
<rect x="250" y="30" width="170" height="56" rx="6" fill="#fff7e0" />
<rect x="250" y="160" width="170" height="80" rx="6" fill="#e6f6f4" />
<rect x="250" y="320" width="170" height="60" rx="6" fill="#eef1f6" />
<rect x="600" y="330" width="100" height="55" rx="6" fill="#eef1f6" />
<rect x="590" y="130" width="130" height="160" fill="#ffffff" />
</g>
<rect x="592" y="210" width="126" height="79" fill="#d6e8fb" />
<rect x="600" y="104" width="70" height="24" rx="3" fill="#e6f6f4" stroke="#0b2545" stroke-width="2" />
<path d="M688 146H718M688 250H718" stroke="#7b8794" stroke-width="1.5" stroke-dasharray="4 3" />
<path class="anim-flow" d="M620 130V207M650 130V207" stroke="#13a89e" stroke-width="2" />
<g stroke="#b42318" stroke-width="2.5"><path d="M95 86V200H250M60 86V350H250M420 350H600" /></g>
<g stroke="#0b2545" stroke-width="2.5"><path d="M600 116H460V190H420M335 160V86M335 240V320" /></g>
<path d="M700 357H740V100H705V128" stroke="#2f80ed" stroke-width="4" />
<g stroke="#ffffff" stroke-width="2.5"><path class="anim-flow-slow" d="M95 86V200H250M60 86V350H250M420 350H600" /><path class="anim-flow" d="M600 116H460V190H420M335 160V86M335 240V320" /><path class="anim-flow" d="M700 357H740V100H705V128" /></g>
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="95" y="55" font-weight="700">12 V DC adapter</text><text x="95" y="73">2 A</text>
<text x="335" y="54" font-weight="700">Status LEDs</text><text x="335" y="72">Green: pump, Red: fault</text>
<text x="335" y="192" font-weight="700" font-size="13">Arduino Uno R3</text><text x="335" y="212">ATmega328P, 16 MHz</text>
<text x="335" y="345" font-weight="700">Relay module</text><text x="335" y="364">5 V coil, 10 A contacts</text>
<text x="650" y="354" font-weight="700">Pump in sump</text><text x="650" y="372">12 V DC</text>
<text x="635" y="121" font-size="11" font-weight="700">HC-SR04</text>
<text x="655" y="310">Overhead tank</text>
<text x="530" y="108">Trig D9, Echo D10</text>
<text x="155" y="343" fill="#b42318">12 V to COM</text>
<text x="510" y="342" fill="#b42318">12 V via NO contact</text>
</g>
<g font-size="12" fill="#0b2545" text-anchor="start">
<text x="102" y="150" fill="#b42318">12 V DC</text>
<text x="342" y="128">D5, D6</text>
<text x="342" y="285">D7</text>
</g>
<g font-size="11" fill="#0b2545" text-anchor="end">
<text x="716" y="142">OFF 90 %</text><text x="716" y="246">ON 25 %</text>
</g>
<g stroke-width="3"><path d="M20 404H50" stroke="#b42318" /><path d="M120 404H150" stroke="#0b2545" /><path d="M225 404H255" stroke="#2f80ed" /><path d="M320 404H350" stroke="#13a89e" /></g>
<g font-size="12" fill="#0b2545" text-anchor="start"><text x="56" y="408">Power</text><text x="156" y="408">Signal</text><text x="261" y="408">Water</text><text x="356" y="408">Ultrasound</text></g>
</svg>
<figcaption>Block diagram of the Arduino water level controller: power (red), control signals (navy), sound pulses (teal) and water flow (blue).</figcaption>
</figure>

## Working principle

### Measuring distance with ultrasound

The Arduino sends a 10 µs pulse to the sensor's Trig pin. The HC-SR04 then sends out eight 40 kHz sound pulses and sets its Echo pin HIGH until the reflection comes back from the water surface. The width of the Echo pulse is the round-trip travel time of the sound.

Sound travels down and back, so the distance is half the path:

`distance (cm) = echo time (µs) × 0.0343 / 2`

Here 0.0343 cm/µs is the speed of sound in air at 20 °C (343 m/s). The HC-SR04 datasheet gives the same rule in short form: echo time in µs divided by 58 gives cm.

### From distance to level

A full tank gives a short distance and an empty tank a long one. In the code, EMPTY_CM is the distance from the sensor to the tank bottom and FULL_CM the distance to the water at 100 %.

`level (%) = (EMPTY_CM - distance) × 100 / (EMPTY_CM - FULL_CM)`

Keep FULL_CM well above the sensor's 2 cm minimum range; the default is 8 cm.

### Hysteresis: two switching levels

Between 25 % and 90 % the pump keeps its last state. With one set point, surface ripples would switch it on and off rapidly and wear the relay and motor. It is the start and stop idea of a seal-in circuit in [PLC ladder logic](/automation-robotics/plc-ladder-logic/).

### Driving the pump

An I/O pin is rated for 20 mA, but the relay coil needs about 70 mA (0.36 W at 5 V). The module has a [transistor working as a switch](/electronics-engineering/transistor-working-principle/) to drive the coil, plus a flyback [diode](/electronics-engineering/what-is-a-diode/) that clamps the voltage spike when the coil turns off.

### Protection logic

A missing echo, or a distance longer than the tank, is a sensor fault. If the tank has not reached 90 % within MAX_RUN_MS, the sump is probably empty or the pipe blocked. Both stop the pump and latch the red LED until you press RESET on the Uno.

## Circuit connections

| From | To | Note |
| --- | --- | --- |
| HC-SR04 VCC, GND | Uno 5V, GND | Sensor supply |
| HC-SR04 Trig | Uno D9 | 10 µs trigger pulse |
| HC-SR04 Echo | Uno D10 | Echo pulse, 5 V logic |
| Relay module VCC, GND | Uno 5V, GND | Coil supply |
| Relay module IN | Uno D7 | Control input |
| Green LED + 220 Ω | Uno D5 to GND | Pump running |
| Red LED + 220 Ω | Uno D6 to GND | Fault |
| Adapter 12 V | Uno barrel jack | Arduino supply |
| Adapter +12 V, through fuse | Relay COM | Pump supply |
| Relay NO | Pump + | Switched 12 V |
| Pump - | Adapter 0 V | Return |

With a red LED dropping about 2 V, [Ohm's law](/electrical-engineering/ohms-law-kirchhoffs-laws/) gives (5 - 2) / 220, about 14 mA, inside the 20 mA pin rating.

## Step-by-step build

1. Fit the HC-SR04 in the middle of the tank lid, facing straight down, with holes cut for both transducers.
2. Measure the sensor face to tank bottom distance. This is EMPTY_CM.
3. Wire the sensor, relay module and LEDs as in the table.
4. With the pump unpowered, upload the sketch below by USB with your EMPTY_CM.
5. Open the Serial Monitor at 9600 baud. Move a flat board under the sensor and check the distance and the relay clicks.
6. Put the pump in the sump and clamp the tube from its outlet to the top of the overhead tank.
7. Wire the fuse, relay COM and NO, and the pump. Mount the electronics above the water.
8. Power up from the 12 V adapter and run the tests below.

## Arduino code

No libraries are needed. Set RELAY_ACTIVE_LOW to match your module; many switch on when IN is LOW.

```cpp
// Arduino water level controller: HC-SR04 + relay + pump
const byte TRIG_PIN  = 9;
const byte ECHO_PIN  = 10;
const byte RELAY_PIN = 7;
const byte PUMP_LED  = 5;
const byte FAULT_LED = 6;

const bool  RELAY_ACTIVE_LOW = true;   // true if the relay turns on with IN = LOW
const float EMPTY_CM  = 30.0;          // sensor face to tank bottom
const float FULL_CM   = 8.0;           // sensor face to water at 100 %
const float START_PCT = 25.0;          // pump ON at or below this level
const float STOP_PCT  = 90.0;          // pump OFF at or above this level
const unsigned long MAX_RUN_MS = 120000UL;   // 2 min, set to 1.5 x measured fill time
const unsigned long ECHO_TIMEOUT_US = 30000UL;

bool pumpOn = false;
bool fault = false;
unsigned long pumpStart = 0;

void setPump(bool on) {
  digitalWrite(RELAY_PIN, (on != RELAY_ACTIVE_LOW) ? HIGH : LOW);
  digitalWrite(PUMP_LED, on ? HIGH : LOW);
  if (on && !pumpOn) pumpStart = millis();
  pumpOn = on;
}

void stopWithFault(const char *why) {
  setPump(false);
  fault = true;
  digitalWrite(FAULT_LED, HIGH);
  Serial.print("FAULT: ");
  Serial.println(why);
}

float readOnceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  unsigned long t = pulseIn(ECHO_PIN, HIGH, ECHO_TIMEOUT_US);
  if (t == 0) return -1.0;             // no echo
  return t * 0.0343 / 2.0;             // 343 m/s at 20 C
}

float readDistanceCm() {               // median of 5 readings
  float r[5];
  for (byte i = 0; i < 5; i++) {
    r[i] = readOnceCm();
    delay(60);                         // datasheet: cycle of 60 ms or more
  }
  for (byte i = 1; i < 5; i++) {       // insertion sort
    float k = r[i];
    int j = i - 1;
    while (j >= 0 && r[j] > k) { r[j + 1] = r[j]; j--; }
    r[j + 1] = k;
  }
  return r[2];
}

void setup() {
  digitalWrite(RELAY_PIN, RELAY_ACTIVE_LOW ? HIGH : LOW);  // relay off before output is enabled
  pinMode(RELAY_PIN, OUTPUT);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(PUMP_LED, OUTPUT);
  pinMode(FAULT_LED, OUTPUT);
  Serial.begin(9600);
  setPump(false);
}

void loop() {
  if (fault) return;                   // latched: fix the cause, then press RESET

  float d = readDistanceCm();
  if (d < 0 || d > EMPTY_CM + 10.0) {
    stopWithFault("no valid echo from sensor");
    return;
  }

  float level = (EMPTY_CM - d) * 100.0 / (EMPTY_CM - FULL_CM);
  level = constrain(level, 0.0, 100.0);

  if (!pumpOn && level <= START_PCT) setPump(true);
  else if (pumpOn && level >= STOP_PCT) setPump(false);

  if (pumpOn && millis() - pumpStart > MAX_RUN_MS) {
    stopWithFault("pump ran too long, check sump and pipe");
    return;
  }

  Serial.print("Distance cm: "); Serial.print(d, 1);
  Serial.print("   Level %: ");  Serial.print(level, 0);
  Serial.print("   Pump: ");     Serial.println(pumpOn ? "ON" : "OFF");
  delay(200);
}
```

Each loop uses the median of five readings, which ignores a single bad echo. A small dedicated job like this, with no operating system, is what a [microcontroller rather than a microprocessor](/electronics-engineering/microcontroller-vs-microprocessor/) is for.

## Testing and expected results

Record your own readings; every tank, sensor and pump is a little different.

| Test | How to do it | Expected behaviour |
| --- | --- | --- |
| Supply | Multimeter on Uno 5V pin and adapter | Close to 5 V and 12 V |
| Distance accuracy | Hold a board at 10, 15, 20 and 25 cm by ruler | Printed distance close to the ruler value |
| Level calculation | Fill in steps, compare with measured depth | Level rises steadily, stays 0 to 100 % |
| Start and stop | Drain the tank slowly, then let the pump fill it | Pump starts at 25 %, stops at 90 %, and does not chatter in between |
| Pump current | Put the multimeter in series with the pump on the 10 A range | Running current below the fuse and adapter ratings |
| Sensor fault | Pull out the Echo wire while running | Pump stops, red LED on, FAULT message printed |
| Dry-run timer | Lift the pump out of the sump while it is running | Pump stops after MAX_RUN_MS with a FAULT message |

Before the dry-run test, time one normal fill from 25 % to 90 % and set MAX_RUN_MS to about 1.5 times that. Note the room temperature with your results.

## Safety notes

- Build and test on 12 V DC only. Never connect a mains pump to the breadboard or a relay module.
- A house pump needs a contactor and motor starter with overload protection, wired by a qualified electrician. The relay's 10 A rating is for resistive loads, and a motor draws much more current at start. See how a [centrifugal pump works](/mechanical-engineering/centrifugal-pump-working-principle/).
- Keep the electronics above the water line, in a box.
- Fit the fuse close to the adapter. Keep the dry-run timer enabled.
- Unplug the adapter before changing any wiring.

## Viva questions and answers

**1. Why is the echo time divided by two?**
The Echo pulse covers the trip down and back, so the distance is half the path.

**2. Why can't the Arduino pin drive the relay coil directly?**
The coil needs about 70 mA and a pin is rated for 20 mA. A transistor on the module switches the coil.

**3. What is the purpose of the flyback diode across the relay coil?**
At turn-off the coil inductance keeps the current flowing and makes a voltage spike. The diode gives that current a path and protects the transistor.

**4. What is hysteresis in this controller and why is it needed?**
Separate start and stop levels, here 25 % and 90 %, so ripples cannot switch the pump rapidly.

**5. What is the minimum range of the HC-SR04, and how does it affect installation?**
2 cm, so the full level must stay well below the sensor. FULL_CM is 8 cm here.

**6. Why does the code use a median filter instead of an average?**
An average is pulled by one false echo; the median of five ignores it.

**7. What happens if the sensor cable breaks?**
pulseIn() times out and returns 0. The code stops the pump, lights the red LED and waits for a reset.

**8. How does air temperature affect the reading?**
Sound speed rises about 0.6 m/s per °C. The code assumes 343 m/s (20 °C), so readings drift slightly at other temperatures.
