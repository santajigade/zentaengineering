---
title: "Arduino Temperature Controlled Fan with LM35 and PWM"
description: "Build an Arduino temperature controlled fan with an LM35 sensor and a logic level MOSFET: block diagram, wiring, code, testing, safety and viva questions."
pubDate: 2026-12-07
reviewedDate: 2026-12-07
discipline: electronics-engineering
subcategory: embedded-systems
level: diploma
focusKeyword: "Arduino temperature controlled fan"
tags: [arduino, temperature-controlled-fan, lm35, pwm, mosfet, embedded-systems, student-project]
components:
  - name: "Arduino Uno R3"
    spec: "ATmega328P, 16 MHz, 5 V logic, 10-bit ADC, PWM on pins 3, 5, 6, 9, 10 and 11, 7 to 12 V recommended input"
    qty: 1
  - name: "LM35DZ temperature sensor"
    spec: "TO-92, +10 mV/°C linear output, 0 to 100 °C rated range (D grade), 4 to 30 V supply, less than 60 µA supply current"
    qty: 1
  - name: "IRLZ44N MOSFET"
    spec: "Logic level N-channel, TO-220, 55 V, 47 A, RDS(on) 0.025 Ω max at VGS = 5 V"
    qty: 1
  - name: "1N5819 Schottky diode"
    spec: "1 A, 40 V, flyback diode across the fan"
    qty: 1
  - name: "DC brushless fan"
    spec: "12 V DC, 2-wire, 80 mm, rated current well below the adapter rating"
    qty: 1
  - name: "DC power adapter"
    spec: "12 V DC, 1 A or more, 2.1 mm barrel plug, centre positive"
    qty: 1
  - name: "Resistor"
    spec: "220 Ω, 0.25 W (gate series resistor and LED resistor)"
    qty: 2
  - name: "Resistor"
    spec: "10 kΩ, 0.25 W, gate pull-down"
    qty: 1
  - name: "Ceramic capacitor"
    spec: "0.1 µF, across the LM35 supply pins"
    qty: 1
  - name: "LED, 5 mm"
    spec: "Red, over-temperature alarm"
    qty: 1
  - name: "Breadboard and jumper wires"
    spec: "Half-size breadboard, male to male jumpers, 3 core cable if the sensor sits away from the board"
    qty: 1
  - name: "USB cable"
    spec: "USB A to B, for programming and the Serial Monitor"
    qty: 1
faq:
  - q: "Can I use a 3-wire or 4-wire PC fan?"
    a: "Yes. A 4-wire fan has its own PWM input, so you can feed pin 9 to that wire and power the fan directly from 12 V, with no MOSFET. A 3-wire fan works with this circuit, but switching its ground scrambles the speed (tach) signal, so ignore that wire."
  - q: "Why does the fan not start at low duty cycle?"
    a: "A small brushless fan needs a minimum voltage to start its electronics and overcome friction. That is why the code gives a short full-speed kick at start and never runs below 40 % duty. Find your own fan's lowest reliable duty by testing and change MIN_DUTY."
  - q: "Can this switch a mains fan or cooler?"
    a: "No. The MOSFET circuit is for a 12 V DC fan only. Switching a mains fan needs isolated hardware such as a rated relay or triac module in a closed enclosure, built and checked by a qualified person."
references:
  - text: "Texas Instruments, LM35 Precision Centigrade Temperature Sensors datasheet (SNIS159)"
    url: "https://www.ti.com/product/LM35"
  - text: "Infineon Technologies, IRLZ44N HEXFET Power MOSFET datasheet"
    url: "https://www.infineon.com/cms/en/product/power/mosfet/"
  - text: "Microchip Technology, ATmega328P datasheet (ADC and internal 1.1 V reference)"
    url: "https://www.microchip.com/en-us/product/ATmega328P"
  - text: "Arduino, UNO R3 documentation, and the analogReference() and analogWrite() language reference"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
  - text: "onsemi, 1N5817 to 1N5819 Axial Lead Rectifiers (Schottky) datasheet"
    url: "https://www.onsemi.com/"
  - text: "M. Margolis, B. Jepson and N. R. Weldin, Arduino Cookbook, 3rd ed., O'Reilly Media, 2020"
