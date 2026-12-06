---
title: "Transformer Interview Questions and Answers"
description: "Transformer interview questions with answers: EMF equation, losses, efficiency, tests, per unit, protection, MCQs and site scenarios for freshers."
pubDate: 2026-12-06
reviewedDate: 2026-12-06
discipline: electrical-engineering
subcategory: transformers
focusKeyword: "transformer interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Electrical engineer, Graduate engineer trainee, Maintenance engineer, Substation engineer]
tags: [transformer, interview-questions, emf-equation, transformer-losses, per-unit]
faq:
  - q: "Which transformer topics come up most in electrical engineering interviews?"
    a: "The working principle, the EMF equation, turns ratio, core and copper loss, the open-circuit and short-circuit tests, maximum and all-day efficiency, the kVA rating, per unit impedance, vector groups, parallel operation and protection such as the Buchholz and differential relays."
  - q: "Do I need to memorise transformer data such as loss values for an interview?"
    a: "No. Interviewers give you the ratings and loss figures. What you need is the method: E equals 4.44 f N Phi m, copper loss varying with the square of load, maximum efficiency where copper loss equals core loss, and fault current from per unit impedance."
  - q: "How should a fresher answer a transformer question they are unsure about?"
    a: "Go back to the flux. The applied voltage and frequency set the core flux, the flux sets the core loss and induced EMF, and the load current sets the copper loss. Most transformer questions follow from that chain, so reason through it aloud with units."
references:
  - text: "S. J. Chapman, Electric Machinery Fundamentals, 5th ed., McGraw-Hill, 2012"
  - text: "IEC 60076-1:2011, Power transformers, Part 1: General"
  - text: "IEEE Std C57.12.00-2015, IEEE Standard for General Requirements for Liquid-Immersed Distribution, Power, and Regulating Transformers"
  - text: "B. L. Theraja and A. K. Theraja, A Textbook of Electrical Technology, Vol. II: AC and DC Machines, S. Chand"
  - text: "J. J. Grainger and W. D. Stevenson, Power System Analysis, McGraw-Hill, 1994"
  - text: "IEEE Std C37.91-2008, IEEE Guide for Protecting Power Transformers"
