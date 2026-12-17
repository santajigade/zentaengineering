# Daily publishing run

FILL PHASE ENDED on 10 Dec 2026: every menu entry has a real page, Toolkits and Ebooks is back with a toolkit and an ebook, and Exam Prep and Engineering Data hold 6 pages each. Daily runs from 11 Dec 2026 follow the normal run below (3 articles plus 2 section items). The section below is kept for reference only.

# FILL PHASE (owner decision, 7 Dec 2026: AdSense rejected the site for unfinished "coming soon" sections)
While any MAIN_NAV child in `src/data/site.ts` has `soon: true`, or the Toolkits and Ebooks entry is not back in the menu, the daily run does NOT publish queue articles, does NOT do step 2b, and does NOT use the normal section rotation. Instead it publishes 5 fill pages a day (owner raised this from 3 to 5 on 8 Dec 2026, useful and helpful pages for students), each a deep, original page for one hidden menu entry (at most 3 in the same hub per day), in this order, skipping entries that already have a page:
1. Exam Prep, ESE and PSU (`ese-psu`): a fully worked solutions set like `gate-thermodynamics-practice-solutions`.
2. Engineering Data, Electrical (`electrical`): for example copper cable current ratings or MCB/motor tables, with search, filters, unit switching and the source of every value.
3. Toolkits and Ebooks: the first engineering toolkit (Excel workbook plus a PDF guide, built like the Resources free tools). Create `src/pages/toolkits/index.astro` listing real items only, and add back `{ label: 'Toolkits and Ebooks', href: '/toolkits/', sub: 'Engineering toolkits and ebooks' }` to the Projects and Tools menu.
4. Exam Prep, Diploma and ITI (`diploma-iti`): a worked subject question bank.
5. Engineering Data, Mechanical (`mechanical`): for example pipe schedules or metric bolt data.
6. Engineering Data, Units and Constants (`units`): an interactive converter page with CODATA constants.
7. Exam Prep, Mock Tests (`mock-tests`): ONE interactive timed test tool with score, questions original and checked.
8. Engineering Data, Symbols (`symbols`): electrical or P&ID symbols drawn as accurate SVGs.
9. Engineering Data, Standards (`standards`): a quick reference of IS, IEC and ASME standard numbers and titles (no copied text).
10. Toolkits and Ebooks: the first ebook (PDF), if not already done.
11. Exam Prep, Exam Calendar (`calendar`): only dates and patterns taken from the official exam bodies' sites read in this run, each with its source link and checked date; skip it if the official dates are not published.
After every entry has a page, keep filling until Exam Prep and Engineering Data each hold 5 good pages (that removes their noindex), then end the fill phase: say so in the report and go back to the normal run below (3 articles plus 2 section items).
How to publish a fill page: Exam Prep and Engineering Data pages are static `.astro` pages in `src/pages/exam-prep/` or `src/pages/engineering-data/` (copy the existing one) with `author: 'santaji-gadepatil'`; add each to `src/data/section-pages.ts` with `group` set to its menu anchor (the hub groups pages under their menu entry), then remove `soon: true` from that MAIN_NAV child. Same quality rules as section items: facts only from sources read in this run, no dashes, humanize-writing, an original diagram, worked example or tool on every page, look at desktop and phone screenshots, never a thin page (skip rather than publish one). Append one line per page to `fill-log.txt` (create it if missing) as `<hub> <menu entry> <date> <slug>`; do not touch `section-rotation.txt` during the fill phase. Never add a menu entry, card or text that says "coming soon".


Each day, write and publish the next 3 articles (plus 2 section items, see below) (owner changed to 3 on 2026-11-30 for AdSense quality; fewer, deeper articles) from `content-queue.txt`. Read `AUTHORING.md` first; every rule there applies. Copy only the technical conventions of an existing article in the same discipline (front matter, imports, Key, SVG figure, references), never its section structure. The content quality rules below decide the structure.

