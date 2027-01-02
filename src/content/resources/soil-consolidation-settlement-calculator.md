---
title: "Soil Consolidation Settlement Calculator in Excel (Free)"
description: "Free soil consolidation settlement calculator in Excel: final settlement by mv or Cc, OCR, time factor, degree of consolidation, t50 and t90."
pubDate: 2027-01-02
reviewedDate: 2027-01-02
focusKeyword: "consolidation settlement calculator"
discipline: civil-engineering
subcategory: geotechnical
type: free-tools
math: true
tags: [soil-consolidation, consolidation-settlement, compression-index, time-factor, coefficient-of-consolidation, excel-calculator, free-tool]
file: { href: /downloads/soil-consolidation-settlement-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 17 }
faq:
  - q: "Where in the clay layer should I take the stresses?"
    a: "At mid depth of the layer, where the FAMU building example applies its load. The sheet treats the whole layer with one set of stresses. For a thick layer, split it into sublayers, run the sheet for each and add the settlements."
  - q: "Why does my settlement at time t show less than the final value?"
    a: "Because water has to leave the pores before the effective stress can rise. The sheet multiplies the final settlement by the average degree of consolidation U for the time you typed. The Time Curve sheet shows how U climbs towards 100%."
  - q: "Does the sheet include secondary compression?"
    a: "No. The KSU slides describe secondary compression, or creep, as the plastic adjustment of the soil fabric that goes on at constant effective stress after the excess pore pressure is gone. Work it out separately and add it, together with any immediate settlement."
references:
  - text: "OER Collective, Fundamentals of Foundation Engineering, Section 4.6: Primary consolidation settlement (Eqs 4.22 to 4.36)"
    url: "https://oercollective.caul.edu.au/fundamentals-of-foundation-engineering/?p=1007"
  - text: "Fundamentals of Foundation Engineering, Section 4.8: Evolution of primary consolidation settlement with time"
    url: "https://newcastle.pressbooks.pub/fundamentals-of-foundation-engineering/chapter/4-8-evolution-of-primary-consolidation-settlement-with-time/"
  - text: "NPTEL (IIT Guwahati), Soil Mechanics, Solution of Terzaghi's Theory"
    url: "https://archive.nptel.ac.in/content/storage2/courses/105103097/web/chap8final/s6.htm"
  - text: "King Saud University, CE 481 Compressibility of Soil (4), lecture slides"
    url: "https://faculty.ksu.edu.sa/sites/default/files/CE%20481%20Compressibility%20of%20Soil%20%284%29%20First%201448.pdf"
  - text: "K. Tawfiq, FAMU-FSU College of Engineering, Consolidation lecture slides"
    url: "https://web1.eng.famu.fsu.edu/~tawfiq/Geotech%8d%20Spring%202020/Consolidation.pdf"
---

Put a new building on soft clay and it will settle, but not all at once. This free consolidation settlement calculator is an Excel workbook that answers the two questions you get asked on site: how far will the ground go down in the end, and how much of that will have happened by a given date?

Type in the clay layer, the stresses and the soil test values. The sheet gives you the final primary consolidation settlement, by the mv method or the compression index method, then Terzaghi's time factor, the degree of consolidation at any time, t50, t90 and the time to reach a settlement you care about. It has no macros and needs no sign up. Click any result to see its formula.

![Calculator sheet of the soil consolidation settlement workbook with blue inputs for a 4 m clay layer drained top and bottom, effective stress rising from 185 to 310 kPa, a final settlement of 125.0 mm, 48.9% consolidation and 61.1 mm after one year, and PASS checks](/images/resources/soil-consolidation-settlement-calculator.webp)

## What goes in and what comes out

| Group | You type | The sheet works out |
| --- | --- | --- |
| Clay layer | Thickness H, single or double drainage | Drainage path Hdr |
| Stresses at mid depth | σ'0, Δσ', preconsolidation stress σ'c | σ'f, OCR, NC or OC |
| Compressibility | mv, or e0 with Cc and Cr | Final settlement Sc, implied permeability k (mv method) |
| Rate | cv, time t, a target settlement | Tv, U, settlement at t, t50, t90, time to the target |
| Limit | Allowable total settlement | PASS or FAIL |

