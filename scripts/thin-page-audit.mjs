// One-off audit: counts visible words inside <main id="main"> for every indexable page in dist/,
// and lists pages under a word threshold. Indexable = robots meta does not say "noindex".
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const THRESHOLD = Number(process.argv[2] ?? 600);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name === 'index.html') out.push(p);
  }
  return out;
}

function mainText(html) {
  const m = html.match(/<main id="main">([\s\S]*?)<\/main>/);
  if (!m) return null;
  let t = m[1];
  t = t.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  t = t.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  t = t.replace(/<!--[\s\S]*?-->/g, ' ');
  t = t.replace(/<[^>]+>/g, ' ');
  t = t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z]+;|&#\d+;/gi, ' ');
  return t.replace(/\s+/g, ' ').trim();
}

const files = walk(DIST);
const rows = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (noindex) continue;
  const text = mainText(html);
  if (text === null) continue;
  const words = text.length ? text.split(' ').filter(Boolean).length : 0;
  const url = '/' + path.relative(DIST, path.dirname(f)).replace(/\\/g, '/') + '/';
  rows.push({ url: url === '/./' ? '/' : url, words });
}
rows.sort((a, b) => a.words - b.words);
const thin = rows.filter((r) => r.words < THRESHOLD);
console.log(`Indexable pages: ${rows.length}`);
console.log(`Under ${THRESHOLD} words: ${thin.length}\n`);
for (const r of thin) console.log(`${r.words}\t${r.url}`);
