// Published Exam Prep and Engineering Data pages (static .astro pages). Used by the hub pages and the sitemap.
// group = the anchor of its menu entry in MAIN_NAV (exam prep: gate, ese-psu, diploma-iti, mock-tests, calendar; data: materials, electrical, mechanical, units, symbols, standards).
export interface SectionPage { href: string; title: string; sub: string; date: string; group: string }

export const EXAM_PREP_PAGES: SectionPage[] = [
  { href: '/exam-prep/gate-thermodynamics-practice-solutions/', title: 'GATE ME Thermodynamics Practice Problems with Solutions', sub: '9 original problems, fully worked, with shortcuts and traps', date: '2026-12-04', group: 'gate' },
  { href: '/exam-prep/ese-electrical-machines-practice-solutions/', title: 'ESE Electrical Machines Practice Problems with Solutions', sub: '8 original problems on transformers, induction, DC and synchronous machines', date: '2026-12-08', group: 'ese-psu' },
];

export const DATA_PAGES: SectionPage[] = [
  { href: '/engineering-data/saturated-steam-table/', title: 'Saturated Steam Table (IAPWS-IF97)', sub: 'Searchable, 0.01 to 373 °C, unit switching and lookup', date: '2026-12-04', group: 'materials' },
  { href: '/engineering-data/copper-cable-current-rating-table/', title: 'Copper Cable Current Rating Table (IEC 60364-5-52)', sub: '1.5 to 300 mm², PVC and XLPE, live derating and size finder', date: '2026-12-08', group: 'electrical' },
];

// Toolkits and Ebooks (owner plan 7 Dec 2026): real items only, listed on /toolkits/ and in the sitemap.
export const TOOLKIT_PAGES: SectionPage[] = [
  { href: '/toolkits/power-factor-correction-toolkit/', title: 'Power Factor Correction Toolkit', sub: 'Excel workbook and PDF guide: capacitor kvar, motor capacitor limit, resonance check, tariff sizing', date: '2026-12-08', group: 'toolkits' },
];
