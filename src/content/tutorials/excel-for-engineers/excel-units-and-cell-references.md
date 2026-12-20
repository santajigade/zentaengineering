---
title: "Excel Cell References, Units and Named Inputs for Engineers"
description: "Excel cell references for engineering sheets: relative, absolute and mixed references, named inputs, units beside each value and CONVERT, on a pump table."
pubDate: 2026-12-20
reviewedDate: 2026-12-20
discipline: computer-science
series: excel-for-engineers
order: 1
difficulty: beginner
focusKeyword: "Excel cell references"
image: { src: /images/featured/excel-units-and-cell-references.webp, alt: "Excel Cell References, Units and Named Inputs for Engineers: featured diagram" }
tags: [excel, excel-for-engineers, cell-references, named-ranges, convert-function, engineering-calculations]
references:
  - text: "Microsoft Support, Switch between relative, absolute, and mixed references (Excel)"
    url: "https://support.microsoft.com/en-us/Excel/switch-between-relative-absolute-and-mixed-references"
  - text: "Microsoft Support, Create or change a cell reference (Excel)"
    url: "https://support.microsoft.com/en-us/office/create-or-change-a-cell-reference-c7b8b95d-c594-4488-947e-c835903cebaa"
  - text: "Microsoft Support, Names in formulas (Excel), including the syntax rules for names"
    url: "https://support.microsoft.com/en-us/office/names-in-formulas-fc2935f9-115d-4bef-a370-3aa8bb4c91f1"
  - text: "Microsoft Support, Use the Name Manager in Excel"
    url: "https://support.microsoft.com/en-us/office/use-the-name-manager-in-excel-4d8c4c2b-9f7d-44e3-a3b4-9f61bd5c64e4"
  - text: "Exceljet, Open the Name Manager (keyboard shortcut)"
    url: "https://exceljet.net/shortcuts/open-the-name-manager"
  - text: "Microsoft Support, CONVERT function (Excel)"
    url: "https://support.microsoft.com/en-us/office/convert-function-d785bef1-808e-4aac-bdcd-666c810f9af2"
  - text: "Y. A. Çengel and J. M. Cimbala, Fluid Mechanics: Fundamentals and Applications, 4th ed., McGraw-Hill (Table A-3, properties of saturated water)"
---

Excel cell references decide whether a calculation sheet survives its first copy and paste. You type one formula and drag it across a table. Either every cell is right, or half of them point at the wrong numbers and nothing turns red.

This first lesson of Excel for Engineers sets up the habits the rest of the series builds on. You will put every input in its own cell with its unit beside it, give the inputs names, and lock references with the dollar sign so that a single formula fills a whole table. The example is a pump shaft power table.

<div class="key key-sa"><b class="key-t">Short answer</b>

Excel cell references tell a formula which cells to read, and the dollar sign decides what changes when you copy it.

- A1 is relative: row and column both shift.
- &#36;A&#36;1 is absolute: nothing shifts.
- A&#36;1 and &#36;A1 are mixed: one part is locked.
- Press F4 to switch between the types.
- Named inputs such as Rho read better than C3.

</div>

## The sheet you are going to build

A centrifugal pump moves clean water at 40 °C. You want its shaft power for three flows (30, 40 and 50 m³/h) and two heads (20 and 30 m), so six answers in a small grid. The physics is two lines, the same ones used in our [pump sizing and NPSH calculator](/resources/free-tools/pump-sizing-npsh-calculator/):

- Hydraulic power: P_h = ρ g Q H, in W, with ρ in kg/m³, g in m/s², Q in m³/s and H in m.
- Shaft power: P_s = P_h / η, with η the pump efficiency as a fraction.

Pump curves give flow in m³/h, but the formula wants m³/s, so every flow has to be divided by 3600. Hide that division in a long formula and a reviewer will miss it.

