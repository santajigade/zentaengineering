---
title: "Arduino Weighing Scale with Load Cell and HX711"
description: "Build an Arduino weighing scale with a 4-wire load cell and an HX711 24-bit ADC: wiring, calibration, a worked scale factor, code and viva questions."
pubDate: 2026-12-27
reviewedDate: 2026-12-27
discipline: electronics-engineering
subcategory: embedded-systems
level: diploma
focusKeyword: "Arduino weighing scale"
image: { src: /images/featured/arduino-weighing-scale-hx711.webp, alt: "Arduino Weighing Scale with Load Cell and HX711: featured diagram" }
tags: [arduino, weighing-scale, hx711, load-cell, strain-gauge, embedded-systems, student-project]
components:
  - name: "Arduino Uno"
    spec: "5 V logic board with USB, used for power, the HX711 clock and data lines, and the Serial Monitor"
    qty: 1
  - name: "HX711 load cell amplifier breakout"
    spec: "24-bit ADC, channel A gain 128 or 64, channel B gain 32, supply 2.6 to 5.5 V, 10 or 80 samples per second"
    qty: 1
  - name: "Bar type load cell"
    spec: "4-wire strain gauge bridge, 5 kg rated capacity (any capacity works; the calibration mass changes with it)"
    qty: 1
  - name: "Base plate and top plate"
    spec: "Stiff plywood or acrylic, with spacers so the free end of the cell can bend without touching the base"
    qty: 2
  - name: "Mounting screws and spacers"
    spec: "To suit the threaded holes in the load cell, one pair at the fixed end and one pair at the loaded end"
    qty: 4
  - name: "Calibration mass"
    spec: "A known mass of about 80 to 90 % of the cell's capacity, for example 4,000 g for a 5 kg cell"
    qty: 1
  - name: "Jumper wires"
    spec: "Male to female, for VIN, GND, DATA and SCK"
    qty: 4
  - name: "USB cable"
    spec: "To suit the Arduino board, for programming, power and the Serial Monitor"
    qty: 1
references:
  - text: "AVIA Semiconductor, HX711 24-Bit Analog-to-Digital Converter (ADC) for Weigh Scales, datasheet"
    url: "https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/73/HX711.pdf"
  - text: "Adafruit Learning System, Adafruit HX711 24-bit ADC"
    url: "https://learn.adafruit.com/adafruit-hx711-24-bit-adc"
  - text: "R. Tillaart, HX711 Arduino library, README (API, tare and calibration)"
    url: "https://github.com/RobTillaart/HX711"
---

An Arduino weighing scale turns a tiny change in resistance into a reading in grams. Put a mass on a load cell and its metal bar bends a little. The strain gauges bonded to it change resistance, and the bridge they form gives out a few millivolts. An Arduino cannot read a signal that small, so an HX711 amplifies and digitises it with a 24-bit converter.

In this project you wire a 4-wire load cell to an HX711 breakout and an Arduino Uno, calibrate it with one known mass, and read the weight on the Serial Monitor. Your whole calibration ends up as two numbers, a zero offset and a scale factor, and below we work one example out by hand.

## Aim

To build a bench scale from a bar load cell, an HX711 and an Arduino Uno, zero it with tare, find its scale factor from a known mass, and check that it reads an unknown mass correctly and repeatably.

## How the parts are wired

The load cell's four wires go to the HX711 terminal block. The HX711 then needs only four wires to the Arduino: power, ground, a data line and a clock line. The colours below follow the Adafruit guide. Makers do not all use the same colours, so check the datasheet of your own cell before you connect it.

