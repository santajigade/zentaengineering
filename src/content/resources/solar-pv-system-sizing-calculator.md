---
title: "Solar PV System Sizing Calculator (Free Excel)"
description: "Free solar PV system sizing calculator in Excel: battery bank, array and module count, charge controller and inverter checks for off-grid systems."
pubDate: 2026-12-07
reviewedDate: 2026-12-07
focusKeyword: "solar pv system sizing calculator"
discipline: renewable-energy
subcategory: solar-pv
type: free-tools
math: true
tags: [solar-pv, off-grid-solar, battery-sizing, charge-controller, excel-calculator, free-tool]
file: { href: /downloads/solar-pv-system-sizing-calculator.xlsx, format: "Excel workbook (.xlsx)", sizeKb: 12 }
faq:
  - q: "Does the solar PV system sizing calculator need macros or an internet connection?"
    a: "No. It is a plain .xlsx file with ordinary formulas, so it works in Excel, LibreOffice Calc or Google Sheets with no macros and no connection."
  - q: "Can I use it for a grid-tied system without batteries?"
    a: "Only the array and module part applies. A grid-tied system is sized for annual energy, not for the worst month and days of autonomy, so the battery results and the charge controller checks do not apply to it."
  - q: "Why does the voltage check use the lowest temperature at the site?"
    a: "Module open circuit voltage rises as the cells get colder. On a cold, bright morning the string voltage can be well above the data sheet value at 25 °C, so NEC 690.7 corrects Voc to the lowest expected ambient temperature with the module's own coefficient."
references:
  - text: "IEEE Std 1562-2021, IEEE Guide for Array and Battery Sizing in Stand-Alone Photovoltaic (PV) Systems"
  - text: "IEEE Std 1013-2019, IEEE Recommended Practice for Sizing Lead-Acid Batteries for Stand-Alone Photovoltaic (PV) Systems"
  - text: "Sandia National Laboratories, Stand-Alone Photovoltaic Systems: A Handbook of Recommended Design Practices, SAND87-7023"
  - text: "NFPA 70, National Electrical Code, 2023 edition, Article 690.7 (maximum voltage) and 690.8(A)(1) (maximum circuit current)"
  - text: "IEC 62548-1:2023, Photovoltaic (PV) arrays, Part 1: Design requirements"
  - text: "IEC 60904-3:2019, Photovoltaic devices, Part 3: Measurement principles with reference spectral irradiance data"
---

This free solar PV system sizing calculator is an Excel workbook for a small off-grid system with a battery bank and an MPPT charge controller. You give it the daily energy of your loads, the sun at your site and the data sheets of the parts you plan to buy. It returns the battery capacity, the array power and module count, and PASS or FAIL checks on the charge controller and inverter.

There are no macros and no sign-up, and you don't need to give an email address. Every formula sits in a visible cell, so you can follow each number back to its inputs.

![Calculator sheet of the solar PV system sizing workbook showing blue input cells, battery and array results and green PASS checks](/images/resources/solar-pv-system-sizing-calculator.webp)

## What the solar PV system sizing calculator does

An off-grid system has to meet the load every day, including the dark days. That gives three sizing jobs. The battery has to carry the load for your chosen days of autonomy without going below its allowed depth of discharge, and the array has to refill it in the month with the least sun. Then the charge controller and inverter must handle the voltage and current the array and loads put on them.

The workbook does all three in order on one sheet:

- For the battery: daily DC energy, daily ampere hours and the required capacity in Ah and kWh.
- For the array: required power, minimum number of modules, whole strings and the installed array power.
- For the controller: string open circuit voltage at the coldest temperature, maximum input current and charge current, each against its rating.
- For the inverter: continuous rating against the peak load, and the DC current it draws from the battery.

It has three sheets. Start Here explains the tool and the colour key, Calculator holds the inputs and results, and References lists the sources behind each formula. Each input cell has data validation, so the sheet refuses a depth of discharge of 150% or a bank voltage other than 12, 24 or 48 V. All sheets are set up to print on A4.

