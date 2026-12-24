---
title: "Motor Current and Starter Selection Calculator (Free Excel)"
description: "Free motor current and starter selection calculator in Excel: full load current, DOL and star delta starting current, overload setting and trip class."
pubDate: 2026-12-24
reviewedDate: 2026-12-24
focusKeyword: "starter selection calculator"
discipline: electrical-engineering
subcategory: electrical-machines
type: free-tools
math: true
tags: [motor-current, star-delta-starter, dol-starter, contactor-selection, overload-relay, excel-calculator, free-tool]
file: { href: /downloads/motor-current-starter-selection-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 12 }
faq:
  - q: "Why does the overload relay in a star delta starter get set below the motor current?"
    a: "Because it sits in the winding circuit, not in the supply line. When the motor runs in delta, each winding carries the line current divided by √3, so the relay is set to In / √3, about 0.58 In. Mitsubishi's selection table states this setting as 1/√3 × full load current."
  - q: "Can I type the nameplate current instead of working it out?"
    a: "Yes, and for a real motor you should compare the two. The nameplate current is the measured value at rated voltage. If the sheet gives a very different figure, check the efficiency and power factor you typed."
  - q: "What starting multiple should I use if I have no data sheet?"
    a: "Schneider's Electrical Installation Guide says the DOL starting current is typically 6 to 7 times the full load current, and the sheet opens with 7. Use the locked rotor current from the motor data sheet as soon as you have it."
references:
  - text: "Schneider Electric, Electrical Installation Guide, Induction motors (rated current formula)"
    url: "https://www.electrical-installation.org/enwiki/Induction_motors"
  - text: "Schneider Electric, Electrical Installation Guide, Motor starter configurations (utilization categories, DOL starting current)"
    url: "https://www.electrical-installation.org/enwiki/Motor_starter_configurations"
  - text: "ABB, Solution Guide: Motor Starting Solutions, 1SFC100125C0346"
    url: "https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf"
  - text: "ABB, Motor Starting, Protection and Control (training slides, 2020)"
    url: "https://mylearning.abb.com/config/mylearning.abb.com/sites/default/files/fileupload/1693294090-Motor+Startingp2C+Protection+and+Control.pdf"
  - text: "Mitsubishi Electric, motor starter selection scale"
    url: "https://www.mitsubishielectric.co.jp/fa/products/lvd/lvsw/ex/select/scale_eng/index.html"
  - text: "Lovato Electric Academy, What is the utilization category of a contactor?"
    url: "https://academy.lovatoelectric.com/faq-items/what-is-the-utilization-category-of-a-contactor/?lang=en"
  - text: "celduc relais, IEC 60947 series: utilization categories"
    url: "https://www.celduc-relais.com/en-us/iec-60947-series-utilization-categories/"
---

This free motor current and starter selection calculator is an Excel workbook for the first question on any motor job: how many amps will it draw, and what does the starter need? You type the kW, the voltage, the efficiency and the power factor. The sheet gives the full load current, then puts direct on line (DOL) and star delta starting side by side: starting current, overload relay setting, the current each contactor carries and a check against the relay's trip class.

It's written for diploma and degree students doing starter design exercises, and for panel builders and maintenance engineers who want a quick second opinion on a starter schedule. No macros, no sign up. Click any black number to see its formula.

![Calculator sheet of the motor current and starter selection workbook: blue inputs for an 11 kW, 400 V motor, the 20.75 A rated current, DOL and star delta columns and four PASS checks](/images/resources/motor-current-starter-selection-calculator.webp)

## Why the starter is sized from two different currents

A motor starter has to live with two currents. The running current flows for hours and decides the contactor and the overload setting. The starting current flows for a few seconds and decides whether the overload trips during run-up, and how hard the start hits the supply.

Schneider's Electrical Installation Guide puts the DOL starting current at typically 6 to 7 times the full load current. A star delta starter cuts that by changing how the windings are connected at start. ABB's motor starting guide describes it: the starter reduces the voltage across each winding to 1/√3 of the line voltage, about 58%, using three contactors (star, delta and line), an overload device and a timer.

The workbook has four sheets:

| Sheet | What is on it |
| --- | --- |
| Start Here | purpose, colour key, steps, limits and the example values |
| Calculator | 9 inputs, the rated current, DOL and star delta side by side, the selected method and 4 checks |
| Reference data | utilization categories AC-1 to AC-4 and the trip class bands at 7.2 × Ie |
| References | every source behind a formula or a table |

The starting method and the trip class are drop down lists, and the other inputs carry data validation. Every sheet prints on one A4 page.

## Where one third comes from

The calculator uses one third for the star delta line current. That figure isn't quoted on the pages we used, so here is the working.

1. Running in delta, each winding sees the full line voltage U. If the winding current at start is I_w, the line current is √3 × I_w, because two winding currents meet at each line terminal.
2. Starting in star, each winding now sees U / √3, so its current drops to I_w / √3. In star the line current is the winding current, so the line current is I_w / √3.
3. The ratio is (I_w / √3) ÷ (√3 × I_w) = 1/3.

The same reasoning puts the overload relay setting at In / √3. In a star delta starter the relay sits in the winding circuit, and a winding in delta carries In / √3. Mitsubishi's selection table says it the same way: set the heater to 1/√3 × full load current. The line and delta contactors also sit in the winding circuit, so they carry In / √3 while the motor runs.