---

An Arduino temperature controlled fan speeds up as a space gets warmer and stops when it cools down. You may have heard the same thing in a laptop or a desktop PC: the fan hums quietly at idle and gets louder under load.

In this project an LM35 sensor gives the Arduino a voltage that tracks temperature. The Arduino sets fan speed with PWM through a logic level MOSFET, and lights a red LED above 50 °C. Everything runs on 12 V DC, so it is safe on a bench.

<div class="key key-sa"><b class="key-t">Short answer</b>
<p>An Arduino temperature controlled fan reads an LM35 sensor (10 mV per °C) on an analog pin and drives a 12 V fan through a MOSFET with PWM. Below 30 °C the fan is off. From 30 to 45 °C the duty rises from 40 % to 100 %. Above 50 °C an alarm LED lights.</p>
</div>

## Aim of the project

Build and test a controller that measures air temperature with an LM35, runs a 12 V DC fan at a speed that rises with temperature, and lights an alarm LED when the temperature passes a set limit.

## Block diagram of the Arduino temperature controlled fan

The 12 V adapter feeds the Arduino barrel jack and the fan. The LM35 output goes to analog pin A0. Pin D9 sends PWM to the MOSFET gate. The MOSFET sits between the fan's negative wire and ground, so it switches the fan on the low side.

<figure class="anim">
<svg width="760" height="440" viewBox="0 0 760 440" fill="none" role="img" aria-label="Block diagram of an Arduino temperature controlled fan. A 12 V DC adapter feeds the Arduino Uno barrel jack and the positive wire of a 12 V DC fan. An LM35 sensor sends 10 mV per degree Celsius to analog pin A0. Arduino pin D9 sends a PWM signal through a 220 ohm resistor to the gate of an IRLZ44N MOSFET, which connects the fan negative wire to 0 V. A 1N5819 Schottky diode across the fan carries the flyback current. Pin D6 drives a red alarm LED." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#0b2545" stroke-width="2">
<rect x="20" y="30" width="150" height="56" rx="6" fill="#ffe9e7" />
<rect x="20" y="190" width="150" height="62" rx="6" fill="#fff7e0" />
<rect x="250" y="160" width="180" height="92" rx="6" fill="#e6f6f4" />
<rect x="250" y="330" width="180" height="56" rx="6" fill="#ffe9e7" />
<rect x="620" y="300" width="130" height="62" rx="6" fill="#eef1f6" />
</g>
<g stroke="#b42318" stroke-width="2.5"><path d="M170 58H690V105M95 86V120H340V160M570 58V125M570 145V220H690" /></g>
<g stroke="#0b2545" stroke-width="2.5"><path d="M690 195V300M690 362V400M170 222H250M430 232H520V331H620M340 252V330" /></g>
<g stroke="#ffffff" stroke-width="2.5"><path class="anim-flow-slow" d="M170 58H690V105M95 86V120H340V160" /><path class="anim-flow" d="M690 195V300M690 362V400" /><path class="anim-flow" d="M170 222H250M430 232H520V331H620M340 252V330" /></g>
<path d="M560 145H580L570 125Z" fill="#0b2545" />
<path d="M559 125H581" stroke="#0b2545" stroke-width="3" />
<path d="M675 400H705M680 407H700M686 414H694" stroke="#0b2545" stroke-width="2.5" />
<circle cx="690" cy="150" r="45" fill="#eef1f6" stroke="#0b2545" stroke-width="2.5" />
<g class="anim-spin" fill="#13a89e">
<ellipse cx="690" cy="128" rx="9" ry="18" />
<ellipse cx="690" cy="172" rx="9" ry="18" />
<ellipse cx="668" cy="150" rx="18" ry="9" />
<ellipse cx="712" cy="150" rx="18" ry="9" />
</g>
<circle cx="690" cy="150" r="8" fill="#0b2545" />
<circle class="anim-pulse" cx="406" cy="358" r="8" fill="#b42318" />
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="95" y="55" font-weight="700">12 V DC adapter</text><text x="95" y="73">1 A or more</text>
<text x="95" y="215" font-weight="700">LM35 sensor</text><text x="95" y="234">10 mV per °C</text>
<text x="340" y="190" font-weight="700" font-size="13">Arduino Uno R3</text><text x="340" y="210">ATmega328P</text><text x="340" y="228">ADC reference 1.1 V</text>
<text x="330" y="354" font-weight="700">Alarm LED</text><text x="330" y="372">red, 220 Ω</text>
<text x="685" y="325" font-weight="700">IRLZ44N</text><text x="685" y="344">N-channel MOSFET</text>
<text x="210" y="112" fill="#b42318">12 V to barrel jack</text>
<text x="420" y="50" fill="#b42318">+12 V to fan</text>
</g>
<g font-size="12" fill="#0b2545" text-anchor="start">
<text x="182" y="212">A0</text>
<text x="440" y="224">D9 PWM</text>
<text x="528" y="300">220 Ω,</text><text x="528" y="316">10 kΩ to 0 V</text>
<text x="348" y="296">D6</text>
<text x="698" y="245">Fan</text><text x="698" y="261">negative</text>
<text x="712" y="390">0 V</text><text x="600" y="88" font-weight="700">12 V DC fan</text>
</g>
<g font-size="12" fill="#0b2545" text-anchor="end">
<text x="558" y="140" font-weight="700">1N5819</text>
</g>
<g stroke-width="3"><path d="M20 424H50" stroke="#b42318" /><path d="M150 424H180" stroke="#0b2545" /></g>
<g font-size="12" fill="#0b2545" text-anchor="start"><text x="56" y="428">12 V supply</text><text x="186" y="428">Signal and fan current return</text></g>
</svg>
<figcaption>Block diagram of the Arduino temperature controlled fan: 12 V supply (red), sensor and PWM signals and the fan return path through the MOSFET (navy).</figcaption>
</figure>