<figure class="anim">
<svg width="760" height="420" viewBox="0 0 760 420" fill="none" role="img" aria-label="Wiring diagram of an Arduino weighing scale. A bar load cell is fixed to a base at its right end, and a pan on its left end takes the load. Its four wires go to the HX711 board: red to E+, black to E-, green to A+ and white to A-. The HX711 VIN, GND, DATA and SCK pins connect to the Arduino Uno 5V, GND, D2 and D3 pins. Data flows from the HX711 to D2 and clock pulses go from D3 to the HX711." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="20" y="300" width="260" height="14" rx="2" fill="#c9d2dc" stroke="#0b2545" stroke-width="2" />
<rect x="200" y="200" width="60" height="100" fill="#dfe6ee" stroke="#0b2545" stroke-width="2" />
<rect x="40" y="160" width="220" height="40" rx="3" fill="#e6f6f4" stroke="#0b2545" stroke-width="2" />
<rect x="120" y="152" width="22" height="8" fill="#13a89e" />
<rect x="168" y="152" width="22" height="8" fill="#13a89e" />
<rect x="45" y="128" width="50" height="32" fill="#dfe6ee" stroke="#0b2545" stroke-width="2" />
<rect x="20" y="116" width="100" height="12" rx="2" fill="#c9d2dc" stroke="#0b2545" stroke-width="2" />
<path class="anim-pulse" d="M70 62V106" stroke="#b42318" stroke-width="4" />
<path d="M60 98L70 112L80 98Z" fill="#b42318" />
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="70" y="52" font-weight="700" fill="#b42318">Load</text>
<text x="155" y="92" font-weight="700">Bar load cell</text>
<text x="155" y="108">4-wire strain gauge bridge</text>
<text x="115" y="230">Strain gauges</text>
<text x="115" y="246">on the bending zone</text>
<text x="230" y="250">Fixed</text>
<text x="230" y="266">end</text>
<text x="150" y="335">Base plate</text>
<text x="545" y="174">VIN to 5V</text>
<text x="545" y="204">GND</text>
<text x="545" y="234">DATA to D2</text>
<text x="545" y="264">SCK from D3</text>
</g>
<rect x="340" y="110" width="150" height="190" rx="6" fill="#fff7e0" stroke="#0b2545" stroke-width="2" />
<rect x="600" y="110" width="140" height="190" rx="6" fill="#eef1f6" stroke="#0b2545" stroke-width="2" />
<g font-size="12" fill="#0b2545" text-anchor="middle">
<text x="415" y="134" font-weight="700" font-size="14">HX711</text>
<text x="415" y="152">24-bit ADC</text>
<text x="670" y="134" font-weight="700" font-size="14">Arduino Uno</text>
<text x="670" y="152">5 V logic</text>
</g>
<g font-size="12" fill="#0b2545" font-weight="700" text-anchor="start">
<text x="350" y="184">E+</text><text x="350" y="214">E-</text><text x="350" y="244">A+</text><text x="350" y="274">A-</text>
<text x="610" y="184">5V</text><text x="610" y="214">GND</text><text x="610" y="244">D2</text><text x="610" y="274">D3</text>
</g>
<g font-size="12" fill="#0b2545" font-weight="700" text-anchor="end">
<text x="480" y="184">VIN</text><text x="480" y="214">GND</text><text x="480" y="244">DATA</text><text x="480" y="274">SCK</text>
</g>
<g stroke-width="3" fill="none">
<path d="M260 168H330V180H340" stroke="#b42318" />
<path d="M260 178H320V210H340" stroke="#0b2545" />
<path d="M260 188H310V240H340" stroke="#1e9e4a" />
<path d="M260 198H300V270H340" stroke="#6b7280" stroke-width="5" />
<path d="M260 198H300V270H340" stroke="#ffffff" stroke-width="2" />
<path d="M490 180H600" stroke="#b42318" />
<path d="M490 210H600" stroke="#0b2545" />
<path d="M490 240H600" stroke="#2f80ed" />
<path d="M490 270H600" stroke="#d99a00" />
</g>
<g stroke="#ffffff" stroke-width="2" fill="none">
<path class="anim-flow" d="M490 240H600" />
<path class="anim-flow" d="M600 270H490" />
</g>
<g stroke-width="3"><path d="M20 372H44" stroke="#b42318" /><path d="M140 372H164" stroke="#0b2545" /><path d="M262 372H286" stroke="#1e9e4a" /><path d="M384 372H408" stroke="#6b7280" stroke-width="5" /><path d="M384 372H408" stroke="#ffffff" stroke-width="2" /><path d="M504 372H528" stroke="#2f80ed" /><path d="M624 372H648" stroke="#d99a00" /></g>
<g font-size="12" fill="#0b2545" text-anchor="start">
<text x="50" y="376">Red: E+</text><text x="170" y="376">Black: E-</text><text x="292" y="376">Green: A+</text><text x="414" y="376">White: A-</text><text x="534" y="376">Data</text><text x="654" y="376">Clock</text>
<text x="20" y="404">Load cell wire colours follow the Adafruit guide. Other makers use other colours, so check your cell.</text>
</g>
</svg>
<figcaption>Wiring of the Arduino weighing scale: the load cell bridge feeds the HX711, which sends 24-bit readings to the Uno on D2 while the Uno clocks it on D3.</figcaption>
</figure>

