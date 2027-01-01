---
title: "Excel Formula Errors: Engineering Formulas that Work"
description: "Excel formula errors on an engineering sheet: what each error value means, how to trace it to the cell that caused it, and how to guard and round formulas."
pubDate: 2027-01-01
reviewedDate: 2027-01-01
discipline: computer-science
series: excel-for-engineers
order: 2
difficulty: beginner
focusKeyword: "Excel formula errors"
image: { src: /images/featured/excel-engineering-formulas.webp, alt: "Excel Formula Errors: Engineering Formulas that Work: featured diagram" }
tags: [excel, excel-for-engineers, formula-errors, iferror, round-function, engineering-calculations]
references:
  - text: "Microsoft Support, Detect formula errors in Excel"
    url: "https://support.microsoft.com/en-us/excel/detect-formula-errors-in-excel"
  - text: "Microsoft Support, How to avoid broken formulas in Excel"
    url: "https://support.microsoft.com/en-us/excel/how-to-avoid-broken-formulas-in-excel"
  - text: "Microsoft Learn, Floating-point arithmetic may give inaccurate results in Excel"
    url: "https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/floating-point-arithmetic-inaccurate-result"
  - text: "Microsoft Support, ROUND function"
    url: "https://support.microsoft.com/en-us/excel/functions/round-function"
---

Excel formula errors rarely show up where the mistake is. The #DIV/0! sits in your result cell, but the cause is often a blank input two rows up, and on a sheet someone else has to sign off, that gap costs time.

In the [first lesson](/tutorials/excel-for-engineers/excel-units-and-cell-references/) you laid out inputs with units and names. Here we take a longer chain, a pipe velocity sheet, and break it on purpose: read each error value, trace it back with Excel's auditing tools, guard the formulas that need it, and handle the rounding leftovers that come from how Excel stores numbers.

<div class="key key-sa"><b class="key-t">Short answer</b>

Excel formula errors are values such as #DIV/0!, #VALUE! or #REF! that a formula returns when it cannot produce a number.

- Each error names a different cause.
- Errors flow into every cell that uses the result.
- Evaluate Formula shows which part fails.
- IF and IFERROR can guard a formula.
- ROUND tidies floating point leftovers.

</div>

## A pipe velocity sheet with a hole in it

Water flows at 36 m³/h through a pipe. You want the mean velocity and the velocity head, the kind of numbers you would feed into a [Bernoulli](/mechanical-engineering/bernoulli-equation/) or [Darcy Weisbach](/mechanical-engineering/what-is-darcy-weisbach-equation/) check. The chain is three formulas long:

- Flow area: A = π D² / 4, with D in metres.
- Velocity: V = Q / A, with Q in m³/s.
- Velocity head: V² / (2g).

Leave the diameter cell empty and see what happens.