## An 11 kW pump motor on a star delta starter

The download opens with this example, so your copy shows the same numbers.

**Given:** an 11 kW motor on a 400 V supply, efficiency 0.90 and power factor 0.85 at full load. DOL starting current 7 times rated current. A star delta starter with an 18 A AC-3 contactor, a class 20 overload relay and an expected run-up time of 5 s.

**Find:** the rated current, the starting current for both methods, the overload setting and the contactor rating, then check the trip class.

**Assumptions:** the efficiency, power factor and starting multiple are data sheet values. The 5 s run-up is the designer's estimate for this load.

**Solution:**

1. Rated current: In = 11 × 1000 / (√3 × 400 × 0.90 × 0.85) = 11 000 / 530.0 = **20.75 A**.
2. DOL starting current: 7 × 20.75 = 145.3 A.
3. Star delta starting current: 145.3 / 3 = **48.4 A**, or 2.33 × In.
4. Overload relay setting: 20.75 / √3 = **11.98 A**.
5. Current through the line and delta contactors when running: also 11.98 A. The 18 A AC-3 contactor covers it.
6. At start the relay sees 48.4 A, which is 48.4 / 11.98 = 4.04 times its setting (k / √3, with k = 7).
7. Class 20 trips between 6 and 20 s at 7.2 × Ie. The relay sees less than 7.2 times its setting, and the 5 s run-up is shorter than the 6 s lower limit, so the start is safe.

**Answer:** 20.75 A full load current, 48.4 A starting current in star, overload set to 11.98 A, an 18 A AC-3 contactor, class 20. All four checks show PASS.

**Limitations:** switch the method cell to DOL and the first check turns to FAIL. A DOL starter carries the full 20.75 A through one contactor, which the 18 A unit can't do. The trip check is only as good as your run-up time estimate.

## Using it for your own motor

1. From the nameplate or data sheet, type the rated output in kW and the line voltage.
2. Type the efficiency and power factor at full load. Both are per unit values, for example 0.90, not 90%.
3. Pick the starting method from the list.
4. Type the DOL starting multiple. Use the locked rotor ratio from the data sheet. If you don't have it yet, 6 to 7 is the typical range from Schneider's guide.
5. Enter the AC-3 rated current of the contactor you have in mind at your voltage, from the catalogue.
6. Pick a trip class and estimate the run-up time. Heavy loads with a long run-up need a slower class.
7. Read the checks first, then the currents.

## Formulas in the starter selection calculator

Rated line current of a three-phase motor, as given in Schneider's guide, with P in kW, U in volts and η and cos φ per unit:

$$
I_n = \frac{P \times 10^3}{\sqrt{3}\, U \, \eta \cos\varphi}
$$

Starting currents, with k the DOL starting multiple:

$$
I_{st,DOL} = k \, I_n, \qquad I_{st,Y\Delta} = \frac{k \, I_n}{3}
$$

Overload setting and running contactor current in a star delta starter, and the current the relay sees at start:

$$
I_r = \frac{I_n}{\sqrt{3}}, \qquad \frac{I_{st,Y\Delta}}{I_r} = \frac{k}{\sqrt{3}}
$$

For DOL the relay is set to In and sees k times its setting at start.

## Contactor categories and trip classes

A contactor's current rating depends on the duty. Schneider's guide lists the IEC 60947-4-1 utilization categories like this:

| Category | Typical application |
| --- | --- |
| AC-1 | Non-inductive or slightly inductive loads, resistance furnaces |
| AC-2 | Slip-ring motors: starting, switching off |
| AC-3 | Squirrel-cage motors: starting, switching off motors during running |
| AC-4 | Squirrel-cage motors: starting, plugging, inching |

A starter for a normal cage motor is chosen on its AC-3 rating. Lovato gives the rule in one line: a contactor rated 9 A in AC-3 at 400 V can control motors with a rated current of up to 9 A at 400 V. Celduc notes that the AC-3 rating is usually lower than the AC-1 rating of the same contactor, because the device has to make an inrush of about 8 times the motor's full load current.

The overload relay's trip class says how long it waits at a high current. ABB's slides give the bands at 7.2 times the setting current, following IEC 60947-4-1:

| Trip class | Trip time at 7.2 × Ie |
| --- | --- |
| 10 | 4 to 10 s |
| 20 | 6 to 20 s |
| 30 | 9 to 30 s |

The sheet takes the lower end of the band as the safe limit for the run-up time. That's conservative while the relay sees no more than 7.2 times its setting.

## Where the workbook stops

- Three-phase cage induction motors only, on DOL or star delta starters. Soft starters and drives aren't modelled.
- It doesn't size fuses, breakers or cables. For the feeder, use the [cable sizing and voltage drop calculator](/resources/free-tools/cable-sizing-voltage-drop-calculator/).
- The trip check reads the class band at a single point, 7.2 × Ie. For a long or heavy start, read the relay maker's full curve.
- It doesn't size the star contactor, and it ignores the current transient when the starter changes from star to delta.
- Efficiency, power factor, starting multiple and run-up time come from you. The answer can't be better than those four numbers.

For the theory behind the numbers, read the [star delta starter](/electrical-engineering/what-is-star-delta-starter/) article, the [induction motor working principle](/electrical-engineering/induction-motor-working-principle/) and [cable sizing](/electrical-engineering/cable-sizing/).