## Who it is for

It suits students who have just met off-grid sizing in a renewable energy course and want to see how days of autonomy or depth of discharge change the battery. You can type in your homework numbers and compare the answer with your own working.

Installers and engineers can use it as a quick first pass before they open the equipment catalogues. If the method is new to you, read [grid-tied vs off-grid vs hybrid solar systems](/renewable-energy/grid-tied-vs-off-grid-solar/) first. It explains why an off-grid design needs much more battery and array than a grid-tied one.

## Worked example

The download opens with these values typed in, so your copy shows the same results.

**Given:** a remote cabin uses 3.0 kWh of AC energy per day. The largest group of loads that can run together draws 1200 W. The battery bank is 48 V lead acid, and the inverter efficiency is 90%. The design calls for 2 days of autonomy at 50% depth of discharge. The worst month at the site has 4.5 peak sun hours, and the array derating factor is 0.75.

The modules are rated 400 W at STC, with Voc = 49.5 V, Isc = 10.4 A and a Voc temperature coefficient of −0.28 %/°C. The lowest expected ambient temperature is 5 °C. The MPPT controller is rated 40 A charge current, 150 V maximum PV voltage and 50 A maximum PV short circuit current, and the inverter is rated 2000 W continuous.

**Find:** the battery capacity, the number of modules and strings, and whether the controller and inverter are suitable.

**Assumptions:** the efficiency, depth of discharge, derating factor and module and controller ratings are example data sheet values chosen for this example. Use your own equipment's data. Battery temperature and ageing are not included.

**Solution:**

1. Daily DC energy: E_dc = 3000 / 0.90 = 3333 Wh per day. In ampere hours that's 3333 / 48 = 69.4 Ah per day.
2. Battery capacity: C = 69.4 × 2 / 0.50 = 277.8 Ah at 48 V. That's 277.8 × 48 / 1000 = 13.33 kWh nominal.
3. Required array power: P_req = 3333 / (4.5 × 0.75) = 3333 / 3.375 = 988 W.
4. Modules: 988 / 400 = 2.5, so at least 3 modules.
5. String length: three modules in series would reach 3 × 49.5 × (1 + (−0.0028) × (5 − 25)) = 3 × 49.5 × 1.056 = 156.8 V on the coldest morning. That's over the controller's 150 V limit. Two in series give 2 × 49.5 × 1.056 = 104.5 V, which is within it.
6. Strings: with Ns = 2, the 3 modules round up to Np = 2 strings. That's 4 modules and 4 × 400 = 1600 W installed.
7. Array energy: 1600 × 4.5 × 0.75 = 5400 Wh per day in the worst month, which is more than the 3333 Wh needed.
8. Controller input current: 1.25 × 2 × 10.4 = 26.0 A, within the 50 A limit.
9. Charge current: 1600 / 48 = 33.3 A, within the 40 A rating.
10. Inverter: 2000 W is at least the 1200 W peak load. At that load it draws 1200 / (0.90 × 48) = 27.8 A from the battery.

**Answer:** a 278 Ah, 48 V battery bank (13.3 kWh) and four 400 W modules as two strings of two (1600 W). All five checks pass: array energy, controller voltage (104.5 V), controller input current (26.0 A), charge current (33.3 A) and inverter rating.

**Limitations:** the 150 V controller limit, not the energy need, forced the fourth module. A controller with a higher PV voltage rating would allow one string of three (1200 W). The example does not check inverter surge for motor starting, battery charge rate limits or cable sizing.

## How to use it step by step