<figure class="anim">
<svg width="820" height="470" viewBox="0 0 820 470" fill="none" role="img" aria-label="Excel pipe velocity sheet with one input missing. Flow Q is 36 cubic metres per hour in C3, the inside diameter cell C4 is blank and gravity 9.80665 metres per second squared is in C5. The area formula in C7, =PI()*(C4/1000)^2/4, returns 0, so the velocity formula in C8, =(C3/3600)/C7, returns the #DIV/0! error and the velocity head in C9, =C8^2/(2*C5), inherits the same error. A panel on the right traces the error from the blank cell through the area to both results." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<rect x="0" y="0" width="820" height="470" fill="#ffffff"/>
<text x="410" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#0b2545">One blank input, two broken results</text>
<rect x="40" y="48" width="740" height="34" rx="4" fill="#f4f7fb" stroke="#9fb3c8"/>
<rect x="40" y="48" width="60" height="34" rx="4" fill="#e3eaf3" stroke="#9fb3c8"/><text x="70" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#0b2545">C8</text>
<text x="112" y="70" font-size="13" font-style="italic" fill="#4a5a6a">fx</text>
<text x="136" y="70" font-size="14" font-family="Consolas, 'Courier New', monospace" fill="#0b2545">=(C3/3600)/<tspan fill="#b91c1c" font-weight="700">C7</tspan></text>
<rect x="300" y="190" width="130" height="30" fill="#dbeafe"/>
<rect x="300" y="250" width="130" height="30" fill="#dbeafe"/>
<rect x="300" y="220" width="130" height="30" fill="#fef3c7"/>
<rect x="300" y="310" width="130" height="30" fill="#fef3c7"/>
<rect x="300" y="340" width="130" height="30" fill="#fee2e2"/>
<rect x="300" y="370" width="130" height="30" fill="#fee2e2"/>
<rect x="40" y="104" width="480" height="26" fill="#e3eaf3"/>
<rect x="40" y="104" width="30" height="296" fill="#e3eaf3"/>
<text x="85" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">A</text>
<text x="200" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">B</text>
<text x="365" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">C</text>
<text x="475" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">D</text>
<text x="55" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">1</text>
<text x="55" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">2</text>
<text x="55" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">3</text>
<text x="55" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">4</text>
<text x="55" y="270" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">5</text>
<text x="55" y="300" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">6</text>
<text x="55" y="330" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">7</text>
<text x="55" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">8</text>
<text x="55" y="390" text-anchor="middle" font-size="12" font-weight="700" fill="#4a5a6a">9</text>
<path d="M40 104V400M70 104V400M100 104V400M300 104V400M430 104V400M520 104V400M40 104H520M40 130H520M40 160H520M40 190H520M40 220H520M40 250H520M40 280H520M40 310H520M40 340H520M40 370H520M40 400H520" stroke="#b8c4d2" stroke-width="1"/>
<text x="108" y="150" font-size="13" font-weight="700" fill="#1c2b3a">Pipe velocity sheet</text>
<text x="108" y="180" font-size="13" font-weight="700" fill="#1c2b3a">Input</text>
<text x="422" y="180" text-anchor="end" font-size="13" font-weight="700" fill="#1c2b3a">Value</text>
<text x="438" y="180" font-size="13" font-weight="700" fill="#1c2b3a">Unit</text>
<text x="108" y="210" font-size="13" fill="#1c2b3a">Flow, Q</text>
<text x="422" y="210" text-anchor="end" font-size="13" fill="#1c2b3a">36</text>
<text x="438" y="210" font-size="13" fill="#1c2b3a">m³/h</text>
<text x="108" y="240" font-size="13" fill="#1c2b3a">Inside diameter, D</text>
<text x="438" y="240" font-size="13" fill="#1c2b3a">mm</text>
<text x="108" y="270" font-size="13" fill="#1c2b3a">Gravity, g</text>
<text x="422" y="270" text-anchor="end" font-size="13" fill="#1c2b3a">9.80665</text>
<text x="438" y="270" font-size="13" fill="#1c2b3a">m/s²</text>
<text x="108" y="300" font-size="13" font-weight="700" fill="#1c2b3a">Results</text>
<text x="108" y="330" font-size="13" fill="#1c2b3a">Flow area, A</text>
<text x="422" y="330" text-anchor="end" font-size="13" fill="#1c2b3a">0</text>
<text x="438" y="330" font-size="13" fill="#1c2b3a">m²</text>
<text x="108" y="360" font-size="13" fill="#1c2b3a">Velocity, V</text>
<text x="422" y="360" text-anchor="end" font-size="13" font-weight="700" fill="#b91c1c">#DIV/0!</text>
<text x="438" y="360" font-size="13" fill="#1c2b3a">m/s</text>
<text x="108" y="390" font-size="13" fill="#1c2b3a">Velocity head</text>
<text x="422" y="390" text-anchor="end" font-size="13" font-weight="700" fill="#b91c1c">#DIV/0!</text>
<text x="438" y="390" font-size="13" fill="#1c2b3a">m</text>
<rect x="302" y="222" width="126" height="26" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="560" y="110" width="230" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
<text x="675" y="132" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">C4 is blank</text>
<text x="675" y="152" text-anchor="middle" font-size="12" fill="#1c2b3a">Excel reads it as 0</text>
<rect x="560" y="195" width="230" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
<text x="675" y="217" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">C7: area = 0</text>
<text x="675" y="237" text-anchor="middle" font-size="12" fill="#1c2b3a">=PI()*(C4/1000)^2/4</text>
<rect x="560" y="280" width="230" height="52" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
<text x="675" y="302" text-anchor="middle" font-size="14" font-weight="700" fill="#b91c1c">C8: #DIV/0!</text>
<text x="675" y="322" text-anchor="middle" font-size="12" fill="#1c2b3a">flow divided by zero area</text>
<rect x="560" y="365" width="230" height="52" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
<text x="675" y="387" text-anchor="middle" font-size="14" font-weight="700" fill="#b91c1c">C9: #DIV/0!</text>
<text x="675" y="407" text-anchor="middle" font-size="12" fill="#1c2b3a">inherits the error from C8</text>
<path d="M675 162V195" stroke="#b91c1c" stroke-width="3" marker-end="url(#xerr)"/>
<path class="anim-flow" d="M675 162V191" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 6"/>
<path d="M675 247V280" stroke="#b91c1c" stroke-width="3" marker-end="url(#xerr)"/>
<path class="anim-flow" d="M675 247V276" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 6"/>
<path d="M675 332V365" stroke="#b91c1c" stroke-width="3" marker-end="url(#xerr)"/>
<path class="anim-flow" d="M675 332V361" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 6"/>
<defs><marker id="xerr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b91c1c"/></marker></defs>
<text x="280" y="432" text-anchor="middle" font-size="12" fill="#4a5a6a">Yellow: the cause. Red: results that carry the error forward.</text>
</svg>
<figcaption>A blank diameter cell does not raise an error where it sits. The area quietly becomes 0, and the error only shows up one and two steps later in the velocity and the velocity head.</figcaption>
</figure>
## Building the chain one cell at a time