## 1. Pick topics
```
python3 scripts/queue.py next 5
```
Each line: discipline|subcategory|title|slug|format|focus keyword|status.
File path: `src/content/articles/<discipline>/<slug>.mdx`. Skip any slug that already exists.
- Slugs for single concept articles (a term, ratio, law, equation, component): use `what-is-<concept>`, e.g. `what-is-turndown-ratio`, even if the queue line has a shorter slug (update the queue line). Comparisons, how-tos and lists keep descriptive slugs. Owner preference, 24 Nov 2026.
- Electronics share (owner decision, 27 Nov 2026): publish fewer Electronics and Communication articles on Zenta, at most 1 per week, because a separate electronics site is planned. Skip extra electronics-engineering queue rows and take the next discipline instead.
- Writing style (owner rule, 26 Nov 2026): short paragraphs only (max 3 sentences, about 60 words) and at least 2 interactive blocks per article (Tabs, Steps, More, tables). See AUTHORING.md "Short paragraphs and interactive blocks". Apply the same when upgrading backlog articles.
- Featured image layout is fixed (owner decision, 24 Nov 2026): title left, the article diagram on a white card right (scripts/make-featured.py). The "In this article" list layout is NOT approved.

## 2. Write each article (hard rules)
- Content quality rules (owner rules, 9 Dec 2026; they apply to every article, new or upgraded, and override any older rule here):
  1. Rotate structure. Never one fixed template. Before writing, run `python3 scripts/check-article.py --recent 6` to see the H2 headings of the last 6 published articles, and pick a different shape for each article: explainer, deep analysis, Q and A, timeline, comparison, data led, or a story that ends on what to do. No two articles in one run share the same section order.
  2. Vary every time: number of H2 sections (2 to 6), heading style (statements, questions, names), intro length, where the table sits (not always first), and how the article ends (advice, decision table, FAQ, outlook or checklist, rotating; never the same ending as the previous article).
  3. FAQ only when readers have real follow up questions the body does not answer. Most articles have none: leave `faq` out of the front matter then.
  4. No thin content. Every article adds original value: practical steps, our own analysis, examples, a chart or table from real data. Never just restate a source.
  5. Length 1000 to 1300 words as counted by `scripts/check-article.py`, filled with facts from sources read in this run. Never pad or repeat.
  6. Every fact, number and quote from a source opened in this run. Nothing invented.
  7. Publish fewer rather than weaker. If good topics are short today, skip them and say so in the report.
  8. No em dash or en dash characters.