## Working principle

### Reading temperature with the LM35

The LM35 gives an output voltage proportional to temperature in Celsius, at +10 mV per °C. At 25 °C it outputs 250 mV, and at 45 °C 450 mV. It draws less than 60 µA, so it barely heats itself.

The Uno's ADC is 10-bit, so it gives counts from 0 to 1023. With the default 5 V reference one count is 4.88 mV, about 0.49 °C. The sketch switches to the internal 1.1 V reference, which gives 1.074 mV per count, about 0.11 °C, and a full scale of 110 °C.

`temperature (°C) = ADC count × 1100 / 1024 / 10`

The ATmega328P datasheet allows the internal reference to sit anywhere from 1.0 to 1.2 V. Measure the AREF pin with a multimeter once the sketch is running and put your value in VREF_MV.

### Setting fan speed with PWM

analogWrite() on pin 9 switches the pin at about 490 Hz with a duty set from 0 to 255. The fan's own inertia smooths the pulses, so the average voltage it sees, and its speed, rises with duty. The same idea controls the speed of a [DC motor](/electrical-engineering/dc-motor-working-principle/).

### Why a logic level MOSFET

A pin gives 5 V and only a few milliamps, so it cannot run a fan. The IRLZ44N is fully on at a gate voltage of 5 V, with an RDS(on) of 0.025 Ω at most. Here the MOSFET works as a fast switch, just like a [transistor used as a switch](/electronics-engineering/transistor-working-principle/).

The 220 Ω gate resistor limits the current spike when the gate charges. The 10 kΩ pull-down holds the gate at 0 V while the Arduino boots, so the fan cannot start on its own.

### The flyback diode

The fan's motor windings are inductive. Each time the MOSFET turns off, the current tries to keep flowing and the voltage on the drain jumps. The 1N5819 [diode](/electronics-engineering/what-is-a-diode/) gives that current a path back to +12 V. A Schottky part switches fast enough for PWM.

### The control rule

- Below 30 °C: fan off.
- 30 to 45 °C: duty rises in a straight line from 40 % to 100 %.
- 45 °C and above: full speed.
- 50 °C and above: red alarm LED on. It turns off again below 48 °C, so it does not flicker at the limit.

This is proportional action with a dead band, a simple cousin of the [PID controller](/automation-robotics/pid-controller/). The fan turns off again only below 29 °C, which stops it cycling on and off around 30 °C.

## Circuit connections