<figure class="anim">
<svg width="820" height="500" viewBox="0 0 820 500" fill="none" role="img" aria-label="Excel calculation sheet for pump shaft power. Input cells C3 density 992.1 kg per cubic metre, C4 gravity 9.80665 metres per second squared and C5 efficiency 0.72 are blue input cells with their units in column D and the names Rho, Grav and Eta. Flows 30, 40 and 50 cubic metres per hour sit in B8 to B10 and heads 20 and 30 metres in C7 and D7. Cell C8 holds the formula =Rho*Grav*($B8/3600)*C$7/Eta/1000; the dollar in $B8 locks column B and the dollar in C$7 locks row 7, so the one formula copied to C8:D10 gives shaft powers from 2.252 to 5.630 kW." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="500" fill="#ffffff"/>
<text x="410" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">One formula, three named inputs, six results</text>
<rect x="40" y="48" width="740" height="34" rx="4" fill="#f4f7fb" stroke="#9fb3c8"/>
<rect x="40" y="48" width="60" height="34" rx="4" fill="#e3eaf3" stroke="#9fb3c8"/><text x="70" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#0b2545">C8</text>
<text x="112" y="70" font-size="13" font-style="italic" fill="#4a5a6a">fx</text>
<text x="136" y="70" font-size="14" font-family="Consolas, 'Courier New', monospace" fill="#0b2545">=Rho*Grav*(<tspan fill="#c2410c" font-weight="700">$B8</tspan>/3600)*<tspan fill="#6d28d9" font-weight="700">C$7</tspan>/Eta/1000</text>
<rect x="290" y="190" width="120" height="30" fill="#dbeafe"/>
<rect x="290" y="220" width="120" height="30" fill="#dbeafe"/>
<rect x="290" y="250" width="120" height="30" fill="#dbeafe"/>
<rect x="100" y="340" width="190" height="30" fill="#dbeafe"/>
<rect x="100" y="370" width="190" height="30" fill="#dbeafe"/>
<rect x="100" y="400" width="190" height="30" fill="#dbeafe"/>
<rect x="290" y="310" width="120" height="30" fill="#dbeafe"/>
<rect x="410" y="310" width="120" height="30" fill="#dbeafe"/>
<rect x="290" y="340" width="120" height="30" fill="#dcfce7"/>
<rect x="410" y="340" width="120" height="30" fill="#dcfce7"/>
<rect x="290" y="370" width="120" height="30" fill="#dcfce7"/>
<rect x="410" y="370" width="120" height="30" fill="#dcfce7"/>
<rect x="290" y="400" width="120" height="30" fill="#dcfce7"/>
<rect x="410" y="400" width="120" height="30" fill="#dcfce7"/>
<rect x="40" y="104" width="490" height="26" fill="#e3eaf3"/>
<rect x="40" y="104" width="30" height="326" fill="#e3eaf3"/>
<text x="85.0" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">A</text>
<text x="195.0" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">B</text>
<text x="350.0" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">C</text>
<text x="470.0" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">D</text>
<text x="55" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">1</text>
<text x="55" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">2</text>
<text x="55" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">3</text>
<text x="55" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">4</text>
<text x="55" y="270" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">5</text>
<text x="55" y="300" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">6</text>
<text x="55" y="330" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">7</text>
<text x="55" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">8</text>
<text x="55" y="390" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">9</text>
<text x="55" y="420" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">10</text>
<path d="M40 104V430M70 104V430M100 104V430M290 104V430M410 104V430M530 104V430M40 104H530M40 130H530M40 160H530M40 190H530M40 220H530M40 250H530M40 280H530M40 310H530M40 340H530M40 370H530M40 400H530M40 430H530" stroke="#b8c4d2" stroke-width="1"/>
<text x="108" y="150" text-anchor="start" font-size="13" font-weight="700" fill="#0b2545">Pump shaft power sheet</text>
<text x="108" y="180" text-anchor="start" font-size="13" font-weight="700" fill="#1c2b3a">Input</text>
<text x="402" y="180" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">Value</text>
<text x="418" y="180" text-anchor="start" font-size="13" font-weight="700" fill="#1c2b3a">Unit</text>
<text x="108" y="210" text-anchor="start" font-size="13" fill="#1c2b3a">Density, ρ</text>
<text x="402" y="210" text-anchor="end" font-size="13" fill="#1c2b3a">992.1</text>
<text x="418" y="210" text-anchor="start" font-size="13" fill="#1c2b3a">kg/m³</text>
<text x="108" y="240" text-anchor="start" font-size="13" fill="#1c2b3a">Gravity, g</text>
<text x="402" y="240" text-anchor="end" font-size="13" fill="#1c2b3a">9.80665</text>
<text x="418" y="240" text-anchor="start" font-size="13" fill="#1c2b3a">m/s²</text>
<text x="108" y="270" text-anchor="start" font-size="13" fill="#1c2b3a">Pump efficiency, η</text>
<text x="402" y="270" text-anchor="end" font-size="13" fill="#1c2b3a">0.72</text>
<text x="418" y="270" text-anchor="start" font-size="13" fill="#1c2b3a">fraction</text>
<text x="108" y="300" text-anchor="start" font-size="13" font-weight="700" fill="#1c2b3a">Shaft power in kW</text>
<text x="108" y="330" text-anchor="start" font-size="13" font-weight="700" fill="#1c2b3a">Q in m³/h, H in m</text>
<text x="402" y="330" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">20</text>
<text x="522" y="330" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">30</text>
<text x="282" y="360" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">30</text>
<text x="282" y="390" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">40</text>
<text x="282" y="420" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">50</text>
<text x="402" y="360" text-anchor="end" font-size="13" fill="#1c2b3a">2.252</text>
<text x="522" y="360" text-anchor="end" font-size="13" fill="#1c2b3a">3.378</text>
<text x="402" y="390" text-anchor="end" font-size="13" fill="#1c2b3a">3.003</text>
<text x="522" y="390" text-anchor="end" font-size="13" fill="#1c2b3a">4.504</text>
<text x="402" y="420" text-anchor="end" font-size="13" fill="#1c2b3a">3.754</text>
<text x="522" y="420" text-anchor="end" font-size="13" fill="#1c2b3a">5.630</text>
<rect x="102" y="342" width="186" height="86" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="292" y="312" width="236" height="26" stroke="#6d28d9" stroke-width="2" stroke-dasharray="6 4"/>
<rect class="anim-pulse" x="290" y="340" width="120" height="30" stroke="#0b2545" stroke-width="3"/>
<path d="M532 205H592" stroke="#2563eb" stroke-width="1.5"/><circle cx="532" cy="205" r="3" fill="#2563eb"/>
<rect x="594" y="193" width="186" height="24" rx="12" fill="#eff6ff" stroke="#2563eb"/>
<text x="608" y="210" font-size="13" fill="#0b2545"><tspan font-weight="700">Rho</tspan>  <tspan font-family="Consolas, 'Courier New', monospace" font-size="12">=Pump!$C$3</tspan></text>
<path d="M532 235H592" stroke="#2563eb" stroke-width="1.5"/><circle cx="532" cy="235" r="3" fill="#2563eb"/>
<rect x="594" y="223" width="186" height="24" rx="12" fill="#eff6ff" stroke="#2563eb"/>
<text x="608" y="240" font-size="13" fill="#0b2545"><tspan font-weight="700">Grav</tspan>  <tspan font-family="Consolas, 'Courier New', monospace" font-size="12">=Pump!$C$4</tspan></text>
<path d="M532 265H592" stroke="#2563eb" stroke-width="1.5"/><circle cx="532" cy="265" r="3" fill="#2563eb"/>
<rect x="594" y="253" width="186" height="24" rx="12" fill="#eff6ff" stroke="#2563eb"/>
<text x="608" y="270" font-size="13" fill="#0b2545"><tspan font-weight="700">Eta</tspan>  <tspan font-family="Consolas, 'Courier New', monospace" font-size="12">=Pump!$C$5</tspan></text>
<text x="594" y="180" font-size="12" font-weight="700" fill="#2563eb">Names (Name Manager)</text>
<path d="M534 325H588" stroke="#6d28d9" stroke-width="1.5"/>
<text x="594" y="323" font-size="13" font-weight="700" fill="#6d28d9">C$7: row 7 locked,</text><text x="594" y="340" font-size="13" fill="#6d28d9">column moves C to D</text>
<path d="M195.0 430V448H586V410" stroke="#c2410c" stroke-width="1.5"/>
<text x="594" y="415" font-size="13" font-weight="700" fill="#c2410c">$B8: column B locked,</text><text x="594" y="432" font-size="13" fill="#c2410c">row moves 8 to 10</text>
<rect x="40" y="466" width="16" height="16" fill="#dbeafe" stroke="#9fb3c8"/><text x="62" y="479" font-size="12" fill="#1c2b3a">Input cell (typed value)</text>
<rect x="230" y="466" width="16" height="16" fill="#dcfce7" stroke="#9fb3c8"/><text x="252" y="479" font-size="12" fill="#1c2b3a">Result cell (formula)</text>
<rect x="410" y="466" width="16" height="16" fill="none" stroke="#0b2545" stroke-width="3"/><text x="432" y="479" font-size="12" fill="#1c2b3a">C8, the one formula typed by hand</text>
</svg>
<figcaption>The finished sheet. Three named inputs with their units, flows down column B, heads across row 7, and one formula in C8 that fills all six results when copied.</figcaption>
</figure>