A second sheet, Time Curve, lists the time factor from 0 to 2 with the matching time, degree of consolidation and settlement for your layer, and plots settlement against time. The References sheet names the source of every formula.

## Two ways to get the final settlement

Both methods give the primary consolidation settlement of one saturated layer. Pick the one that matches the soil data you have.

**Coefficient of volume compressibility.** The OER foundation engineering text writes the volumetric strain as εvol = mv Δσ'z, so the settlement of a layer of thickness H is:

$$
S_c = m_v \, H \, \Delta\sigma'
$$

The same text warns that mv is not a constant. It depends on the stress level, so use a value measured over your own stress range.

**Compression index.** This uses the e against log σ' plot from the oedometer test. For a normally consolidated clay (OER Eq 4.34):

$$
S_c = \frac{H}{1+e_0}\, C_c \log_{10}\frac{\sigma'_f}{\sigma'_0}
$$

An overconsolidated clay has been loaded harder in the past, up to the preconsolidation stress σ'c, and the OER text defines OCR = σ'c / σ'0. Below σ'c the soil follows the flatter recompression line, with index Cr (the FAMU and KSU slides call it Cs). If the new stress stays below σ'c, Cr replaces Cc in the equation above (Eq 4.35). If it goes past σ'c, the load is split (Eq 4.36):

$$
S_c = \frac{H}{1+e_0}\left[C_r \log_{10}\frac{\sigma'_c}{\sigma'_0} + C_c \log_{10}\frac{\sigma'_f}{\sigma'_c}\right]
$$

The sheet picks the right case for you. It also treats any σ'c below σ'0 as normally consolidated, as the FAMU example does when it finds a preconsolidation stress of 800 psf against a present stress of 803 psf and calls the clay normally consolidated.

<details class="zmore"><summary>Why does OCR matter so much?</summary><div class="zmore-b">

Cr is far smaller than Cc. In the FAMU lab data, Cc = 0.72 and Cs = 0.1. Any part of the load that only brings the clay back up to its old maximum stress moves it along the flat line and causes little settlement. The OER text also notes that even soft clays in the field usually have OCR above 1.1 to 1.2, while a clay remoulded in the laboratory has OCR = 1.

</div></details>

## How fast the clay settles

Water has to flow out of the clay before it can compress, so settlement follows the drainage. Terzaghi's theory, as the OER text sets it out, takes one dimensional vertical flow, a fully saturated and uniform soil, Darcy's law and small strains. The rate comes from the coefficient of consolidation, cv = kz / (mv γw), and the time factor:

$$
T_v = \frac{c_v\, t}{H_{dr}^2}
$$

Hdr is the longest path the water takes to a draining layer. With sand or gravel above and below, it is H/2. With an impermeable base, it is the full thickness H. Because Hdr is squared, double drainage makes the same layer consolidate four times faster.

From Tv the sheet finds the average degree of consolidation U with the two NPTEL relations:

| Range | Relation the sheet uses |
| --- | --- |
| U up to 60% | Tv = (π/4) U² |
| U above 60% | Tv = 1.781 - 0.933 log10(100 - U%) |

At U = 50% the first gives Tv = 0.196, and at U = 90% the second gives Tv = 0.848. The settlement at time t is then St = U × Sc. To find the time for a target settlement, the sheet runs the same steps backwards: U = target / Sc, then Tv, then t = Tv Hdr² / cv.

## The 4 m clay layer the workbook opens with

This is the worked example from the KSU CE 481 slides, and the workbook reproduces its numbers.

**Given:** a clay layer 4 m thick, drained at the top and the bottom. The effective stress at mid depth rises from 185 to 310 kPa. mv = 0.00025 m²/kN and cv = 0.75 m²/yr.