questions:
  - q: "On what principle does a transformer work?"
    type: descriptive
    difficulty: beginner
    a: "A transformer works by mutual induction, which follows from Faraday's law. An alternating voltage on the primary drives a small magnetising current, and that current sets up an alternating flux in the core. The same flux links the secondary and induces an EMF in it. It also links the primary and induces a back EMF that limits the primary current."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Why does a transformer not work on DC?"
    type: descriptive
    difficulty: beginner
    a: "Steady DC produces a constant flux, and a constant flux induces no EMF, so nothing appears at the secondary. The primary also loses its back EMF, which means only the small winding resistance limits the current. A transformer connected to a DC supply of its rated voltage would draw a very large current and overheat its winding."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Derive the EMF equation of a transformer."
    type: descriptive
    difficulty: intermediate
    a: "Take the core flux as Phi m sin omega t. By Faraday's law the EMF in N turns is N omega Phi m cos omega t, so its peak is 2 pi f N Phi m. Dividing by root 2 for the RMS value of a sine wave gives E equal to 4.44 f N Phi m, with E in volts, f in hertz and Phi m in webers."
    related: /electrical-engineering/transformer-working-principle/
  - q: "What relations hold for an ideal transformer?"
    type: descriptive
    difficulty: beginner
    a: "An ideal transformer has no losses, no leakage flux and needs no magnetising current. Both windings share one flux, so V1 over V2 equals N1 over N2. Input power equals output power, so the currents go the other way: I2 over I1 equals N1 over N2. A step-up transformer raises voltage and lowers current, and a step-down transformer does the reverse."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Does a transformer change the frequency of the supply?"
    type: descriptive
    difficulty: beginner
    a: "No. Both windings are linked by the same alternating flux, so the secondary EMF has the same frequency as the primary supply. A transformer can change voltage and current levels and give isolation, but frequency conversion needs other equipment, such as a motor generator set or a power electronic converter."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Why are transformers rated in kVA and not in kW?"
    type: descriptive
    difficulty: beginner
    a: "The losses that heat a transformer depend on voltage and current. Core loss depends on voltage and frequency, and copper loss depends on current. Neither depends on the power factor of the load. The manufacturer cannot know what power factor the user's load will have, so the transformer is rated by apparent power in kVA, which fixes both rated voltage and rated current."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "What is the difference between core type and shell type transformers?"
    type: descriptive
    difficulty: beginner
    a: "In a core type transformer the windings surround the limbs of the core. This arrangement is common in high voltage power transformers. In a shell type the core surrounds the windings, which sit on the central limb. Because the core encloses the windings, the shell type gives them good mechanical support against short-circuit forces."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Why is the core laminated and made of silicon steel?"
    type: descriptive
    difficulty: beginner
    a: "The alternating flux induces eddy currents in the core itself. Thin laminations insulated from each other break up their paths, and eddy current loss falls with the square of lamination thickness. Silicon steel, especially cold rolled grain oriented (CRGO) steel, has a narrow hysteresis loop, so it also keeps hysteresis loss low and needs little magnetising current."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Explain core loss and copper loss and how each varies with load."
    type: descriptive
    difficulty: intermediate
    a: "Core loss is hysteresis and eddy current loss in the steel. It depends on voltage and frequency, which stay almost fixed, so it is a constant loss present whenever the transformer is energised. Copper loss is I squared R heating in the windings. It is a variable loss: at a fraction x of full load it equals x squared times the full load copper loss."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "What do the open-circuit and short-circuit tests measure?"
    type: descriptive
    difficulty: intermediate
    a: "In the open-circuit test, rated voltage is applied to one winding with the other open. The no-load current is small, so the wattmeter reads core loss. In the short-circuit test, one winding is shorted and a reduced voltage drives rated current. The flux is then very low, so the wattmeter reads full load copper loss. Neither test needs full output power."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "When does a transformer run at maximum efficiency?"
    type: descriptive
    difficulty: intermediate
    a: "At a fixed power factor, efficiency is highest when the variable copper loss equals the constant core loss. The load fraction for that is x equal to the square root of core loss divided by full load copper loss. Designers choose the ratio of the two losses so that the peak falls at the load the transformer will carry most often."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "What is all-day efficiency and why does it matter for distribution transformers?"
    type: descriptive
    difficulty: intermediate
    a: "All-day efficiency is the energy output over 24 hours divided by the energy input over the same period. A distribution transformer is energised all day, so its core loss runs for the full 24 hours, while its load and copper loss vary. Low core loss designs therefore often give the best all-day efficiency for lightly loaded distribution transformers."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Why do engineers express transformer impedance in per unit?"
    type: descriptive
    difficulty: intermediate
    a: "Per unit means the actual value divided by a chosen base value. When the base voltages on the two sides are in the ratio of the turns, the per unit impedance of a transformer is the same from either side, so the ideal transformer drops out of the network diagram. Per unit values of similar machines also fall in a narrow range, which makes data easy to check."
  - q: "What does the vector group Dyn11 tell you?"
    type: descriptive
    difficulty: intermediate
    a: "IEC 60076-1 uses capital letters for the high voltage winding and small letters for the low voltage winding. D means the HV winding is delta, y means the LV winding is star and n means the LV neutral is brought out. The clock number 11 means the LV phasor sits at the 11 o'clock position, leading the HV phasor by 30 degrees."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "What is the purpose of the conservator and the Buchholz relay?"
    type: descriptive
    difficulty: intermediate
    a: "The conservator is a tank above the main tank that lets the oil expand and contract with temperature. The Buchholz relay sits in the pipe between them. It detects gas that collects slowly from a developing internal fault and gives an alarm, and it trips on a sudden oil surge from a heavy fault. It covers faults that differential protection may miss."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "A transformer has 230 V, 50 Hz on its primary and a peak core flux of 5 mWb. The number of primary turns is about"
    type: mcq
    options: ["104", "207", "414", "1036"]
    correct: 1
    a: "From E equal to 4.44 f N Phi m, N equals 230 divided by 4.44 times 50 times 0.005, which is 230 divided by 1.11, about 207 turns. Halving this, the first option, is a common slip. Always convert milliwebers to webers before dividing, and remember that the 4.44 factor already turns the peak flux into an RMS voltage."
    related: /electrical-engineering/transformer-working-principle/
  - q: "A 2400 V to 240 V transformer supplies 100 A on its secondary. Ignoring losses and magnetising current, the primary current is"
    type: mcq
    options: ["1 A", "10 A", "100 A", "1000 A"]
    correct: 1
    a: "For an ideal transformer, I1 over I2 equals N2 over N1, which equals V2 over V1. The turns ratio is 10 to 1, so the primary current is 100 divided by 10, or 10 A. The power balance gives the same answer: 240 V times 100 A equals 2400 V times 10 A, both 24 kVA."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Which transformer loss stays almost constant from no load to full load?"
    type: mcq
    options: ["Copper loss", "Core loss", "Stray load loss", "Total loss"]
    correct: 1
    a: "Core loss depends on the applied voltage and frequency, which stay nearly fixed in service, so it is almost the same at any load. Copper loss varies with the square of load current. Stray load loss comes from leakage flux, which also grows with load current, so it is counted with the load loss in IEC 60076-1 and IEEE C57.12.00."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "The wattmeter reading in a transformer short-circuit test at rated current gives mainly"
    type: mcq
    options: ["Core loss", "Full load copper loss", "Hysteresis loss", "Dielectric loss"]
    correct: 1
    a: "With one winding shorted, only a small fraction of rated voltage is needed to drive rated current. The flux is therefore very low and so is the core loss, which leaves the full load copper loss as the main reading. Hysteresis is part of core loss and is read in the open-circuit test instead."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "A transformer has a core loss of 1 kW and a full load copper loss of 4 kW. Maximum efficiency occurs at"
    type: mcq
    options: ["25 percent load", "50 percent load", "75 percent load", "Full load"]
    correct: 1
    a: "Maximum efficiency occurs when copper loss equals core loss, at x equal to the square root of 1 over 4, which is 0.5. At half load the copper loss is 0.25 times 4 kW, or 1 kW, matching the core loss. A design like this suits a transformer that usually runs around half load."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "A 100 kVA transformer has a core loss of 1 kW and a full load copper loss of 2 kW. Its full load efficiency at 0.8 power factor is about"
    type: mcq
    options: ["94.1 percent", "96.4 percent", "97.6 percent", "98.8 percent"]
    correct: 1
    a: "Output is 100 kVA times 0.8, or 80 kW. Total loss at full load is 1 plus 2, or 3 kW. Efficiency is 80 divided by 83, about 96.4 percent. At unity power factor the same losses would give 100 divided by 103, about 97.1 percent, which shows why efficiency falls as power factor drops."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Eddy current loss in a transformer core is proportional to"
    type: mcq
    options: ["Frequency", "Square of frequency", "Square root of frequency", "It does not depend on frequency"]
    correct: 1
    a: "Eddy current loss is proportional to the square of frequency, the square of peak flux density and the square of lamination thickness. Hysteresis loss is the one proportional to frequency itself, with flux density raised to about the 1.6 power in the Steinmetz relation. Confusing the two is a common slip in MCQs."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Magnetising inrush current is identified by a transformer differential relay mainly through its high content of"
    type: mcq
    options: ["Second harmonic", "Third harmonic", "Fifth harmonic", "DC only"]
    correct: 0
    a: "Inrush current is offset and peaky, with a high second harmonic content, while internal fault current is mostly fundamental. The relay blocks or restrains its biased element while the second harmonic exceeds its setting. A strong fifth harmonic points to overexcitation instead, which is why many relays also include fifth harmonic blocking."
    related: /electrical-engineering/transformer-differential-protection/
  - q: "A transformer impedance is 0.05 per unit on a 500 kVA base. On a 1000 kVA base with the same base voltage, it becomes"
    type: mcq
    options: ["0.025 pu", "0.05 pu", "0.1 pu", "0.2 pu"]
    correct: 2
    a: "With the base voltage unchanged, per unit impedance is proportional to base kVA. The new value is 0.05 times 1000 over 500, which is 0.1 pu. Halving instead of doubling, the first option, is the usual mistake. This base change step comes before combining transformer, generator and line impedances on one system base."
  - q: "A 1000 kVA, 415 V transformer has a 5 percent impedance. Roughly what fault current would a three-phase short circuit at its LV terminals draw?"
    type: scenario
    difficulty: intermediate
    a: "Full load current is 1000 kVA divided by root 3 times 415 V, about 1391 A. Assuming an infinite source, fault current is full load current divided by the per unit impedance, 1391 divided by 0.05, about 27.8 kA. A real source has its own impedance, so the actual value is lower. This figure sets the breaking capacity of the LV breakers."
    related: /electrical-engineering/circuit-breaker-working-principle/
  - q: "A 100 kVA distribution transformer has a core loss of 0.5 kW and a full load copper loss of 1.5 kW. It runs 6 hours at full load, 10 hours at half load, both at 0.8 power factor, and 8 hours at no load. Find its all-day efficiency."
    type: scenario
    difficulty: advanced
    a: "Energy out is 6 times 80 plus 10 times 40, or 880 kWh. Core loss runs all day: 24 times 0.5 gives 12 kWh. Copper loss is 6 times 1.5 plus 10 times 0.25 times 1.5, or 12.75 kWh. All-day efficiency is 880 divided by 904.75, about 97.3 percent."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "The short-circuit test on a transformer at rated current reads 1.5 kW. What copper loss do you expect when it carries 75 percent of rated load?"
    type: scenario
    difficulty: beginner
    a: "Copper loss varies with the square of load current. At 75 percent load the factor is 0.75 squared, or 0.5625, so the copper loss is 0.5625 times 1.5 kW, about 0.84 kW. The core loss does not change with load, so I would add the open-circuit test reading to this to get the total loss."
    related: /electrical-engineering/transformer-losses-and-efficiency/
  - q: "Your plant has a 60 Hz transformer and wants to use it on a 50 Hz supply at the same rated voltage. What do you tell them?"
    type: scenario
    difficulty: advanced
    a: "From E equal to 4.44 f N Phi m, the same voltage at a lower frequency needs about 20 percent more peak flux. That pushes the core towards saturation, so magnetising current and core loss rise and the core runs hotter. Chapman notes that a 60 Hz transformer must have its voltage reduced by about one sixth to run safely on 50 Hz."
    related: /electrical-engineering/transformer-working-principle/
  - q: "Two transformers are to be connected in parallel to share a growing load. What do you check before closing the paralleling breaker?"
    type: scenario
    difficulty: intermediate
    a: "The voltage ratios must match, or a circulating current flows even at no load. Polarity and phase sequence must be the same, and for three-phase units the vector groups must give the same phase shift, so Dyn11 cannot be paralleled with Dyn1. The per unit impedances should be nearly equal so that each transformer shares load in proportion to its kVA rating."
  - q: "A newly installed transformer trips on its 87T differential relay every time it is energised, but every test shows it is healthy. What do you suspect?"
    type: scenario
    difficulty: advanced
    a: "Magnetising inrush is the first suspect, because it flows on the energised side only and looks like an internal fault. I would check that second harmonic blocking is enabled and set correctly. Next I would check CT polarity, ratio and the vector group correction in the relay, since a wiring or setting error also gives a false difference current."
    related: /electrical-engineering/transformer-differential-protection/
