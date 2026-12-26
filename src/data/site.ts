import { EBOOKS_LIVE } from './ebooks';
// Site-wide settings. Only true information here.
// PREVIEW=1 builds the private review copy (preview.zentaengineering.com): drafts shown, never indexed.
export const IS_PREVIEW = process.env.PREVIEW === '1';
const LAUNCHED = true; // set true at launch (Phase 6)
// Before launch (site hidden from Google) and on the preview site, unreviewed drafts are shown with a Draft label.
// At launch they disappear automatically until reviewed.
export const SHOW_UNREVIEWED = !LAUNCHED || IS_PREVIEW;

export const SITE = {
  name: 'Zenta Engineering',
  url: IS_PREVIEW ? 'https://preview.zentaengineering.com' : 'https://zentaengineering.com',
  tagline: 'Understand the Principles. Explore the Applications. Master Engineering.',
  description:
    'Articles, tutorials, interview preparation and projects across engineering disciplines, for students and working engineers.',
  email: 'contact@zentaengineering.com', // TODO: confirm contact email
  // Until launch: the whole site is noindex and robots.txt blocks crawlers.
  launched: LAUNCHED && !IS_PREVIEW,
  // Items go live only when they have a reviewedDate (technical review before publishing).
  requireReview: true,
  // A discipline page is indexable from this many live items; a subcategory archive from subcategoryMinItems.
  disciplineMinItems: 6,
  subcategoryMinItems: 8,
  // AdSense publisher ID, e.g. 'ca-pub-1234567890123456'. Leave empty until approved.
  adsenseClient: 'ca-pub-3931314195561246',
  // Ad slots on or off (master plan, section M). Nothing renders while adsenseClient is empty.
  ads: { inContent1: true, inContent2: true, sidebar: true, endOfArticle: true, categoryList: true },
  // Show dashed placeholders where ads will go (for layout review only; keep false on the live site).
  showAdPlaceholders: false,
  // Newsletter form POST URL from MailerLite or Brevo. The signup box is hidden while empty.
  newsletterAction: '',
  ga4: '', // GA4 measurement ID, e.g. 'G-XXXXXXXXXX'. Leave empty while GA4 runs through Google Tag Manager.
  // Google Tag Manager container (GA4 is configured inside it). Loaded on the live site only, never on preview.
  gtm: 'GTM-WD669NV9',
  // Pinterest site claim: the content value of <meta name="p:domain_verify">. Rendered on every page when set.
  pinterestVerify: '559dc5df6e02381d1702578ed48e8e07',
  // Social profiles: icons show in the footer only when a URL is set.
  social: {
    linkedin: 'https://www.linkedin.com/company/zentaengineering',
    facebook: 'https://www.facebook.com/zentaengineering',
    instagram: 'https://www.instagram.com/zenta.engineering/',
    youtube: 'https://www.youtube.com/@ZentaEngineering',
    pinterest: 'https://www.pinterest.com/zentaengineering/',
  },
  // Sister sites: linked only inside content, never in menus.
  sister: {
    calculator: 'https://zentacalculator.com',
    instrumentation: 'https://www.instrumentationblog.in',
  },
  // Homepage "Popular topics" chips and mega menu row: [label, href]
  popularTopics: [
    ['Transformers', '/electrical-engineering/transformers/'],
    ['PLC', '/automation-robotics/plc/'],
    ['Centrifugal pumps', '/mechanical-engineering/pumps-compressors-turbines/'],
    ['Heat exchangers', '/chemical-engineering/heat-exchangers/'],
    ['Solar PV', '/renewable-energy/solar-pv/'],
    ['Power electronics', '/electronics-engineering/power-electronics/'],
  ] as [string, string][],
};

export interface Person {
  slug: string;
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  linkedin?: string;
  photo?: string; // public path; none = brand mark
  isPerson: boolean; // true = a real person (schema Person), false = the publication (schema Organization)
}

export const AUTHORS: Record<string, Person> = {
  'santaji-gadepatil': {
    slug: 'santaji-gadepatil',
    name: 'Santaji Gadepatil',
    role: 'Founder and Editor',
    bio: 'Electronics and Telecommunication engineer working in industrial instrumentation and automation. Writes the Electronics Engineering articles on Zenta Engineering.',
    credentials: ['B.E. Electronics and Telecommunication Engineering'],
    linkedin: 'https://www.linkedin.com/in/santaji-gadepatil6680/',
    photo: '/images/authors/santaji-gadepatil.webp',
    isPerson: true,
  },
  'sandip-gadade': {
    slug: 'sandip-gadade',
    name: 'Sandip Gadade',
    role: 'Manufacturing, Kobold Instruments Pvt Ltd',
    bio: 'Responsible for manufacturing activities at Kobold Instruments Pvt Ltd, India. Engineering graduate of Savitribai Phule Pune University. Writes the Manufacturing Engineering articles on Zenta Engineering.',
    credentials: ['B.E. Electrical, Electronics and Communications Engineering, Savitribai Phule Pune University (2015), First Class'],
    linkedin: 'https://www.linkedin.com/in/sandip-gadade-69897028b/',
    photo: '/images/authors/sandip-gadade.webp',
    isPerson: true,
  },
  'sunayana-gadepatil': {
    slug: 'sunayana-gadepatil',
    name: 'Sunayana Gadepatil',
    role: 'Author, Instrumentation and Control',
    bio: 'Writes on process instrumentation and measurement at instrumentationblog.in, and the Instrumentation and Control articles on Zenta Engineering, explaining instrumentation measurement concepts for students, technicians and young engineers.',
    credentials: [],
    linkedin: 'https://www.linkedin.com/in/sunayana-gadepatil-instru/',
    photo: '/images/authors/sunayana-gadepatil.webp',
    isPerson: true,
  },
  'sayali-ganjale': {
    slug: 'sayali-ganjale',
    name: 'Sayali Ganjale',
    role: 'Author, Computer Science and AI',
    bio: 'MCA student at MIT World Peace University (MIT-WPU), Pune, focused on software development and problem solving. Works with Java, C, C++ and Python. Writes the Computer Science and AI and Data articles on Zenta Engineering.',
    credentials: ['MCA, MIT World Peace University, Pune'],
    linkedin: 'https://www.linkedin.com/in/sayaliganjale/',
    photo: '/images/authors/sayali-ganjale.webp',
    isPerson: true,
  },
  'editorial-staff': {
    slug: 'editorial-staff',
    name: 'Editorial Staff',
    role: 'Zenta Engineering',
    bio: 'Articles written by the Zenta Engineering editorial staff are checked by our technical team against the references listed on each page, following our editorial policy.',
    credentials: [],
    isPerson: false,
  },
};

