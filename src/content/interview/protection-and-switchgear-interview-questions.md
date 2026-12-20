---
title: "Protection and Switchgear Interview Questions"
description: "Protection and switchgear interview questions with answers: IDMT relays, grading, breakers, MCB curves, RCDs, differential relays and site scenarios."
pubDate: 2026-12-20
reviewedDate: 2026-12-20
discipline: electrical-engineering
subcategory: protection-relays
focusKeyword: "protection and switchgear interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Electrical engineer, Protection engineer, Graduate engineer trainee, Substation maintenance engineer, Commissioning engineer]
tags: [protection, switchgear, overcurrent-relay, circuit-breaker, differential-protection, interview-questions]
references:
  - text: "Schneider Electric, Network Protection and Automation Guide, Chapter C1: Overcurrent protection for phase and earth faults"
    url: "https://www.se.com/ww/en/tools/npag-online-re14y/pdf/C1-Overcurrent_Protection_for_Phase_and_Earthfaults.pdf"
  - text: "Siemens, Miniature Circuit Breakers technology primer"
    url: "https://support.industry.siemens.com/cs/attachments/109482304/MiniatureCircuitBreakers_primer_EN_201601250852395217.pdf"
  - text: "ABB, What you need to know about MCB trip curves"
    url: "https://library.e.abb.com/public/b5acf03b2a1f42e3b08ed2fc27672c30/What%20you%20need%20to%20know%20about%20MCB%20trip%20curves.pdf"
  - text: "Schneider Electric, Electrical Installation Guide: Other characteristics of a circuit-breaker"
    url: "https://www.electrical-installation.org/enwiki/Other_characteristics_of_a_circuit-breaker"
  - text: "ABB, Residual current devices white paper, 9AKK108466A8987, 2022"
    url: "https://library.e.abb.com/public/fc3d92ef8da94d38a3882b0b86afb552/ELAU%20RCD%20Local%20Whitepaper%202022_9AKK108466A8987_RevA.pdf"
  - text: "ABB, RCD Technical Guide, 2015"
    url: "https://library.e.abb.com/public/9f0e99de3bc740288bc41ab95667f72f/RCD%20Technical%20Guide%20EN.pdf"
  - text: "Schweitzer Engineering Laboratories, technical paper on transformer differential protection"
    url: "https://selinc.com/api/download/3184"
  - text: "US EPA, Moving toward SF6-free high voltage circuit breakers"
    url: "https://www.epa.gov/sites/production/files/2020-09/documents/sf6_partnership_moving_toward_sf6-free_high_voltage_circuit_breakers.pdf"
  - text: "ANSI device numbers"
    url: "https://en.wikipedia.org/wiki/ANSI_device_numbers"