| From | To | Note |
| --- | --- | --- |
| Load cell red | HX711 E+ | Bridge excitation, from the HX711 analog supply |
| Load cell black | HX711 E- | Bridge return |
| Load cell green | HX711 A+ | Bridge signal, positive |
| Load cell white | HX711 A- | Bridge signal, negative |
| HX711 VIN | Uno 5V | Match VIN to the board's logic level |
| HX711 GND | Uno GND | Common ground |
| HX711 DATA (DOUT) | Uno D2 | Serial data out of the HX711 |
| HX711 SCK (PD_SCK) | Uno D3 | Clock and power down input |

On the Adafruit board, E+ comes from the HX711's regulated analog supply, not straight from VIN. For a 3.3 V board, Adafruit wires the board's 3V pin to VIN instead of 5V.

## What the HX711 does with a few millivolts

### The bridge signal

The four strain gauges form a bridge. With no load the two signal wires sit at almost the same voltage. Load bends the bar, and the small difference between A+ and A- grows in step with the load. Strain and how it relates to stress are covered in our [stress and strain](/mechanical-engineering/stress-and-strain/) article.

### Two channels, three gains

The HX711 has two differential inputs. Channel A has a gain of 128 or 64, and channel B has a fixed gain of 32. The datasheet gives the full-scale input as ±0.5(AVDD/GAIN) V. At AVDD = 5 V that works out as:

| Channel and gain | Full-scale differential input at AVDD = 5 V |
| --- | --- |
| A, gain 128 | ±20 mV |
| A, gain 64 | ±40 mV |
| B, gain 32 | ±80 mV |

A load cell goes on channel A at gain 128, the most sensitive setting.

### 24 bits in two's complement

Each reading is a 24-bit number in two's complement. It runs from 800000 hex for the most negative input to 7FFFFF hex for the most positive. If the input goes out of range, the output sticks at one of those limits.

7FFFFF hex is 8,388,607. At gain 128, the ±20 mV range is spread over 2 to the power 23 steps on each side of zero, so one count is 20 mV / 8,388,608, about 2.38 nV. In practice, the library README says only about 16 to 20 of the 24 bits are significant. That is why the code averages several readings.

<details class="zmore"><summary>Why does the number of clock pulses matter?</summary><div class="zmore-b">

DOUT stays high while a conversion is running. When it goes low, a reading is ready. The Arduino then sends 25 to 27 clock pulses on PD_SCK, and the data comes out most significant bit first.

The count also sets up the next conversion:

| Pulses | Next conversion |
| --- | --- |
| 25 | Channel A, gain 128 |
| 26 | Channel B, gain 32 |
| 27 | Channel A, gain 64 |

The datasheet says never to send fewer than 25 or more than 27 pulses in one conversion period. The library handles this for you when you call set_gain().

</div></details>

<details class="zmore"><summary>Why does holding SCK high switch the chip off?</summary><div class="zmore-b">

PD_SCK is both the clock and the power down input. If it goes high and stays high for more than 60 µs, the HX711 powers down, and so does the bridge supply from its regulator. Bring the pin low again and the chip comes back with its previous settings. The library's power_down() and power_up() use this, and the README suggests a pull-up on the clock pin if you want the HX711 to stay asleep while the Arduino sleeps.

</div></details>

### 10 or 80 readings a second

The RATE pin sets the output rate with the internal oscillator: tied low it gives 10 samples per second, tied to DVDD it gives 80. Most breakouts tie RATE to ground, so you get 10. The Adafruit board has a slide switch for it.

