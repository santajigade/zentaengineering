// Compile MDX files to catch syntax errors without a full site build.
// Usage: node scripts/mdx-validate.mjs <file.mdx>...
import { compile } from '@mdx-js/mdx';
import fs from 'node:fs';
import remarkMath from 'remark-math';
let bad = 0;
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(f, 'utf8').replace(/^---[\s\S]*?\n---\n/, '');
  try { await compile(src, { remarkPlugins: [remarkMath] }); console.log('OK  ', f); }
  catch (e) { bad++; console.log('FAIL', f, String(e.message).split('\n')[0]); }
}
process.exit(bad ? 1 : 0);