questions:
  - q: "What does an overcurrent relay do, step by step?"
    type: descriptive
    difficulty: beginner
    a: "A CT brings the primary current down to a small secondary value, for example 1 A at rated primary on a 400/1 A CT. The relay compares that current with its pickup, also called the current or plug setting. Above pickup it starts timing on its chosen curve. If the current is still high when the timer runs out, its contact energises the breaker trip coil. If the current falls back first, it resets without tripping."
    related: /electrical-engineering/overcurrent-relay/
  - q: "What do the device numbers 50, 51, 50N/51N, 67 and 87 stand for?"
    type: descriptive
    difficulty: beginner
    a: "50 is instantaneous overcurrent, which trips with no intentional delay above a high setting. 51 is time delayed overcurrent, often on an inverse curve. The suffix N marks an element connected in the neutral, and G a ground element, as in 51G. 67 is directional overcurrent, which trips only for current in one direction. 87 is differential protection; on a power transformer you will see it written 87T."
    related: /electrical-engineering/overcurrent-relay/
  - q: "Write the IEC inverse time equation and give the constants for the three common curves."
    type: descriptive
    difficulty: intermediate
    a: "Operating time t equals TMS times k, divided by the quantity (I over Is) raised to alpha, minus 1. TMS is the time multiplier setting and I over Is is the plug setting multiplier. IEC 60255-151 gives standard inverse k 0.14 and alpha 0.02, very inverse k 13.5 and alpha 1, extremely inverse k 80 and alpha 2. Long time inverse uses k 120 and alpha 1."
    related: /electrical-engineering/overcurrent-relay/
  - q: "What is selectivity, and how does a category B breaker provide it?"
    type: descriptive
    difficulty: intermediate
    a: "Selectivity, or discrimination, means only the protective device closest to the fault trips and the rest of the installation keeps supply. IEC 60947-2 sorts breakers into categories, and a category B breaker provides selectivity by having a rated short time withstand current, Icw. It can carry the fault for a set delay while the downstream device clears it. Category A breakers have no Icw rating."
    related: /electrical-engineering/circuit-breaker-working-principle/
  - q: "What does the grading margin between two relays have to cover?"
    type: descriptive
    difficulty: intermediate
    a: "It is the time gap between the downstream and upstream relay for the same fault current. It must cover the opening time of the downstream breaker, timing errors in the relays, CT errors and a safety allowance. The Network Protection and Automation Guide gives typical totals of 0.4 s for electromechanical relays and 0.3 s for numerical ones, and lower intervals can work under the best conditions."
    related: /electrical-engineering/overcurrent-relay/
  - q: "Compare vacuum and SF6 circuit breakers."
    type: descriptive
    difficulty: beginner
    a: "A vacuum breaker interrupts the arc inside a sealed vacuum interrupter. An SF6 breaker uses sulphur hexafluoride gas and has long been the choice for high voltage transmission. SF6 is a very potent greenhouse gas, with a 100 year global warming potential of 22,800, so utilities are moving toward alternatives. The US EPA notes 72.5 kV vacuum breakers are available from many suppliers and 145 kV units are now offered."
    related: /electrical-engineering/circuit-breaker-working-principle/
  - q: "Explain Icn, Icu, Ics and Icw on a breaker data sheet."
    type: descriptive
    difficulty: intermediate
    a: "An MCB to IEC 60898-1 has one rated short circuit capacity, Icn, for example 6 kA or 10 kA. Breakers to IEC 60947-2 have Icu, the highest fault current they can interrupt, and Ics, the fault current they can interrupt and still carry rated current, given as 25, 50, 75 or 100 percent of Icu. Icw is the current a category B breaker can carry for a stated time."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
  - q: "State the IEC 60898-1 thermal test points for an MCB."
    type: descriptive
    difficulty: intermediate
    a: "For ratings up to 63 A, an MCB must not trip at 1.13 times In within one hour, and it must trip at 1.45 times In within one hour. The thermal (bimetal) release handles this overload band with a delay. Short circuits are cleared by the magnetic coil, whose instantaneous band depends on the curve letter: B, C or D."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
  - q: "On what principle does differential protection work, and why does it need no time grading?"
    type: descriptive
    difficulty: intermediate
    a: "It follows Kirchhoff's current law: if nothing is lost inside a zone, the current going in equals the current coming out. CTs on every side feed the relay, which sees only their difference. Load and external faults balance, so it stays quiet. Because it responds only to faults between its own CTs, it is a unit scheme and can trip at high speed without grading against other relays."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "Why does a transformer differential relay use a bias slope and second harmonic blocking?"
    type: descriptive
    difficulty: advanced
    a: "CT ratio mismatch, tap changer movement and CT saturation create false difference current that grows with through current, so the relay operates only above both a minimum pickup and the slope times the restraint current. Magnetising inrush flows on one side only and looks like an internal fault, but it carries even harmonics, mainly the second, so second (or fourth) harmonic blocking keeps the relay stable."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "What does an RCD measure, and what can it not protect against?"
    type: descriptive
    difficulty: beginner
    a: "It measures the residual current, the difference between line and neutral current, using a toroidal core and a sense winding. It never measures the load current itself. An RCCB to IEC 61008-1 has no overcurrent trip, so it needs an MCB alongside, or you use an RCBO. On its own it gives no overload or short circuit protection."
    related: /electrical-engineering/what-is-an-rcd/
  - q: "A relay on the IEC standard inverse curve has TMS 0.1 and sees a fault at 10 times its current setting. Its operating time is about"
    type: mcq
    difficulty: intermediate
    options: ["0.14 s", "0.30 s", "1.0 s", "0.03 s"]
    correct: 1
    a: "10 raised to 0.02 is 1.0471, so the denominator is 0.0471. Then t equals 0.1 times 0.14 divided by 0.0471, which is 0.297 s, so about 0.30 s, plus the breaker opening time. Picking 0.14 s means the TMS was left out and the denominator forgotten. The 1.0 s option is roughly the time with TMS set to about 0.33."
    related: /electrical-engineering/overcurrent-relay/
  - q: "A very inverse IEC relay has TMS 0.1 and the plug setting multiplier is 10. The operating time is"
    type: mcq
    difficulty: intermediate
    options: ["1.35 s", "0.15 s", "0.30 s", "0.0135 s"]
    correct: 1
    a: "For very inverse, k is 13.5 and alpha is 1, so the denominator is 10 minus 1, which is 9. Then t equals 0.1 times 13.5 divided by 9, which is 0.15 s. The 1.35 s option forgets the denominator, and 0.30 s is the standard inverse answer for the same PSM and TMS. Steeper curves trip faster at high multiples."
    related: /electrical-engineering/overcurrent-relay/
  - q: "An extremely inverse IEC relay with TMS 0.1 sees 5 times its current setting. It trips in about"
    type: mcq
    difficulty: intermediate
    options: ["0.33 s", "1.6 s", "0.80 s", "3.3 s"]
    correct: 0
    a: "For extremely inverse, k is 80 and alpha is 2. Five squared is 25, minus 1 gives 24. Then t equals 0.1 times 80 divided by 24, which is 0.333 s. The 1.6 s option comes from dividing 8 by 5 instead of by 24, and 3.3 s from leaving out the TMS. Extremely inverse curves suit grading with fuses, which also have steep curves."
    related: /electrical-engineering/overcurrent-relay/
  - q: "A load current of 300 A flows through a 400/1 A CT. The relay current is"
    type: mcq
    difficulty: beginner
    options: ["0.75 A", "1.33 A", "0.075 A", "3 A"]
    correct: 0
    a: "Secondary current equals primary current divided by the CT ratio: 300 divided by 400 is 0.75 A. The CT is built to deliver 1 A at its 400 A rated primary, so any lower primary current gives a proportionally lower secondary value. The 1.33 A option inverts the ratio. A relay setting of 100 percent on this CT means 400 A primary, or 1 A secondary."
    related: /electrical-engineering/overcurrent-relay/
  - q: "Which MCB curve should you choose for a circuit feeding a small transformer with high inrush current?"
    type: mcq
    difficulty: beginner
    options: ["Curve B, 3 to 5 times In", "Curve C, 5 to 10 times In", "Curve D, 10 to 20 times In", "Any curve, inrush does not matter"]
    correct: 2
    a: "Curve D trips instantaneously only between 10 and 20 times In, and Siemens lists it for circuits with high pulse loads such as transformers or solenoid valves. Curve B, at 3 to 5 times In, is meant for socket outlet and lighting circuits and would nuisance trip here. Curve C, at 5 to 10 times In, suits lamp and motor circuits with higher starting currents."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
  - q: "A 1000 kVA, 415 V transformer has 5 percent impedance. The fault current at its LV terminals, ignoring source impedance, is about"
    type: mcq
    difficulty: intermediate
    options: ["1.4 kA", "27.8 kA", "13.9 kA", "69.6 kA"]
    correct: 1
    a: "Full load current is 1,000,000 divided by (1.732 times 415), which is 1391 A. Divide by the per unit impedance, 0.05, and the fault current is about 27,820 A, or 27.8 kA. So the incomer needs a breaking capacity above that. The 1.4 kA option is only the full load current. Ignoring source impedance keeps the estimate on the safe side."
    related: /electrical-engineering/circuit-breaker-working-principle/
  - q: "A breaker has Icu of 50 kA and Ics stated as 50 percent. What fault current can it interrupt and still remain fit for service?"
    type: mcq
    difficulty: intermediate
    options: ["50 kA", "100 kA", "25 kA", "12.5 kA"]
    correct: 2
    a: "Ics is stated as a percentage of Icu, so 50 percent of 50 kA is 25 kA. Above 25 kA and up to 50 kA the breaker can still interrupt the fault, but it is not guaranteed to carry its rated current afterwards. IEC 60947-2 allows Ics of 25, 50, 75 or 100 percent of Icu. The 100 kA option doubles instead of halving."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
  - q: "A 30 mA general type RCD sees a steady leakage of 12 mA. What should happen?"
    type: mcq
    difficulty: beginner
    options: ["It must trip within 40 ms", "It may hold on, because 12 mA is below half of 30 mA", "It must trip within 300 ms", "It trips only if the load current is above 30 A"]
    correct: 1
    a: "An RCD may operate at any residual current above 50 percent of its rating and should not operate at 50 percent. Half of 30 mA is 15 mA, so 12 mA is a leakage it may hold on with. The 40 ms limit applies at 5 times the rating, 150 mA here. Load current plays no part: the core sees only the difference between line and neutral."
    related: /electrical-engineering/what-is-an-rcd/
  - q: "A transformer differential relay has minimum pickup 0.2 pu and slope 30 percent. For an external fault, matched currents are 5.0 pu in and 5.4 pu out. The relay"
    type: mcq
    difficulty: advanced
    options: ["Trips, because the difference is 0.4 pu", "Stays stable, because 0.4 pu is below the 1.62 pu slope threshold", "Trips on the unrestrained element", "Stays stable only if second harmonic is present"]
    correct: 1
    a: "The difference current is 5.0 minus 5.4, a magnitude of 0.4 pu. Take the restraint current as the larger of the two, 5.4 pu (relays also use other definitions). The slope threshold is 0.3 times 5.4, which is 1.62 pu. The 0.4 pu is above the 0.2 pu minimum pickup but below 1.62 pu, and it must exceed both, so the relay is stable. That margin is exactly what the bias slope is there to give on heavy through faults."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "You are grading two IEC standard inverse relays on a radial feeder. For a 3200 A fault the downstream relay (400 A setting, TMS 0.1) trips in 0.33 s. The upstream relay is set at 800 A. What TMS would you give it?"
    type: scenario
    difficulty: advanced
    a: "Aim for at least 0.33 plus a 0.4 s margin, so 0.73 s. The upstream relay sees 3200 over 800, a PSM of 4. At TMS 1 its time is 0.14 divided by (4 raised to 0.02, minus 1), about 4.98 s. TMS must be at least 0.73 over 4.98, which is 0.147, so set 0.15. That gives 0.75 s, a margin of 0.42 s."
    related: /electrical-engineering/overcurrent-relay/
  - q: "After a new, larger transformer is installed, a downstream feeder trips together with the incomer for a feeder fault. What do you check?"
    type: scenario
    difficulty: intermediate
    a: "A larger transformer raises the fault level, so the old settings may no longer grade. Recalculate the maximum and minimum fault currents, then plot every relay and fuse curve on a log-log time current graph and check the margins at both levels. Also confirm the instantaneous elements: an upstream 50 element set below the new fault current at the feeder will trip with no delay."
    related: /electrical-engineering/overcurrent-relay/
  - q: "A newly commissioned transformer trips on its differential relay every time it is energised, with no fault found. What is the likely cause?"
    type: scenario
    difficulty: intermediate
    a: "Magnetising inrush. On energising, current flows on the supply side only, so the relay sees it as an internal fault. Check that second harmonic blocking is enabled and set to the right percentage of fundamental, and that the unrestrained high set element sits above the expected inrush. Then check the CT ratios and connections, because a CT connection that does not compensate the delta-wye phase shift creates false differential current on load."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "An RCD protecting an office floor trips at random, though no single appliance is faulty. How would you approach it?"
    type: scenario
    difficulty: intermediate
    a: "Many electronic loads on one RCD add up their normal leakage, and above half the rating nuisance trips become possible. Split the circuits across more RCDs or RCBOs so each sees less standing leakage. Use an insulation resistance test to find any circuit with a real leak. Check the RCD type too: leakage that is not a clean sine wave needs type A, F or B."
    related: /electrical-engineering/what-is-an-rcd/
  - q: "A lighting circuit has a 32 A curve C MCB and the measured earth fault loop impedance at the far end is 0.5 ohm at 230 V. Will the MCB clear an earth fault there instantaneously?"
    type: scenario
    difficulty: intermediate
    a: "Fault current equals 230 divided by 0.5, which is 460 A. A curve C MCB trips instantaneously between 5 and 10 times In, so the worst case needs 10 times 32, which is 320 A. Since 460 A is above 320 A, the magnetic trip operates. If the loop impedance were above 230 over 320, about 0.72 ohm, you would need a lower rating, a different curve or a larger cable."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
  - q: "Two general type 30 mA RCDs in series both trip for a fault on one socket circuit. How do you make the upstream one hold?"
    type: scenario
    difficulty: advanced
    a: "Two general type RCDs in series can both trip, because each sees the same residual current. Stagger both rating and time: fit a time delayed type S upstream, usually rated 300 mA or more. It does not trip within 130 ms at its rated residual current or within 50 ms at 5 times, so the downstream 30 mA unit clears first. Type S must not be 30 mA or less, and it is not for protecting people."
    related: /electrical-engineering/what-is-an-rcd/
  - q: "A main ACB must stay closed while a feeder MCCB clears a downstream fault. What rating do you check on the ACB?"
    type: scenario
    difficulty: intermediate
    a: "Check its rated short time withstand current, Icw, which only category B breakers carry. It lets the ACB stay closed through the fault for the set short time delay, so the MCCB downstream clears first. The fault level at the ACB must stay within Icw for that delay. Then confirm with the manufacturer's selectivity tables for that breaker pair."
    related: /electrical-engineering/mcb-vs-mccb-vs-acb/
