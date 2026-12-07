// Published Exam Prep and Engineering Data pages (static .astro pages). Used by the hub pages and the sitemap.
// group = the anchor of its menu entry in MAIN_NAV (exam prep: gate, ese-psu, diploma-iti, mock-tests, calendar; data: materials, electrical, mechanical, units, symbols, standards).
export interface SectionPage { href: string; title: string; sub: string; date: string; group: string }

export const EXAM_PREP_PAGES: SectionPage[] = [
  { href: '/exam-prep/gate-thermodynamics-practice-solutions/', title: 'GATE ME Thermodynamics Practice Problems with Solutions', sub: '9 original problems, fully worked, with shortcuts and traps', date: '2026-12-04', group: 'gate' },
];

export const DATA_PAGES: SectionPage[] = [
  { href: '/engineering-data/saturated-steam-table/', title: 'Saturated Steam Table (IAPWS-IF97)', sub: 'Searchable, 0.01 to 373 °C, unit switching and lookup', date: '2026-12-04', group: 'materials' },
];
