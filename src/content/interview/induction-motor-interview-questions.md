---
title: "Induction Motor Interview Questions and Answers"
description: "Induction motor interview questions with answers: slip, torque curve, power flow, starting, tests, NEMA designs, MCQs and plant scenarios for freshers."
pubDate: 2026-12-17
reviewedDate: 2026-12-17
discipline: electrical-engineering
subcategory: electrical-machines
focusKeyword: "induction motor interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Electrical engineer, Graduate engineer trainee, Maintenance engineer, Commissioning engineer]
tags: [induction-motor, interview-questions, slip, torque-speed-curve, nema-design]
faq:
  - q: "Which induction motor topics come up most in interviews?"
    a: "Synchronous speed and slip, why the rotor cannot reach synchronous speed, the torque and speed curve, power flow and rotor copper loss, starting current and starting methods, the no-load and blocked rotor tests, NEMA design letters and what supply voltage does to a running motor."
  - q: "Which induction motor formulas should I know by heart?"
    a: "Five cover most numerical questions: Ns equals 120 f over P, slip equals Ns minus N over Ns, rotor frequency equals s times f, rotor copper loss equals s times air gap power, and converted mechanical power equals 1 minus s, times air gap power."
references:
  - text: "University of Utah, ECE 3600 lecture notes: Induction Motors (Fall 2022)"
    url: "https://my.ece.utah.edu/~ece3600/Notes_Induction_Motors_F22.pdf"
  - text: "NEMA, Electric Motor Terminology and Performance Characteristics"
    url: "https://www.nema.org/docs/default-source/motor-and-generator-guides-and-resources-library/6-electric-motor-terminology-and-performance-characteristics-v2.pdf"
  - text: "The Engineering ToolBox, NEMA Electrical Motor Design Letters A, B, C and D"
    url: "https://www.engineeringtoolbox.com/nema-a-b-c-d-design-d_650.html"
  - text: "Zenta Engineering, How an Induction Motor Works"
    url: "https://zentaengineering.com/electrical-engineering/induction-motor-working-principle/"