The slow rate has the lower noise, 50 nV rms at gain 128 against 90 nV rms at 80 samples per second. It also gives simultaneous rejection of 50 Hz and 60 Hz supply noise. After power up or a change of gain, the first readings take 400 ms to settle at 10 samples per second and 50 ms at 80.

At 10 samples per second, get_units(10) averages ten readings and takes about 1 s. For the link between sample rate and signals in general, see the [sampling theorem](/electronics-engineering/sampling-theorem/).

## Building the scale

<div class="zsteps">

1. **Mount the cell.** Screw the fixed end of the bar to the base plate on a spacer, and the top plate to the other end on its own spacer. The middle of the bar must be free to bend, touching neither plate.

2. **Wire the cell.** Connect red, black, green and white to E+, E-, A+ and A-, or follow your cell's own datasheet if its colours differ.

3. **Wire the Arduino.** Connect VIN to 5V, GND to GND, DATA to D2 and SCK to D3, as in the table.

4. **Install the library.** In the Arduino IDE Library Manager, install the HX711 library by Rob Tillaart.

5. **Upload the calibration sketch.** Use the sketch below, open the Serial Monitor at 115200 baud and follow the prompts.

6. **Save the two numbers.** Write down the offset and scale factor it prints, put them in the constants at the top of the sketch, and upload it again.

</div>

## Arduino code

The sketch calibrates once, then prints the weight every second. The begin() call takes the data pin first and then the clock pin.

```cpp
// Arduino weighing scale: load cell + HX711 (RobTillaart HX711 library)
#include "HX711.h"

HX711 scale;

const uint8_t DATA_PIN  = 2;   // HX711 DOUT
const uint8_t CLOCK_PIN = 3;   // HX711 PD_SCK

// Set CALIBRATE to true for the first run, then paste the printed values below.
const bool  CALIBRATE   = true;
const float CAL_MASS_G  = 4000.0;    // known calibration mass in grams
long  savedOffset = 0;
float savedScale  = 1.0;

void setup() {
  Serial.begin(115200);
  scale.begin(DATA_PIN, CLOCK_PIN);
  scale.set_gain(128);               // channel A, gain 128, set explicitly after reset

  if (CALIBRATE) {
    Serial.println("Clear the scale, then send any character.");
    while (!Serial.available()) {}
    Serial.read();
    scale.tare(20);                  // zero offset from 20 readings
    Serial.print("Offset: ");
    Serial.println(scale.get_offset());

    Serial.println("Place the calibration mass, then send any character.");
    while (Serial.available()) Serial.read();
    while (!Serial.available()) {}
    scale.calibrate_scale(CAL_MASS_G, 20);
    Serial.print("Scale: ");
    Serial.println(scale.get_scale(), 4);
  } else {
    scale.set_offset(savedOffset);
    scale.set_scale(savedScale);
  }
}

void loop() {
  if (scale.is_ready()) {
    float grams = scale.get_units(10);   // average of 10 readings
    Serial.print("Weight: ");
    Serial.print(grams, 1);
    Serial.println(" g");
  }
  delay(1000);
}
```

You could also store the offset and scale in EEPROM, as the README suggests, so you do not have to edit the code after calibrating.

## Calibration and the scale factor

The library turns a raw reading into grams with two numbers. tare() measures the offset, the raw count with nothing on the scale. calibrate_scale() divides the change in count caused by a known mass by that mass, which gives the scale factor in counts per gram. After that, get_units() returns (raw count minus offset) divided by the scale factor.

The README gives two rules for the calibration mass. Use about 80 to 90 % of the cell's capacity. And make sure the top plate plus the mass never goes over the rating. For a 5 kg cell, 4,000 g sits inside that band. Tare and calibrate at the temperature you will weigh at, because load cells drift with temperature.

### Working the numbers for one calibration

The raw counts here are example readings, used to show the calculation.

