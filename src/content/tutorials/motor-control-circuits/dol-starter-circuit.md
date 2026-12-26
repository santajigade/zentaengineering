---
title: "DOL Starter: Power and Control Circuit, Wired Step by Step"
description: "DOL starter power and control circuit for a three-phase motor: breaker, contactor, overload relay, start and stop with a seal-in contact, terminal numbers."
pubDate: 2026-12-26
reviewedDate: 2026-12-26
discipline: electrical-engineering
subcategory: electrical-machines
series: motor-control-circuits
order: 1
difficulty: beginner
focusKeyword: "DOL starter"
image: { src: /images/featured/dol-starter-circuit.webp, alt: "DOL Starter: Power and Control Circuit, Wired Step by Step: featured diagram" }
tags: [dol-starter, motor-control, contactor, overload-relay, seal-in-contact, three-phase-motor]
references:
  - text: "S. Mugo, Motor Starters Part 1: Direct On-Line, EEPower Technical Articles, 2022"
    url: "https://eepower.com/technical-articles/motor-starters-part-1-direct-on-line/"
  - text: "K. Manral, Everything you need to know about Direct On Line (DOL) motor starters, Schneider Electric Blog, 2020"
    url: "https://blog.se.com/infrastructure-and-grid/power-management-metering-monitoring-power-quality/2020/07/24/everything-you-need-to-know-about-direct-on-line-dol-motor-starter/"
  - text: "M. Spano, DOL Starter (Direct-On-Line) Explained: Wiring and When to Use, Wolf Automation, 2022"
    url: "https://wolfautomation.com/blog/dol-motor-control"
  - text: "NHP Electrical Engineering Products, Motor Control Pocket Book (terminal markings to IEC 60947-4-1 and IEC 60947 motor terminal markings)"
    url: "https://nhp.com.au/public/assets/pim/Original/10027/NHP-Motor-Control-Pocket-Book.pdf"
  - text: "Industrial Monitor Direct, IEC Contactor Terminal Numbering Convention Explained"
    url: "https://industrialmonitordirect.com/blogs/knowledgebase/iec-contactor-terminal-numbering-convention-explained"
---

A DOL starter is the simplest way to run a three-phase motor: press start and the full line voltage goes straight onto the windings. Small water pumps, compressors, conveyor belts and fans are typical DOL loads. Open the panel door and you find three parts on the rail: a breaker, a contactor and an overload relay.

This first lesson of the series wires those three parts into a working starter. You will draw the power circuit, then the control circuit with its start, stop and seal-in contact, and learn the terminal numbers printed on the devices. The forward and reverse, star-delta and protection lessons later in the series all start from this one.

<div class="key key-sa"><b class="key-t">Short answer</b>

A DOL (direct on line) starter connects a three-phase motor straight to the full supply voltage through a contactor.

- Parts: breaker, contactor, overload relay.
- Start NO, stop NC, seal-in 13-14 across start.
- Overload NC 95-96 drops the coil on a trip.
- Starting current: about 6 to 8 times full load current.

</div>

## What each part does

The EEPower and Schneider Electric guides list the same three parts. Each has one job.

| Part | Tag here | Job in the starter |
| --- | --- | --- |
| Circuit breaker (MCB or MCCB) | Q1 | Isolates the starter and protects the circuit |
| Contactor | KM1 | Three main contacts switch the motor; an auxiliary contact holds the coil on |
| Overload relay | F1 | Senses excess current and opens its NC contact in the control circuit |
| Start push button | S2 | Normally open; closes while you press it |
| Stop push button | S1 | Normally closed; opens while you press it |
| Motor | M1 | Three-phase squirrel cage motor, terminals U1, V1, W1 |

Wolf Automation describes a contactor as having three main normally open contacts plus auxiliary contacts, NO or NC. Overload relays come in thermal (bimetallic or melting alloy), magnetic and electronic types, according to Schneider. Their trip settings can be adjusted, so they trip only when the current goes above the set value.

## Drawing the power circuit

The power circuit carries the motor current. Follow one phase from top to bottom: supply, breaker, contactor main contact, overload relay element, motor winding.

