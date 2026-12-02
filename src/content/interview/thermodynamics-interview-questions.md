---
title: "Thermodynamics Interview Questions and Answers"
description: "Thermodynamics interview questions with answers: laws, entropy, cycles, COP, steam and gas processes, practice MCQs and scenarios for freshers."
pubDate: 2026-12-02
reviewedDate: 2026-12-02
discipline: mechanical-engineering
subcategory: thermodynamics
focusKeyword: "thermodynamics interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Mechanical engineer, Graduate engineer trainee, Maintenance engineer, HVAC engineer]
tags: [thermodynamics, interview-questions, entropy, carnot-cycle, refrigeration]
faq:
  - q: "Which thermodynamics topics come up most in mechanical engineering interviews?"
    a: "The four laws, the difference between heat and work, entropy, the Carnot cycle, COP of refrigerators and heat pumps, ideal gas processes, enthalpy and throttling, and the Rankine and Otto cycles. Interviewers often follow a definition with a short calculation or a claim to check."
  - q: "Do I need to memorise steam table values for an interview?"
    a: "No. You should know how to read the tables, what dryness fraction means and a few fixed points such as the triple point and critical point of water. Interview calculations normally give you the property values or use ideal gas relations."
  - q: "How should a fresher answer a thermodynamics question they are unsure about?"
    a: "Start from the law that governs it. Most questions reduce to the first law energy balance or the second law limit set by the Carnot efficiency, so writing that balance on paper and checking units usually leads to the answer."
references:
  - text: "Y. A. Cengel and M. A. Boles, Thermodynamics: An Engineering Approach, 9th ed., McGraw-Hill Education, 2019"
  - text: "P. K. Nag, Engineering Thermodynamics, 6th ed., McGraw-Hill Education (India), 2017"
  - text: "G. F. C. Rogers and Y. R. Mayhew, Engineering Thermodynamics: Work and Heat Transfer, 4th ed., Longman, 1992"
  - text: "M. J. Moran, H. N. Shapiro, D. D. Boettner and M. B. Bailey, Fundamentals of Engineering Thermodynamics, 8th ed., Wiley, 2014"
  - text: "ASHRAE Handbook: Fundamentals, ASHRAE, 2021"
