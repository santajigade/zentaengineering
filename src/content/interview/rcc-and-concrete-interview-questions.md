---
title: "RCC and Concrete Interview Questions"
description: "RCC and concrete interview questions with answers from IS 456:2000: grades, exposure and cover, limit state flexure, shear, columns and site cases."
pubDate: 2026-12-23
reviewedDate: 2026-12-23
discipline: civil-engineering
subcategory: rcc-design
focusKeyword: "rcc and concrete interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Civil engineer, Site engineer, Structural design engineer, Graduate engineer trainee, Quality control engineer]
tags: [rcc, concrete, is-456, limit-state-design, interview-questions]
references:
  - text: "IS 456:2000 Plain and Reinforced Concrete, Code of Practice (Fourth Revision), Bureau of Indian Standards, with Amendments 1 and 2"
    url: "https://law.resource.org/pub/in/bis/S03/is.456.2000.pdf"
questions:
  - q: "How does IS 456 define the characteristic strength of concrete?"
    type: descriptive
    difficulty: beginner
    a: "Clause 6.1.1 defines characteristic strength as the strength of the material below which not more than 5 percent of the test results are expected to fall. For concrete, the grade number gives it: M20 means a characteristic compressive strength of 20 N/mm2, tested on 150 mm cubes at 28 days. Design formulas use this value, not the average strength."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "Into which three groups does Table 2 of IS 456 divide concrete grades?"
    type: descriptive
    difficulty: beginner
    a: "Ordinary concrete covers M10 to M20. Standard concrete covers M25 to M55. High strength concrete covers M60 to M80. In each grade, M stands for the mix and the number is the specified compressive strength of a 150 mm cube at 28 days in N/mm2. Which grade you may use for reinforced work also depends on the exposure condition in Table 5."
    related: /civil-engineering/concrete-mix-design/
  - q: "Name the five exposure conditions in Table 3 and give one example of each."
    type: descriptive
    difficulty: beginner
    a: "Mild: surfaces protected against weather or aggressive conditions, except in coastal areas. Moderate: sheltered from severe rain or freezing whilst wet, or continuously under water. Severe: exposed to severe rain, alternate wetting and drying or severe condensation. Very severe: exposed to sea water spray, corrosive fumes or severe freezing whilst wet. Extreme: members in the tidal zone or in direct contact with aggressive chemicals."
    related: /civil-engineering/water-cement-ratio/
  - q: "Give the minimum cement content, maximum free water cement ratio and minimum grade for reinforced concrete under each exposure."
    type: descriptive
    difficulty: intermediate
    a: "From Table 5 for reinforced concrete: mild 300 kg/m3, 0.55, M20; moderate 300 kg/m3, 0.50, M25; severe 320 kg/m3, 0.45, M30; very severe 340 kg/m3, 0.45, M35; extreme 360 kg/m3, 0.40, M40. Clause 8.2.4.2 adds that more than 450 kg/m3 of cement should not be used without special consideration."
    related: /civil-engineering/water-cement-ratio/
  - q: "What nominal cover does Table 16 ask for, and what are the special cases for footings and columns?"
    type: descriptive
    difficulty: beginner
    a: "Nominal cover is 20 mm for mild, 30 mm moderate, 45 mm severe, 50 mm very severe and 75 mm extreme exposure. For mild exposure with main bars up to 12 mm it may drop by 5 mm. Clause 26.4.2.2 asks for at least 50 mm in footings. Clause 26.4.2.1 gives column bars 40 mm or the bar diameter, or 25 mm in columns 200 mm or smaller with bars up to 12 mm."
    related: /civil-engineering/types-of-foundations/
  - q: "A beam has 25 mm main bars and mild exposure. Is 20 mm cover enough?"
    type: scenario
    difficulty: beginner
    a: "No. Clause 26.4.1 says nominal cover shall not be less than the diameter of the bar, so 25 mm bars need at least 25 mm cover even though Table 16 asks only 20 mm for mild exposure. Always take the larger of the durability cover and the bar diameter. The 5 mm reduction in Note 1 does not apply either, because it is only for bars up to 12 mm."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "The flexural strength of M25 concrete from the IS 456 expression is"
    type: mcq
    difficulty: beginner
    options: ["3.5 N/mm2", "17.5 N/mm2", "2.5 N/mm2", "5.0 N/mm2"]
    correct: 0
    a: "Clause 6.2.2 gives fcr = 0.7 times the square root of fck. The square root of 25 is 5, and 0.7 times 5 is 3.5 N/mm2. The 17.5 option multiplies 0.7 by fck without the root, and 5.0 is the root alone. Flexural strength is the tensile stress at which plain concrete cracks in bending, so it is far below the cube strength."
    related: /civil-engineering/concrete-mix-design/
  - q: "A site has a standard deviation of 4 N/mm2 for M20. What target mean strength should the mix aim for?"
    type: mcq
    difficulty: intermediate
    options: ["26.6 N/mm2", "24.0 N/mm2", "21.65 N/mm2", "28.0 N/mm2"]
    correct: 0
    a: "Clause 9.2.2 sets target mean strength as characteristic strength plus 1.65 times the standard deviation. That is 20 plus 1.65 times 4, which equals 26.6 N/mm2. The 24.0 option adds one standard deviation only. The factor 1.65 matches the 5 percent rule: with a normal spread, about 5 percent of results fall more than 1.65 deviations below the mean."
    related: /civil-engineering/concrete-mix-design/
  - q: "How long must concrete be cured under clause 13.5.1?"
    type: descriptive
    difficulty: beginner
    a: "Exposed surfaces are kept constantly wet, by ponding or by wet sacking, canvas or hessian, for at least 7 days from placing with ordinary Portland cement. With mineral admixtures or blended cements the minimum is 10 days, and the code recommends extending that to 14 days. In dry and hot weather the minimum is not less than 10 days. Membrane curing needs the engineer's permission."
    related: /civil-engineering/types-of-cement/
  - q: "What partial safety factors for materials does IS 456 use at the limit state of collapse?"
    type: descriptive
    difficulty: beginner
    a: "Clause 36.4.2.1 takes gamma m as 1.5 for concrete and 1.15 for steel. Together with the 0.67 factor of clause 38.1, the design compressive stress becomes 0.67 fck divided by 1.5, about 0.45 fck, and the design steel stress becomes fy divided by 1.15, which is 0.87 fy."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "List the main assumptions of clause 38.1 for flexure."
    type: descriptive
    difficulty: intermediate
    a: "The maximum strain in concrete at the outer compression fibre is 0.0035. Concrete strength in the structure is taken as 0.67 times fck, with gamma m of 1.5 on top. Steel stress comes from its design curve with gamma m of 1.15, and at failure the tension steel strain must be at least 0.002 plus fy divided by 1.15 Es."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "Where does the compressive force act in the IS 456 stress block, and how big is it?"
    type: descriptive
    difficulty: intermediate
    a: "For a rectangular section, the stress block gives a total compressive force of 0.36 fck b xu, where xu is the neutral axis depth. It acts at 0.42 xu from the extreme compression fibre. The lever arm to the tension steel is therefore d minus 0.42 xu, and the moment of resistance is the compressive force times that lever arm."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "The limiting xu,max/d for Fe 415 steel is"
    type: mcq
    difficulty: beginner
    options: ["0.48", "0.53", "0.46", "0.36"]
    correct: 0
    a: "IS 456 limits the neutral axis depth to 0.53d for Fe 250, 0.48d for Fe 415 and 0.46d for Fe 500. Higher strength steel needs more strain to yield, so the neutral axis must sit higher to give the steel that strain before concrete crushes at 0.0035. The 0.36 option is the stress block coefficient, a different number."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "Find Mu,lim for a 230 mm wide beam with d = 450 mm, M20 and Fe 415."
    type: mcq
    difficulty: intermediate
    options: ["128.5 kNm", "154.6 kNm", "107.1 kNm", "92.3 kNm"]
    correct: 0
    a: "xu,max is 0.48 times 450, which is 216 mm. The force is 0.36 times 20 times 230 times 216, which is 357,696 N. The lever arm is 450 minus 0.42 times 216, which is 359.3 mm. Mu,lim is 357,696 times 359.3, about 128.5 kNm. A larger factored moment means the singly reinforced section with this depth will not do."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "Your design gives xu/d above the limiting value. What does that tell you and what do you do?"
    type: scenario
    difficulty: intermediate
    a: "The section is over reinforced: the concrete would reach its 0.0035 crushing strain before the tension steel reaches the strain clause 38.1 requires. That failure comes with little warning. IS 456 says such a section should be redesigned. Increasing the depth is the usual fix, because a deeper section gives a longer lever arm and needs less steel for the same moment."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "What are the minimum and maximum tension steel in a beam 230 mm wide, 500 mm deep, with d = 450 mm and Fe 415?"
    type: mcq
    difficulty: intermediate
    options: ["212 mm2 and 4600 mm2", "176 mm2 and 4140 mm2", "250 mm2 and 4600 mm2", "212 mm2 and 4140 mm2"]
    correct: 0
    a: "Clause 26.5.1.1 sets the minimum As at 0.85 bd divided by fy: 0.85 times 230 times 450 over 415 gives about 212 mm2. The maximum is 0.04 bD, using overall depth: 0.04 times 230 times 500 gives 4600 mm2. The 4140 options wrongly use d for the maximum. Remember the minimum uses d and the maximum uses D."
    related: /civil-engineering/types-of-beams/
  - q: "What minimum reinforcement does a solid slab need?"
    type: descriptive
    difficulty: beginner
    a: "Clause 26.5.2.1 asks for 0.15 percent of the gross cross section with mild steel, reducible to 0.12 percent with high strength deformed bars or welded wire fabric. For a 150 mm slab with HYSD bars that is 0.0012 times 150 times 1000, or 180 mm2 per metre width. Main bars must be spaced no more than three times the effective depth or 300 mm, whichever is smaller."
    related: /civil-engineering/types-of-beams/
  - q: "What basic span to effective depth ratios does clause 23.2.1 give?"
    type: descriptive
    difficulty: beginner
    a: "For spans up to 10 m: cantilever 7, simply supported 20, continuous 26. Above 10 m, multiply the simply supported and continuous values by 10 divided by the span in metres; for cantilevers over 10 m you calculate the deflection instead. The basic values are then adjusted with modification factors for tension and compression steel from Figures 4 and 5."
    related: /civil-engineering/types-of-beams/
  - q: "A simply supported beam spans 6 m. What are the IS 456 deflection limits?"
    type: mcq
    difficulty: intermediate
    options: ["24 mm total and 17.1 mm after partitions", "30 mm total and 20 mm after partitions", "24 mm total and 20 mm after partitions", "17.1 mm total and 24 mm after partitions"]
    correct: 0
    a: "Clause 23.2 limits the final deflection from all loads to span over 250, which is 6000 over 250, or 24 mm. Deflection after partitions and finishes is limited to span over 350 or 20 mm, whichever is less. Span over 350 is 17.1 mm, smaller than 20 mm, so 17.1 mm governs."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "A beam 230 mm wide with d = 450 mm carries a factored shear of 150 kN. It is M20 with 1 percent tension steel. What does the shear check say?"
    type: scenario
    difficulty: intermediate
    a: "Nominal shear stress is Vu over bd: 150,000 over 230 times 450 gives 1.45 N/mm2. That is below tau c,max of 2.8 N/mm2 for M20 in Table 20, so the section size is acceptable. It is above tau c of 0.62 N/mm2 from Table 19 at 1 percent steel, so clause 40.4 calls for designed shear reinforcement."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "What does Table 20 limit, and what happens if the nominal shear stress exceeds it?"
    type: descriptive
    difficulty: intermediate
    a: "Table 20 gives tau c,max, the maximum shear stress with shear reinforcement: 2.5 N/mm2 for M15, 2.8 for M20, 3.1 for M25, 3.5 for M30, 3.7 for M35 and 4.0 for M40 and above. Clause 40.2.3 says nominal shear stress must never exceed it, whatever stirrups you add. For solid slabs, clause 40.2.3.1 allows half these values. Above the limit, enlarge the section."
    related: /civil-engineering/shear-force-and-bending-moment/
  - q: "What is the design bond stress for deformed bars in tension in M20 concrete?"
    type: mcq
    difficulty: intermediate
    options: ["1.92 N/mm2", "1.2 N/mm2", "1.5 N/mm2", "2.4 N/mm2"]
    correct: 0
    a: "Clause 26.2.1.1 gives 1.2 N/mm2 for plain bars in M20. Deformed bars to IS 1786 get a 60 percent increase: 1.2 times 1.6 is 1.92 N/mm2. Bars in compression get a further 25 percent. The 1.2 option forgets the deformed bar increase. Higher bond stress means a shorter development length for the same bar stress."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "State the detailing rules for longitudinal bars in a column."
    type: descriptive
    difficulty: intermediate
    a: "Clause 26.5.3.1 asks for steel of at least 0.8 percent and at most 6 percent of the gross area, with 4 percent recommended where bars are lapped. Use at least 4 bars in a rectangular column and 6 in a circular one. Bars must be at least 12 mm in diameter, and spacing along the periphery must not exceed 300 mm. A 300 by 300 column therefore needs at least 720 mm2."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "A column has 16 mm main bars and is 300 mm by 300 mm. Choose the tie pitch and tie diameter."
    type: scenario
    difficulty: intermediate
    a: "Clause 26.5.3.2 limits pitch to the least of the least lateral dimension (300 mm), 16 times the smallest longitudinal bar (16 times 16 is 256 mm) and 300 mm, so 256 mm governs, for example 250 mm ties on site. Tie diameter must be at least a quarter of the largest bar, 4 mm, and never below 6 mm, so use 6 mm ties."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "A 300 mm square column has an effective length of 3.6 m in both directions. Is it short?"
    type: scenario
    difficulty: intermediate
    a: "Clause 25.1.2 calls a column short when both lex over D and ley over b are less than 12. Here 3600 over 300 is exactly 12, which is not less than 12, so the column must be treated as slender and designed for the additional moments. A shorter effective length or a larger section would bring it back into the short column range."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "Find the minimum eccentricity for a column 3 m long with a 400 mm lateral dimension."
    type: mcq
    difficulty: intermediate
    options: ["20 mm", "19.3 mm", "13.3 mm", "6 mm"]
    correct: 0
    a: "Clause 25.4 gives unsupported length over 500 plus lateral dimension over 30, subject to a minimum of 20 mm. Here 3000 over 500 is 6 mm and 400 over 30 is 13.3 mm, together 19.3 mm. That is below 20 mm, so 20 mm governs. Picking 19.3 mm forgets the 20 mm floor."
    related: /civil-engineering/limit-state-design-rcc/
  - q: "How much clear space must you leave between two rows of 16 mm bars with 20 mm aggregate?"
    type: scenario
    difficulty: beginner
    a: "Clause 26.3.1(c) asks for the greatest of 15 mm, two thirds of the nominal maximum aggregate size and the bar size. Two thirds of 20 mm is 13.3 mm, so the 16 mm bar size governs. Leave at least 16 mm clear between the rows, usually by placing spacer bars, so concrete can flow between them and around every bar."
    related: /civil-engineering/types-of-beams/
  - q: "A building is on the sea front and its columns will be exposed to sea water spray. What does IS 456 ask for?"
    type: scenario
    difficulty: advanced
    a: "Sea water spray is very severe exposure in Table 3. Table 5 then asks for at least 340 kg/m3 cement, a free water cement ratio of 0.45 at most and at least M35. Table 16 gives 50 mm nominal cover. Clause 26.4.2.1 also sets at least 40 mm for column bars."
    related: /civil-engineering/water-cement-ratio/
