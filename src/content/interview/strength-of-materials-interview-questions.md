---
title: "Strength of Materials Interview Questions and Answers"
description: "Strength of materials interview questions with answers: stress, strain, elastic constants, beams, torsion, buckling, fatigue, MCQs and scenarios."
pubDate: 2026-12-11
reviewedDate: 2026-12-11
discipline: mechanical-engineering
subcategory: strength-of-materials
focusKeyword: "strength of materials interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Mechanical engineer, Design engineer, Graduate engineer trainee, Structural engineer]
tags: [strength-of-materials, interview-questions, stress-and-strain, bending-moment, factor-of-safety]
faq:
  - q: "Which strength of materials topics come up most in interviews?"
    a: "Stress and strain, Hooke's law, the elastic constants and Poisson's ratio, the stress-strain curve, factor of safety, shear force and bending moment diagrams, the bending and torsion formulas, column buckling and fatigue. Panels usually ask a definition first and then a quick calculation with real numbers."
  - q: "Should I memorise the standard beam formulas?"
    a: "Yes, the few that come up every time: wL squared over 8 and PL over 4 for a simply supported beam, wL squared over 2 and PL for a cantilever. Knowing that dM/dx equals V lets you rebuild most of the rest on paper."
  - q: "What is the best way to answer a numerical question in the interview room?"
    a: "Write the formula, put the numbers in with units, and convert everything to N and mm so stresses come out directly in MPa. Then say whether the answer looks sensible against the yield strength of the material."
references:
  - text: "J. M. Gere and B. J. Goodno, Mechanics of Materials, 9th ed., Cengage"
  - text: "R. C. Hibbeler, Mechanics of Materials, 10th ed., Pearson"
  - text: "R. C. Hibbeler, Structural Analysis, 10th ed., Pearson"
  - text: "R. G. Budynas and J. K. Nisbett, Shigley's Mechanical Engineering Design, 11th ed., McGraw-Hill"
  - text: "ISO 6892-1:2019, Metallic materials: Tensile testing, Part 1: Method of test at room temperature"
  - text: "ASTM E132, Standard Test Method for Poisson's Ratio at Room Temperature"
  - text: "University of Washington ME 354, Chapter 10: Compression and Buckling"
    url: "https://courses.washington.edu/me354a/chap10.pdf"
  - text: "University of Illinois, Introductory Solid Mechanics: Torsion"
    url: "https://mechref.engr.illinois.edu/sol/torsion.html"