---
These transformer interview questions cover what electrical engineering interviews usually test: the working principle, the EMF equation, losses and efficiency, tests, per unit impedance, vector groups and protection. Each answer is short enough to say aloud and links to the article that covers the topic in full.

## How to use these transformer interview questions

Read the descriptive answers first, then try the practice MCQs without looking at the explanation. The scenario questions are the kind a panel asks to see whether you can apply the theory to a real substation, so work them on paper with units.

Most answers trace back to the flux. Voltage and frequency fix the flux, the flux fixes the induced EMF and the core loss, and load current fixes the copper loss. If you can follow that chain, you can work out most of the numerical questions.

## Topics covered

- Mutual induction, the EMF equation, turns ratio, construction and frequency: see the [transformer working principle](/electrical-engineering/transformer-working-principle/).
- Core and copper loss, the open-circuit and short-circuit tests, maximum and all-day efficiency: see [transformer losses and efficiency](/electrical-engineering/transformer-losses-and-efficiency/).
- Vector groups, magnetising inrush, the Buchholz relay and the 87T relay: see [transformer differential protection](/electrical-engineering/transformer-differential-protection/).
- Per unit impedance, fault level and parallel operation.

For related topics, revise [power factor](/electrical-engineering/power-factor/), the [overcurrent relay](/electrical-engineering/overcurrent-relay/) used as transformer backup protection, and the [insulation resistance test](/electrical-engineering/insulation-resistance-test/) done before commissioning.