## Laying out inputs so a reviewer can follow them

Before any formula, give the sheet a fixed shape: inputs at the top, one per row, label on the left and unit on the right, results below. A checker should read it top to bottom like a hand calculation.

<div class="zsteps">

1. **Title in B1:** "Pump shaft power sheet", so a printout explains itself.

2. **Headings in row 2:** Input, Value, Unit in columns B, C and D.

3. **One input per row:** density 992.1 in C3, gravity 9.80665 in C4, efficiency 0.72 in C5.

4. **Unit beside every value:** kg/m³ in D3, m/s² in D4, fraction in D5. Never type a unit into the value cell itself, or Excel stores text and the formula fails.

5. **Colour the input cells:** a light blue fill on C3:C5, B8:B10 and C7:D7 tells everyone "type here, nothing else".

6. **Table axes:** flows 30, 40, 50 in B8:B10 and heads 20, 30 in C7:D7, with "Q in m³/h, H in m" in B7.

</div>

The density 992.1 kg/m³ is the value for saturated water at 40 °C from Table A-3 in Çengel and Cimbala, and 9.80665 m/s² is standard gravity. Both live in cells, not inside formulas, so changing the liquid means changing one cell.

<details class="zmore"><summary>Why not just type 992.1 straight into the formula?</summary><div class="zmore-b">

