#!/usr/bin/env python3
"""Add contextual internal links across the whole articles collection, automatically.

Complements add-links.py (which hand-curates electrical/electronics + InstrumentationBlog.in
links). This script links zentaengineering.com articles to each other only, using each
article's own `focusKeyword` frontmatter field as its link phrase, so no outside judgement
call is needed about what a given article is "about".

Rules (same safety machinery as add-links.py, reused on purpose):
  - A target article can only be linked from an article in the SAME discipline, and a
    same-subcategory target is preferred over a same-discipline one. No cross-discipline
    guessing: those links are more likely to be loosely related than genuinely useful.
  - Only live targets: draft != true and pubDate <= today.
  - A phrase is only linked where it appears in plain prose (prose_mask/protected below),
    never in frontmatter, headings, code, math, JSX, tables or an existing link.
  - A target URL already present anywhere in the file is skipped (idempotent re-runs).
  - Per article, the total of pre-existing internal (root-relative) links in the body plus
    links newly added here is capped at 3, matching the audit's "2-3 in-body contextual
    links beyond Related Reading" recommendation.
  - focusKeyword values under 4 characters are skipped (too generic to match safely).

Run: python3 scripts/auto-internal-links.py           (writes changes, prints a report)
     python3 scripts/auto-internal-links.py --dry-run  (reports only, no writes)
"""
import re, sys, datetime, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'src/content/articles'
TODAY = datetime.date.today().isoformat()
CAP = 3
DRY = '--dry-run' in sys.argv


def read_frontmatter(text):
    """Minimal flat YAML frontmatter reader for the scalar fields we need."""
    lines = text.split('\n')
    if not lines or lines[0].strip() != '---':
        return {}
    fm = {}
    for ln in lines[1:]:
        if ln.strip() == '---':
            break
        m = re.match(r'^(\w+):\s*(.*)$', ln)
        if not m:
            continue
        key, val = m.group(1), m.group(2).strip()
        if val.startswith('"') and val.endswith('"') and len(val) >= 2:
            val = val[1:-1]
        elif val.startswith("'") and val.endswith("'") and len(val) >= 2:
            val = val[1:-1]
        fm[key] = val
    return fm


def load_articles():
    arts = []
    for f in sorted(ROOT.glob('*/*.mdx')) + sorted(ROOT.glob('*/*.md')):
        text = f.read_text()
        fm = read_frontmatter(text)
        discipline = fm.get('discipline')
        focus = fm.get('focusKeyword', '')
        if not discipline or not focus:
            continue
        draft = fm.get('draft', 'false').lower() == 'true'
        pub = fm.get('pubDate', '9999-99-99')
        slug = f.stem
        arts.append({
            'path': f,
            'url': f'/{discipline}/{slug}/',
            'discipline': discipline,
            'subcategory': fm.get('subcategory', ''),
            'focus': focus,
            'draft': draft,
            'pub': pub,
            'live': not draft and pub <= TODAY,
        })
    return arts


def prose_mask(lines):
    ok, fm, block = [], 0, None
    for ln in lines:
        s = ln.strip()
        if s == '---' and fm < 2:
            fm += 1; ok.append(False); continue
        if fm < 2:
            ok.append(False); continue
        if block:
            ok.append(False)
            if block in s: block = None
            continue
        if s.startswith('$$'):
            ok.append(False)
            if not (len(s) > 2 and s.endswith('$$') and s != '$$'): block = '$$'
            continue
        if s.startswith('<svg'):
            ok.append(False)
            if '</svg>' not in s: block = '</svg>'
            continue
        if s.startswith('```'):
            ok.append(False); block = '```'; continue
        if not s or s.startswith(('#', '|', '<', 'import ', '{', '!')):
            ok.append(False); continue
        ok.append(True)
    return ok


def protected(line):
    spans = []
    for pat in [r'\[[^\]]*\]\([^)]*\)', r'`[^`]*`', r'\$[^$]+\$', r'<[^>]+>', r'https?://\S+']:
        spans += [m.span() for m in re.finditer(pat, line)]
    return spans


def try_link(lines, mask, phrase, url):
    flags = 0 if phrase.isupper() or len(phrase) <= 3 else re.I
    rx = re.compile(r'(?<![\w/-])' + re.escape(phrase) + r'(?:s|es)?(?![\w-])', flags)
    for i, ln in enumerate(lines):
        if not mask[i] or ('](' in ln and ln.count('](') >= 2):
            continue
        spans = protected(ln)
        for m in rx.finditer(ln):
            a, b = m.span()
            if any(x <= a < y or x < b <= y for x, y in spans):
                continue
            lines[i] = ln[:a] + f'[{ln[a:b]}]({url})' + ln[b:]
            return ln[a:b]
    return None


def main():
    arts = load_articles()
    live = [a for a in arts if a['live']]
    report, totals = [], {'added': 0, 'files': 0}

    for host in arts:
        if host['draft']:
            continue
        text = host['path'].read_text()
        existing_internal = len(re.findall(r'\]\(/[a-z0-9-]+/[a-z0-9-]+/\)', text))
        remaining = CAP - existing_internal
        if remaining <= 0:
            continue

        candidates = [
            t for t in live
            if t['path'] != host['path']
            and t['discipline'] == host['discipline']
            and len(t['focus']) >= 4
            and f"]({t['url']})" not in text
        ]
        if not candidates:
            continue
        candidates.sort(key=lambda t: (t['subcategory'] != host['subcategory'], -len(t['focus'])))

        lines = text.split('\n')
        added = []
        for t in candidates:
            if remaining <= 0:
                break
            mask = prose_mask(lines)
            got = try_link(lines, mask, t['focus'], t['url'])
            if got:
                added.append(f"\"{got}\" -> {t['url']}")
                remaining -= 1

        if added:
            totals['added'] += len(added)
            totals['files'] += 1
            report.append(f"{host['url']}: " + '; '.join(added))
            if not DRY:
                host['path'].write_text('\n'.join(lines))

    print('\n'.join(report) if report else 'No links added.')
    print(f"\n{totals['files']} articles updated, {totals['added']} links added."
          + (' (dry run, nothing written)' if DRY else ''))


if __name__ == '__main__':
    main()