- **Given:** offset with the empty top plate = 8,250 counts; reading with the 4,000 g mass = 1,690,330 counts; reading with an unknown object = 134,375 counts.
- **Find:** the scale factor and the mass of the object.
- **Assumptions:** channel A, gain 128; each count is an average of 20 readings; the temperature does not change between calibrating and weighing.
- **Scale factor:** (1,690,330 minus 8,250) / 4,000 = 1,682,080 / 4,000 = 420.52 counts per gram.
- **Unknown mass:** (134,375 minus 8,250) / 420.52 = 126,125 / 420.52 = 299.9 g.
- **Range check:** 1,690,330 counts is about 4.03 mV at the input, well inside the ±20 mV full scale, so the reading did not saturate.
- **Answer:** the scale factor is 420.52 counts per gram, and the object weighs about 300 g.
- **Limitations:** the factor only holds for this cell, this gain and this supply. Change any of them and you must calibrate again.

The README lists 420.52 as an example scale value for a 5 kg cell, so a factor of that size is normal. Yours will differ with your own cell.

### Your readings

| Test | Known mass (g) | Displayed (g) | Error (g) |
| --- | --- | --- | --- |
| Empty | 0 | | |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| Repeat of test 2 | | | |

## Testing it

<div class="zsteps">

1. **Zero check.** With the plate empty the reading should sit near 0 g. Note how much the last digit wanders.

2. **Known masses.** Put on two or three masses you know, spread over the range, and fill in the table.

3. **Repeatability.** Lift a mass off and put it back five times in the same place. The readings should agree closely.

4. **Corner test.** Put the same mass near each edge of the top plate. Big differences point to a loose mount or a plate that touches the bar.

5. **Warm up drift.** Leave the scale on for 15 minutes with nothing on it and see whether the zero creeps. If it does, tare again just before weighing.

</div>

Before you run it:

- [ ] Middle of the bar touches neither plate
- [ ] Load cell mounted and wired as your cell's datasheet shows
- [ ] A+ and A- not swapped (a swapped pair gives negative weights)
- [ ] DATA on D2 and SCK on D3, matching begin()
- [ ] Total load on the cell stays under its rating

## Safety notes

- Never load the cell beyond its rated capacity. The top plate counts towards that load.
- Work on the wiring with the USB cable unplugged.
- The whole project runs from USB at 5 V. Do not power it from mains through a home-made supply.
- Keep the calibration mass where it cannot fall off the bench onto feet or the board.

## Viva questions

<details class="zmore"><summary>Show the questions and answers</summary><div class="zmore-b">

**1. Why can the Arduino's own ADC not read the load cell directly?**
The bridge signal is only a few millivolts. The HX711 gives a gain of 128 and 24-bit conversion, so one count at gain 128 is only about 2.4 nV.

**2. What is the full-scale input of channel A at gain 128?**
±0.5(AVDD/GAIN) V, which is ±20 mV at AVDD = 5 V.

**3. How does the Arduino choose the channel and gain?**
By the number of clock pulses per reading: 25 for channel A at gain 128, 26 for channel B at gain 32, 27 for channel A at gain 64. The choice applies to the next conversion.

**4. What does tare do?**
It averages readings with the empty scale and stores the result as the offset. Every later reading has this offset taken off before it is converted to grams.

**5. Why use a calibration mass of 80 to 90 % of capacity?**
A large mass makes the scale factor less sensitive to noise in the raw counts. It must still stay inside the cell's rating with the plate included.

**6. What happens if you hold SCK high for more than 60 µs?**
The HX711 powers down, along with the bridge supply from its regulator. Pulling SCK low brings it back with its previous settings.

**7. Why is 10 samples per second usually chosen?**
It has lower noise than 80 samples per second and rejects 50 Hz and 60 Hz supply noise.

**8. What is the HX711's interface?**
A two-wire serial link, DOUT and PD_SCK. Adafruit calls it pseudo-SPI, and any two digital pins can drive it. For the proper bus types, compare [UART, SPI and I2C](/electronics-engineering/uart-vs-spi-vs-i2c/).

</div></details>

## Where to take it next

The Serial Monitor is the simplest display. Once the readings are steady, you can add a display and a tare button, or log readings over time. If your project needs to choose between boards, our [microcontroller vs microprocessor](/electronics-engineering/microcontroller-vs-microprocessor/) article explains why a microcontroller suits a job like this.

The HX711 also has channel B at gain 32. The library's set_gain(32) switches to it, so one chip can read a second sensor with a larger signal.
