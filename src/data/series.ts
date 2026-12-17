// Tutorial series metadata. Lessons live in src/content/tutorials/<series>/ with `series` and `order`.
export interface Series { slug: string; title: string; discipline: string; difficulty: string; description: string }
export const SERIES: Series[] = [
  {
    slug: 'plc-programming', title: 'PLC Programming Tutorial', discipline: 'automation-robotics', difficulty: 'Beginner',
    description: 'From what a PLC is to timers, counters and real conveyor programs, following IEC 61131-3. Each lesson ends with a practice task.',
  },
  {
    slug: 'excel-for-engineers', title: 'Excel for Engineers', discipline: 'computer-science', difficulty: 'Beginner',
    description: 'Engineering calculations in Excel, from units and cell references to lookups, charts, Goal Seek and a checked calculation sheet. Each lesson ends with a practice task.',
  },
  {
    slug: 'reading-pids', title: 'Reading P&IDs', discipline: 'instrumentation-control', difficulty: 'Beginner',
    description: 'How to read piping and instrumentation diagrams: lines, valves, instrument bubbles and tags, control loops and a full process unit. Each lesson ends with a practice task.',
  },
  {
    slug: 'motor-control-circuits', title: 'Motor Control Circuits', discipline: 'electrical-engineering', difficulty: 'Beginner',
    description: 'Contactor and relay circuits for three-phase motors: DOL, start and stop, forward and reverse, star-delta and protection. Each lesson ends with a practice task.',
  },
  {
    slug: 'engineering-drawing', title: 'Engineering Drawing Basics', discipline: 'mechanical-engineering', difficulty: 'Beginner',
    description: 'Reading and making engineering drawings: projections, sections, dimensions, tolerances and fits, and a full part drawing. Each lesson ends with a practice task.',
  },
  {
    slug: 'python-for-engineers', title: 'Python for Engineers', discipline: 'computer-science', difficulty: 'Beginner',
    description: 'Python for engineering work: numbers and units, NumPy arrays, plotting test data, reading CSV logs and solving equations. Each lesson ends with a practice task.',
  },
];
export const getSeries = (slug: string) => SERIES.find((s) => s.slug === slug);
