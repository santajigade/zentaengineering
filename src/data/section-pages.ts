// Published Exam Prep and Engineering Data pages (static .astro pages). Used by the hub pages and the sitemap.
// group = the anchor of its menu entry in MAIN_NAV (exam prep: gate, ese-psu, diploma-iti, mock-tests, calendar; data: materials, electrical, mechanical, units, symbols, standards).
export interface SectionPage { href: string; title: string; sub: string; date: string; group: string }

export const EXAM_PREP_PAGES: SectionPage[] = [
  { href: '/exam-prep/gate-thermodynamics-practice-solutions/', title: 'GATE ME Thermodynamics Practice Problems with Solutions', sub: '9 original problems, fully worked, with shortcuts and traps', date: '2026-12-04', group: 'gate' },
  { href: '/exam-prep/ese-electrical-machines-practice-solutions/', title: 'ESE Electrical Machines Practice Problems with Solutions', sub: '8 original problems on transformers, induction, DC and synchronous machines', date: '2026-12-08', group: 'ese-psu' },
  { href: '/exam-prep/diploma-strength-of-materials-question-bank/', title: 'Diploma Strength of Materials Question Bank with Worked Answers', sub: '16 original questions with worked answers, from stress and strain to torsion and thin cylinders', date: '2026-12-09', group: 'diploma-iti' },
  { href: '/exam-prep/gate-mechanical-mock-test/', title: 'GATE Mechanical Engineering Mock Test: 20 Questions, Timed', sub: '45 minute timed test, 11 MCQ and 9 NAT, negative marking, subject scores and worked solutions', date: '2026-12-09', group: 'mock-tests' },
  { href: '/exam-prep/gate-fluid-mechanics-practice-solutions/', title: 'GATE ME Fluid Mechanics Practice Problems with Solutions', sub: '10 original MCQ and NAT problems, from manometers to pipe friction, boundary layers and model tests, with a pipe flow checker', date: '2026-12-10', group: 'gate' },
  { href: '/exam-prep/engineering-exam-calendar-2027/', title: 'Engineering Exam Calendar 2027: GATE, ESE and Geo-Scientist Dates', sub: 'Official GATE 2027 and UPSC ESE 2027 dates with live countdown, patterns side by side and a backward study plan', date: '2026-12-10', group: 'calendar' },
  { href: '/exam-prep/gate-heat-transfer-practice-solutions/', title: 'GATE ME Heat Transfer Practice Problems with Solutions', sub: '9 original MCQ and NAT problems, from composite walls and lagging to Biot checks, NTU sizing, condensers and radiation, with a thermal resistance builder', date: '2026-12-13', group: 'gate' },
  { href: '/exam-prep/gate-strength-of-materials-practice-solutions/', title: 'GATE ME Strength of Materials Practice Problems with Solutions', sub: '10 original MCQ and NAT problems on Mohr circle, failure theories, beam deflection, Euler columns, strain energy and thermal stress, with a Mohr circle checker', date: '2026-12-16', group: 'gate' },
  { href: '/exam-prep/gate-ee-power-systems-practice-solutions/', title: 'GATE EE Power Systems Practice Problems with Solutions', sub: '10 original MCQ and NAT problems on per unit, faults, symmetrical components, ABCD lines, stability, dispatch and load flow, with a fault current checker', date: '2026-12-19', group: 'gate' },
  { href: '/exam-prep/gate-vibrations-practice-solutions/', title: 'GATE ME Vibrations Practice Problems with Solutions', sub: '10 original MCQ and NAT problems on natural frequency, springs, torsion, damping, log decrement, Coulomb friction and isolation, with a damping checker', date: '2026-12-22', group: 'gate' },
];

export const DATA_PAGES: SectionPage[] = [
  { href: '/engineering-data/saturated-steam-table/', title: 'Saturated Steam Table (IAPWS-IF97)', sub: 'Searchable, 0.01 to 373 °C, unit switching and lookup', date: '2026-12-04', group: 'materials' },
  { href: '/engineering-data/copper-cable-current-rating-table/', title: 'Copper Cable Current Rating Table (IEC 60364-5-52)', sub: '1.5 to 300 mm², PVC and XLPE, live derating and size finder', date: '2026-12-08', group: 'electrical' },
  { href: '/engineering-data/metric-bolt-size-chart/', title: 'Metric Bolt Size Chart: Proof Load, Tensile Load and Torque', sub: 'M3 to M36 coarse, classes 4.6 to 12.9, unit switching, preload and torque tool, bolt finder', date: '2026-12-09', group: 'mechanical' },
  { href: '/engineering-data/engineering-unit-converter-and-constants/', title: 'Engineering Unit Converter and CODATA 2022 Constants', sub: '129 units in 14 quantities with NIST factors, 39 constants with copy', date: '2026-12-09', group: 'units' },
  { href: '/engineering-data/engineering-standards-quick-reference/', title: 'Engineering Standards Quick Reference: IS, IEC and ASME', sub: '35 IEC, ASME and IS standards with editions, status, search, filters and IS to IEC equivalents', date: '2026-12-10', group: 'standards' },
  { href: '/engineering-data/instrument-tag-letters-isa/', title: 'ISA Instrument Tag Letters: P&ID Identification Table and Decoder', sub: 'Decode any instrument tag, full ISA letter table with search and column filter, a worked flow loop and electrical designators', date: '2026-12-10', group: 'symbols' },
  { href: '/engineering-data/standard-resistor-values-e-series/', title: 'Standard Resistor Values: E6 to E192 Series Table (IEC 60063)', sub: 'E3 to E192 tables with search and decade switching, a nearest value finder, a 4 and 5 band colour code tool and a worked divider example', date: '2026-12-13', group: 'electrical' },
  { href: '/engineering-data/awg-wire-gauge-table/', title: 'AWG Wire Gauge Table: Diameter, Area and Resistance (ASTM B258)', sub: '0000 to 40 AWG in mm and mils, mm² and cmil, copper resistance per km, with a gauge finder and a voltage drop tool', date: '2026-12-16', group: 'electrical' },
  { href: '/engineering-data/pipe-schedule-chart/', title: 'Pipe Schedule Chart: Steel Pipe Sizes and Wall Thickness (ASME B36.10M)', sub: 'NPS 1/8 to 24 in schedules 10, 40, 80, 160, STD, XS and XXS: OD, wall, ID, flow area and mass, with a velocity and weight comparison tool', date: '2026-12-19', group: 'mechanical' },
  { href: '/engineering-data/ip-rating-chart-iec-60529/', title: 'IP Rating Chart: IEC 60529 Ingress Protection Codes', sub: 'IP code decoder, first and second digit tables with test conditions, letters, K codes and a NEMA to IP table', date: '2026-12-22', group: 'standards' },
];

// Toolkits and Ebooks (owner plan 7 Dec 2026): real items only, listed on /toolkits/ and in the sitemap.
export const TOOLKIT_PAGES: SectionPage[] = [
  { href: '/toolkits/power-factor-correction-toolkit/', title: 'Power Factor Correction Toolkit', sub: 'Excel workbook and PDF guide: capacitor kvar, motor capacitor limit, resonance check, tariff sizing', date: '2026-12-08', group: 'toolkits' },
  { href: '/toolkits/three-phase-induction-motor-field-guide/', title: 'Three-Phase Induction Motor Field Guide', sub: 'Free 17 page PDF ebook: speed and slip, IE classes, starting methods, protection and IP codes, with 5 worked examples', date: '2026-12-10', group: 'ebooks' },
];