// Who reviews content (shown as "Reviewed by ...").
export const REVIEWER_DEFAULT = 'Technical Team';

/** Author rule: Electronics articles by Santaji Gadepatil (6 Nov 2026), Manufacturing by Sandip Gadade (20 Nov 2026), Computer Science and AI and Data by Sayali Ganjale (23 Nov 2026), Instrumentation and Control by Sunayana Gadepatil (24 Nov 2026), all others by Editorial Staff. */
const DISCIPLINE_AUTHOR: Record<string, string> = { 'electronics-engineering': 'santaji-gadepatil', 'manufacturing-engineering': 'sandip-gadade', 'computer-science': 'sayali-ganjale', 'ai-data-engineering': 'sayali-ganjale', 'instrumentation-control': 'sunayana-gadepatil' };
export function authorFor(data: { author?: string; discipline: string }): Person {
  if (data.author && AUTHORS[data.author]) return AUTHORS[data.author];
  return AUTHORS[DISCIPLINE_AUTHOR[data.discipline] ?? 'editorial-staff'];
}

// Main menu (owner approved 30 Nov 2026): 6 items; "children" render as dropdowns.
// soon: true hides the entry everywhere (owner decision 7 Dec 2026: no coming soon entries on the live site). Remove soon when its anchor section has a real page.
export type NavChild = { label: string; href: string; sub: string; soon?: boolean };
export type NavItem = { label: string; href: string; mega?: boolean; isNew?: boolean; children?: NavChild[] };
export const MAIN_NAV: NavItem[] = [
  { label: 'Articles', href: '/engineering-categories/', mega: true },
  { label: 'Simulators', href: '/simulators/', isNew: true },
  { label: 'Tutorials and Guides', href: '/tutorials/' },
  { label: 'Exam Prep', href: '/exam-prep/', isNew: true, children: [
    { label: 'GATE', href: '/exam-prep/#gate', sub: 'ME, EE, EC, CE, CH, IN solutions' },
    { label: 'ESE and PSU', href: '/exam-prep/#ese-psu', sub: 'Worked practice sets' },
    { label: 'Diploma and ITI', href: '/exam-prep/#diploma-iti', sub: 'Subject question banks' },
    { label: 'Mock Tests', href: '/exam-prep/#mock-tests', sub: 'Timed tests with score' },
    { label: 'Exam Calendar', href: '/exam-prep/#calendar', sub: 'GATE and ESE 2027 dates, patterns' },
  ] },
  { label: 'Interview Questions', href: '/interview-questions/' },
  { label: 'Engineering Data', href: '/engineering-data/', isNew: true, children: [
    { label: 'Materials', href: '/engineering-data/#materials', sub: 'Metals, plastics, fluids, steam' },
    { label: 'Electrical', href: '/engineering-data/#electrical', sub: 'Cable ratings, resistor E series, AWG wire gauges' },
    { label: 'Mechanical', href: '/engineering-data/#mechanical', sub: 'Metric bolts, proof loads, torque' },
    { label: 'Units and Constants', href: '/engineering-data/#units', sub: 'Conversions, physical constants' },
    { label: 'Symbols', href: '/engineering-data/#symbols', sub: 'ISA tag letters, P&ID and electrical' },
    { label: 'Standards', href: '/engineering-data/#standards', sub: 'IS, IEC, ASME quick reference' },
  ] },
  { label: 'Projects and Tools', href: '/projects/', children: [
    { label: 'Engineering Projects', href: '/projects/', sub: 'Build guides with components list' },
    { label: 'Free Engineering Tools', href: '/free-tools/', sub: 'Excel calculators' },
    { label: 'E-Books', href: '/ebooks/', sub: 'Practical PDF guides', soon: !EBOOKS_LIVE },
    { label: 'Toolkits and Ebooks', href: '/toolkits/', sub: 'Engineering toolkits and ebooks' },
    { label: 'Resources', href: '/resources/', sub: 'Notes and reference guides' },
  ] },
];

/** Bio as HTML with known site names linked (instrumentationblog.in). */
const BIO_LINKS: Record<string, string> = { 'instrumentationblog.in': 'https://www.instrumentationblog.in' };
export const bioHtml = (bio: string) => {
  const esc = bio.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return Object.entries(BIO_LINKS).reduce((s, [k, u]) => s.split(k).join(`<a href="${u}" target="_blank" rel="noopener">${k}</a>`), esc);
};