Because a number inside a formula is invisible on the sheet. A reviewer sees 2.252 in C8 and has no way to tell which density, which gravity or which efficiency produced it without clicking every cell.

A value in its own labelled cell can be checked at a glance, changed once and printed.

</div></details>

## How Excel cell references move when you copy a formula

Every reference has a column part and a row part. A dollar sign in front of either part locks it. Without one, that part shifts as far as the formula moves when you copy it.

Microsoft's own example copies a formula from A1 to C3, which is two columns right and two rows down. Here is what each type of reference becomes:

| Reference in A1 | Type | After copying to C3 | What stayed fixed |
| --- | --- | --- | --- |
| `$A$1` | Absolute column and row | `$A$1` | Both |
| `A$1` | Relative column, absolute row | `C$1` | Row 1 |
| `$A1` | Absolute column, relative row | `$A3` | Column A |
| A1 | Relative column and row | C3 | Nothing |

You rarely type the dollars. Select the reference in the formula bar and press **F4** to switch between the reference types. Keep pressing until the dollars sit where you want them.

For the pump table, the mixed types do the real work. Flows sit in column B, so the flow reference must always read column B but move down the rows: that is **`$B8`**. Heads sit in row 7, so the head reference must always read row 7 but move across the columns: that is **`C$7`**.

<details class="zmore"><summary>Why not make everything absolute to be safe?</summary><div class="zmore-b">

Then every copied cell reads the same flow and head, and the whole table shows 2.252. Absolute references suit single inputs such as density. A table needs references that move one way and stay put the other, which is what mixed types do.

</div></details>

## Giving the inputs names

C3 tells you where a value is; Rho tells you what it is. You can name a cell and use the name in formulas instead of the address. A name refers to a fixed cell, so copying never moves it.

<div class="zsteps">

1. **Select C3.**

2. **Type Rho in the Name Box** (the box at the left end of the formula bar) and press Enter.

3. **Repeat:** Grav for C4 and Eta for C5.

4. **Check them in the Name Manager:** Formulas tab, Defined Names group, Name Manager, or press **Ctrl+F3**. Each name is listed with its value and the cell it refers to, such as `=Pump!$C$3`.

</div>

Excel is strict about what counts as a name. The rules from Microsoft's Names in formulas page, in short:

| Rule | Allowed | Not allowed |
| --- | --- | --- |
| First character | A letter, an underscore or a backslash | A digit, as in 2Rho |
| Later characters | Letters, numbers, periods and underscores | Spaces, so use Pump_Eff, not Pump Eff |
| Looks like a cell | Flow_m3h | Q1, `Z$100` or R1C1 |
| Single letters | Any other letter | C, c, R or r |
| Length | Up to 255 characters | More than 255 |

Names are not case sensitive, so RHO and Rho are the same name.

## Filling the pump table from one formula

**Given:** water at 40 °C, ρ = 992.1 kg/m³, g = 9.80665 m/s², η = 0.72. Flows 30, 40 and 50 m³/h. Heads 20 and 30 m.

**Find:** shaft power in kW for all six combinations, using one typed formula.

**Assumptions:** efficiency stays at 0.72 at every duty point (on a real pump it changes along the curve, so read it for each flow); the heads are total heads.

**Solution:** click C8 and type