Lay the sheet out like the figure: inputs in blue cells, units in column D.

<div class="zsteps">

1. **Inputs:** 36 in C3 (m³/h), the diameter 100 in C4 (mm) and 9.80665 in C5 (m/s²).

2. **Area in C7:** `=PI()*(C4/1000)^2/4`. PI takes no arguments, so its brackets stay empty, and the ^ operator raises a number to a power.

3. **Velocity in C8:** `=(C3/3600)/C7`. The /3600 turns m³/h into m³/s.

4. **Velocity head in C9:** `=C8^2/(2*C5)`.

5. **Start every formula with =.** Without it Excel stores text, and something like 11/2 turns into a date.

6. **Use only * for multiplication.** Typing x between two cell references gives #NAME?.

</div>

With D = 100 mm the sheet gives A = 0.007854 m², V = 1.2732 m/s and a velocity head of 0.08266 m. Check it by hand once: Q = 36 / 3600 = 0.01 m³/s, and 0.01 / 0.007854 = 1.2732 m/s.

<details class="zmore"><summary>Why type numbers without units or separators?</summary><div class="zmore-b">

Microsoft's advice is not to format numbers as you type them into formulas. A comma is read as an argument separator and a dollar sign as an absolute reference, so =SUM(3,100,A3) adds 3 and 100 separately instead of 3100.

The same goes for units. Type "100 mm" into C4 and the cell holds text, so the area formula that does arithmetic on it returns #VALUE!.

</div></details>

## What each error value is telling you

Each error value points at a different kind of cause.

| Error | What Excel means | Typical cause on an engineering sheet | Fix |
| --- | --- | --- | --- |
| ##### | Not a formula error | Column too narrow, or a negative date or time | Widen the column |
| #DIV/0! | Division by zero or an empty cell | Blank diameter, area or time input | Fill the input or guard the formula |
| #N/A | A value is not available | Lookup of a cable size or material not in the table | Check the lookup value and table range |
| #NAME? | Text Excel does not recognise | Misspelled name such as Rhoo, x used for multiply | Fix the spelling, use * |
| #NULL! | Two ranges that do not intersect | A space instead of a comma: =SUM(C2:C3 E4:E6) | Use a comma between ranges |
| #NUM! | Invalid numeric value | Overflow, or an iterative function that finds no answer | Check the inputs and the function |
| #REF! | A reference is no longer valid | A column of inputs deleted | Undo, then rebuild the reference |
| #VALUE! | Wrong type of data | A unit typed into a value cell | Keep only the number in the cell |

The #NULL! case catches people because a space is Excel's intersection operator: two ranges with a space between them ask for the cells they share, and these two share none.

<details class="zmore"><summary>Why does =SUM(A2:C2) survive a deleted column when =SUM(A2,B2,C2) does not?</summary><div class="zmore-b">

With separate references, deleting column B leaves the formula pointing at a cell that no longer exists, so it returns #REF!. A range such as A2:C2 simply shrinks when a column inside it is deleted, and the formula keeps working. For a column of inputs that might be rearranged later, a range reference is the safer habit.

</div></details>

## Tracing an error back to its source

When a result shows an error, work backwards from it with Excel's auditing tools.

<div class="zsteps">

1. **Turn on background error checking:** File, Options, Formulas. Cells with a problem get a small triangle in the top left corner.

2. **Select the error cell and open Evaluate Formula:** Formulas tab, Formula Auditing group. Press Evaluate to work through the formula one part at a time; Step In opens a referenced cell.

3. **Stop at the first part that turns into an error.** In our sheet, C7 evaluates to 0 and the division fails. The cause is upstream of C7.

4. **Add a Watch Window for the key cells:** Formulas, Formula Auditing, Watch Window, Add Watch. It shows the value and formula of C4, C7 and C8 while you scroll elsewhere in a big workbook.

5. **Fix the cause, not the symptom.** Fill C4, then press F9 if the workbook is set to manual calculation.