<figure>
<svg width="720" height="560" viewBox="0 0 720 560" fill="none" role="img" aria-label="DOL starter power circuit. Three-phase supply L1, L2 and L3 runs through circuit breaker Q1, then the three main contacts of contactor KM1 marked 1/L1 to 2/T1, 3/L2 to 4/T2 and 5/L3 to 6/T3, then the three thermal elements of overload relay F1, and into motor terminals U1, V1 and W1 of the three-phase motor M1." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#0b2545" stroke-width="2.5" stroke-linecap="round">
<path d="M300 50V90 M380 50V90 M460 50V90" />
<path d="M300 120V195 M380 120V195 M460 120V195" />
<path d="M300 225V310 M380 225V310 M460 225V310" />
<path d="M300 340V400L343 433 M380 340V418 M460 340V400L417 433" />
<path d="M300 120L284 94 M380 120L364 94 M460 120L444 94" />
<path d="M300 225L284 199 M380 225L364 199 M460 225L444 199" />
<path d="M294 84L306 96 M306 84L294 96 M374 84L386 96 M386 84L374 96 M454 84L466 96 M466 84L454 96" stroke-width="2" />
</g>
<path d="M232 212H452" stroke="#13a89e" stroke-width="2" stroke-dasharray="6 5" />
<g fill="#ffffff" stroke="#c0392b" stroke-width="2.5">
<rect x="292" y="310" width="16" height="30" />
<rect x="372" y="310" width="16" height="30" />
<rect x="452" y="310" width="16" height="30" />
</g>
<rect x="270" y="296" width="220" height="58" rx="6" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="5 4" />
<circle cx="380" cy="470" r="52" fill="#eef6fb" stroke="#0b2545" stroke-width="2.5" />
<g font-size="14" font-weight="700" fill="#0b2545" text-anchor="middle">
<text x="300" y="40">L1</text>
<text x="380" y="40">L2</text>
<text x="460" y="40">L3</text>
<text x="380" y="476" font-size="26">M</text>
<text x="380" y="500" font-size="15">3~</text>
</g>
<g font-size="12" fill="#0b2545">
<text x="308" y="190">1/L1</text>
<text x="388" y="190">3/L2</text>
<text x="468" y="190">5/L3</text>
<text x="308" y="244">2/T1</text>
<text x="388" y="244">4/T2</text>
<text x="468" y="244">6/T3</text>
<text x="296" y="426" text-anchor="end">U1</text>
<text x="388" y="410">V1</text>
<text x="464" y="426">W1</text>
</g>
<g font-size="13" fill="#0b2545">
<text x="40" y="100" font-weight="700">Q1</text>
<text x="40" y="118">MCB or MCCB</text>
<text x="40" y="206" font-weight="700">KM1</text>
<text x="40" y="224">contactor main contacts</text>
<text x="40" y="320" font-weight="700">F1</text>
<text x="40" y="338">overload relay elements</text>
<text x="40" y="466" font-weight="700">M1</text>
<text x="40" y="484">three-phase motor</text>
<text x="530" y="110">all contacts drawn</text>
<text x="530" y="128">in the off state</text>
<text x="510" y="330">95-96 and 97-98 sit</text>
<text x="510" y="348">in the control circuit</text>
</g>
</svg>
<figcaption>DOL power circuit. The dashed teal line is the mechanical link: the KM1 coil closes all three main contacts together.</figcaption>
</figure>

When the contactor pulls in, all three phases reach the motor at full voltage in one step. Nothing in this circuit lowers the voltage or the current at start. That is the whole idea of DOL, and also its main weakness, as you will see in the numbers below.

## Drawing the control circuit with its seal-in

The control circuit decides when the KM1 coil is energised. Here it is drawn as a ladder between two control supply lines. The EEPower example uses a 415 V coil connected across two phases for a three-phase motor, and a 230 V coil for single-phase motors. Always check the coil voltage printed on your contactor before you choose the control supply.