- No em dashes or en dashes anywhere. Hyphens inside words are fine.
- Front matter: pubDate and reviewedDate both = today's date in IST (YYYY-MM-DD). `pillar: false`. `math: true` only if KaTeX is used.
- Authors are set automatically (Electronics: Santaji Gadepatil; Manufacturing: Sandip Gadade; Computer Science and AI and Data: Sayali Ganjale; Instrumentation and Control: Sunayana Gadepatil; others: Editorial Staff, reviewed by Technical Team). Leave `author` and `reviewedBy` out of front matter.
- SEO: focus keyword in slug, title (60 characters or fewer), description (120 to 150 characters), first paragraph, and at least one H2. At least 3 H2s.
- One accurate SVG diagram, viewBox based, with no overlapping or clipped text. Use `&#123;` and `&#125;` for braces in SVG.
- Animation (default for every article): animate the main diagram wherever any motion, flow, sequence or change can be shown, which is almost every engineering topic: current, fluid, heat, data or signal flow (`anim-flow`, `anim-flow-slow`, `anim-flow-rev` on a light dashed path drawn on top of the coloured line), rotating parts such as motors, pumps, fans, gears and turbines (`anim-spin`), process steps or cycle stages highlighted in order (`anim-blink` with delays `anim-d1` to `anim-d5`), and key points or sources (`anim-pulse`). Put `class="anim"` on the `<figure>`. Only skip animation when nothing in the topic moves or changes. The diagram must be correct when still; text stays static; motion must follow the real physics (correct flow direction, rotation sense). Never use GIF files; the only video in an article is the blue-grid explainer added in step 2c. Example: renewable-energy/how-solar-pv-systems-work.mdx.
- v2 format (owner decision, 5 Dec 2026): write every new article in the v2 format of AUTHORING.md ("v2 article format"; model electronics-engineering/pcb-design-basics.mdx): `design: v2`, a 2 paragraph intro that talks to the reader, `<Featured>`, then the Short answer card, then v2 blocks where they fit the content.
- Short answer: `<Key title="Short answer" term=... kind=... lead=...>` after the intro and featured image: a self-contained definition sentence starting with the focus keyword plus up to 5 short points, 40 to 60 words in total (the featured snippet and AI Overview target).
- No repeated structure (owner rule, 7 Dec 2026, because Google flagged articles with a repeated structure): every section after the video and before the FAQ is new for that article. Plan the outline from the topic itself (what a reader of this topic needs, in the order they need it), with headings written for this topic, and a different order and set of sections from the other articles of the day and from the previous day's articles. Never use template headings such as "Key formulas for <topic>", "Worked example: ...", "Common mistakes with <topic>", "<Topic> interview and viva questions", "Applications of <topic>", "Advantages and limitations of <topic>" or "Related reading"; `check-article.py` flags them.
- The content is kept, but only where it fits and under its own heading and position: formulas (a formula table or FormulaCard inside the section that uses them, when math: true), a worked example with Given, Find, Assumptions, Solution, Answer, Limitations (arithmetic checked in Python; name the section after the problem it solves, for example "Sizing the battery for a 3 kWh day"), about 5 interview and viva style questions consistent with the article (a QA block under a topic-specific heading, or folded into a section), and internal links (in the body text, or a short list under a topic-specific heading). Vary the blocks used too (Tabs, Steps, More, tables, v2 blocks): do not use the same block sequence in every article.
- FAQ only under rule 3 above (no fixed count); 4 or more real references (standards, textbooks, official handbooks) that were opened in this run.
- Internal links ONLY to articles that already exist in `src/content/` (check with ls). Never link to queued or unwritten slugs.
- instrumentationblog.in: at most 1 link per article, in body text only (never in Related reading), only when it directly helps the reader, and only to URLs listed in `scripts/instrumentationblog-verified.txt`. Most articles need none. See AUTHORING.md, Links.
- Calculator: embed `<Calculator path="category/slug" title="..." />` only when a path in `scripts/zentacalculator-list.txt` directly matches the topic. Otherwise no calculator.
- MDX safety: no curly braces in prose; no "<" followed by a letter in prose; no markdown links inside `<dd>`; imports exactly `import Example from '../../../components/Example.astro';` (same pattern for Key and Calculator), never `':../`.

## 2b. Upgrade 8 existing articles
Take the first 8 file paths in `upgrade-backlog.txt`. For each, bring it up to the current format (the v2 format of AUTHORING.md since 5 Dec 2026: `design: v2`, intro, `<Featured>`, Short answer card, v2 blocks, QA) without changing facts or slug: animate its diagram(s) per the animation rule (no change to geometry or text), rewrite the Short answer box to 40 to 60 words, and follow the no repeated structure rule above (rename template headings to topic-specific ones and vary the order where it reads better). Use electronics-engineering/pcb-design-basics.mdx as the layout model and renewable-energy/how-solar-pv-systems-work.mdx for animation. Set `updatedDate` to today. Delete those 8 lines from `upgrade-backlog.txt`. Check them exactly like new articles (missing= must be empty), including the content quality rules: bring them to 1000 to 1300 words by cutting repetition and filler, never facts, drop an FAQ that the body already answers, and change the shape if it matches the recent articles. If an article cannot meet the rules without losing facts, leave it in the backlog and say so in the report. If the backlog is empty, refill it with the paths of live articles that do not yet have `design: v2` (oldest pubDate first) and continue; v2 conversion of every article is the owner's goal (5 Dec 2026).
Lines with a `# GSC` note are Search Console quick wins: besides the upgrade, rewrite the title (under 60 characters) and description (under 155) so they contain the listed search terms naturally, keep the slug, and add 2 to 3 links to that article from related articles in the same or a nearby discipline.

