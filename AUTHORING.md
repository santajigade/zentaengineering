# Zenta Engineering authoring guide

Rules for every article, lesson, interview set, project and resource. The public version of these rules is the Editorial Policy page (`src/pages/editorial-policy.md`).

## Audience and voice
- Engineering students (diploma and degree) and working engineers, worldwide. Explain from first principles, then connect to real equipment and practice.
- Plain technical English, short sentences, active voice. International spelling is fine; be consistent within an article.
- **No dashes between phrases.** Never use an em dash or en dash. Use commas, colons, full stops or brackets. Ranges use "to" (`10 to 30 kW`). Hyphens inside words are fine (step-by-step, three-phase, non-destructive).
- SI units first (kW, kPa, °C, m³/h). Add other units only where the topic is region specific.

## Accuracy rules (non-negotiable)
1. Every number, definition and claim must come from a reference listed in `references`. If it cannot be verified, leave it out.
2. Standards: cite number, title and edition year (for example `IEC 60076-1:2011 Power transformers, Part 1: General`). Never copy text from a standard; summarize and cite.
3. No invented case studies, test data, survey results, quotes or "industry statistics".
4. Worked examples always show Given, Find, Assumptions, Solution, Answer (with units) and Limitations.
5. Set `reviewedDate` equal to `pubDate` (owner approved auto publishing on 6 Nov 2026). Do not set `reviewedBy` unless a named person reviewed it.

## Authors and review (approved 6 Nov 2026)
- Electronics Engineering articles: **Santaji Gadepatil** (set automatically for `discipline: electronics-engineering`).
- Manufacturing Engineering articles: **Sandip Gadade** (set automatically for `discipline: manufacturing-engineering`).
- Computer Science and AI and Data articles: **Sayali Ganjale** (set automatically for `discipline: computer-science` and `ai-data-engineering`).
- Instrumentation and Control articles: **Sunayana Gadepatil** (set automatically for `discipline: instrumentation-control`). Student and exam angle; do not duplicate instrumentationblog.in field topics; at most 1 instrumentationblog.in link per article.
- All other disciplines: **Editorial Staff**.
- Reviewer shown as **Technical Team** unless `reviewedBy` names someone else.
- Leave `author` empty unless an article needs a different author from the rule above.

## File and slug
- Articles: `src/content/articles/<discipline>/<slug>.mdx` (MDX so components such as the calculator can be used). URL becomes `/<discipline>/<slug>/`.
- Slug: lowercase, hyphens, 3 to 6 words, the main search phrase (`transformer-working-principle`). It must not equal a subcategory slug in the same discipline.
- Tutorials: `src/content/tutorials/<series>/<lesson-slug>.md` with `series` and `order`.
- Readable lessons (owner rule, 17 Dec 2026, big text blocks are boring): every tutorial lesson shows wiring, rungs or signal chains as an accurate SVG (for PLC lessons, a ladder diagram of the rungs being built); procedures as one-line step cards (`<div class="zsteps">` around the numbered list, blank lines inside), each step a bold lead plus the essentials; the reasons in fold-outs (`<details class="zmore"><summary>Why ...?</summary><div class="zmore-b">` markdown `</div></details>`); a compact table wherever several items share the same attributes (instances, I/O, types); commissioning checks as a short "Before you run it" checklist (`- [ ]`); practice answers in a "Show the answers" fold-out. Lessons are plain .md, so no Astro components. Model: plc-programming/plc-counters-ctu-ctd-ctud.md.

## SEO rules (checked by `python3 scripts/seo-check.py`)
- Every article has one `focusKeyword`: the main phrase people search for.
- The slug is built from the focus keyword (`what-is-a-diode`, `buck-converter`).
- The focus keyword appears in the title (ideally near the start), the meta description, the first paragraph and at least one H2.
- Title up to 60 characters so Google shows it in full; description 120 to 160 characters.
- At least 3 H2 sections; use the keyword naturally, never stuffed.
- Do not change a slug after the site launches without adding a 301 redirect in `public/.htaccess`.