<figure class="anim">
<svg width="720" height="300" viewBox="0 0 720 300" fill="none" role="img" aria-label="DOL starter control circuit drawn as a ladder. From the L1 control line the rung passes the normally closed overload contact F1 95-96, the normally closed stop button S1 and the normally open start button S2 to coil KM1 between terminals A1 and A2, and on to the L2 line. The normally open auxiliary contact KM1 13-14 is wired in parallel with the start button as the seal-in contact." font-family="'Open Sans Variable', 'Open Sans', Arial, sans-serif">
<g stroke="#0b2545" stroke-width="2.5" stroke-linecap="round">
<path d="M60 40V260 M660 40V260" />
<path d="M60 110H110 M130 110H200 M220 110H290 M310 110H498 M542 110H660" />
<path d="M260 110V200H290 M310 200H350V110" />
<path d="M110 92V128 M130 92V128 M200 92V128 M220 92V128 M290 92V128 M310 92V128" />
<path d="M104 130L136 90 M194 130L226 90" stroke-width="2" />
</g>
<g stroke="#13a89e" stroke-width="2.5" stroke-linecap="round">
<path class="anim-blink anim-d2" d="M290 182V218 M310 182V218" />
</g>
<circle cx="260" cy="110" r="4" fill="#0b2545" />
<circle cx="350" cy="110" r="4" fill="#0b2545" />
<circle class="anim-pulse" cx="520" cy="110" r="22" fill="#eef6fb" stroke="#c0392b" stroke-width="2.5" />
<g font-size="14" font-weight="700" fill="#0b2545" text-anchor="middle">
<text x="60" y="30">L1</text>
<text x="660" y="30">L2</text>
<text x="120" y="78">F1</text>
<text x="210" y="78">S1 stop</text>
<text x="300" y="78">S2 start</text>
<text x="520" y="115" font-size="12">KM1</text>
<text x="300" y="172">KM1</text>
</g>
<g font-size="12" fill="#0b2545">
<text x="104" y="146" text-anchor="end">95</text>
<text x="136" y="146">96</text>
<text x="284" y="236" text-anchor="end">13</text>
<text x="316" y="236">14</text>
<text x="494" y="98" text-anchor="end">A1</text>
<text x="546" y="98">A2</text>
<text x="300" y="260" text-anchor="middle">seal-in (holding) contact</text>
<text x="520" y="160" text-anchor="middle">contactor coil</text>
</g>
</svg>
<figcaption>DOL control circuit. KM1 13-14 in parallel with the start button keeps the coil energised after you let go of start.</figcaption>
</figure>

Read the rung from left to right. Current reaches the coil only if the overload contact is closed, the stop button is not pressed, and either the start button or the seal-in contact is closed.

<details class="zmore"><summary>Why does the motor keep running after you release start?</summary><div class="zmore-b">

When the coil pulls in, it closes the main contacts and also the auxiliary contact 13-14. That contact sits across the start button, so it gives the coil a second path. Both EEPower and Schneider describe it this way: the contactor is latched electrically. Release start and the coil stays fed through 13-14.

</div></details>

<details class="zmore"><summary>Why do stop and the overload contact have to be normally closed?</summary><div class="zmore-b">

They sit in series with the seal-in path. Opening either one breaks the only route to the coil, so the coil drops out, 13-14 opens and the latch is gone. The motor does not restart by itself when the stop button springs back or the overload resets. Someone has to press start again.

</div></details>

## The numbers printed on the terminals

The NHP Motor Control Pocket Book sets out the IEC 60947-4-1 terminal markings. Main poles carry a two-part mark: the odd number is the line side, the even number the load side. Coil terminals are always alphanumeric.

Auxiliary contacts carry two digits. The units digit is a function number: 1 and 2 mean a break (NC) contact, 3 and 4 a make (NO) contact. The tens digit is a sequence number. Overload relay auxiliary contacts use sequence number 9.

| Terminals | Device | What it is |
| --- | --- | --- |
| 1/L1, 3/L2, 5/L3 | KM1 main poles | Line side, from the breaker |
| 2/T1, 4/T2, 6/T3 | KM1 main poles | Load side, to the overload relay |
| A1, A2 | KM1 coil | Coil supply |
| 13-14 | KM1 auxiliary | First make (NO) contact, used as the seal-in |
| 21-22 | KM1 auxiliary | Break (NC) contact |
| 95-96 | F1 | NC trip contact, in series with the coil |
| 97-98 | F1 | NO contact, for an alarm or trip lamp |
| U1, V1, W1 | M1 | Motor winding terminals |