questions:
  - q: "What is the zeroth law of thermodynamics and why does it matter?"
    type: descriptive
    difficulty: beginner
    a: "If two bodies are each in thermal equilibrium with a third body, they are in thermal equilibrium with each other. It sounds obvious, but it is the basis of temperature measurement. The third body is the thermometer: when it reads the same for two objects, we can say they are at the same temperature without ever bringing them into contact."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "State the first law of thermodynamics for a closed system."
    type: descriptive
    difficulty: beginner
    a: "Energy can be neither created nor destroyed, only changed in form. For a closed system the net heat added minus the net work done by the system equals the change in its total energy, written Q minus W equals delta E. When kinetic and potential energy changes are small, delta E is simply the change in internal energy, delta U."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "What is the difference between heat and work?"
    type: descriptive
    difficulty: beginner
    a: "Both are energy crossing a system boundary, and neither is a property of the system. Heat crosses because of a temperature difference. Work is any other energy interaction, such as a rotating shaft or a moving piston. Both are path functions, so their values depend on the process followed between two states, not only on the end states."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "Give the Kelvin-Planck and Clausius statements of the second law."
    type: descriptive
    difficulty: intermediate
    a: "Kelvin-Planck: no device working in a cycle can receive heat from a single reservoir and produce an equal amount of net work, so no heat engine is 100 percent efficient. Clausius: no device working in a cycle can transfer heat from a colder body to a hotter body with no other effect, so a refrigerator needs work input. The two statements are equivalent."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "What is entropy, in terms an engineer can use?"
    type: descriptive
    difficulty: intermediate
    a: "Entropy is a property defined by dS equal to dQ divided by T for a reversible process. In practice it tracks irreversibility. The entropy of an isolated system never decreases: it stays constant for a reversible process and rises for a real one. Friction, unrestrained expansion and heat transfer across a finite temperature difference all generate entropy and waste work potential."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "What does the third law of thermodynamics say?"
    type: descriptive
    difficulty: beginner
    a: "The entropy of a pure crystalline substance at absolute zero temperature is zero. This gives an absolute reference point for entropy, which chemists use for absolute entropy values in reaction calculations. A common corollary is that absolute zero cannot be reached in a finite number of steps."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "Why is the Carnot cycle the benchmark for every heat engine?"
    type: descriptive
    difficulty: intermediate
    a: "The Carnot cycle has two reversible isothermal processes and two reversible adiabatic processes. The Carnot principles say no engine working between the same two reservoirs can be more efficient than a reversible one, and all reversible engines between them have the same efficiency, 1 minus TL over TH with temperatures in kelvin. Real engines fall below this limit because of irreversibilities."
    related: /mechanical-engineering/carnot-cycle/
  - q: "Define intensive and extensive properties with examples."
    type: descriptive
    difficulty: beginner
    a: "An intensive property does not depend on the size of the system: temperature, pressure and density are examples. An extensive property scales with the amount of matter: mass, volume and total energy. Dividing an extensive property by mass gives a specific property, such as specific volume, which behaves as an intensive property."
  - q: "What is enthalpy and why do we use it for flow processes?"
    type: descriptive
    difficulty: intermediate
    a: "Enthalpy is defined as h equal to u plus pv. In a flowing stream, the fluid carries its internal energy and also the flow work pv needed to push it across the boundary. Enthalpy combines the two, so the steady flow energy equation for turbines, compressors, nozzles and heat exchangers is written neatly in terms of enthalpy changes."
  - q: "Explain the polytropic process pv to the power n equals constant and its special cases."
    type: descriptive
    difficulty: intermediate
    a: "A polytropic process follows pv to the power n equals a constant. Particular values of n give the familiar processes: n equal to 0 is constant pressure, n equal to 1 is isothermal for an ideal gas, n equal to gamma is reversible adiabatic (isentropic) for an ideal gas, and n tending to infinity is constant volume. Real compressions usually lie between isothermal and isentropic."
  - q: "What happens to enthalpy in a throttling process?"
    type: descriptive
    difficulty: intermediate
    a: "Throttling through a valve or capillary tube involves no work and, as a rule, negligible heat transfer and kinetic energy change. The steady flow energy equation then gives equal enthalpy before and after the valve. Pressure drops and entropy rises, so the process is irreversible. For an ideal gas the temperature stays the same; for a real fluid such as a refrigerant it usually falls."
    related: /mechanical-engineering/vapour-compression-refrigeration-cycle/
  - q: "What is dryness fraction of steam?"
    type: descriptive
    difficulty: beginner
    a: "Dryness fraction, or quality x, is the mass of dry vapour divided by the total mass of a wet steam mixture. It ranges from 0 for saturated liquid to 1 for dry saturated vapour. A mixture property follows from the tables as the liquid value plus x times the change on evaporation, for example h equal to hf plus x times hfg."
  - q: "Name the four components of a simple Rankine cycle and the process in each."
    type: descriptive
    difficulty: intermediate
    a: "The pump raises the pressure of the liquid water, ideally isentropically. The boiler adds heat at constant pressure, turning the water into steam. The turbine expands the steam, ideally isentropically, producing work. The condenser rejects heat at constant pressure and returns the steam to saturated liquid. Pump work is small because liquid has a very small specific volume."
  - q: "What is the difference between a refrigerator and a heat pump?"
    type: descriptive
    difficulty: beginner
    a: "Both run the same cycle and move heat from a cold space to a warm one using work. They differ in purpose. A refrigerator is rated on heat removed from the cold space, so COP equals QL over W. A heat pump is rated on heat delivered to the warm space, so COP equals QH over W. For the same conditions, the heat pump COP is the refrigerator COP plus 1."
    related: /mechanical-engineering/vapour-compression-refrigeration-cycle/
  - q: "The efficiency of a Carnot engine working between 600 K and 300 K is"
    type: mcq
    options: ["25 percent", "50 percent", "67 percent", "100 percent"]
    correct: 1
    a: "Carnot efficiency is 1 minus TL over TH with absolute temperatures. Here that is 1 minus 300 over 600, which equals 0.5 or 50 percent. A common slip is to use degrees Celsius, which gives a wrong answer. The value is the upper limit for any engine running between these two reservoirs."
    related: /mechanical-engineering/carnot-cycle/
  - q: "For an ideal gas, the difference cp minus cv equals"
    type: mcq
    options: ["The gas constant R", "The ratio gamma", "Zero", "The universal gas constant divided by temperature"]
    correct: 0
    a: "For an ideal gas, cp minus cv equals the specific gas constant R. For air, cp is about 1.005 kJ/kg K and cv about 0.718 kJ/kg K, so the difference is 0.287 kJ/kg K, which is R for air. Their ratio, gamma, is about 1.4. Gamma is a ratio, not a difference, which rules out the second option."
  - q: "In a throttling process, which property remains constant?"
    type: mcq
    options: ["Entropy", "Pressure", "Enthalpy", "Internal energy"]
    correct: 2
    a: "With no work, negligible heat transfer and negligible change in velocity, the steady flow energy equation gives equal enthalpy at inlet and outlet. Pressure falls by design, and entropy rises because throttling is irreversible. Internal energy changes in general, since the pv term changes across the valve. This is why the expansion valve line on a p-h chart is vertical."
    related: /mechanical-engineering/vapour-compression-refrigeration-cycle/
  - q: "A reversible adiabatic process for an ideal gas is also"
    type: mcq
    options: ["Isothermal", "Isentropic", "Isobaric", "Isenthalpic"]
    correct: 1
    a: "A reversible process produces no entropy, and an adiabatic process transfers no heat, so no entropy crosses the boundary either. The entropy therefore stays constant, which makes the process isentropic. For an ideal gas it follows pv to the power gamma equals constant. Temperature, pressure and enthalpy all change during it."
  - q: "The COP of a Carnot refrigerator working between minus 10 degrees C and 30 degrees C is about"
    type: mcq
    options: ["0.33", "4.0", "6.6", "7.6"]
    correct: 2
    a: "Convert to kelvin first: TL is 263 K and TH is 303 K. COP for a Carnot refrigerator equals TL divided by TH minus TL, which is 263 divided by 40, or about 6.6. The heat pump COP for the same temperatures would be about 7.6, which is the trap in the last option."
    related: /mechanical-engineering/carnot-cycle/
  - q: "Which of these is a path function?"
    type: mcq
    options: ["Internal energy", "Enthalpy", "Work", "Entropy"]
    correct: 2
    a: "Work and heat depend on the process followed between two states, so they are path functions and are written as inexact differentials. Internal energy, enthalpy and entropy are properties: their change depends only on the end states, whatever route is taken. On a p-v diagram, the work of a reversible process is the area under its curve, which changes with the path."
  - q: "Air standard Otto cycle efficiency with compression ratio 8 and gamma 1.4 is closest to"
    type: mcq
    options: ["44 percent", "50 percent", "56.5 percent", "65 percent"]
    correct: 2
    a: "Air standard Otto efficiency is 1 minus 1 over r to the power gamma minus 1. With r equal to 8 and gamma equal to 1.4, 8 to the power 0.4 is about 2.297, so efficiency is 1 minus 0.435, or about 56.5 percent. Real petrol engines are well below this because of friction, heat loss and real gas properties."
  - q: "The entropy of an isolated system during a real process"
    type: mcq
    options: ["Decreases", "Remains constant", "Increases", "Becomes zero"]
    correct: 2
    a: "This is the increase of entropy principle. For an isolated system, entropy change equals entropy generated, which is zero for an ideal reversible process and positive for every real process. It can never decrease. The entropy of part of a system can fall, as in a cooled object, but the surroundings gain more."
    related: /mechanical-engineering/laws-of-thermodynamics/
  - q: "An inventor claims an engine that takes heat at 500 K, rejects it at 300 K and has a thermal efficiency of 60 percent. Would you accept the claim?"
    type: scenario
    difficulty: intermediate
    a: "No. The Carnot limit between these reservoirs is 1 minus 300 over 500, which is 40 percent. No engine working between 500 K and 300 K can beat a reversible engine, so a 60 percent claim violates the second law. I would ask how the temperatures and heat input were measured, since the error usually lies there."
    related: /mechanical-engineering/carnot-cycle/
  - q: "A chiller removes 5 kW from a cold store and its compressor draws 1.25 kW. What is its COP, and how much heat does the condenser reject?"
    type: scenario
    difficulty: beginner
    a: "COP for refrigeration is heat removed divided by work input, so 5 divided by 1.25 gives 4. By the first law applied to the whole cycle, the condenser must reject the heat taken in plus the work, which is 5 plus 1.25, or 6.25 kW, ignoring heat losses from the compressor shell."
    related: /mechanical-engineering/vapour-compression-refrigeration-cycle/
  - q: "1 kg of air at 300 K expands isothermally and reversibly until its volume doubles. How much work does it do?"
    type: scenario
    difficulty: intermediate
    a: "For an ideal gas in a reversible isothermal process, work equals m R T ln of V2 over V1. With R for air equal to 0.287 kJ/kg K, that is 1 times 0.287 times 300 times ln 2, about 59.7 kJ. Internal energy of an ideal gas depends only on temperature, so the same 59.7 kJ must enter as heat."
  - q: "You heat 1 kg of water from 300 K to 350 K at constant pressure. Estimate its entropy change."
    type: scenario
    difficulty: intermediate
    a: "Treat water as an incompressible liquid with constant specific heat c of about 4.18 kJ/kg K. Entropy change equals m c ln of T2 over T1, which is 4.18 times ln of 350 over 300, about 0.644 kJ/K. Temperatures must be in kelvin. Steam tables give a very close value, which is a good check."
  - q: "A plant engineer finds that a steam turbine's exhaust is wetter than design. Which thermodynamic causes would you check first?"
    type: scenario
    difficulty: advanced
    a: "Wetter exhaust means the expansion ends lower inside the vapour dome. I would check whether inlet steam temperature or pressure has dropped, since less superheat moves the expansion line into the wet region earlier. I would then check condenser pressure, because a lower back pressure also raises moisture. Reheat, where fitted, is the design fix, as moisture erodes the last stage blades."
  - q: "During a site interview you are asked why a heat pump can deliver more heat than the electricity it uses. How do you explain it without breaking the first law?"
    type: scenario
    difficulty: beginner
    a: "The heat pump does not create energy, it moves it. Electrical work drives the compressor, which lifts heat taken from outdoor air or the ground up to a higher temperature. The heat delivered indoors equals the heat taken from outside plus the work input, so COP above 1 is normal and fully consistent with energy conservation. The second law limits how high the COP can go."