</div>

The error checking rules catch more than errors. They flag numbers stored as text, formulas that differ from their neighbours in a region, formulas that leave out cells next to a range, and formulas that refer to empty cells. That last rule is exactly the blank diameter in our sheet.

The rules do not guarantee an error free worksheet, as Microsoft says. A formula that reads the wrong cell but still returns a number passes every check.

## Guarding a formula without hiding a fault

Sometimes a blank input is normal, such as a pipe schedule row not used yet, and the formula should stay quiet until it is filled. Microsoft's pattern for a division is:

```
=IF(C2,B2/C2,0)
```

IF treats a blank or zero C2 as false and returns 0 instead of dividing. For our velocity cell that becomes `=IF(C7,(C3/3600)/C7,0)`.

For lookups, IFERROR catches the #N/A that a missing table entry produces, as in Microsoft's example `=IFERROR(VLOOKUP(D2,$D$6:$E$8,2,TRUE),0)`.

Be careful with that final 0 on a design sheet. A velocity of 0 m/s looks like a real answer and can slip into a pump or pipe selection. Returning text such as "enter D" in place of 0 keeps the gap visible.

<details class="zmore"><summary>Why not wrap every formula in IFERROR?</summary><div class="zmore-b">

Because it hides every error, including the #REF! from a deleted input column and the #NAME? from a typo. The sheet then shows tidy zeros that are wrong. Guard only the formulas where a missing input is expected, and let the others fail loudly.

</div></details>

Excel allows up to 64 levels of nested functions, but nobody can review a formula nested that deep. Split a long calculation into labelled helper cells, as we did with area, velocity and velocity head.

## When 0.9 is not quite 0.9

Excel stores numbers in the IEEE 754 double precision format and works to 15 digits of precision. Most decimal fractions cannot be stored exactly in binary, so small leftovers appear.

Microsoft's example is `=(43.1-43.2)+1`. Format it to show 15 decimal places and it reads 0.899999999999999, not 0.9. On a sheet that tests a result against a limit, a leftover like that can flip a pass or fail check that sits right on the boundary.

The fix on Microsoft's floating point page is ROUND(number, num_digits). In their case `=ROUND(A1+B1,5)` returns a value that then compares equal to the number expected. For our velocity, `=ROUND(C8,3)` gives 1.273 m/s, a clean figure for the check cell, while C8 keeps full precision for the next calculation.

Leave the workbook setting Set precision as displayed (File, Options, Advanced) off. It cuts stored numbers to their displayed format, and Microsoft warns that you cannot undo it and recover the lost data.

## Before you run it

- [ ] **Every input filled** and holding a number only, no units typed inside.
- [ ] **No error triangles** left on the sheet with background checking on.
- [ ] **Guards only where blanks are expected**, and none that return a believable 0.
- [ ] **One result checked by hand**, such as the velocity above.
- [ ] **Comparisons against limits rounded** with ROUND to a sensible number of places.

## Practice task: a smaller pipe

Change the pipe on the sheet to carry 54 m³/h through an 80 mm bore.

1. What do C7, C8 and C9 show?
2. A colleague types 80mm into C4. What appears in C7, C8 and C9, and why?
3. Someone deletes column C in a copy of the sheet. Which error appears in the formulas that referred to it?
4. A check cell reads `=IF(C8>3,"too fast","ok")`. Why would you write it with ROUND(C8,2) instead?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. C7 = π × 0.08² / 4 = 0.005027 m². C8 = (54 / 3600) / 0.005027 = 2.984 m/s. C9 = 2.984² / (2 × 9.80665) = 0.4540 m.
2. C7 shows #VALUE! because arithmetic on the text "80mm" fails. C8 and C9 use C7, so they show #VALUE! as well. The fix is 80 in C4 and "mm" in D4.
3. #REF!, because the cells those formulas pointed at no longer exist. Undo right away, or rebuild the references.
4. Stored values carry floating point leftovers at the 15th digit. Rounding the velocity before comparing it with the limit makes the check follow the figure the reviewer sees on the sheet.

</div></details>

## Where to go next

- [Units, cell references and named inputs](/tutorials/excel-for-engineers/excel-units-and-cell-references/) is lesson 1 of this series, where the input layout comes from.
- [Reynolds number](/mechanical-engineering/reynolds-number/) is the natural next formula on a pipe velocity sheet.
- [Darcy Weisbach equation](/mechanical-engineering/what-is-darcy-weisbach-equation/) turns the velocity head into a friction loss.
- The free [pump sizing and NPSH calculator](/resources/free-tools/pump-sizing-npsh-calculator/) shows guarded formulas in a full workbook.