questions:
  - q: "Define stress and strain. What are their units?"
    type: descriptive
    difficulty: beginner
    a: "Stress is the internal force per unit area that a loaded material carries, written sigma for normal stress and tau for shear stress. Its unit is the pascal, and in practice MPa, which equals N/mm². Strain is the change in length divided by the original length, so it has no unit. A 1 m bar that stretches 1 mm has a strain of 0.001."
    related: /mechanical-engineering/stress-and-strain/
  - q: "State Hooke's law. Up to what point is it valid?"
    type: descriptive
    difficulty: beginner
    a: "Hooke's law says stress is proportional to strain: sigma equals E times epsilon for normal stress, and tau equals G times gamma for shear. E is Young's modulus and G the shear modulus. The law holds only up to the proportional limit. Past that point the curve bends, the material yields and permanent set starts long before the ultimate tensile strength."
    related: /mechanical-engineering/stress-and-strain/
  - q: "How are E, G and K related, and how many of them are independent?"
    type: descriptive
    difficulty: intermediate
    a: "For a homogeneous, isotropic, linear elastic material only two elastic constants are independent. Given E and Poisson's ratio, G equals E divided by 2(1 plus nu), and K equals E divided by 3(1 minus 2 nu). For steel with E of 200 GPa and nu of 0.3, G comes out at about 77 GPa and K at about 167 GPa."
    related: /mechanical-engineering/poissons-ratio/
  - q: "Why must Poisson's ratio lie between minus 1 and 0.5 for an isotropic material?"
    type: descriptive
    difficulty: intermediate
    a: "It follows from the two relations above. G stays positive only if nu is greater than minus 1. K stays positive only if nu is less than 0.5. At exactly 0.5 the bulk modulus becomes infinite, so the material cannot change volume, which is close to how rubber behaves. Most metals sit near 0.3, concrete at about 0.1 to 0.2."
    related: /mechanical-engineering/poissons-ratio/
  - q: "What is the 0.2 percent proof stress and when is it used?"
    type: descriptive
    difficulty: intermediate
    a: "Low carbon steel shows a clear upper yield point and a yield plateau, but many alloys, aluminium among them, yield gradually. For those you draw a line parallel to the elastic slope starting at 0.2 percent strain. Where it cuts the curve is the proof stress, Rp0.2, which is reported as the yield strength in tensile tests to ISO 6892-1 or ASTM E8."
    related: /materials-engineering/tensile-test/
  - q: "What is the difference between engineering stress and true stress?"
    type: descriptive
    difficulty: intermediate
    a: "Engineering stress divides the load by the original area. True stress uses the actual area at that instant. Up to necking, true stress equals sigma times (1 plus epsilon) and true strain equals ln(1 plus epsilon). After the UTS the engineering curve falls because the load drops, while true stress in the neck keeps rising until fracture."
    related: /materials-engineering/tensile-test/
  - q: "Why is a ductile part designed on yield strength but a brittle part on ultimate strength?"
    type: descriptive
    difficulty: intermediate
    a: "A steel or aluminium part that yields deforms permanently and is usually useless, even though it has not broken. So the factor of safety is taken on yield: n equals Sy over sigma. Grey cast iron and other brittle materials show little or no yield and break close to the end of the elastic region, so n equals Sut over sigma, usually with a larger factor."
    related: /mechanical-engineering/factor-of-safety/
  - q: "Define shear force and bending moment at a section of a beam."
    type: descriptive
    difficulty: beginner
    a: "Cut the beam at a section. The shear force there is the algebraic sum of all vertical forces, loads and reactions, on one side of the cut. The bending moment is the algebraic sum of the moments of those forces about the cut. Either side gives the same magnitude, so pick the side with fewer forces. Sagging moment is usually taken as positive."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "How are load, shear force and bending moment related?"
    type: descriptive
    difficulty: intermediate
    a: "Equilibrium of a small slice gives dV/dx equal to minus w and dM/dx equal to V. So over an unloaded length V is constant and M is linear. Under a UDL, V is linear and M is a parabola. V jumps at a point load. The change in M between two points equals the area of the shear force diagram between them."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "Where is the bending moment maximum, and what is a point of contraflexure?"
    type: descriptive
    difficulty: intermediate
    a: "Because dM/dx equals V, the moment peaks where the shear force is zero or changes sign. In a cantilever the peak is at the fixed end. A point of contraflexure is where the moment passes through zero and changes sign, so the curvature reverses. You find it in overhanging and continuous beams, and it is a handy place for reinforcement laps."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "What makes a beam statically indeterminate?"
    type: descriptive
    difficulty: intermediate
    a: "A plane beam has three equilibrium equations. With exactly three independent reactions, as in simply supported, cantilever and overhanging beams, statics alone solves it. Fixed, propped cantilever and continuous beams have more reactions than equations, so the extra unknowns come from compatibility of deflections and rotations. The degree of indeterminacy is the number of reactions minus three."
    related: /civil-engineering/types-of-beams/
  - q: "Explain the bending stress formula sigma equals M y over I."
    type: descriptive
    difficulty: intermediate
    a: "In a beam under a bending moment M, normal stress varies linearly with the distance y from the neutral axis, where it is zero. I is the second moment of area of the section about that axis. The largest stress sits at the outer fibres, tension on one side and compression on the other. That is why I-sections put most of their material far from the neutral axis."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "Explain the torsion formula for a circular shaft."
    type: descriptive
    difficulty: intermediate
    a: "A torque T on a circular shaft produces shear stress tau equal to T r over J, where r is the radius to the point and J the polar moment of area. For a solid shaft J equals pi d to the fourth over 32. Shear stress is zero at the centre and highest at the surface, which is why hollow shafts save weight for little loss of strength."
  - q: "What is Euler buckling and how do end conditions change it?"
    type: descriptive
    difficulty: advanced
    a: "A slender column can fail by bending sideways at a load far below the crushing load. Euler's critical load is pi squared E I over (K L) squared, where K L is the effective length. For pinned ends K is 1, fixed and free K is 2, both ends fixed K is 0.5, and fixed with one end pinned about 0.7. For such columns the buckling load replaces strength in the safety factor."
    related: /mechanical-engineering/factor-of-safety/
  - q: "What is fatigue failure and what is the endurance limit?"
    type: descriptive
    difficulty: intermediate
    a: "Fatigue is cracking under repeated stress, often well below yield. A crack starts at a stress raiser, grows a little with each cycle and the part finally snaps. The S-N curve plots stress against cycles to failure. Many steels show an endurance limit, roughly half the UTS for polished specimens, below which life is unlimited. Aluminium alloys show no such limit."
    related: /materials-engineering/fatigue-failure/
  - q: "Steel has E equal to 200 GPa and Poisson's ratio 0.3. Its shear modulus is about"
    type: mcq
    options: ["60 GPa", "77 GPa", "100 GPa", "167 GPa"]
    correct: 1
    a: "G equals E divided by 2(1 plus nu), which is 200 divided by 2.6, about 76.9 GPa. The 167 GPa option is the bulk modulus, from E divided by 3(1 minus 2 nu), which is 200 divided by 1.2. Mixing up G and K is the usual trap. Both come from the same two constants, E and nu."
    related: /mechanical-engineering/poissons-ratio/
  - q: "A 20 mm diameter steel rod carries an axial pull of 40 kN. The tensile stress is about"
    type: mcq
    options: ["63.7 MPa", "100 MPa", "127.3 MPa", "254.6 MPa"]
    correct: 2
    a: "Area equals pi times 20 squared over 4, which is 314.2 mm². Stress equals 40,000 N divided by 314.2 mm², or 127.3 MPa. Working in N and mm gives MPa directly. The 254.6 MPa option comes from halving the area by mistake, and 63.7 MPa from doubling it."
    related: /mechanical-engineering/stress-and-strain/
  - q: "A simply supported beam of span 4 m carries a UDL of 15 kN/m. The maximum bending moment is"
    type: mcq
    options: ["15 kN·m", "30 kN·m", "60 kN·m", "120 kN·m"]
    correct: 1
    a: "For a simply supported beam under a full UDL, Mmax equals w L squared over 8 at midspan, which is 15 times 16 over 8, or 30 kN·m. Each reaction is w L over 2, also 30 kN, which is the maximum shear. The 120 kN·m option is w L squared over 2, the cantilever result."
    related: /civil-engineering/types-of-beams/
  - q: "A cantilever 2 m long carries a 10 kN point load at its free end. The bending moment at the fixed end is"
    type: mcq
    options: ["5 kN·m", "10 kN·m", "20 kN·m", "40 kN·m"]
    correct: 2
    a: "Taking moments about the fixed end, M equals P times L, which is 10 kN times 2 m, or 20 kN·m, hogging. The shear force is 10 kN along the whole length. The moment falls linearly to zero at the free end, so the root of a cantilever is always the section that sets its depth."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "A steel link with yield strength 300 MPa works at 120 MPa. Its factor of safety on yield is"
    type: mcq
    options: ["0.4", "1.8", "2.5", "3.6"]
    correct: 2
    a: "Factor of safety equals strength divided by working stress, so 300 over 120 gives 2.5. Because the material is ductile, yield strength is the right strength to use. The 0.4 option is the ratio turned upside down. A value of 2.5 sits in the band commonly used when loads or material data are less certain."
    related: /mechanical-engineering/factor-of-safety/
  - q: "Stress at a shaft fillet cycles between 40 MPa and 160 MPa. The stress amplitude and mean stress are"
    type: mcq
    options: ["120 and 100 MPa", "60 and 100 MPa", "60 and 80 MPa", "100 and 60 MPa"]
    correct: 1
    a: "Amplitude equals (max minus min) over 2, which is 120 over 2, or 60 MPa. Mean equals (max plus min) over 2, which is 200 over 2, or 100 MPa. The stress ratio R equals 40 over 160, or 0.25. Mean tensile stress cuts fatigue life, which is why the Goodman line checks amplitude and mean together."
    related: /materials-engineering/fatigue-failure/
  - q: "A bar under uniaxial tension has an axial strain of 0.001 and Poisson's ratio 0.3. Its volumetric strain is"
    type: mcq
    options: ["0", "0.0003", "0.0004", "0.0013"]
    correct: 2
    a: "Under uniaxial stress the fractional volume change equals axial strain times (1 minus 2 nu). That is 0.001 times 0.4, or 0.0004. So the steel bar gains volume equal to 40 percent of its axial strain. The volume change would be zero only if nu were 0.5, as in an incompressible material."
    related: /mechanical-engineering/poissons-ratio/
  - q: "In a tensile test, a 50 mm gauge length measures 61 mm after fracture. The percentage elongation is"
    type: mcq
    options: ["11 percent", "18 percent", "22 percent", "82 percent"]
    correct: 2
    a: "Elongation A equals (Lu minus L0) over L0 times 100, which is 11 over 50 times 100, or 22 percent. The 18 percent option divides by the final length instead of the original one. Elongation and reduction of area are the two ductility figures reported on a mill certificate."
    related: /materials-engineering/tensile-test/
  - q: "A solid shaft of 40 mm diameter carries a torque of 500 N·m. The maximum shear stress is about"
    type: mcq
    options: ["19.9 MPa", "39.8 MPa", "79.6 MPa", "159 MPa"]
    correct: 1
    a: "For a solid shaft, tau max equals T r over J, which simplifies to 16 T over pi d cubed. With T equal to 500,000 N·mm and d equal to 40 mm, that is 8,000,000 divided by 201,062, about 39.8 MPa at the surface. Forgetting to convert N·m to N·mm is the usual slip here."
  - q: "A floor beam spans 5 m, simply supported, with a UDL of 12 kN/m. Your senior asks for the design moment and shear before choosing a section. What do you give?"
    type: scenario
    difficulty: intermediate
    a: "Reactions are w L over 2, so 30 kN each, and that is the maximum shear at the supports. Maximum moment is w L squared over 8, which is 12 times 25 over 8, or 37.5 kN·m at midspan. I would add that these are working loads; a limit state check multiplies them by partial safety factors first."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "The same 5 m beam is redesigned as a cantilever balcony with the same UDL. What changes?"
    type: scenario
    difficulty: intermediate
    a: "The moment becomes w L squared over 2, which is 150 kN·m at the fixed end, four times the simply supported value. It is hogging, so the top fibres are in tension and, in concrete, the main steel moves to the top. The fixed end also carries the full 60 kN shear, so the root needs a much deeper section."
    related: /civil-engineering/types-of-beams/
  - q: "A shaft keeps cracking at its keyway after a few months, although the static stress is well below yield. What would you check and change?"
    type: scenario
    difficulty: advanced
    a: "That pattern points to fatigue. I would check the fracture face for beach marks running from the keyway corner. Then look at the stress concentration and surface finish there. Fixes include a larger fillet radius at the keyway, better finish, shot peening or rolling to put the surface in compression, and lowering the stress range by stiffening or reducing vibration."
    related: /materials-engineering/fatigue-failure/
  - q: "A mill certificate shows 0.2 percent proof stress 350 MPa, UTS 490 MPa, elongation 26 percent and reduction of area 62 percent. Is this steel suitable where ductility matters?"
    type: scenario
    difficulty: intermediate
    a: "Yes, those figures describe a ductile structural steel. An elongation of 26 percent and reduction of area near 62 percent show it will stretch and neck well before breaking, so it gives warning. For design I would use the 350 MPa proof stress with a factor of safety, not the UTS, since yielding is the failure mode."
    related: /materials-engineering/tensile-test/
  - q: "Hairline cracks appear on the top face of a fixed concrete beam near both supports. How do you explain this to the site team?"
    type: scenario
    difficulty: advanced
    a: "A beam built in at both ends develops hogging moments at the supports, wL squared over 12 for a UDL, so the top is in tension there. Top cracks near the supports point to that negative moment, possibly with too little top steel. I would check the top reinforcement and its anchorage against the support moment before deciding on repair."
    related: /civil-engineering/types-of-beams/