---
These thermodynamics interview questions cover what mechanical engineering interviews usually test: the laws, entropy, ideal gas processes, steam, power and refrigeration cycles. Each answer is short enough to say aloud and links to the article that covers the topic in full.

## How to use these thermodynamics interview questions

Read the descriptive answers first, then try the practice MCQs without looking at the explanation. The scenario questions are the kind a panel asks to see whether you can apply a law to a real machine, so work them on paper with units.

Most answers come back to two ideas: the first law energy balance and the second law limit set by the Carnot efficiency. If you can write those two quickly, you can work out most of the numerical questions.

## Topics covered

- Zeroth, first, second and third laws, heat and work, and entropy: see [laws of thermodynamics](/mechanical-engineering/laws-of-thermodynamics/).
- Reversible cycles, the Carnot limit and COP: see the [Carnot cycle](/mechanical-engineering/carnot-cycle/).
- Throttling, refrigerators and heat pumps: see the [vapour compression refrigeration cycle](/mechanical-engineering/vapour-compression-refrigeration-cycle/).
- Properties, enthalpy, dryness fraction, polytropic processes and the Rankine and Otto cycles.

For the heat transfer side of thermal interviews, revise [modes of heat transfer](/mechanical-engineering/modes-of-heat-transfer/) and [Fourier's law of heat conduction](/mechanical-engineering/fouriers-law-of-heat-conduction/).
