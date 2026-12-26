---
title: "Heat Transfer Interview Questions and Answers"
description: "Heat transfer interview questions with answers: Fourier's law, convection, radiation, LMTD, NTU, fins, Biot number and critical insulation radius, with MCQs."
pubDate: 2026-12-26
reviewedDate: 2026-12-26
discipline: mechanical-engineering
subcategory: heat-transfer
focusKeyword: "heat transfer interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Mechanical engineer, Graduate engineer trainee, Process engineer, HVAC engineer]
tags: [heat-transfer, interview-questions, conduction, convection, heat-exchanger, lmtd]
faq:
  - q: "Which heat transfer topics come up most in mechanical engineering interviews?"
    a: "The three modes and their rate laws, thermal resistance in series, the overall coefficient U, LMTD and effectiveness-NTU for heat exchangers, fins, the Biot number and lumped cooling, and the critical radius of insulation. Interviewers often follow a definition with a short number check."
  - q: "Do I need to remember thermal conductivity values?"
    a: "Only the order of magnitude. Know that copper is around 400 W/m·K, steels sit roughly between 15 and 60, brick and glass near 1, and insulation near 0.03 to 0.04. That is enough to judge whether an answer makes sense."
  - q: "Should I use LMTD or effectiveness-NTU in an interview problem?"
    a: "Look at what is given. If both outlet temperatures are known or follow from an energy balance, LMTD is quick. If only the inlet temperatures and the exchanger size UA are given, use effectiveness-NTU, because LMTD would need iteration."
references:
  - text: "F. P. Incropera, D. P. DeWitt, T. L. Bergman and A. S. Lavine, Fundamentals of Heat and Mass Transfer, 7th ed., Wiley"
  - text: "Y. A. Cengel and A. J. Ghajar, Heat and Mass Transfer: Fundamentals and Applications, 6th ed., McGraw-Hill"
  - text: "J. P. Holman, Heat Transfer, 10th ed., McGraw-Hill"
  - text: "Ansys Innovation Space, Heat Exchanger Analysis: Design and Performance, Lesson 4 handout, 2019"
    url: "https://innovationspace.ansys.com/courses/wp-content/uploads/sites/5/2021/02/LT4C3-Lesson4-Handout-NT.pdf"
  - text: "Purdue University, ME 418 Heat Exchanger Analysis and Design, lecture slides, 2024"
    url: "https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2024/09/ME-418-Heat-Exchanger-Analysis-and-Design.pdf"
  - text: "MIT 16 Unified, Thermodynamics and Propulsion notes, Section 18.5, heat exchangers"
    url: "https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html"
  - text: "F. A. Morrison, CM3120 Lecture 7, Lumped parameter and macroscopic unsteady heat transfer, Michigan Technological University, 2020"
    url: "https://pages.mtu.edu/~fmorriso/cm3120/lectures/2020_CM3120_Lecture-7_LumpedParamAndMacroUnsteady.pdf"
  - text: "FAMU-FSU College of Engineering, EML 4304 fin heat transfer lecture"
    url: "https://web1.eng.famu.fsu.edu/~alvi/eml4304/webpage_old/documents/fin_transfer/Fin_lecture.pdf"
  - text: "FAMU-FSU College of Engineering, EML 3016 lecture notes, critical radius of insulation"
    url: "https://web1.eng.famu.fsu.edu/~alvi/EML3016/Lecture-notes-new/thermal%20bubble%20jet/tsld011.htm"
  - text: "NPTEL, Heat Transfer, Module 3 Lecture 14, critical and optimum insulation thickness"
    url: "https://archive.nptel.ac.in/content/storage2/courses/103103032/module3/lec14/3.html"