1. Download the file and open the Calculator sheet. Change only the blue cells.
2. List your AC loads with their power and hours of use per day. Enter the total as the daily AC energy, and the largest total that can run at once as the peak load.
3. Pick the battery bank voltage. Enter the inverter efficiency from its data sheet, your days of autonomy and the allowed depth of discharge. [Lithium-ion vs lead acid](/renewable-energy/lithium-ion-vs-lead-acid/) explains why lead acid is often held to about 50% and lithium-ion to 80 to 90%.
4. Enter the peak sun hours of the worst month on the array plane, from a solar resource database such as NASA POWER or PVGIS. Then enter your derating factor for temperature, dirt, wiring and other losses.
5. Enter the module data: Pmax, Voc, Isc and the Voc temperature coefficient. The [solar panel efficiency](/renewable-energy/solar-panel-efficiency/) article explains why cell temperature changes these values.
6. Enter the lowest expected ambient temperature and choose how many modules go in series.
7. Enter the controller and inverter ratings, then read the five checks. Fix any FAIL before you go further.

If the controller voltage check fails, use fewer modules in series or a controller with a higher PV voltage rating. If the charge current check fails, the controller will cap the current and waste some of the array output, so pick a larger controller. [MPPT explained](/renewable-energy/mppt-explained/) shows how the controller turns a high string voltage into battery charging current.

## Formulas used in the solar PV system sizing calculator

Daily DC energy and battery capacity, following the IEEE 1013 and IEEE 1562 method:

$$
E_{dc} = \frac{E_{ac}}{\eta_{inv}}, \qquad C = \frac{E_{dc}}{V_{sys}} \cdot \frac{N_{aut}}{DoD}
$$

Array power from the worst month:

$$
P_{req} = \frac{E_{dc}}{PSH \cdot k}
$$

String voltage at the lowest temperature, and maximum array current, from NEC 690.7 and 690.8(A)(1):

$$
V_{oc,max} = N_s \, V_{oc} \left( 1 + \frac{\beta}{100} (T_{min} - 25) \right), \qquad I_{max} = 1.25 \, N_p \, I_{sc}
$$

| Quantity | Formula | Symbols and units |
| --- | --- | --- |
| Daily DC energy | E_dc = E_ac / η_inv | E in Wh per day, η_inv as a fraction |
| Battery capacity | C = (E_dc / V_sys) × N_aut / DoD | C in Ah, V_sys in V, N_aut in days, DoD as a fraction |
| Battery energy | E_bat = C × V_sys / 1000 | E_bat in kWh |
| Required array power | P_req = E_dc / (PSH × k) | P in W, PSH in h per day, k derating factor |
| Strings | Np = roundup(roundup(P_req / Pmax) / Ns) | Pmax module rating at STC in W, Ns modules per string |
| String Voc when cold | Voc,max = Ns × Voc × (1 + β/100 × (T_min − 25)) | Voc in V, β in %/°C, T_min in °C |
| Maximum array current | I_max = 1.25 × Np × Isc | Isc in A |
| Charge current | I_ch = P_array / V_sys | P_array installed STC power in W |
| Inverter DC current | I_dc = P_peak / (η_inv × V_sys) | P_peak in W |

Peak sun hours are the daily solar energy on the array in kWh/m² expressed as hours at 1 kW/m², the irradiance of standard test conditions in IEC 60904-3.

## Limitations

- It is a daily energy balance for one stand-alone system with an MPPT controller. It does not simulate hourly weather or a sequence of cloudy days.
- Battery capacity is not corrected for temperature, discharge rate or ageing. IEEE 1013 gives the factors for lead acid, and the battery maker gives them for other types.
- It does not check inverter surge rating, cable sizes, fuses or breakers, earthing or the controller's minimum voltage for MPPT.
- Some controllers state a maximum array power instead of, or as well as, a charge current. Check both on the data sheet.
- Local electrical codes may set other limits on PV voltage and current. Treat the result as a first check, not a final design.

For the parts of a PV system and how they connect, read [how solar PV systems work](/renewable-energy/how-solar-pv-systems-work/). To pick an inverter type, see [solar inverter types](/renewable-energy/solar-inverter-types/).