The EEPower article wires the overload contact on the A2 side of the coil instead. That works the same way, because the contact is still in series with the coil.

## Wiring it, one step at a time

<div class="zsteps">

1. **Isolate:** switch off and lock the supply before you touch the panel.

2. **Line to breaker:** L1, L2, L3 to the top of Q1.

3. **Breaker to contactor:** Q1 outputs to KM1 1/L1, 3/L2, 5/L3.

4. **Contactor to overload:** KM1 2/T1, 4/T2, 6/T3 into the three poles of F1.

5. **Overload to motor:** F1 outputs to motor terminals U1, V1, W1.

6. **Control rung:** L1 to F1 95, F1 96 to S1, S1 to S2, S2 to KM1 A1, KM1 A2 to L2.

7. **Seal-in:** KM1 13 to the S1 side of S2, KM1 14 to the A1 side of S2.

8. **Trip lamp (optional):** F1 97-98 in series with a lamp across the control supply.

</div>

### Before you run it

- [ ] **Coil voltage matches the control supply.** Read it on the contactor nameplate.
- [ ] **Overload relay set** as the motor and relay makers instruct.
- [ ] **Seal-in across start, not across stop.** Check with a meter, supply off.
- [ ] **Stop works.** Start the motor, press stop, and confirm KM1 drops out.
- [ ] **Trip test.** If the overload relay has a test function, trip it with the motor running and confirm the motor stops and stays stopped.

## How hard a DOL start hits the supply

With full voltage on the windings, the motor draws a large current at start. The sources do not agree on the exact range. EEPower gives a peak starting current of 6 to 8 times full load current, while Wolf Automation gives 5 to 8 times the normal operating current. Schneider notes that the current does not drop much until the motor reaches about 85% of synchronous speed.

Take a motor with a full load current of 10 A. By EEPower's range, the starting peak is 6 × 10 = 60 A to 8 × 10 = 80 A. By Wolf's range it is 50 A to 80 A.

The same full voltage gives full starting torque, 100% according to EEPower. For many loads that is welcome. Wolf warns that high starting torque and voltage dips can damage equipment, and EEPower lists reduced life from thermal stress among the drawbacks.

That is why DOL is kept for small motors. The size limit also differs between sources: Schneider says up to 10 HP, while Wolf says generally under 5 hp, or 4 kW. Your local supply rules and the motor maker decide the real limit. When a motor is too big for DOL, a reduced voltage method such as the [star-delta starter](/electrical-engineering/what-is-star-delta-starter/) takes over.

## Practice task: read the starter

1. A motor has a full load current of 15 A. Using EEPower's range, what peak starting current should the breaker ride through?
2. A technician wires KM1 13-14 across the stop button instead of the start button. What happens when you press and release start?
3. The overload relay trips while the motor runs, and then it is reset. Does the motor restart? Why?
4. You find a contact marked 21-22 on a contactor. Is it NO or NC?
5. Which contact would you use to light a trip lamp on the panel door?

<details class="zmore"><summary>Show the answers</summary><div class="zmore-b">

1. 6 × 15 = 90 A to 8 × 15 = 120 A.
2. The motor runs only while start is held. Once the coil pulls in, 13-14 bypasses stop, so stop cannot stop it while you hold start. Release start and the coil drops out, because nothing holds it.
3. No. When 95-96 opened, the coil dropped out and 13-14 opened. Resetting the relay closes 95-96 again, but the seal-in path is still open. Someone has to press start.
4. NC. Function numbers 1 and 2 mean a break contact.
5. F1 97-98, the NO contact of the overload relay.

</div></details>

## Where to go next

- [How an induction motor works](/electrical-engineering/induction-motor-working-principle/) covers the motor this starter feeds.
- [Star-delta starter](/electrical-engineering/what-is-star-delta-starter/) shows the reduced voltage starter used for larger motors.
- [MCB vs MCCB vs ACB](/electrical-engineering/mcb-vs-mccb-vs-acb/) helps you pick Q1.
- [Overcurrent relay](/electrical-engineering/overcurrent-relay/) covers protection beyond the overload relay.
- [Forward and reverse ladder logic](/tutorials/plc-programming/forward-reverse-ladder-logic/) builds the same start, stop and seal-in idea in a PLC.