questions:
  - q: "What are the three modes of heat transfer?"
    type: descriptive
    difficulty: beginner
    a: "Conduction moves energy through a solid or a still fluid by molecular contact. Convection moves it between a surface and a moving fluid, combining conduction at the surface with bulk fluid motion. Radiation moves it as electromagnetic waves and needs no medium, which is why it is the only mode that works in a vacuum. Most real problems involve two or all three at once."
    related: /mechanical-engineering/modes-of-heat-transfer/
  - q: "State Fourier's law of heat conduction."
    type: descriptive
    difficulty: beginner
    a: "The conduction heat flux is proportional to the negative temperature gradient: q″ = minus k dT/dx, where k is the thermal conductivity in W/m·K. The minus sign says heat flows from hot to cold. For steady flow through a plane wall with constant k it becomes q = k A (T₁ minus T₂) / L. Fourier published it in 1822."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "Why is the temperature profile straight in a plane wall but curved in a pipe wall?"
    type: descriptive
    difficulty: intermediate
    a: "In a plane wall the area normal to the heat flow is constant, so a constant heat rate needs a constant gradient and the profile is a straight line. In a pipe wall the area grows with radius, so the gradient must fall as r rises. The profile is logarithmic, which is why the cylinder resistance is ln(r₂/r₁) / (2πLk)."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "What is thermal resistance, and how do you handle a composite wall?"
    type: descriptive
    difficulty: beginner
    a: "Thermal resistance rewrites a rate law like Ohm's law: q = ΔT / R. For conduction through a plane wall R = L/(kA), and for convection at a surface R = 1/(hA). Layers in series, such as brick, insulation and plaster, simply add their resistances, with temperature difference playing the part of voltage and heat rate the part of current."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "Why is the convection coefficient h not a material property?"
    type: descriptive
    difficulty: intermediate
    a: "Thermal conductivity k belongs to the material, but h depends on the fluid's properties, its velocity, the geometry and the flow regime. Change the fan speed and h changes, even though the fluid is the same. That is why h comes from correlations written in terms of the Reynolds, Prandtl and Nusselt numbers, not from a property table."
    related: /mechanical-engineering/modes-of-heat-transfer/
  - q: "What is the Nusselt number, and how is it different from the Biot number?"
    type: descriptive
    difficulty: advanced
    a: "The Nusselt number is Nu = h d / k_f, with d a characteristic length such as a cylinder diameter and k_f the thermal conductivity of the fluid. The Biot number looks similar, Bi = h L / k, but its k is the conductivity of the solid being heated or cooled. Nu describes convection in the fluid; Bi compares surface and internal resistances of the solid."
    related: /mechanical-engineering/reynolds-number/
  - q: "What is the Biot number and when can you use lumped capacitance analysis?"
    type: descriptive
    difficulty: intermediate
    a: "The Biot number is Bi = hV/(kA), with V/A the volume to surface area ratio as the characteristic length. It compares the resistance inside the solid with the resistance at its surface. When Bi is below 0.1 the temperature inside the body is nearly uniform, so you can treat the whole body as one temperature and use lumped analysis."
  - q: "What temperature history does lumped capacitance analysis predict?"
    type: descriptive
    difficulty: intermediate
    a: "The temperature approaches the fluid temperature exponentially: (T∞ minus T) / (T∞ minus T₀) = exp(minus hA t / (ρ c V)). In dimensionless form the exponent is minus Bi times Fo, where the Fourier number Fo = αt/D² and α = k/(ρc) is the thermal diffusivity. The quantity ρcV/(hA) is the time constant of the body."
  - q: "What is thermal diffusivity, and how is it different from thermal conductivity?"
    type: descriptive
    difficulty: intermediate
    a: "Thermal conductivity k says how well a material conducts heat at steady state. Thermal diffusivity, α = k / (ρ c_p), says how quickly a temperature change spreads through the material during transient heating or cooling. A high α means the inside of a part follows a surface temperature change quickly. It appears in the heat diffusion equation."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "What does the Stefan-Boltzmann law say about radiation from a real surface?"
    type: descriptive
    difficulty: beginner
    a: "A gray surface exchanging with large surroundings transfers q = ε σ A (Ts⁴ minus Tsur⁴), with σ = 5.67 × 10⁻⁸ W/m²K⁴ and temperatures in kelvin. Emissivity ε runs from near 0 for polished metals to above 0.9 for most paints and oxidised surfaces. Because of the fourth power, radiation dominates in furnaces and boilers."
    related: /mechanical-engineering/modes-of-heat-transfer/
  - q: "What is the log mean temperature difference?"
    type: descriptive
    difficulty: intermediate
    a: "LMTD is the effective temperature difference that makes q = U A ΔT_lm exact for a heat exchanger, where the gap between the two fluids changes along the length. It is ΔT_lm = (ΔT₁ minus ΔT₂) / ln(ΔT₁/ΔT₂). For parallel flow ΔT₁ and ΔT₂ are taken at the inlet end and outlet end. For counterflow they are T_h,in minus T_c,out and T_h,out minus T_c,in."
    related: /mechanical-engineering/what-is-lmtd/
  - q: "Why do we need a correction factor F with LMTD?"
    type: descriptive
    difficulty: advanced
    a: "The LMTD formula is derived for pure counterflow or parallel flow. Shell and tube exchangers with several passes and cross flow units fall between those cases, so the duty is written q = U A F ΔT_lm,CF using the counterflow LMTD. F is at most 1, and 1 means true counterflow. It depends on the geometry and on the inlet and outlet temperatures, read from charts against P and R."
    related: /mechanical-engineering/what-is-lmtd/
  - q: "When would you choose the effectiveness-NTU method over LMTD?"
    type: descriptive
    difficulty: intermediate
    a: "LMTD is easy when the inlet and outlet temperatures are known or follow from an energy balance, as in sizing a new exchanger. If you know only the inlet temperatures and the exchanger size UA, and need the outlets, LMTD needs an iterative procedure. Effectiveness-NTU handles that rating problem directly. The two methods are equivalent; they just suit different givens."
    related: /mechanical-engineering/what-is-lmtd/
  - q: "Define heat exchanger effectiveness and NTU."
    type: descriptive
    difficulty: intermediate
    a: "Effectiveness is ε = q / q_max, the actual duty over the most heat that could possibly move. q_max = C_min (T_h,in minus T_c,in), where C_min is the smaller of the two heat capacity rates, mass flow times specific heat. NTU, the number of transfer units, is UA / C_min. A bigger NTU means a larger exchanger for the same flows."
  - q: "Which resistances make up the overall heat transfer coefficient U of a tube?"
    type: descriptive
    difficulty: intermediate
    a: "Heat passes through resistances in series: convection on the inside, the fouling layer on the inside, conduction through the tube wall, and convection on the outside. Add them and invert to get UA. Fouling matters because a deposit adds resistance in series, so U falls as an exchanger gets dirty in service."
    related: /mechanical-engineering/modes-of-heat-transfer/
  - q: "Define fin efficiency and fin effectiveness."
    type: descriptive
    difficulty: intermediate
    a: "Fin efficiency is the heat the fin actually removes divided by the heat it would remove if its whole surface sat at the base temperature. Fin effectiveness is the heat removed by the fin divided by the heat the bare base area would lose without it, h A_c (T_b minus T∞). A fin is usually justified only when its effectiveness is above 2."
  - q: "Where are fins most worthwhile, and why?"
    type: descriptive
    difficulty: intermediate
    a: "Fins pay off where h is small, so they are common on the gas side of liquid to gas heat exchangers. On the liquid side h is already high and extra area adds little. A high k/h ratio and thin fins with a large perimeter to cross section ratio improve effectiveness."
  - q: "What assumptions sit behind the standard fin equation?"
    type: descriptive
    difficulty: advanced
    a: "Steady state, one dimensional conduction along the fin, a uniform convection coefficient over the fin surface and constant thermal conductivity. The usual derivation also assumes no heat generation inside the fin and neglects radiation. If the fin is thick, made of a poor conductor or runs hot enough for radiation to matter, these assumptions need checking."
  - q: "What is the critical radius of insulation?"
    type: descriptive
    difficulty: intermediate
    a: "Adding insulation to a small pipe adds conduction resistance but also increases the outer surface area for convection. Up to a certain radius the larger area wins and heat loss rises. Heat loss peaks at the critical radius, r_cr = k/h for a cylinder and 2k/h for a sphere, where k is the insulation conductivity and h the outside coefficient. Beyond it, more insulation cuts the loss."
  - q: "Can the critical radius be ignored for most steam pipes?"
    type: descriptive
    difficulty: advanced
    a: "Often yes. The critical radius is fixed by the insulation's k and the outside h. If k/h works out smaller than the bare pipe's outer radius, there is no critical thickness to worry about and any insulation reduces the loss. The practical design choice is then the optimum thickness, where insulation cost plus the cost of the heat lost is a minimum."
  - q: "Thermal conductivity is highest for which of these at about 300 K?"
    type: mcq
    options: ["Stainless steel AISI 304", "Pure aluminium", "Pure copper", "Window glass"]
    correct: 2
    a: "Pure copper, at about 401 W/m·K, against 237 for pure aluminium, 14.9 for AISI 304 stainless steel and 1.4 for window glass. Metals conduct well because free electrons carry energy as well as lattice vibrations. The trap is stainless steel: it is a metal, but its alloying cuts conductivity to about one twenty-seventh of copper's."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "For the same inlet and outlet temperatures, which arrangement gives the larger LMTD?"
    type: mcq
    options: ["Parallel flow", "Counterflow", "Both are always equal", "It depends only on U"]
    correct: 1
    a: "Counterflow. With the same terminal temperatures its LMTD is higher than parallel flow, so it needs less surface area for the same duty. For hot oil cooled from 120 to 70 °C by water heated from 20 to 45 °C, counterflow gives about 61.7 K and parallel flow about 54.1 K. U does not enter the LMTD at all."
    related: /mechanical-engineering/what-is-lmtd/
  - q: "Lumped capacitance analysis is reasonable when the Biot number is"
    type: mcq
    options: ["Greater than 1", "Less than 0.1", "Exactly 1", "Greater than 10"]
    correct: 1
    a: "Below 0.1. A low Biot number means the internal conduction resistance is small next to the surface convection resistance, so the body stays at nearly one temperature while it heats or cools. High Biot numbers mean large internal temperature differences, and you need a full transient conduction solution instead of the lumped exponential."
  - q: "A fin removes 12 W. The same base area without the fin would lose 4 W. Is the fin worth fitting?"
    type: mcq
    options: ["No, effectiveness is 0.33", "Yes, effectiveness is 3", "Only if efficiency is 100 percent", "Cannot tell without k"]
    correct: 1
    a: "Effectiveness is fin heat over bare base heat, 12 divided by 4, which is 3. The usual rule is that a fin is justified when effectiveness is above 2, so this one earns its place. The first option inverts the ratio. Fin efficiency is a different measure and is always below 100 percent for a real fin."
  - q: "A furnace inspection panel is 0.5 m² of AISI 304 stainless steel, 20 mm thick, with 40 K across it. Estimate the conduction heat rate."
    type: scenario
    difficulty: beginner
    a: "Use the plane wall form of Fourier's law, q = k A ΔT / L. With k = 14.9 W/m·K, A = 0.5 m², ΔT = 40 K and L = 0.02 m, q = 14.9 × 0.5 × 40 / 0.02 = 14,900 W. That is only the conduction resistance; in service the convection films on each face add resistance and the real rate is lower."
    related: /mechanical-engineering/fouriers-law-of-heat-conduction/
  - q: "A wall has 200 mm of brick (k about 1 W/m·K) and 50 mm of insulation (k about 0.04 W/m·K). Find the conduction heat flux for a 30 K difference across both layers."
    type: scenario
    difficulty: intermediate
    a: "Per square metre, the brick resistance is 0.2 / 1 = 0.2 m²K/W and the insulation 0.05 / 0.04 = 1.25 m²K/W. In series they add to 1.45 m²K/W. The flux is 30 / 1.45, about 20.7 W/m². The thin insulation layer carries over 85 percent of the total resistance, which is why it does most of the work."
    related: /mechanical-engineering/hvac-load-calculation/
  - q: "Shell side oil cools from 150 to 100 °C while tube side water heats from 30 to 70 °C. Work out P and R for the F chart."
    type: scenario
    difficulty: advanced
    a: "With T for the shell side and t for the tube side, P = (t₂ minus t₁) / (T₁ minus t₁) = (70 minus 30) / (150 minus 30) = 0.333. R = (T₁ minus T₂) / (t₂ minus t₁) = (150 minus 100) / (70 minus 30) = 1.25. You then read F from the chart for that shell and pass arrangement and multiply the counterflow LMTD by it."
    related: /mechanical-engineering/what-is-lmtd/
  - q: "An exchanger has C_min = 2 kW/K, UA = 5 kW/K, hot inlet 150 °C and cold inlet 30 °C. A test shows a duty of 180 kW. What are its effectiveness and NTU?"
    type: scenario
    difficulty: intermediate
    a: "q_max = C_min (T_h,in minus T_c,in) = 2 × (150 minus 30) = 240 kW. Effectiveness = 180 / 240 = 0.75. NTU = UA / C_min = 5 / 2 = 2.5. If a later test at the same flows and inlets shows a lower duty, fouling raising the resistance and cutting UA is the first thing to suspect."
  - q: "A pipe will be lagged with insulation of k = 0.04 W/m·K, with h = 10 W/m²K outside. The pipe's outer radius is 25 mm. Could thin lagging increase the heat loss?"
    type: scenario
    difficulty: intermediate
    a: "The critical radius for a cylinder is k/h = 0.04 / 10 = 0.004 m, or 4 mm. The pipe is already 25 mm in radius, well above that, so the loss falls from the first millimetre of lagging. The critical radius only matters for thin wires and small tubes, where the outer radius is below k/h."
  - q: "A 100 mm diameter stainless steel ball (k = 14.9 W/m·K) is quenched with h = 200 W/m²K. Can you treat it as lumped?"
    type: scenario
    difficulty: advanced
    a: "For a sphere V/A = r/3 = 0.05 / 3, about 0.0167 m. Bi = h(V/A)/k = 200 × 0.0167 / 14.9, about 0.22. That is above 0.1, so the centre lags the surface noticeably and lumped analysis is not safe. A 20 mm copper ball at h = 50 gives Bi of about 0.0004, which is comfortably lumped."
---

Heat transfer questions in interviews usually start with a rate law and end with a number. These answers keep the definitions short and show the arithmetic for the scenarios, so you can check your own working step by step.

## How to prepare

- Conduction, thermal resistance and the heat equation: see [Fourier's law of heat conduction](/mechanical-engineering/fouriers-law-of-heat-conduction/).
- Convection, radiation and how the modes combine: see [modes of heat transfer](/mechanical-engineering/modes-of-heat-transfer/).
- Heat exchanger sizing: see [LMTD](/mechanical-engineering/what-is-lmtd/).
- Flow regime behind convection correlations: see the [Reynolds number](/mechanical-engineering/reynolds-number/).
- Condensers and evaporators in practice: see the [vapour compression refrigeration cycle](/mechanical-engineering/vapour-compression-refrigeration-cycle/) and [HVAC load calculation](/mechanical-engineering/hvac-load-calculation/).

For the energy side of thermal interviews, revise the [laws of thermodynamics](/mechanical-engineering/laws-of-thermodynamics/) and our [thermodynamics interview questions](/interview-questions/mechanical-engineering/thermodynamics-interview-questions/).