## 2c. Explainer videos (every new article only)
Owner decision, 30 Nov 2026: to save tokens, make videos only for the new articles of the day. Do NOT work through `video-backlog.txt` on daily runs; the owner may run backlog videos on weekends when tokens remain.
Every article must have a blue-grid explainer video. Follow `scripts/video/README.md` exactly; it holds the owner's style rules.
1. For each new article from step 2, write `scripts/video/specs/<slug>.js` (copy an existing spec). Every fact, number and formula must come from that article. The drawing must be an accurate cutaway or schematic, and the motion must follow the real physics.
2. `python3 scripts/video/make.py check <slugs>`, then open every `/tmp/videocheck/<slug>-*.png` with the Read tool and fix any overlap, clipping or wrong geometry. Repeat until clean.
3. `python3 scripts/video/make.py web <slugs> --jobs 3` (writes `public/videos/<slug>-16x9.mp4`, `-9x16.mp4` and posters).
4. `python3 scripts/video/insert.py <discipline>/<slug> "How a ... works"` for each article.
5. Social post text: write `social-posts/<YYYY-MM-DD>.md` with one section per new article: `## <slug>`, a YouTube Shorts title (under 60 characters, "... in 22 Seconds"), a LinkedIn/Instagram post (hook question, 2 to 3 short lines on how it works, the key fact card formula and number, one line on what the full article covers, "Read the full article: https://zentaengineering.com/<discipline>/<slug>/?utm_source=linkedin&utm_medium=social&utm_campaign=<slug>" with the real discipline folder and slug), then a "Tracked links" list with the same URL for each platform, changing only utm_source: linkedin, facebook, instagram (for stories), youtube. All UTM values lowercase, and 5 hashtags ending with #ZentaEngineering. No emojis, no dashes, facts only from the article. Then make the owner's daily social videos (never commit them): `python3 scripts/video/make.py social <slugs>`, `python3 scripts/video/cover.py <slugs>`, `python3 scripts/video/prepend_cover.py <slugs>`, and send only the `/tmp/social/<slug>-1080x1350.mp4` files with SendUserFile, together with the content of `social-posts/<date>.md` in the final report. Do not re-check stills for this; they were checked above.
6. (Weekend backlog runs only, when the owner asks) delete the finished backlog lines from `video-backlog.txt`.
If a video cannot be made right, skip it (leave the backlog line, and publish the new article without the video) rather than publish a wrong one. Mention it in the report.

## 3. Check and fix
```
python3 scripts/check-article.py <files>   (new and upgraded files; words 1000 to 1300, dashes=0, missing=[] for each)
python3 scripts/seo-check.py <files>
python3 scripts/render-svgs.py <files>
```
Open each `/tmp/svgcheck/<slug>-0.png` with the Read tool and fix any overlap, clipping or wrong geometry. Repeat until all three checks are clean.

## 4. Publish
```
scripts/deploy.sh "Add <N> articles: <slugs>"
python3 scripts/queue.py done <slug1> <slug2> ...
git add content-queue.txt && git commit -qm "Queue: mark published" && git push -q
gh run list -L1
```
deploy.sh builds featured images, runs the build and the internal link checker, commits and pushes. Pushing to main deploys to Hostinger via GitHub Actions. Wait for the gh run to show success; if it fails, read `gh run view --log-failed`, fix, and push again.

If an article cannot be made to pass all checks, leave it out of the push, keep its status "todo", and publish the rest. Never push a failing build.

## 5. Report
Finish with a short summary: titles published, videos added (new and backlog, with the number left in `video-backlog.txt`), any skipped, and the gh run result. When `scripts/queue.py stats` shows fewer than 12 todo items, say the queue needs refilling.


