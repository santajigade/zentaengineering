---
title: "Pump Interview Questions and Answers for Engineers"
description: "Pump interview questions with answers: centrifugal pump parts, head, pump curves, power, affinity laws, NPSH, cavitation, MCQs and plant scenarios."
pubDate: 2026-12-14
reviewedDate: 2026-12-14
discipline: mechanical-engineering
subcategory: pumps-compressors-turbines
focusKeyword: "pump interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Mechanical engineer, Maintenance engineer, Process engineer, Graduate engineer trainee]
tags: [pump-interview-questions, centrifugal-pump, npsh, cavitation, affinity-laws, interview-questions]
faq:
  - q: "Which pump topics come up most in interviews?"
    a: "How a centrifugal pump turns rotation into pressure, the main parts, head against flow on the pump curve, the operating point with the system curve, pump power, the affinity laws, NPSH and cavitation, and safe starting. Plant interviews add a fault scenario such as a noisy pump or an overloaded motor."
  - q: "How should I answer a pump calculation in the interview room?"
    a: "Convert flow to m³/s first, then write P equals rho g Q H with units beside every number. Divide by pump efficiency for shaft power and by motor efficiency for electrical input. Finish by naming the next standard motor size, because that is the decision the calculation is for."
  - q: "What is the one pump fact panels check most often?"
    a: "That NPSH available must stay above NPSH3 with a margin. Many candidates call NPSH3 the point where cavitation starts. It is not: the head has already dropped by 3 percent there, so the pump is cavitating."
references:
  - text: "I. J. Karassik, J. P. Messina, P. Cooper and C. C. Heald, Pump Handbook, 4th ed., McGraw-Hill, 2008"
  - text: "J. F. Gülich, Centrifugal Pumps, 3rd ed., Springer, 2014"
  - text: "Y. A. Çengel and J. M. Cimbala, Fluid Mechanics: Fundamentals and Applications, 4th ed., McGraw-Hill"
  - text: "ANSI/HI 9.6.1-2017, Rotodynamic Pumps Guideline for NPSH Margin, Hydraulic Institute"
  - text: "ANSI/HI 9.6.6-2016, Rotodynamic Pumps for Pump Piping, Hydraulic Institute"
  - text: "ISO 9906:2012, Rotodynamic pumps, Hydraulic performance acceptance tests, Grades 1, 2 and 3"
  - text: "Hydraulic Institute, The Basics of NPSH and Pump Operating Regions"
    url: "https://www.pumps.org/2022/12/07/the-basics-of-npsh-pump-operating-regions/"
  - text: "Wilo, The Rules Behind Flow, Pressure and Power (affinity laws)"
    url: "https://wilo.com/us/en_us/Training/On-Demand-Resources/Pump-Basics/Affinity-Laws-Made-Simple/"
  - text: "Industrial Monitor Direct, Centrifugal Pump Motor Starting Current: Closed vs Open Valve"
    url: "https://industrialmonitordirect.com/blogs/knowledgebase/centrifugal-pump-motor-starting-current-closed-vs-open-valve"