---
Strength of materials questions show up in almost every mechanical, civil and design interview, because a panel can test your basics and your arithmetic in the same minute. These 29 strength of materials interview questions cover stress and strain, elastic constants, beams, bending, torsion, buckling and fatigue. You can say any answer aloud in under a minute, and most link to a full article on the topic.

## Where these questions come from

Most strength of materials interview questions start from one of three ideas. The first is the stress-strain curve from a tensile test. The second is the pair of relations dV/dx equals minus w and dM/dx equals V. The third is the factor of safety, which joins the two to a real part.

Learn the curve first: proportional limit, yield or proof stress, UTS, necking. Then learn the four standard beam results by heart, because most numerical questions are those results with different numbers.

## Practise the numbers, not just the words

Panels like a definition followed straight away by a small calculation. When you try the MCQs, do the sum on paper before you look at the options. Work in N and mm, so stresses come out in MPa without any conversion.

The scenario questions at the end are the kind asked of graduate engineers on site or in a design office. There is no single right wording. The panel is listening for the right formula, a correct number and a sensible next step.

## Read deeper before the interview

- Stress, strain, Hooke's law and the stress-strain curve: [stress and strain](/mechanical-engineering/stress-and-strain/) and the [tensile test](/materials-engineering/tensile-test/).
- Elastic constants and volume change: [Poisson's ratio](/mechanical-engineering/poissons-ratio/).
- Beams, supports and the standard moment cases: [types of beams](/civil-engineering/types-of-beams/) and [shear force and bending moment diagrams](/civil-engineering/shear-force-and-bending-moment/).
- Design margins and cyclic loading: [factor of safety](/mechanical-engineering/factor-of-safety/) and [fatigue failure](/materials-engineering/fatigue-failure/).

If your interview leans towards thermal or electrical subjects, the [thermodynamics interview questions](/interview-questions/mechanical-engineering/thermodynamics-interview-questions/) follow the same pattern.