| From | To | Note |
| --- | --- | --- |
| LM35 +VS, GND | Uno 5V, GND | 0.1 µF across these pins, at the sensor |
| LM35 VOUT | Uno A0 | 10 mV per °C |
| Uno D9 | 220 Ω, then MOSFET gate | PWM signal |
| MOSFET gate | 10 kΩ to GND | Keeps the fan off at power up |
| MOSFET source | GND | Common ground with the Arduino |
| MOSFET drain | Fan negative (black) | Low-side switch |
| Adapter +12 V | Fan positive (red) | Fan supply |
| 1N5819 cathode (band) | Fan positive | Diode across the fan |
| 1N5819 anode | Fan negative | |
| Uno D6 | Red LED with 220 Ω to GND | Alarm |
| Adapter 12 V | Uno barrel jack | Arduino supply |

With a red LED dropping about 2 V, [Ohm's law](/electrical-engineering/ohms-law-kirchhoffs-laws/) gives (5 - 2) / 220 = 13.6 mA, inside the pin rating.

Look at the IRLZ44N from the front, legs down: the pins are gate, drain, source from left to right. The LM35 TO-92 seen from the flat face, legs down, is +VS, VOUT, GND.

## Step-by-step build

1. Fit the LM35, the 0.1 µF capacitor, the MOSFET, the resistors and the LED on the breadboard as in the table.
2. Join the Arduino GND, the MOSFET source and the adapter 0 V. Without that common ground the gate signal has no reference.
3. Fit the diode across the fan wires, band to the red wire.
4. Leave the adapter unplugged and upload the sketch below over USB.
5. Open the Serial Monitor at 9600 baud and check that the printed temperature is close to the room temperature.
6. Measure AREF to GND with a multimeter and set VREF_MV in the code. Upload again.
7. Plug in the 12 V adapter and run the tests below.

## Arduino code

No libraries are needed. Change the thresholds and MIN_DUTY to suit your fan.

```cpp
// Arduino temperature controlled fan: LM35 + IRLZ44N + 12 V fan
const byte SENSOR_PIN = A0;
const byte FAN_PIN    = 9;     // PWM, about 490 Hz on the Uno
const byte ALARM_LED  = 6;

const float VREF_MV   = 1100.0;  // measure AREF and enter your value
const float T_ON      = 30.0;    // fan starts at this temperature
const float T_OFF     = 29.0;    // fan stops below this
const float T_FULL    = 45.0;    // full speed at and above this
const float T_ALARM   = 50.0;    // alarm LED on
const float T_ALARM_CLR = 48.0;  // alarm LED off
const int   MIN_DUTY  = 102;     // 40 % of 255

bool fanOn = false;
bool alarmOn = false;

float readTempC() {
  long sum = 0;
  for (byte i = 0; i < 16; i++) {  // average 16 readings
    sum += analogRead(SENSOR_PIN);
    delay(5);
  }
  float counts = sum / 16.0;
  return counts * VREF_MV / 1024.0 / 10.0;  // 10 mV per degree C
}

void setup() {
  digitalWrite(FAN_PIN, LOW);
  pinMode(FAN_PIN, OUTPUT);
  pinMode(ALARM_LED, OUTPUT);
  analogReference(INTERNAL);       // 1.1 V on the ATmega328P
  for (byte i = 0; i < 10; i++) {  // first readings after a reference change can be wrong
    analogRead(SENSOR_PIN);
    delay(10);
  }
  Serial.begin(9600);
}

void loop() {
  float t = readTempC();
  int duty = 0;

  if (!fanOn && t >= T_ON) {
    fanOn = true;
    analogWrite(FAN_PIN, 255);     // kick start at full speed
    delay(500);
  } else if (fanOn && t < T_OFF) {
    fanOn = false;
  }

  if (fanOn) {
    if (t >= T_FULL) duty = 255;
    else duty = MIN_DUTY + (int)((t - T_ON) * (255 - MIN_DUTY) / (T_FULL - T_ON));
    duty = constrain(duty, MIN_DUTY, 255);
  }
  analogWrite(FAN_PIN, duty);

  if (!alarmOn && t >= T_ALARM) alarmOn = true;
  else if (alarmOn && t < T_ALARM_CLR) alarmOn = false;
  digitalWrite(ALARM_LED, alarmOn ? HIGH : LOW);

  Serial.print("Temp C: "); Serial.print(t, 1);
  Serial.print("   Duty: "); Serial.print(duty * 100 / 255);
  Serial.print(" %   Alarm: "); Serial.println(alarmOn ? "ON" : "OFF");
  delay(500);
}
```

Averaging 16 readings smooths out ADC noise. Between 29 and 30 °C the fan stays in whatever state it was already in.

## Worked calculation

Use these numbers to check that your Serial Monitor output makes sense.

| Temperature | LM35 output | ADC count (1.1 V ref) | Duty |
| --- | --- | --- | --- |
| 25 °C | 250 mV | 232 | 0 (off) |
| 30 °C | 300 mV | 279 | 102, 40 % |
| 37.5 °C | 375 mV | 349 | about 178, 70 % |
| 45 °C | 450 mV | 418 | 255, 100 % |

For the counts, divide the voltage by 1100 / 1024 = 1.074 mV and drop the fraction. At 37.5 °C the duty is 102 + 7.5 × 153 / 15 = 178.5, and the code keeps 178.

MOSFET heating: if the fan label reads 0.2 A, the loss when fully on is 0.2² × 0.025 = 1 mW. The IRLZ44N needs no heat sink for a fan this size.

## Testing and expected results

Write down your own readings. Every fan and sensor is a little different.

| Test | How to do it | Expected behaviour |
| --- | --- | --- |
| Supply | Multimeter on 5V, AREF and the adapter | Close to 5 V, near 1.1 V and close to 12 V |
| Sensor voltage | Multimeter from LM35 VOUT to GND | Room temperature × 10 mV, matching the printed value |
| Fan start | Hold the LM35 between your fingers | Reading rises past 30 °C, fan kicks and settles at low speed |
| Speed rise | Warm the sensor gently with a hair dryer held at a distance | Duty and fan speed rise with temperature, reaching 100 % at 45 °C |
| Alarm | Keep warming past 50 °C | Red LED on, then off below 48 °C as it cools |
| Fan stop | Let the sensor cool | Fan stops below 29 °C and stays off |
| Lowest duty | Lower MIN_DUTY step by step | Note the smallest duty at which your fan still starts every time |

Hold the hair dryer well back and keep the airflow moving: the TO-92 plastic and the breadboard can be damaged by direct heat. Note the room temperature with your results.

## Safety notes

- Build and test on 12 V DC only. Never connect a mains fan to this circuit.
- Check the adapter polarity before plugging in. Reversed 12 V through the diode across the fan is close to a short circuit.
- Keep fingers out of the fan blades and test with the fan in a guard or frame.
- Never leave out the flyback diode. Without it the drain spikes can damage the MOSFET.
- Unplug the adapter before changing any wiring.

## Viva questions and answers

**1. What is the output of an LM35 at 37 °C?**
370 mV, because its scale factor is +10 mV per °C.

**2. Why does the code use the internal 1.1 V reference?**
The LM35 never goes above about 1 V in this range. A 1.1 V reference makes each ADC count about 0.11 °C instead of about 0.49 °C with the 5 V reference.

**3. What is PWM and how does it change fan speed?**
The pin switches fully on and off, and the duty cycle sets the fraction of time it is on. The fan responds to the average voltage, so a higher duty gives a higher speed.

**4. Why use an IRLZ44N and not an IRFZ44N?**
The IRLZ44N is a logic level part, fully on at a 5 V gate drive. A standard MOSFET needs about 10 V on the gate to reach its rated RDS(on).

**5. What is the job of the 10 kΩ resistor from gate to ground?**
It holds the gate low while the Arduino pin is floating at power up or reset, so the fan stays off.

**6. Why is a flyback diode needed across the fan?**
The motor windings are inductive. At each turn-off the diode carries the stored current and clamps the voltage spike on the drain.

**7. Why are there two thresholds, 29 and 30 °C, for the fan?**
That is hysteresis. With one threshold, noise near 30 °C would switch the fan on and off rapidly.

**8. Why does the sketch average 16 ADC readings?**
It reduces random noise in single readings, so the printed temperature and the fan speed are steadier.