questions:
  - q: "On what principle does a three-phase induction motor work?"
    type: descriptive
    difficulty: beginner
    a: "Three stator windings, placed 120 electrical degrees apart and fed with currents 120 degrees apart in time, set up a magnetic field of constant size that rotates at synchronous speed. The field cuts the rotor bars and induces an EMF in them. The end rings short the bars, so current flows, and current in a magnetic field feels a force. Those forces add up to torque in the direction of the field."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Why can the rotor never reach synchronous speed?"
    type: descriptive
    difficulty: beginner
    a: "Torque needs rotor current, and rotor current needs an induced EMF, which only appears while the field cuts the rotor bars. If the rotor turned at synchronous speed there would be no relative motion, so no EMF, no current and no torque. The rotor settles a little below synchronous speed, where the torque it develops matches the load."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Define slip and give typical values at standstill, no load and full load."
    type: descriptive
    difficulty: beginner
    a: "Slip is the difference between synchronous speed and rotor speed, as a fraction of synchronous speed: s equals Ns minus N, divided by Ns. At standstill, the locked rotor condition, N is zero and s equals 1. At no load slip is below 0.01. At full load typical figures are a slip below 0.05, with the rotor turning above 95 percent of synchronous speed."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Why is the induction motor called an asynchronous motor, and why is it compared with a transformer?"
    type: descriptive
    difficulty: beginner
    a: "It is asynchronous because the rotor never runs in step with the rotating field; there is always some slip. It is compared with a transformer because the rotor gets its energy only by induction. The stator acts like the primary and the shorted rotor like a secondary, with no electrical connection between them. At standstill it behaves like a transformer with a shorted secondary."
    related: /electrical-engineering/transformer-working-principle/
  - q: "What is the frequency of the rotor current?"
    type: descriptive
    difficulty: intermediate
    a: "Rotor current frequency equals slip times supply frequency, fr equals s times f. With the rotor locked, s is 1, so the rotor sees the full supply frequency, 60 Hz on a 60 Hz system. At full load slip is below 0.05, so on 60 Hz the rotor frequency is below 3 Hz. That small figure is why the rotor branch of the equivalent circuit is written in terms of slip."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Explain how air gap power divides inside the rotor."
    type: descriptive
    difficulty: intermediate
    a: "The air gap power is Pag equals 3 times I2 squared times R2 over s, and rotor copper loss is 3 times I2 squared times R2. Dividing one by the other shows rotor copper loss is s times Pag, and the converted mechanical power is 1 minus s, times Pag. So at 10 percent slip, a tenth of the air gap power becomes heat in the rotor."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Compare squirrel cage and slip ring rotors."
    type: descriptive
    difficulty: beginner
    a: "A squirrel cage rotor has aluminium or copper bars shorted by end rings, with no brushes, so it is rugged and needs very little maintenance. A slip ring rotor carries a three-phase winding brought out through slip rings and brushes, so external resistance can be added. That gives high starting torque with lower starting current, which suited cranes, hoists and mills, but the brushes and rings need care."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Sketch the per-phase equivalent circuit and explain why the rotor resistance appears as R2 over s."
    type: descriptive
    difficulty: intermediate
    a: "The stator side has R1 and X1 in series, then a shunt magnetising branch of Xm with Rc for core loss. The rotor branch has X2 and a resistance R2 over s. Writing it that way lets one resistor carry the effect of speed: it is inversely dependent on slip, so it is R2 at standstill and grows very large as the rotor nears synchronous speed."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Describe the torque and speed curve of an induction motor."
    type: descriptive
    difficulty: intermediate
    a: "At standstill, with slip equal to 1, the motor gives its starting or locked rotor torque. As it speeds up, torque rises to a peak called the pull-out, or breakdown, torque. Past the peak, torque falls to zero at synchronous speed. The motor runs in this region near synchronous speed, at a slip below 0.05. If the shaft torque reaches the pull-out torque, the motor stalls."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "What is the trade-off between a low and a high rotor resistance?"
    type: descriptive
    difficulty: advanced
    a: "A low rotor resistance gives higher efficiency at normal running, but lower starting torque and higher starting current. A high rotor resistance gives the opposite: higher starting torque and lower starting current, at the price of lower efficiency while running. Designers pick the rotor bars to suit the load, and a slip ring motor gets the high resistance only during the start by adding external resistance."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "How do the no-load test and the blocked rotor test help you find the equivalent circuit?"
    type: descriptive
    difficulty: advanced
    a: "In the no-load test the shaft runs free, not coupled to any load. The measured three-phase power gives the rotational losses, core plus friction and windage plus miscellaneous, and the readings give roughly X1 plus Xm. In the blocked rotor test the shaft is not allowed to turn, often with a 10 or 15 Hz supply, and the locked rotor impedance gives R2 and the leakage reactances."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Why does an induction motor draw a high current at start, and how high?"
    type: descriptive
    difficulty: beginner
    a: "At standstill slip is 1, so the field cuts the rotor at full synchronous speed and the rotor acts like the shorted secondary of a transformer. Starting from rest can therefore need enormous surge currents. The NEMA motor guide gives locked rotor current as typically 600 to 700 percent of full load current. The current falls as the motor accelerates and slip drops."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "List the common starting methods and what they trade away."
    type: descriptive
    difficulty: intermediate
    a: "Direct on line is the simplest but draws the full starting current. Star-delta starters, with the winding in star to start and delta to run, autotransformer starters and soft starters all reduce the starting current at the cost of reduced starting torque. A variable frequency drive is the exception: it can provide full torque at low speed. Slip ring motors use external rotor resistance instead."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "How can the speed of an induction motor be controlled?"
    type: descriptive
    difficulty: intermediate
    a: "The rotor runs just below synchronous speed, and synchronous speed is 120 f divided by the number of poles. So you can change the supply frequency, which is what a variable frequency drive does and is the most common method today. Older methods are changing the number of poles and, for a slip ring motor, adding rotor resistance, which raises slip and wastes power as rotor heat."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "How do you reverse a three-phase induction motor?"
    type: descriptive
    difficulty: beginner
    a: "Swap any two of the three supply lines. That reverses the phase sequence, so the field rotates the other way and the rotor follows it. In a forward and reverse starter the two contactors do exactly this, and they must be interlocked so they can never close together, because closing both at once would short two phases."
    related: /tutorials/plc-programming/forward-reverse-ladder-logic/
  - q: "What do the NEMA design letters A, B, C and D tell you?"
    type: descriptive
    difficulty: intermediate
    a: "They describe the torque and current shape. Designs A, B and C have a maximum full load slip of 5 percent. Design B has normal locked rotor current, about 650 percent, and suits fans, blowers and pumps. Design C uses a double cage for locked rotor torque above 150 percent, for conveyors and positive displacement pumps. Design D has very high starting torque, above 200 percent, and 5 to 13 percent slip."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "A 4-pole motor runs on a 60 Hz supply at 1746 rpm. What is its slip?"
    type: mcq
    difficulty: beginner
    options: ["0.3 percent", "3 percent", "1.8 percent", "97 percent"]
    correct: 1
    a: "Synchronous speed is 120 times 60 divided by 4, which is 1800 rpm. Slip is 1800 minus 1746, divided by 1800, which is 54 over 1800, or 0.03, so 3 percent. The 1.8 percent option is a mix-up with rotor frequency, which is 0.03 times 60, or 1.8 Hz. The 97 percent option is the rotor speed as a fraction of synchronous speed."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Air gap power is 20 kW and slip is 3 percent. What is the mechanical power developed?"
    type: mcq
    difficulty: intermediate
    options: ["0.6 kW", "19.4 kW", "20.6 kW", "14.0 kW"]
    correct: 1
    a: "Rotor copper loss is s times Pag, which is 0.03 times 20 kW, or 600 W. Mechanical power developed is 1 minus s, times Pag, which is 0.97 times 20 kW, or 19.4 kW. Picking 0.6 kW means you stopped at the copper loss. Remember that friction and windage still have to come out of the 19.4 kW before you get the shaft output."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "A NEMA motor nameplate reads 1750 rpm on a 4-pole, 60 Hz rating. Its full load slip is about"
    type: mcq
    difficulty: beginner
    options: ["0.97 percent", "2.78 percent", "5.0 percent", "50 percent"]
    correct: 1
    a: "Synchronous speed is 120 times 60 over 4, or 1800 rpm. Percent slip is 1 minus 1750 over 1800, times 100, which is 2.78 percent. This is the same example the NEMA motor guide uses, and it sits well under the 5 percent limit for designs A, B and C. The 50 percent option comes from subtracting speeds without dividing by 1800."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "What synchronous speed does an 8-pole motor have on a 50 Hz supply?"
    type: mcq
    difficulty: beginner
    options: ["375 rpm", "750 rpm", "1000 rpm", "1500 rpm"]
    correct: 1
    a: "Ns equals 120 times 50 divided by 8, which is 6000 divided by 8, or 750 rpm. The 1500 rpm option is the 4-pole figure and 1000 rpm the 6-pole figure. The 375 rpm option comes from counting pole pairs as poles. The motor itself will run a little below 750 rpm, at its rated slip."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Compared with a low resistance rotor, a high resistance rotor gives"
    type: mcq
    difficulty: intermediate
    options: ["Higher starting torque and lower starting current", "Higher starting current and higher running efficiency", "Lower starting torque and lower starting current", "No change at start, only at full load"]
    correct: 0
    a: "A high rotor resistance raises starting torque and lowers starting current. The cost shows up while running: efficiency is lower, because more of the air gap power is lost as rotor heat. The second option describes the low resistance rotor, which is efficient at normal running but starts with a higher current and lower torque. This is the trade-off a slip ring motor avoids."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Which NEMA design letter has the highest full load slip?"
    type: mcq
    difficulty: intermediate
    options: ["Design A", "Design B", "Design C", "Design D"]
    correct: 3
    a: "Design D runs at 5 to 13 percent slip, against a maximum of 5 percent for designs A, B and C. In return it gives very high locked rotor torque, above 200 percent, which is why it is used on cranes and hoists. Design A and B motors are the usual choice for fans and pumps, and Design C for conveyors."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "The NEMA motor guide allows a supply voltage variation of"
    type: mcq
    difficulty: beginner
    options: ["Plus or minus 5 percent", "Plus or minus 10 percent", "Plus or minus 15 percent", "Plus or minus 20 percent"]
    correct: 1
    a: "NEMA allows plus or minus 10 percent voltage variation with no frequency variation. Outside that band the motor suffers. Low voltage reduces starting and running torque, and the current rises to produce full torque, which creates excessive heat. High voltage increases the starting current. So a motor that is fine on paper can overheat on a weak supply."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "The blocked rotor test is often performed at"
    type: mcq
    difficulty: advanced
    options: ["Rated frequency and rated voltage", "10 or 15 Hz", "Zero frequency, with DC", "Twice rated frequency"]
    correct: 1
    a: "The Utah notes describe the blocked rotor test as often performed at 10 or 15 Hz, with the shaft held still. The result is the locked rotor impedance, from which R2 and the leakage reactance are found. How that reactance is split between X1 and X2 depends on the design: half and half for Design A, 0.4 and 0.6 for Design B, 0.3 and 0.7 for Design C."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "A motor started tripping on overload after the plant supply changed. Where do you start?"
    type: scenario
    difficulty: intermediate
    a: "Measure the voltage on all three phases at the motor terminals under load and compare it with the nameplate. NEMA allows plus or minus 10 percent. If the voltage is low, the motor draws more current to produce its rated torque, and that extra current creates heat that trips the overload. Check terminations and contactor poles too, then measure the current in each line."
    related: /electrical-engineering/overcurrent-relay/
  - q: "A conveyor motor started direct on line hums and does not reach speed. What could be wrong?"
    type: scenario
    difficulty: intermediate
    a: "First confirm all three phases reach the motor terminals: check fuses, the breaker and the contactor contacts. Then measure terminal voltage during the start, because low voltage reduces starting torque. Finally look at the load. If the load torque is above the motor's starting torque, or above its pull-out torque during acceleration, the motor stalls. A jammed belt or a seized roller does exactly that."
    related: /electrical-engineering/overcurrent-relay/
  - q: "You are choosing a motor for a hoist and another for a cooling fan. Which NEMA designs would you look at?"
    type: scenario
    difficulty: intermediate
    a: "For the hoist, look at Design D: very high locked rotor torque, above 200 percent, with low starting current, at the cost of 5 to 13 percent slip. For the fan, look at Design A or B, the designs listed for fans, blowers and pumps, with a maximum slip of 5 percent. Design B also keeps locked rotor current normal, near 650 percent, which is easier on the supply at every start."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "A 4-pole, 50 Hz motor is found running at 1380 rpm under load. What does that tell you?"
    type: scenario
    difficulty: advanced
    a: "Synchronous speed is 1500 rpm, so slip is 120 over 1500, or 0.08, and rotor frequency is 0.08 times 50, or 4 Hz. Both are above the typical full load figures of 0.05 and 3 Hz. Rotor copper loss is now 8 percent of the air gap power. Check whether the motor is overloaded, and measure the supply voltage at its terminals."
    related: /electrical-engineering/induction-motor-working-principle/