```
=Rho*Grav*($B8/3600)*C$7/Eta/1000
```

The /3600 turns m³/h into m³/s, and the /1000 turns W into kW. Copy C8 and paste it into C8:D10. The cell D10, for example, now reads `=Rho*Grav*($B10/3600)*D$7/Eta/1000`: column B and row 7 held, everything else moved.

Check D10 by hand: Q = 50 / 3600 = 0.013889 m³/s. P_h = 992.1 × 9.80665 × 0.013889 × 30 = 4053.8 W. P_s = 4053.8 / 0.72 = 5630.3 W, which is 5.630 kW.

**Answer:**

| Q (m³/h) | H = 20 m | H = 30 m |
| --- | --- | --- |
| 30 | 2.252 kW | 3.378 kW |
| 40 | 3.003 kW | 4.504 kW |
| 50 | 3.754 kW | 5.630 kW |

**Limitations:** shaft power only. Motor sizing adds a margin and a standard motor rating on top, which is what the full calculator does.

## Letting Excel convert units for you

For other conversions Excel has CONVERT(number, from_unit, to_unit). Some examples on the same sheet:

- `=CONVERT(68,"F","C")` gives 20, the temperature in °C.
- `=CONVERT(D10*1000,"W","HP")` turns the 5630 W shaft power into about 7.55 horsepower.
- `=CONVERT(5,"kW","W")` gives 5000. The k is a metric prefix that CONVERT accepts in front of metric units.

Unit names in CONVERT are case sensitive, so "kW" works and "KW" does not. If a unit is not recognised, or the two units measure different things (a length into a time, say), CONVERT returns the #N/A error instead of a number. 

<details class="zmore"><summary>Why keep the /3600 visible instead of hiding it in a name?</summary><div class="zmore-b">

You could define a name such as Q_m3s for the converted flow. On a sheet this small, a visible /3600 next to "m³/h" in B7 is easier to check. Longer formulas, coming in lesson 2, are where helper cells for converted values pay off.

</div></details>

## Before you hand the sheet over

- [ ] **Every input has a unit** in the cell next to it, and no unit is typed inside a value cell.
- [ ] **No constants buried in formulas** except clear conversion factors such as 3600 and 1000.
- [ ] **Names checked** in the Name Manager (Ctrl+F3), each pointing at the cell you expect.
- [ ] **One cell checked by hand**, such as D10 above, against a calculator.
- [ ] **Corner cell copied last:** click D10 and read its formula to confirm `$B10` and `D$7`.

## Practice task: extend the pump table

1. You add a third head, 40 m, in E7 and copy C8 to E8:E10. What formula is in E9, and what does it give?
2. A colleague typed C8 as =Rho*Grav*(B8/3600)*C7/Eta/1000 with no dollars and copied it to D9. Which cells does the copy read for flow and head?
3. Which of these are valid Excel names: Q1, Flow_m3h, r, 2Eta, Pump.Eff?
4. Someone types =CONVERT(1,"KW","W"). What happens, and why?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. E9 holds `=Rho*Grav*($B9/3600)*E$7/Eta/1000`. With Q = 40 m³/h and H = 40 m: 992.1 × 9.80665 × (40 / 3600) × 40 / 0.72 / 1000 = 6.006 kW.
2. It reads C9 as the "flow" and D8 as the "head", both shifted one column and one row. C9 holds a power, 3.003, so the result is nonsense, and Excel gives no warning.
3. Flow_m3h and Pump.Eff are valid. Q1 looks like a cell reference, r is one of the four banned single letters, and 2Eta starts with a digit.
4. CONVERT returns #N/A. Unit names and prefixes are case sensitive. The kilo prefix is a lower case k, so "KW" is not recognised; "kW" is.

</div></details>

## Where to go next

- [Centrifugal pump working principle](/mechanical-engineering/centrifugal-pump-working-principle/) explains where head, flow and efficiency come from.
- [Pump cavitation and NPSH](/mechanical-engineering/pump-cavitation-and-npsh/) is the next check after shaft power on any pump sheet.
- The free [pump sizing and NPSH calculator](/resources/free-tools/pump-sizing-npsh-calculator/) is a full workbook built on the habits from this lesson.
- The [cable sizing calculator](/resources/free-tools/cable-sizing-voltage-drop-calculator/) shows the same input and unit layout on an electrical problem.
- [Unit testing best practices](/computer-science/unit-testing-best-practices/) applies the same idea as the hand check of D10: test one known case before trusting the rest.