questions:
  - q: "Explain the working principle of a centrifugal pump in three steps."
    type: descriptive
    difficulty: beginner
    a: "Liquid enters axially at the impeller eye, where pressure falls as the impeller throws liquid outwards, so more flows in. The rotating vanes then raise both the pressure and the velocity of the liquid as it moves to the tip. Finally the volute, a spiral casing whose area grows towards the discharge, slows the liquid and turns that velocity into pressure."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "Name the main parts of a centrifugal pump and say what each does."
    type: descriptive
    difficulty: beginner
    a: "The impeller adds energy to the liquid. The volute or diffuser casing converts velocity to pressure. The shaft carries the impeller and takes torque from the motor, and bearings carry its radial and axial loads. A gland packing or mechanical seal stops leakage where the shaft leaves the casing, and wear rings limit recirculation from discharge back to suction."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "What is the difference between a closed and an open impeller?"
    type: descriptive
    difficulty: beginner
    a: "A closed impeller has shrouds on both sides of the vanes. It guides the liquid well and gives better efficiency, so clean liquid services use it. Open and semi-open impellers have one shroud or none, which leaves the vane passages less likely to clog. They are chosen for liquids carrying solids, accepting some loss in efficiency."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "Where is velocity converted to pressure in a centrifugal pump, and what law explains it?"
    type: descriptive
    difficulty: beginner
    a: "In the volute, whose flow area grows towards the discharge, or in a ring of stationary diffuser vanes, which some pumps use instead of or with a volute. As the area grows the velocity falls. The Bernoulli equation shows that the kinetic energy lost reappears as a rise in static pressure, which is the pressure you read at the discharge gauge."
    related: /mechanical-engineering/bernoulli-equation/
  - q: "Why do we rate pumps in metres of head rather than in kPa?"
    type: descriptive
    difficulty: intermediate
    a: "The head a centrifugal pump develops comes from rotation, so it is roughly the same for any liquid of low viscosity. The pressure it produces is proportional to density. Quoting head in metres of liquid gives one curve that holds for water, light oils and similar liquids, and the pressure is found afterwards from rho g H for the liquid actually pumped."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "Describe the shape of a typical radial flow pump curve."
    type: descriptive
    difficulty: intermediate
    a: "Head is highest at zero flow, the shut-off head, and falls as flow increases. Shaft power rises with flow. Efficiency climbs to a peak, the best efficiency point, and then falls again. NPSH3 also rises with flow. The pump should run near the BEP, because far to either side vibration, recirculation and seal wear increase."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "What is a system curve and how does it set the operating point?"
    type: descriptive
    difficulty: intermediate
    a: "The system curve shows the head the piping needs at each flow: the static head plus friction losses that rise with flow squared. A pump does not choose its own flow. It runs where its head curve crosses the system curve. Throttling a discharge valve steepens the system curve, and a speed change moves the pump curve, so either one shifts the operating point."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "Write the pump power equations and explain each efficiency."
    type: descriptive
    difficulty: beginner
    a: "Hydraulic power is rho g Q H, the energy given to the liquid each second. Shaft power is that divided by pump efficiency, since losses in the pump warm the liquid slightly. Electrical input is shaft power divided by motor efficiency. With rho in kg/m³, Q in m³/s and H in m, the answer comes out in watts."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "State the affinity laws for a centrifugal pump."
    type: descriptive
    difficulty: intermediate
    a: "For a given pump, flow is proportional to speed, head to speed squared and power to speed cubed. They are used to estimate performance when speed is changed with a variable frequency drive. Because power goes with the cube, a 20 percent speed cut brings shaft power down to about half."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "What is cavitation and where in the pump does it start?"
    type: descriptive
    difficulty: beginner
    a: "Cavitation is the formation and violent collapse of vapour bubbles when the local liquid pressure falls to its vapour pressure. It starts at the lowest pressure point in the system, just inside the impeller eye on the low pressure side of the vane inlet edges. The bubbles collapse further along the vanes where pressure has risen, which pits the metal."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "Define NPSH available and NPSH3. Why is NPSH3 not a safe limit?"
    type: descriptive
    difficulty: intermediate
    a: "NPSHa is the total suction head above the vapour pressure head, set by the installation. NPSH3 is set by the pump: the Hydraulic Institute takes NPSH required as the NPSH at which head falls by 3 percent at constant flow. A pump running with NPSHa equal to NPSH3 already gives reduced head because of cavitation, so NPSHa must sit above NPSH3 with a margin."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "Write the formula for NPSH available for a pump drawing from a tank."
    type: descriptive
    difficulty: intermediate
    a: "NPSHa equals (p_s minus p_v) divided by rho g, plus z_s, minus h_f. Here p_s is the absolute pressure on the liquid surface, p_v the vapour pressure at pumping temperature, z_s the liquid level above the impeller centreline, negative for a suction lift, and h_f the suction line friction loss. Anything that lowers p_s or z_s, or raises p_v or h_f, cuts NPSHa."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "How much NPSH margin above NPSH3 should you allow?"
    type: descriptive
    difficulty: advanced
    a: "There is no single number for every pump. Higher energy pumps need an adequate margin of NPSHa above NPSH3, because running near NPSH3 already means cavitation and reduced head. In an interview, say you would take the margin from ANSI/HI 9.6.1 for that service or agree it with the pump supplier, and then check NPSHa against NPSH3 times that margin at the highest flow."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "Why must a centrifugal pump be primed?"
    type: descriptive
    difficulty: beginner
    a: "The pressure an impeller creates depends on the density of the fluid inside it. Air has a far lower density than water, so an impeller full of air cannot create enough suction to draw liquid up into the pump. The casing and suction line must be filled first, unless the pump is self-priming. A foot valve helps keep a suction lift line full."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "Why is a radial pump started with the discharge valve nearly closed?"
    type: descriptive
    difficulty: intermediate
    a: "For most radial flow pumps power demand is lowest at zero flow, so starting against a closed or nearly closed valve keeps the starting load on the induction motor low. The valve is then opened promptly. Running long at shut-off heats the liquid and stresses the pump, so this is a starting method, never a way of running."
    related: /electrical-engineering/induction-motor-working-principle/
  - q: "Hydraulic power for 36 m³/h of water against 20 m head is about"
    type: mcq
    difficulty: beginner
    options: ["0.72 kW", "1.96 kW", "3.27 kW", "7.06 kW"]
    correct: 1
    a: "Q equals 36 divided by 3600, which is 0.01 m³/s. P equals 1000 times 9.81 times 0.01 times 20, which is 1962 W, about 1.96 kW. The 3.27 kW option is the shaft power if pump efficiency is 60 percent. The 7.06 kW option comes from leaving Q in m³/h and dividing by 1000 instead of 3600."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "A pump's speed is cut from 1450 rpm to 1160 rpm. Its power falls to about what fraction?"
    type: mcq
    difficulty: intermediate
    options: ["80 percent", "64 percent", "51 percent", "40 percent"]
    correct: 2
    a: "The speed ratio is 1160 divided by 1450, which is 0.80. Power varies with speed cubed, so 0.80 cubed gives 0.512, about 51 percent. Flow falls to 80 percent and head to 64 percent. Picking 64 percent means applying the head law to power, a common slip under time pressure."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "If pump speed is doubled, the shaft power becomes"
    type: mcq
    difficulty: beginner
    options: ["2 times", "4 times", "8 times", "16 times"]
    correct: 2
    a: "By the affinity laws power varies with speed cubed, so 2 cubed gives 8 times the power. Flow doubles and head rises four times. In practice the motor would overload long before this, which is why a speed increase on a VFD is always checked against motor rating and NPSH."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "A pump gives 30 m of head on water. On a light oil of density 800 kg/m³ the discharge pressure rise is about"
    type: mcq
    difficulty: intermediate
    options: ["235 kPa", "294 kPa", "368 kPa", "30 kPa"]
    correct: 0
    a: "Head stays about 30 m for a low viscosity liquid. Pressure rise equals rho g H: 800 times 9.81 times 30 gives 235 kPa. On water the same pump gives 1000 times 9.81 times 30, or 294 kPa. The 368 kPa option divides by the density ratio instead of multiplying, and 30 kPa confuses metres with kPa."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "As the Hydraulic Institute defines it, NPSH3 is the NPSH at which"
    type: mcq
    difficulty: intermediate
    options: ["cavitation just begins", "head falls by 3 percent at constant flow", "flow falls by 3 percent", "efficiency falls by 3 points"]
    correct: 1
    a: "The Hydraulic Institute takes NPSH required as the NPSH at which head drops by 3 percent at constant flow, which is why it is written NPSH3. The first option is the common trap: at NPSH3 the pump already runs with reduced head because of cavitation. That is why NPSHa must exceed NPSH3 with a margin rather than just match it."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "Which change increases NPSH available?"
    type: mcq
    difficulty: beginner
    options: ["Raising the liquid temperature", "Adding bends to the suction line", "Raising the suction tank level", "Partly closing the suction valve"]
    correct: 2
    a: "Raising the liquid level increases z_s and so raises NPSHa. Hotter liquid raises vapour pressure, extra bends raise friction loss, and a partly closed suction valve adds loss too. All three of those cut NPSHa. Throttle a centrifugal pump on the discharge side, never the suction side."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "A pump crackles like it is pumping gravel, head is below the curve and discharge pressure fluctuates. What do you check?"
    type: scenario
    difficulty: intermediate
    a: "These are cavitation signs. Measure suction pressure at the flange, convert it to NPSHa, and compare it with NPSH3 from the curve at the measured flow. Then check the usual causes: low tank level, a blocked strainer or part closed suction valve, hotter liquid than designed, or running far right of the BEP where NPSH3 rises. Record where any impeller pitting is at the next opening."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "A pump runs fine in winter but becomes noisy and loses head on hot summer batches. Explain and suggest a fix."
    type: scenario
    difficulty: intermediate
    a: "Vapour pressure of water rises with temperature, and p_v is subtracted in the NPSHa formula. With the same tank level and the same piping, NPSHa falls as the liquid heats until it drops close to NPSH3, and the pump starts to cavitate and lose head. Fixes are to cool the liquid, pressurise the suction vessel, or raise the level so the pump has a flooded suction."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "A pump is noisy only at very low flow, though NPSHa is well above NPSH3. What is happening?"
    type: scenario
    difficulty: advanced
    a: "The pump is running outside its preferred operating region. There, flow recirculation and separation cause extra loading, vibration and local cavitation, and suction recirculation limits how far left on the curve a pump may safely run. Compare the actual flow with the pump's minimum flow and keep it above that, for example with a minimum flow bypass, which also stops the liquid overheating."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "Bubbles and noise appear at a sump pump inlet and you can see a vortex. Is it cavitation?"
    type: scenario
    difficulty: intermediate
    a: "Probably not. A visible vortex points to air entrainment from low submergence or leaking suction joints. Both give noise and lower head, but cavitation depends on suction pressure and temperature, and vapour bubbles collapse back into liquid while air bubbles do not. Increase submergence, fit a vortex breaker and seal the suction joints."
    related: /mechanical-engineering/pump-cavitation-and-npsh/
  - q: "A 50 m³/h water duty needs 30 m head. Pump efficiency is 70 percent and motor efficiency 92 percent. Size the motor."
    type: scenario
    difficulty: intermediate
    a: "Q is 50 divided by 3600, or 0.01389 m³/s. Hydraulic power is 1000 times 9.81 times 0.01389 times 30, about 4.09 kW. Shaft power is 4.09 divided by 0.70, about 5.84 kW, and electrical input is 5.84 divided by 0.92, about 6.35 kW. Choose the next larger standard motor rating above the shaft power plus your margin, and check shaft power at the far right of the curve too."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
  - q: "After commissioning, a radial pump's motor trips on overload. The system head turned out lower than designed. Why?"
    type: scenario
    difficulty: advanced
    a: "Lower system head moves the operating point to the right on the pump curve, to a higher flow. On a radial pump shaft power rises with flow, so the motor sized for the design point is overloaded. Measure flow and discharge pressure to confirm, then throttle the discharge or reduce speed. NPSH3 also rises at that flow, so check cavitation too."
    related: /mechanical-engineering/centrifugal-pump-working-principle/
---

Pump questions come up in almost every mechanical, maintenance and process interview, because centrifugal pumps move more liquid than any other type and every plant has dozens of them. Panels usually start with how the pump works and then test whether you can read a pump curve, size a motor and spot cavitation.

This set has 27 questions in three styles. Descriptive questions cover principle, parts, curves, power and NPSH. MCQs test quick calculations with the usual wrong options explained. Scenarios are the plant faults engineers are asked to diagnose: noise, overload and lost head.

Work the numbers yourself before reading the answers. Each answer links to the full article, and the free [pump sizing and NPSH calculator](/resources/free-tools/pump-sizing-npsh-calculator/) lets you repeat the NPSH and motor checks for your own duty point.