---

Protection is the part of a power system you only notice when it fails, which is why interview panels lean on it so hard. A protection engineer has to explain why one breaker opened and the next one up did not, in plain words and with numbers. These protection and switchgear interview questions are built around that.

You get 27 questions: descriptive ones on relays, breakers and RCDs, MCQs that need a calculator, and site scenarios where something tripped that should not have. Each answer links to a full article.

## Protection and switchgear interview questions start with one picture

Most grading questions come back to this sketch, so learn to draw it. Two relays sit on a radial feeder, the fault is beyond the downstream one, and both see the same 3200 A. The downstream relay must win the race by a clear margin.

<figure class="anim">
<svg viewBox="0 0 640 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Radial feeder with an upstream relay R2 and a downstream relay R1, and their IEC standard inverse time current curves on log scales, showing a 0.42 second grading margin at a 3200 A fault">
<rect x="0" y="0" width="640" height="450" fill="#ffffff" />
<g font-family="Open Sans Variable, Arial, sans-serif" font-size="12" fill="#0b2545">
<path d="M40 50H560" stroke="#0b2545" stroke-width="2.5" />
<path d="M40 50H500" stroke="#b42318" stroke-width="2" stroke-dasharray="4 10" fill="none" class="anim-flow" opacity="0.6" />
<path d="M40 30V70" stroke="#0b2545" stroke-width="4" />
<text x="40" y="88" text-anchor="middle">Source</text>
<rect x="158" y="38" width="24" height="24" fill="#ffffff" stroke="#0b2545" stroke-width="2" />
<text x="170" y="88" text-anchor="middle">CB2 + R2</text>
<rect x="368" y="38" width="24" height="24" fill="#ffffff" stroke="#0b2545" stroke-width="2" />
<text x="380" y="88" text-anchor="middle">CB1 + R1</text>
<path d="M275 30V70" stroke="#0b2545" stroke-width="4" />
<text x="275" y="24" text-anchor="middle">Busbar</text>
<path d="M500 36 L510 50 L498 52 L510 66" stroke="#b42318" stroke-width="2.5" fill="none" />
<text x="520" y="88" text-anchor="middle" fill="#b42318">Fault 3200 A</text>
<g stroke="#e3e8ef" stroke-width="1">
<path d="M90.0 380V120" />
<path d="M208.0 380V120" />
<path d="M326.0 380V120" />
<path d="M482.0 380V120" />
<path d="M600.0 380V120" />
<path d="M90 380.0H600" />
<path d="M90 250.0H600" />
<path d="M90 120.0H600" />
</g>
<path d="M90 110V380H610" stroke="#0b2545" stroke-width="1.5" fill="none" />
<text x="90.0" y="398" text-anchor="middle">500</text>
<text x="208.0" y="398" text-anchor="middle">1000</text>
<text x="326.0" y="398" text-anchor="middle">2000</text>
<text x="482.0" y="398" text-anchor="middle">5000</text>
<text x="600.0" y="398" text-anchor="middle">10000</text>
<text x="82" y="384.0" text-anchor="end">0.1</text>
<text x="82" y="254.0" text-anchor="end">1</text>
<text x="82" y="124.0" text-anchor="end">10</text>
<text x="345" y="422" text-anchor="middle">Fault current, A (log scale)</text>
<text x="30" y="250" text-anchor="middle" transform="rotate(-90 30 250)">Operating time, s (log scale)</text>
<polyline points="90.0,185.6 93.4,190.4 96.7,194.8 100.1,198.9 103.5,202.8 106.9,206.4 110.2,209.7 113.6,212.9 117.0,216.0 120.3,218.8 123.7,221.6 127.1,224.2 130.5,226.7 133.8,229.0 137.2,231.3 140.6,233.5 143.9,235.7 147.3,237.7 150.7,239.7 154.1,241.6 157.4,243.4 160.8,245.2 164.2,246.9 167.5,248.6 170.9,250.3 174.3,251.9 177.7,253.4 181.0,254.9 184.4,256.4 187.8,257.8 191.1,259.2 194.5,260.6 197.9,261.9 201.3,263.2 204.6,264.5 208.0,265.7 211.4,266.9 214.7,268.1 218.1,269.3 221.5,270.4 224.8,271.6 228.2,272.7 231.6,273.7 235.0,274.8 238.3,275.9 241.7,276.9 245.1,277.9 248.4,278.9 251.8,279.8 255.2,280.8 258.6,281.7 261.9,282.7 265.3,283.6 268.7,284.5 272.0,285.4 275.4,286.2 278.8,287.1 282.2,287.9 285.5,288.8 288.9,289.6 292.3,290.4 295.6,291.2 299.0,292.0 302.4,292.7 305.8,293.5 309.1,294.3 312.5,295.0 315.9,295.8 319.2,296.5 322.6,297.2 326.0,297.9 329.4,298.6 332.7,299.3 336.1,300.0 339.5,300.7 342.8,301.3 346.2,302.0 349.6,302.7 353.0,303.3 356.3,303.9 359.7,304.6 363.1,305.2 366.4,305.8 369.8,306.4 373.2,307.0 376.6,307.6 379.9,308.2 383.3,308.8 386.7,309.4 390.0,310.0 393.4,310.6 396.8,311.1 400.2,311.7 403.5,312.2 406.9,312.8 410.3,313.3 413.6,313.9 417.0,314.4 420.4,314.9 423.8,315.5 427.1,316.0 430.5,316.5 433.9,317.0 437.2,317.5 440.6,318.0 444.0,318.5 447.4,319.0 450.7,319.5 454.1,320.0 457.5,320.5 460.8,321.0 464.2,321.4 467.6,321.9 471.0,322.4 474.3,322.8 477.7,323.3 481.1,323.8 484.4,324.2 487.8,324.7 491.2,325.1 494.5,325.5 497.9,326.0 501.3,326.4 504.7,326.9 508.0,327.3 511.4,327.7 514.8,328.1 518.1,328.6 521.5,329.0 524.9,329.4 528.3,329.8 531.6,330.2 535.0,330.6 538.4,331.0 541.7,331.4 545.1,331.8 548.5,332.2 551.9,332.6 555.2,333.0 558.6,333.4 562.0,333.8 565.3,334.2 568.7,334.5 572.1,334.9 575.5,335.3 578.8,335.7 582.2,336.0 585.6,336.4 588.9,336.8 592.3,337.1 595.7,337.5 599.1,337.9" stroke="#13a89e" stroke-width="2.5" fill="none" />
<polyline points="189.9,126.0 193.2,134.8 196.6,142.5 200.0,149.3 203.3,155.3 206.7,160.7 210.1,165.7 213.5,170.3 216.8,174.5 220.2,178.4 223.6,182.1 226.9,185.6 230.3,188.8 233.7,191.9 237.1,194.9 240.4,197.6 243.8,200.3 247.2,202.8 250.5,205.2 253.9,207.6 257.3,209.8 260.7,212.0 264.0,214.0 267.4,216.0 270.8,218.0 274.1,219.8 277.5,221.6 280.9,223.4 284.3,225.1 287.6,226.8 291.0,228.4 294.4,229.9 297.7,231.4 301.1,232.9 304.5,234.4 307.9,235.8 311.2,237.2 314.6,238.5 318.0,239.8 321.3,241.1 324.7,242.4 328.1,243.6 331.5,244.8 334.8,246.0 338.2,247.1 341.6,248.2 344.9,249.4 348.3,250.4 351.7,251.5 355.0,252.6 358.4,253.6 361.8,254.6 365.2,255.6 368.5,256.6 371.9,257.5 375.3,258.5 378.6,259.4 382.0,260.3 385.4,261.2 388.8,262.1 392.1,263.0 395.5,263.9 398.9,264.7 402.2,265.5 405.6,266.4 409.0,267.2 412.4,268.0 415.7,268.8 419.1,269.6 422.5,270.3 425.8,271.1 429.2,271.8 432.6,272.6 436.0,273.3 439.3,274.0 442.7,274.7 446.1,275.5 449.4,276.2 452.8,276.8 456.2,277.5 459.6,278.2 462.9,278.9 466.3,279.5 469.7,280.2 473.0,280.8 476.4,281.4 479.8,282.1 483.2,282.7 486.5,283.3 489.9,283.9 493.3,284.5 496.6,285.1 500.0,285.7 503.4,286.3 506.8,286.9 510.1,287.4 513.5,288.0 516.9,288.6 520.2,289.1 523.6,289.7 527.0,290.2 530.4,290.8 533.7,291.3 537.1,291.8 540.5,292.4 543.8,292.9 547.2,293.4 550.6,293.9 554.0,294.4 557.3,294.9 560.7,295.4 564.1,295.9 567.4,296.4 570.8,296.9 574.2,297.4 577.6,297.9 580.9,298.4 584.3,298.8 587.7,299.3 591.0,299.8 594.4,300.2 597.8,300.7" stroke="#0b2545" stroke-width="2.5" fill="none" />
<path d="M406.0 380V120" stroke="#b42318" stroke-width="1.5" stroke-dasharray="5 4" />
<circle cx="406.0" cy="312.6" r="5" fill="#13a89e" />
<circle cx="406.0" cy="266.5" r="5" fill="#0b2545" />
<text x="422.0" y="340.6">R1: 0.33 s</text>
<text x="416.0" y="258.5">R2: 0.75 s</text>
<text x="396.0" y="293.6" text-anchor="end" fill="#b42318">margin 0.42 s</text>
<path d="M420 140H446" stroke="#13a89e" stroke-width="2.5" /><text x="452" y="144">R1: Is 400 A, TMS 0.1</text>
<path d="M420 162H446" stroke="#0b2545" stroke-width="2.5" /><text x="452" y="166">R2: Is 800 A, TMS 0.15</text>
</g></svg>
<figcaption>Two IEC standard inverse relays graded on a radial feeder. For the 3200 A fault, R1 (PSM 8) trips in 0.33 s and R2 (PSM 4, TMS 0.15) in 0.75 s, so R2 waits 0.42 s, just above the 0.4 s typical for electromechanical relays. The dashes show fault current flowing from the source to the fault.</figcaption>
</figure>

