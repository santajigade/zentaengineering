// Lists only indexable pages (same thresholds as the pages' noindex rules).
import diagrams from '../../public/images/diagrams/manifest.json';
import { SITE, AUTHORS, authorFor } from '../data/site';
import { DISCIPLINES } from '../data/disciplines';
import { SERIES } from '../data/series';
import { EXAM_PREP_PAGES, DATA_PAGES, TOOLKIT_PAGES } from '../data/section-pages';
import { EBOOKS_LIVE, RELEASE, pageLive, releaseDate } from '../data/ebooks';
import { liveArticles, liveLessons, liveInterview, liveProjects, liveResources, liveSimulators, simulatorUrl, articleUrl, lessonUrl, interviewUrl, projectUrl, resourceUrl, counts, disciplineIndexable, subcategoryIndexable } from '../lib/content';

export async function GET() {
  const now = new Date();
  // Third tuple element: extra image srcs for this URL (the rendered featured image) beyond the
  // diagram manifest below, so pages whose own <img> isn't a diagram still get image-sitemap coverage.
  const urls: [string, Date?, string[]?][] = [['/', now], ['/engineering-categories/', now], ['/about/', now], ['/editorial-policy/', new Date('2026-11-06')]];
  const articles = await liveArticles(), lessons = await liveLessons(), sets = await liveInterview(), projects = await liveProjects(), res = await liveResources();
  const { byDiscipline, bySub } = await counts();
  for (const d of DISCIPLINES) {
    if (disciplineIndexable(byDiscipline.get(d.slug) ?? 0)) urls.push([`/${d.slug}/`]);
    for (const s of d.subcategories) if (subcategoryIndexable(bySub.get(`${d.slug}/${s.slug}`) ?? 0)) urls.push([`/${d.slug}/${s.slug}/`]);
  }
  const last = (x: { data: { pubDate: Date; updatedDate?: Date } }) => x.data.updatedDate ?? x.data.pubDate;
  const img = (x: { data: { image?: { src: string } } }) => (x.data.image ? [x.data.image.src] : undefined);
  articles.forEach((a) => urls.push([articleUrl(a), last(a), img(a)]));
  if (lessons.length >= 5) urls.push(['/tutorials/']);
  SERIES.filter((s) => lessons.filter((l) => l.data.series === s.slug).length >= 5).forEach((s) => urls.push([`/tutorials/${s.slug}/`]));
  lessons.forEach((l) => urls.push([lessonUrl(l), last(l), img(l)]));
  if (sets.length) urls.push(['/interview-questions/']);
  [...new Set(sets.map((s) => s.data.discipline))].forEach((d) => urls.push([`/interview-questions/${d}/`]));
  sets.forEach((s) => urls.push([interviewUrl(s), last(s), img(s)]));
  if (projects.length) urls.push(['/projects/']);
  projects.forEach((p) => urls.push([projectUrl(p), last(p), img(p)]));
  if (res.length) urls.push(['/resources/']);
  res.forEach((r) => urls.push([resourceUrl(r), last(r), img(r)]));
  const sims = await liveSimulators();
  if (sims.length) urls.push(['/simulators/', now]);
  [...new Set(sims.map((x) => x.data.discipline))].filter((d) => sims.filter((x) => x.data.discipline === d).length >= 3).forEach((d) => urls.push([`/simulators/${d}/`]));
  sims.forEach((x) => urls.push([simulatorUrl(x), last(x), img(x)]));
  [...EXAM_PREP_PAGES, ...DATA_PAGES, ...TOOLKIT_PAGES].forEach((p) => urls.push([p.href, new Date(p.date)]));
  if (EBOOKS_LIVE) { urls.push(['/ebooks/', now]); RELEASE.filter(pageLive).forEach((s) => urls.push([`/ebooks/${s}/`, releaseDate(s)])); }
  Object.values(AUTHORS).filter((a) => articles.some((x) => authorFor(x.data).slug === a.slug)).forEach((a) => urls.push([`/author/${a.slug}/`]));
  const body = SITE.launched
    ? urls.map(([u, d, extra]) => {
        const imgs = [...((diagrams as any)[u] ?? []).map((x: { src: string }) => x.src), ...(extra ?? [])];
        return `<url><loc>${SITE.url}${u}</loc>${d ? `<lastmod>${d.toISOString().slice(0, 10)}</lastmod>` : ''}${imgs.map((src) => `<image:image><image:loc>${SITE.url}${src}</image:loc></image:image>`).join('')}</url>`;
      }).join('')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${body}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