## Front matter (articles)
```yaml
---
title: "How a Transformer Works: Principle, Construction and Losses" # max 70
description: "..."                       # max 160, no dashes
pubDate: 2026-12-01
focusKeyword: "transformer working principle"
discipline: electrical-engineering      # slug from src/data/disciplines.ts
subcategory: transformers               # slug from src/data/disciplines.ts
format: working-principle               # fundamentals | working-principle | explanation | troubleshooting | comparison | equipment | application | case-study | tutorial
pillar: false                           # true for the main article of a subcategory cluster
tags: [transformer, emf-equation]
image: { src: /images/featured/<slug>.webp, alt: "..." }
faq:                                    # optional: only real follow up questions the body does not answer (most articles have none)
  - q: "..."
    a: "..."
references:
  - text: "IEC 60076-1:2011 Power transformers, Part 1: General"
  - text: "S. J. Chapman, Electric Machinery Fundamentals, 5th ed., McGraw-Hill"
---
```

## Body structure
Content quality rules (owner rules, 9 Dec 2026, every article): rotate the shape (explainer, deep analysis, Q and A, timeline, comparison, data led, or a story that ends on what to do) after reading the H2s of the last 6 published articles (`python3 scripts/check-article.py --recent 6`); vary the number of H2s (2 to 6), heading style (statements, questions, names), intro length, table position and the ending (advice, decision table, FAQ, outlook or checklist); FAQ only when readers have real follow up questions; original value in every article (practical steps, our own analysis, examples, a chart or table from real data); 1,000 to 1,300 words; every fact from a source opened in the same run; publish fewer rather than weaker; no em or en dashes. These override any older rule in this file.

No repeated structure (owner rule, 7 Dec 2026, Google flagged articles with a repeated structure): every section after the video and before the FAQ is new for that article, with headings written for the topic and its own order. The outlines below are only a list of content to consider, never a fixed order or fixed headings. Template headings ("Key formulas for X", "Worked example: ...", "Common mistakes with X", "X interview and viva questions", "Applications of X", "Advantages and limitations of X", "Related reading") are flagged by `check-article.py`.

The outlines below are content checklists only, never section orders.

| Format | Starting outline |
| --- | --- |
| fundamentals | Short answer, Definition, Key concepts, Equations, Worked example, Applications, FAQ |
| working-principle | Short answer, Principle, Construction, Operation step by step, Equations, Types, Advantages and limitations, Applications, FAQ |
| troubleshooting | Short answer, Symptoms, Likely causes, Diagnostic steps (table: symptom, cause, check, fix), Prevention, Safety, FAQ |
| comparison | Short answer, Comparison table, Differences explained, When to use which, FAQ |
| equipment | Short answer, What it is, Parts, How it works, Selection points, Maintenance, FAQ |

Always:
- Open with a 2 to 3 sentence direct answer.
- `##` for main sections, `###` below them. One `#` only (the title, set by the layout).
- Diagrams as SVG with a caption. Equations in LaTeX (`$$ ... $$`).
- Length: **1,000 to 1,300 words** of body text (FAQ not counted), never padded or repeated.

## Short paragraphs and interactive blocks (owner rule, 26 Nov 2026)
- No paragraph longer than 3 sentences or about 60 words. Split long explanations into short paragraphs, bullet lists or the blocks below. `check-article.py` flags any paragraph over 70 words.
- Use at least 2 interactive or visual blocks per article, where they fit the content:
  - `<Tabs>` for parallel items (UART / SPI / I2C, types of a device, methods): `<Tabs><div data-tab="UART">

text

</div><div data-tab="SPI">

text

</div></Tabs>` (blank lines inside each div so markdown renders).
  - `<Steps>` around a numbered markdown list for procedures and sequences.
  - `<More title="...">` for secondary detail (history, standards, edge cases) so the main flow stays short.
  - Tables for comparisons and values; `<Key>` for the one fact to remember.
- Import them like the other components: `import Tabs from '../../../components/Tabs.astro';` (same for Steps, More).