---

RCC questions come up in almost every civil interview, from site engineer to design trainee, and the panel usually has IS 456 open in front of them. They want clause numbers, quick arithmetic and a sense of what you would do on site. These RCC and concrete interview questions follow that pattern.

There are 28 questions: descriptive ones on grades, exposure, cover and detailing, MCQs you work out on paper, and scenarios from beams, columns and a sea front job. Every value comes from IS 456:2000 with its amendments, and each answer links to a full article.

## Draw the stress block before anything else

Half the flexure questions come back to one sketch. Learn to draw it from memory: strain on the left, the IS 456 stress block in the middle, and the two forces that make the moment.

<figure>
<svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Singly reinforced RCC beam section with its strain diagram, limiting concrete strain 0.0035, and IS 456 stress block giving compressive force 0.36 fck b xu acting 0.42 xu below the top, balanced by tension 0.87 fy As at the steel">
<rect x="0" y="0" width="800" height="360" fill="#ffffff" />
<g font-family="Open Sans Variable, Arial, sans-serif" font-size="12" fill="#0b2545">
<text x="95" y="28" text-anchor="middle" font-weight="700">Section</text>
<rect x="55" y="50" width="80" height="240" fill="#f1f5f9" stroke="#0b2545" stroke-width="2" />
<circle cx="75" cy="262" r="7" fill="#0b2545" />
<circle cx="95" cy="262" r="7" fill="#0b2545" />
<circle cx="115" cy="262" r="7" fill="#0b2545" />
<text x="95" y="312" text-anchor="middle">b</text>
<path d="M40 50V262" stroke="#64748b" stroke-width="1" />
<path d="M35 50H45M35 262H45" stroke="#64748b" stroke-width="1" />
<text x="30" y="160" text-anchor="end">d</text>
<text x="95" y="345" text-anchor="middle">As in tension</text>
<path d="M55 140H650" stroke="#b42318" stroke-width="1" stroke-dasharray="6 4" />
<text x="660" y="144" fill="#b42318">NA</text>
<text x="290" y="28" text-anchor="middle" font-weight="700">Strain</text>
<path d="M250 50V262" stroke="#0b2545" stroke-width="1.5" />
<path d="M250 50H310L250 140L210 262H250" stroke="#0b2545" stroke-width="2" fill="#dbeafe" />
<text x="316" y="62">0.0035</text>
<text x="178" y="282">εs at least</text>
<text x="178" y="298">0.002 + fy/1.15Es</text>
<g transform="translate(60,0)"><text x="480" y="28" text-anchor="middle" font-weight="700">Stress block and forces</text>
<path d="M400 50V262" stroke="#0b2545" stroke-width="1.5" />
<path d="M400 50H470V100Q455 125 400 140Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="2" />
<text x="470" y="44">0.67 fck/1.5</text>
<path d="M400 50V140" stroke="#0b2545" stroke-width="1" />
<path d="M520 84H420" stroke="#0f766e" stroke-width="2.5" />
<path d="M420 84l10 -5v10z" fill="#0f766e" />
<text x="530" y="76">C = 0.36 fck b xu</text>
<path d="M370 50V84" stroke="#64748b" stroke-width="1" />
<path d="M365 50H375M365 84H375" stroke="#64748b" stroke-width="1" />
<text x="364" y="72" text-anchor="end">0.42 xu</text>
<path d="M382 50V140" stroke="#64748b" stroke-width="1" />
<text x="377" y="125" font-size="11" text-anchor="end">xu</text>
<path d="M420 262H520" stroke="#b42318" stroke-width="2.5" />
<path d="M520 262l-10 -5v10z" fill="#b42318" />
<text x="526" y="266">T = 0.87 fy As</text>
<path d="M640 84V262" stroke="#64748b" stroke-width="1" />
<path d="M635 84H645M635 262H645" stroke="#64748b" stroke-width="1" />
<text x="648" y="186">z = d minus</text><text x="648" y="202">0.42 xu</text>
</g></g>
</svg>
<figcaption>Limit state of collapse in flexure (IS 456:2000, clause 38.1). C equals T fixes xu; C times z is the moment of resistance.</figcaption>
</figure>