Put current on a log scale across the bottom and time on a log scale up the side. Then say what happens to the gap if the upstream TMS is too low: the two curves close up, and for a big enough fault R2 trips first and blacks out the busbar.

## Numbers to have ready

| Item | Value | Where it comes from |
| --- | --- | --- |
| Standard inverse k, alpha | 0.14, 0.02 | IEC 60255, NPAG Table C1.1 |
| Very inverse k, alpha | 13.5, 1 | IEC 60255-151 |
| Extremely inverse k, alpha | 80, 2 | IEC 60255-151 |
| Grading margin | 0.4 s electromechanical, 0.3 s numerical | NPAG Table C1.2 |
| MCB curves B, C, D | 3 to 5, 5 to 10, 10 to 20 times In | IEC 60898-1, Siemens MCB primer |
| MCB thermal points | 1.13 In no trip, 1.45 In trip, within 1 h | IEC 60898-1 |
| General RCD trip times | 300 ms at rated, 40 ms at 5 times rated | ABB RCD white paper |

## Read these first

- Relays, curves and grading: [overcurrent relay](/electrical-engineering/overcurrent-relay/).
- Interrupters and breaking capacity: [how a circuit breaker works](/electrical-engineering/circuit-breaker-working-principle/) and [MCB vs MCCB vs ACB](/electrical-engineering/mcb-vs-mccb-vs-acb/).
- Unit protection: [transformer differential protection](/electrical-engineering/transformer-differential-protection/).
- Shock protection: [what is an RCD](/electrical-engineering/what-is-an-rcd/), alongside [electrical earthing](/electrical-engineering/electrical-earthing/).