## v2 article format (owner approved 5 Dec 2026)
Every article page now shows the v2 look (navy title banner, numbered teal section badges, one 16px text size, card styles; see `src/styles/v2.css`). A fully converted article also uses the v2 content blocks. Model: `electronics-engineering/pcb-design-basics.mdx`.
- Front matter: `design: v2` (never `layout:`, MDX reserves it) and optional `quickFacts` (2 to 5 `["label", "value"]` pairs for the sidebar card, values from the article).
- Intro: 2 short paragraphs before the featured image, written as an engineer talking to a student ("you", "we"), starting from something the reader has seen, then what they will do in the article. Focus keyword in the first paragraph. Facts only from the article.
- Then `<Featured src="/images/featured/<slug>.webp" alt="..." />`, then the Short answer: `<Key title="Short answer" term="<focus keyword>" kind="noun, <field>" lead="...">` holding the one-sentence definition and a markdown list of up to 5 short points (40 to 60 words in total).
- Blocks (import from `../../../components/v2/`): `LayerStack` (layers or parts, open by default), `Stats` (up to 3 key numbers), `Cards` (icon cards; icons trace, pad, via, plane, relief, or none), `FormulaCard` (main equation in $$ with a symbol legend), `WorkedExample` (Given, Find, Assumptions, steps, answer, limitations), `QA` (interview and viva style questions, open by default; under a topic-specific heading). `Steps` shows as a timeline.
- Wrappers around a markdown list or table (blank lines inside): `<div class="v2-do">` good practice, `<div class="v2-dont">` common mistakes ("**Name:** text"), `<div class="v2-chips">`, `<div class="v2-tiles">` applications, `<div class="v2-related">` links to related articles, `<div class="v2-ftable">` formula table (all under topic-specific headings). Compare cards: `<div class="v2-compare not-prose">` with `v2-card` children.
- No `style="..."` strings and no raw `<a>` tags inside component props in MDX; Cards text takes `[text](url)` links.

## Components (MDX)
```mdx
import Key from '../../../components/Key.astro';
import Example from '../../../components/Example.astro';
import Calculator from '../../../components/Calculator.astro';

<Key title="Short answer"> ... </Key>
<Example> <dl><dt>Given</dt><dd>...</dd> ... </dl> </Example>
<Calculator path="electrical/transformer-turns-ratio" title="Transformer Turns Ratio Calculator" />
```
- `Calculator` embeds a live calculator from zentacalculator.com. `path` is the calculator's `category/slug` there. Check the calculator exists before using it.
- Equations: set `math: true` in front matter and write `$$ ... $$` blocks.
- Diagrams: inline SVG inside `<figure>` with a `<figcaption>`. Check the rendered diagram: no text may overlap lines, shapes or other text.

## Review
- The owner has approved auto publishing: every new article gets `reviewedDate` equal to its `pubDate`, so it shows "Reviewed by Technical Team" and no Draft label.

## Featured image
- Every article gets a 1200x630 featured image: run `python3 scripts/make-featured.py <file.mdx>` after writing. It uses the first SVG in the article, or `scripts/featured-art/<slug>.svg` if present, and adds the `image:` front matter line.

## MDX gotchas
- Curly braces in prose ({u}) are read as code and break the build. Use them only inside $$ math or code.

## Links
- 3 to 6 internal links to related Zenta Engineering articles, with descriptive anchor text. Link only to pages that are already live. Pillar articles link to every article in their cluster.
- ZentaCalculator.com: embed a calculator ONLY when it directly matches the article topic (owner rule, 6 Nov 2026). If no topic calculator exists, embed none. Never embed a loosely related one just to have one.
- InstrumentationBlog.in (owner rule, 8 Nov 2026, to keep cross-site linking natural):
  - At most ONE InstrumentationBlog.in link per article, and only when that page explains something better than a Zenta Engineering page would (sensors, transmitters, analyzers, control valves, loop control, specific circuit topics).
  - Put it in body text where it helps the reader. Never in "Related reading", which is for Zenta Engineering pages only.
  - Skip it when the match is loose. Many articles should have none. Prefer a specific article over a category page, and never write "see more on InstrumentationBlog" style promo sentences.
- External references: link to the publisher or standards body page, not to pirated copies.

## Animated diagrams
Optional, for topics where motion explains the idea (flows, signals, rotation, cycles). Use animated inline SVG, never GIF. The one exception is the blue-grid explainer video every article carries (`<ArticleVideo>`, see `scripts/video/README.md`). Add `class="anim"` to the `<figure>`; the page adds a Pause button and respects reduced motion settings. Classes (defined in src/styles/global.css): `anim-flow`, `anim-flow-slow`, `anim-flow-rev`, `anim-pulse`, `anim-spin`, `anim-blink`, delays `anim-d1` to `anim-d3`. Example: renewable-energy/how-solar-pv-systems-work.mdx.

Every article diagram is also saved as a still WebP in public/images/diagrams/ by scripts/export-diagrams.mjs (run by scripts/deploy.sh). It adds a Download link under the figure, ImageObject schema and image sitemap entries, so each diagram can appear in Google Images. The SVG aria-label becomes the image caption, so write it as a clear, specific description.