If an MCQ gives you b, d, fck and fy, you need nothing more than this picture. Cap xu at the limiting value for the steel grade, then multiply the force by the lever arm.

## Numbers the panel expects you to know

| Item | Value | IS 456:2000 |
| --- | --- | --- |
| Characteristic strength | Not more than 5 percent of results below it | 6.1.1 |
| Flexural strength | 0.7 times the square root of fck | 6.2.2 |
| Target mean strength | fck plus 1.65 times standard deviation | 9.2.2 |
| Partial safety factor for materials | 1.5 concrete, 1.15 steel | 36.4.2.1 |
| Limiting xu,max/d | 0.53 Fe 250, 0.48 Fe 415, 0.46 Fe 500 | 38.1 |
| Nominal cover | 20, 30, 45, 50, 75 mm (mild to extreme) | Table 16 |
| Span to effective depth | 7 cantilever, 20 simply supported, 26 continuous | 23.2.1 |
| Deflection | span/250 total; span/350 or 20 mm after finishes | 23.2 |
| Beam tension steel | 0.85bd/fy minimum, 0.04bD maximum | 26.5.1.1 |
| Column steel | 0.8 to 6 percent, 12 mm bars minimum | 26.5.3.1 |
| Minimum eccentricity | l/500 plus D/30, at least 20 mm | 25.4 |

## Where to read the theory

- Flexure, safety factors and the stress block: [limit state design of RCC](/civil-engineering/limit-state-design-rcc/).
- Grades, target strength and durability: [concrete mix design](/civil-engineering/concrete-mix-design/) and [water cement ratio](/civil-engineering/water-cement-ratio/).
- Loads on beams and the shear check: [shear force and bending moment](/civil-engineering/shear-force-and-bending-moment/) and [types of beams](/civil-engineering/types-of-beams/).
- Cement choice and curing: [types of cement](/civil-engineering/types-of-cement/). Footing cover: [types of foundations](/civil-engineering/types-of-foundations/).