## Section item of the day (owner decision, 30 Nov 2026)
Besides the 3 articles, publish 2 items per day, each in a different site section (owner raised this from 1 to 2 on 2 Dec 2026, because these sections get a good response), rotating in this order:
Tutorials and Guides, Interview Questions, Engineering Projects, Resources, Exam Prep, Engineering Data. The next two sections are the two lines after the last one used in `section-rotation.txt` (create it with the first section if missing); append one line per item (section, date, slug) after publishing. If section-rotation.txt already has 2 entries for today, skip; if it has 1, do only the next one.
Quality over count: skip the item rather than publish a thin one. Section pages use the same v2 look as articles automatically (src/layouts/Content.astro); a hand-built page's short answer box uses `<div class="key key-sa"><b class="key-t">`. Same rules as articles (no dashes, humanize-writing, facts only from sources read in this run). Author for every section item (Tutorials and Guides, Interview Questions, Engineering Projects, Resources, Exam Prep, Engineering Data) is Santaji Gadepatil (owner rule, 5 Dec 2026; Resources since 30 Nov 2026). The tutorial, interview and project routes default to him; static Exam Prep and Engineering Data pages set `author: 'santaji-gadepatil'` in their data.
- Tutorials and Guides (`src/content/tutorials/<series>/<lesson>.md`): a step-by-step lesson in a series (for example "PLC basics", "Excel for engineers", "Reading P&IDs"), 1200 to 1800 words, numbered steps, a diagram, a practice task with answer, and links to related articles. Readable lessons (owner rule, 17 Dec 2026, big text blocks are boring): every tutorial lesson shows wiring, rungs or signal chains as an accurate SVG (for PLC lessons, a ladder diagram of the rungs being built); procedures as one-line step cards (`<div class="zsteps">` around the numbered list, blank lines inside), each step a bold lead plus the essentials; the reasons in fold-outs (`<details class="zmore"><summary>Why ...?</summary><div class="zmore-b">` markdown `</div></details>`); a compact table wherever several items share the same attributes (instances, I/O, types); commissioning checks as a short "Before you run it" checklist (`- [ ]`); practice answers in a "Show the answers" fold-out. Lessons are plain .md, so no Astro components. Model: plc-programming/plc-counters-ctu-ctd-ctud.md. Run `python3 scripts/make-featured.py <lesson.md>` (or deploy.sh) so the lesson has its featured image, and check it on the built page.
- Interview Questions (`src/content/interview/`): one set per subject, 25 to 30 questions mixing descriptive, MCQ (with explanation) and scenario types, answers 40 to 80 words each linking to the matching article. Follow the project plan in claude/interview-questions-plan.md. Start with thermodynamics, transformers, strength of materials, pumps, induction motors.
- Engineering Projects (`src/content/projects/`): a buildable student project with aim, block diagram (SVG), components list with specs and quantities, working principle, step-by-step build, testing and results, safety notes, viva questions. Diploma or undergraduate level.
- Resources = Free Engineering Tools (owner decision, 30 Nov 2026) (`src/content/resources/<slug>.md`, `type: free-tools`, file in `public/downloads/<slug>.xlsx`): one free downloadable Excel engineering calculator per slot, no email needed. First ones in order: pump sizing and NPSH, cable sizing and voltage drop, solar PV system sizing, heat exchanger LMTD, orifice flow, transformer sizing, beam bending, motor current and starter selection. Build the workbook with openpyxl (load the xlsx skill): Start Here sheet, inputs in blue cells with units and data validation, formulas visible (no macros), results with pass or fail checks, a worked example identical to the page, a references sheet, print setup, and Zenta branding. Recalculate it with LibreOffice and assert the worked example results in Python before publishing (zero formula errors). The page has: what it does, who it is for, a screenshot of the main sheet, the worked example, how to use it step by step, the formulas used, limitations, FAQ, the download button (file, format, size) and links to the related articles (add a link back from those articles too). Phase 2 later: toolkits and ebooks.

- Exam Prep (`src/pages/exam-prep/`, owner decision 30 Nov 2026): one page per topic set, for example "GATE ME 2025 thermodynamics solutions", with every solution fully worked step by step, the shortcut, common traps and a link to the theory article. Link to the official paper PDF from the publisher; never reprint the paper. No question-plus-answer-letter pages. Mock tests are one interactive tool, not many thin pages.
- Engineering Data (`src/pages/engineering-data/`): one rich page per table family (for example "Copper cable current ratings"), with search, filters, unit switching, how-to-use notes, a worked example and the source of every value. Never one auto-generated page per item.

## Scaled content guardrails (owner decision, 30 Nov 2026)
- Never more than 3 articles plus 2 section items per day. Exam Prep and Engineering Data at most 2 to 3 pages a week each (during the fill phase up to 3 a day per hub and 5 a day in total, because no queue articles are published then).
- Every page needs at least one thing no other page has (original diagram, worked example, tool, data table or field note). No shared template paragraphs between pages.
- Hub pages stay noindex until they hold about 5 good pages (Exam Prep and Engineering Data do this automatically). Never show "coming soon" anywhere (owner decision 7 Dec 2026, AdSense): a menu entry with `soon: true` is hidden, and an entry comes back only when it has a real page.
- Monthly: pages with 0 impressions after 60 days are improved, merged or noindexed.