---

Induction motors drive most of the pumps, fans, compressors and conveyors you will see in a plant, so almost every electrical interview panel asks about them. These induction motor interview questions follow what panels test: why the rotor slips, where the power goes, how the torque curve behaves and what happens on site when a motor will not start.

There are 28 questions. Descriptive answers come first, then MCQs with the usual wrong options explained, then scenarios of the kind graduate engineers face in maintenance and commissioning. Each answer links to the full article if you want more depth.

## Five relations that answer most of the numericals

Nearly every calculation question reduces to these relations. Synchronous speed is Ns = 120 f / P. Slip is s = (Ns minus N) / Ns. Rotor current frequency is fr = s × f. Rotor copper loss is s × Pag, and the mechanical power developed is (1 minus s) × Pag.

A quick check you can do in your head: a 6-pole motor on 50 Hz has Ns = 120 × 50 / 6 = 1000 rpm. If it runs at 960 rpm, slip is 40 / 1000 = 0.04, rotor frequency is 0.04 × 50 = 2 Hz, and 4 percent of the air gap power is lost as rotor heat.

## The curve panels like to ask you to sketch

<figure>
<svg viewBox="0 0 600 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Induction motor torque against speed curves for two values of rotor resistance, showing starting torque, breakdown torque, the rated operating point and synchronous speed">
<rect x="0" y="0" width="600" height="370" fill="#ffffff" />
<g stroke="#e3e8ef" stroke-width="1">
<path d="M70 247.5H520" />
<path d="M70 195.0H520" />
<path d="M70 142.5H520" />
<path d="M70 90.0H520" />
<path d="M182.5 300V90" />
<path d="M295.0 300V90" />
<path d="M407.5 300V90" />
<path d="M520.0 300V90" />
</g>
<path d="M70 300H535M70 300V75" stroke="#0b2545" stroke-width="1.5" fill="none" />
<path d="M70.0 132.0 L72.2 131.5 L74.5 131.0 L76.8 130.5 L79.0 130.0 L81.2 129.5 L83.5 129.0 L85.8 128.4 L88.0 127.9 L90.2 127.4 L92.5 126.9 L94.8 126.4 L97.0 125.9 L99.2 125.3 L101.5 124.8 L103.8 124.3 L106.0 123.8 L108.2 123.3 L110.5 122.7 L112.8 122.2 L115.0 121.7 L117.2 121.2 L119.5 120.7 L121.8 120.1 L124.0 119.6 L126.2 119.1 L128.5 118.6 L130.8 118.0 L133.0 117.5 L135.2 117.0 L137.5 116.5 L139.8 115.9 L142.0 115.4 L144.2 114.9 L146.5 114.4 L148.8 113.8 L151.0 113.3 L153.2 112.8 L155.5 112.3 L157.8 111.8 L160.0 111.2 L162.2 110.7 L164.5 110.2 L166.8 109.7 L169.0 109.2 L171.2 108.7 L173.5 108.2 L175.8 107.7 L178.0 107.2 L180.2 106.7 L182.5 106.2 L184.8 105.7 L187.0 105.2 L189.2 104.7 L191.5 104.2 L193.8 103.7 L196.0 103.2 L198.2 102.8 L200.5 102.3 L202.8 101.8 L205.0 101.4 L207.2 100.9 L209.5 100.4 L211.8 100.0 L214.0 99.6 L216.2 99.1 L218.5 98.7 L220.8 98.3 L223.0 97.8 L225.2 97.4 L227.5 97.0 L229.8 96.6 L232.0 96.2 L234.2 95.9 L236.5 95.5 L238.8 95.1 L241.0 94.8 L243.2 94.4 L245.5 94.1 L247.8 93.8 L250.0 93.4 L252.2 93.1 L254.5 92.8 L256.8 92.6 L259.0 92.3 L261.2 92.0 L263.5 91.8 L265.8 91.6 L268.0 91.3 L270.2 91.1 L272.5 91.0 L274.8 90.8 L277.0 90.6 L279.2 90.5 L281.5 90.4 L283.8 90.2 L286.0 90.2 L288.2 90.1 L290.5 90.0 L292.8 90.0 L295.0 90.0 L297.2 90.0 L299.5 90.0 L301.8 90.1 L304.0 90.2 L306.2 90.3 L308.5 90.4 L310.8 90.6 L313.0 90.7 L315.2 90.9 L317.5 91.2 L319.8 91.4 L322.0 91.7 L324.2 92.0 L326.5 92.4 L328.8 92.7 L331.0 93.2 L333.2 93.6 L335.5 94.1 L337.8 94.6 L340.0 95.1 L342.2 95.7 L344.5 96.3 L346.8 97.0 L349.0 97.7 L351.2 98.4 L353.5 99.2 L355.8 100.0 L358.0 100.8 L360.2 101.7 L362.5 102.7 L364.8 103.7 L367.0 104.7 L369.2 105.8 L371.5 106.9 L373.8 108.1 L376.0 109.3 L378.2 110.6 L380.5 111.9 L382.8 113.3 L385.0 114.7 L387.2 116.2 L389.5 117.7 L391.8 119.3 L394.0 121.0 L396.2 122.6 L398.5 124.4 L400.8 126.2 L403.0 128.1 L405.2 130.0 L407.5 132.0 L409.8 134.0 L412.0 136.2 L414.2 138.3 L416.5 140.5 L418.8 142.8 L421.0 145.2 L423.2 147.6 L425.5 150.1 L427.8 152.6 L430.0 155.2 L432.2 157.8 L434.5 160.5 L436.8 163.3 L439.0 166.1 L441.2 169.0 L443.5 172.0 L445.8 175.0 L448.0 178.1 L450.2 181.2 L452.5 184.4 L454.8 187.6 L457.0 190.9 L459.2 194.3 L461.5 197.7 L463.8 201.2 L466.0 204.7 L468.2 208.3 L470.5 211.9 L472.8 215.5 L475.0 219.2 L477.2 223.0 L479.5 226.8 L481.8 230.6 L484.0 234.5 L486.2 238.4 L488.5 242.3 L490.8 246.3 L493.0 250.3 L495.2 254.4 L497.5 258.4 L499.8 262.5 L502.0 266.6 L504.2 270.7 L506.5 274.9 L508.8 279.1 L511.0 283.2 L513.2 287.4 L515.5 291.6 L517.8 295.8 L520.0 300.0" stroke="#13a89e" stroke-width="2.5" fill="none" stroke-dasharray="7 5" />
<path d="M70.0 201.2 L72.2 200.7 L74.5 200.3 L76.8 199.9 L79.0 199.4 L81.2 199.0 L83.5 198.5 L85.8 198.0 L88.0 197.6 L90.2 197.1 L92.5 196.6 L94.8 196.2 L97.0 195.7 L99.2 195.2 L101.5 194.7 L103.8 194.2 L106.0 193.7 L108.2 193.2 L110.5 192.7 L112.8 192.2 L115.0 191.7 L117.2 191.2 L119.5 190.7 L121.8 190.1 L124.0 189.6 L126.2 189.1 L128.5 188.5 L130.8 188.0 L133.0 187.4 L135.2 186.9 L137.5 186.3 L139.8 185.7 L142.0 185.2 L144.2 184.6 L146.5 184.0 L148.8 183.4 L151.0 182.8 L153.2 182.2 L155.5 181.6 L157.8 181.0 L160.0 180.4 L162.2 179.8 L164.5 179.2 L166.8 178.6 L169.0 177.9 L171.2 177.3 L173.5 176.6 L175.8 176.0 L178.0 175.3 L180.2 174.7 L182.5 174.0 L184.8 173.3 L187.0 172.6 L189.2 172.0 L191.5 171.3 L193.8 170.6 L196.0 169.9 L198.2 169.1 L200.5 168.4 L202.8 167.7 L205.0 167.0 L207.2 166.2 L209.5 165.5 L211.8 164.7 L214.0 164.0 L216.2 163.2 L218.5 162.4 L220.8 161.7 L223.0 160.9 L225.2 160.1 L227.5 159.3 L229.8 158.5 L232.0 157.7 L234.2 156.8 L236.5 156.0 L238.8 155.2 L241.0 154.3 L243.2 153.5 L245.5 152.6 L247.8 151.8 L250.0 150.9 L252.2 150.0 L254.5 149.1 L256.8 148.2 L259.0 147.3 L261.2 146.4 L263.5 145.5 L265.8 144.6 L268.0 143.7 L270.2 142.7 L272.5 141.8 L274.8 140.8 L277.0 139.9 L279.2 138.9 L281.5 137.9 L283.8 137.0 L286.0 136.0 L288.2 135.0 L290.5 134.0 L292.8 133.0 L295.0 132.0 L297.2 131.0 L299.5 130.0 L301.8 129.0 L304.0 127.9 L306.2 126.9 L308.5 125.9 L310.8 124.8 L313.0 123.8 L315.2 122.7 L317.5 121.7 L319.8 120.7 L322.0 119.6 L324.2 118.6 L326.5 117.5 L328.8 116.5 L331.0 115.4 L333.2 114.4 L335.5 113.3 L337.8 112.3 L340.0 111.2 L342.2 110.2 L344.5 109.2 L346.8 108.2 L349.0 107.2 L351.2 106.2 L353.5 105.2 L355.8 104.2 L358.0 103.2 L360.2 102.3 L362.5 101.4 L364.8 100.4 L367.0 99.6 L369.2 98.7 L371.5 97.8 L373.8 97.0 L376.0 96.2 L378.2 95.5 L380.5 94.8 L382.8 94.1 L385.0 93.4 L387.2 92.8 L389.5 92.3 L391.8 91.8 L394.0 91.3 L396.2 91.0 L398.5 90.6 L400.8 90.4 L403.0 90.2 L405.2 90.0 L407.5 90.0 L409.8 90.0 L412.0 90.2 L414.2 90.4 L416.5 90.7 L418.8 91.2 L421.0 91.7 L423.2 92.4 L425.5 93.2 L427.8 94.1 L430.0 95.1 L432.2 96.3 L434.5 97.7 L436.8 99.2 L439.0 100.8 L441.2 102.7 L443.5 104.7 L445.8 106.9 L448.0 109.3 L450.2 111.9 L452.5 114.7 L454.8 117.7 L457.0 121.0 L459.2 124.4 L461.5 128.1 L463.8 132.0 L466.0 136.2 L468.2 140.5 L470.5 145.2 L472.8 150.1 L475.0 155.2 L477.2 160.5 L479.5 166.1 L481.8 172.0 L484.0 178.1 L486.2 184.4 L488.5 190.9 L490.8 197.7 L493.0 204.7 L495.2 211.9 L497.5 219.2 L499.8 226.8 L502.0 234.5 L504.2 242.3 L506.5 250.3 L508.8 258.4 L511.0 266.6 L513.2 274.9 L515.5 283.2 L517.8 291.6 L520.0 300.0" stroke="#0b2545" stroke-width="2.5" fill="none" />
<circle cx="407.5" cy="90.0" r="5" fill="#b42318" />
<circle cx="70.0" cy="201.2" r="5" fill="#b42318" />
<circle cx="70.0" cy="132.0" r="5" fill="#13a89e" />
<circle cx="502.0" cy="234.5" r="5" fill="#b38600" />
<g font-family="Open Sans Variable, Arial, sans-serif" font-size="12" fill="#0b2545">
<text x="415.5" y="62.0">Pull-out</text>
<text x="415.5" y="77.0">(breakdown) torque</text>
<text x="80.0" y="219.2">Starting torque</text>
<text x="80.0" y="150.0">Higher starting torque</text>
<text x="478.0" y="250.5" text-anchor="end">Rated point</text>
<text x="520" y="318" text-anchor="middle">Ns</text>
<text x="70" y="318" text-anchor="middle">0</text>
<text x="295.0" y="342" text-anchor="middle">Rotor speed (slip falls from 1 at standstill to 0 at Ns)</text>
<text x="30" y="195.0" text-anchor="middle" transform="rotate(-90 30 195.0)">Torque</text>
<path d="M80 24H106" stroke="#0b2545" stroke-width="2.5" />
<text x="112" y="28">Low rotor resistance</text>
<path d="M80 46H106" stroke="#13a89e" stroke-width="2.5" stroke-dasharray="7 5" />
<text x="112" y="50">Higher rotor resistance</text>
</g>
</svg>
<figcaption>Torque against speed for a three-phase induction motor, sketched for two rotor resistances. The higher rotor resistance gives a higher starting torque at standstill; the lower one is more efficient at normal running. The motor runs on the falling part of the curve near synchronous speed, and stalls if the load reaches the pull-out torque.</figcaption>
</figure>

If you are asked to draw this, mark four points: starting torque at zero speed, breakdown torque at the peak, the rated point on the steep part near the right, and zero torque at synchronous speed. Then say what a higher rotor resistance does to starting torque, starting current and running efficiency.

## Before the interview

- Theory, construction, power flow and starting: [induction motor working principle](/electrical-engineering/induction-motor-working-principle/).
- Why light load hurts the plant: [power factor](/electrical-engineering/power-factor/).
- Feeding and protecting the motor: [cable sizing](/electrical-engineering/cable-sizing/), the [overcurrent relay](/electrical-engineering/overcurrent-relay/) and the [insulation resistance test](/electrical-engineering/insulation-resistance-test/).
- Controlling it from a PLC: [forward and reverse ladder logic](/tutorials/plc-programming/forward-reverse-ladder-logic/).

The [transformer interview questions](/interview-questions/electrical-engineering/transformer-interview-questions/) pair well with this set, because the equivalent circuit and the two tests work the same way.