**Find:** the final consolidation settlement, the settlement after one year, t50 and the time to reach 25 mm.

**Assumptions:** one uniform saturated layer, vertical drainage only, mv and cv constant over the stress range.

**Solution:**

1. Stress increase: Δσ' = 310 - 185 = 125 kPa.
2. Final settlement: Sc = 0.00025 × 4 × 125 = 0.125 m = 125 mm.
3. Drainage path: double drainage, so Hdr = 4 / 2 = 2 m.
4. After one year: Tv = 0.75 × 1 / 2² = 0.1875. That is below 0.283, the value at U = 60%, so U = √(4 × 0.1875 / π) = 0.489, or 48.9%.
5. Settlement after one year: St = 0.489 × 125 = 61.1 mm.
6. t50: Tv = 0.196, so t = 0.196 × 2² / 0.75 = 1.05 years, about 382 days.
7. Time to 25 mm: U = 25 / 125 = 0.20, Tv = (π/4) × 0.20² = 0.0314, t = 0.0314 × 4 / 0.75 = 0.168 years, about 61 days.

**Answer:** Sc = 125 mm. After one year the layer has settled 61.1 mm (48.9%). Half the settlement takes 1.05 years, and the first 25 mm comes in about 61 days. The sheet also gives t90 = 0.848 × 4 / 0.75 = 4.52 years.

**Limitations:** the slides note that one dimensional theory tends to overpredict settlement. The result covers primary consolidation only.

### The same sheet on the FAMU building, by Cc

The FAMU slides work a building on 16 ft of normally consolidated clay in US units: e0 = 0.795, Cc = 0.72, a present stress of 803.2 psf and an added 790.51 psf at mid depth. Their answer is 1.9 ft.

To run it here, pick Cc and type the SI values: H = 4.88 m, σ'0 = σ'c = 38.46 kPa, Δσ' = 37.85 kPa, e0 = 0.795, Cc = 0.72. The sheet returns 582 mm, which is 1.91 ft. The log term only needs the stress ratio, so the unit change does not alter it.

Now type σ'c = 60 kPa, as if the clay had carried more load in the past. The sheet switches to OC, splits the load at 60 kPa and the settlement drops to 257 mm.

## Using the consolidation settlement calculator on your own layer

<div class="zsteps">

1. **Layer:** type the clay thickness H in metres and pick Double or Single drainage.

2. **Stresses:** type σ'0, Δσ' and σ'c at mid depth in kPa. For normally consolidated clay, make σ'c equal to σ'0.

3. **Method:** pick mv and type mv in m²/kN, or pick Cc and type e0, Cc and Cr from your oedometer test.

4. **Rate:** type cv in m²/yr and the time t in years. Add a target settlement if you need the time to reach it.

5. **Limit:** type the allowable settlement your project sets. The 150 mm in the file is only an example.

6. **Read and check:** look at the final settlement, U and St, then fix any FAIL. Open Time Curve to see the whole settlement history.

</div>

## What the sheet does not cover

It models one uniform layer with vertical drainage. It leaves out immediate settlement and secondary compression, which the OER text says you add to the consolidation settlement. It does not apply the Skempton and Bjerrum correction, which OER uses when the footing width B is less than about 3 to 4 times H, and it does not handle layered soils or radial drainage to vertical drains.

mv, Cc and cv all come from a test on a small sample. The KSU slides note that the log time fitting method usually gives the lowest cv, so your time answer is only as good as that number.

For the background, read our guide to [soil consolidation](/civil-engineering/what-is-soil-consolidation/), then [Darcy's law](/civil-engineering/what-is-darcys-law/) for the permeability behind cv and the [Atterberg limits](/civil-engineering/what-is-atterberg-limits/) for classifying the clay. For footings, pair this sheet with [bearing capacity of soil](/civil-engineering/bearing-capacity-of-soil/) and [types of foundations](/civil-engineering/types-of-foundations/). Compacting fill with rollers is a different process, covered in the [Proctor compaction test](/civil-engineering/proctor-compaction-test/).
