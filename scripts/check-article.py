# Usage: python3 scripts/check-article.py <file.mdx>... : word count (body text, no FAQ), dashes, calculator paths
# --recent N: print the H2 headings of the last N published articles (content quality rule 1, 9 Dec 2026)
import re, sys, glob
if len(sys.argv) > 1 and sys.argv[1] == '--recent':
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 6
    arts = []
    for f in glob.glob('src/content/articles/*/*.mdx'):
        t = open(f).read(); d = re.search(r'^pubDate:\s*(\S+)', t, re.M)
        if d and not re.search(r'^draft:\s*true', t, re.M): arts.append((d.group(1), f, t))
    for d, f, t in sorted(arts, reverse=True)[:n]:
        h2 = re.findall(r'^## +(.+)$', t.split('---', 2)[2], re.M)
        print(f"{d} {f.split('/')[-1]} ({len(h2)} H2, faq={'yes' if re.search(r'^faq:', t, re.M) else 'no'}): " + ' | '.join(h2))
    sys.exit()
cal = open('scripts/zentacalculator-list.txt').read()
calc = {f"{l.split(':')[0]}/{s}" for l in cal.splitlines() for s in l.split(':')[1].split()}
for f in sys.argv[1:]:
    s = open(f).read(); fm, body = s.split('---', 2)[1:]
    body = re.sub(r'<QA items=\{\[(.*?)\]\} />', lambda m: '\n'.join('- ' + q + ' ' + a for q, a in re.findall(r'"q": "(.*?)", "a": "(.*?)"', m.group(1))), body, flags=re.S)  # count QA text
    b = re.sub(r'<svg.*?</svg>', '', body, flags=re.S); b = re.sub(r'\$\$.*?\$\$', '', b, flags=re.S)
    b = re.sub(r'^import .*$', '', b, flags=re.M)
    b = re.sub(r'<(Cards|Stats|LayerStack)\b(.*?)/>', lambda m: '\n'.join('- ' + x for x in re.findall(r"'([^']{12,})'|\"([^\"]{12,})\"", m.group(2)) and [a or c for a, c in re.findall(r"'([^']{12,})'|\"([^\"]{12,})\"", m.group(2))]), b, flags=re.S)  # count text inside v2 block props
    b = re.sub(r'</?d[dt]>|<br\s*/?>', '\n\n', b)  # each worked example row and line is its own paragraph
    b = re.sub(r'<[^>]+>', ' ', b)
    words = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'.,/%]*", b))
    dashes = len(re.findall('[–—]', s))
    bad = [p for p in re.findall(r'<Calculator path="([^"]+)"', body) if p not in calc]
    sa = re.search(r'<Key title="Short answer"[^>]*>(.*?)</Key>', body, re.S)
    sa_words = len(sa.group(1).split()) if sa else 0
    math = re.search(r'^math:\s*true', fm, re.M)
    paras = [x for x in re.split(r'\n\s*\n', b) if x.strip() and not re.match(r'\s*([-*|#>]|\d+\.)', x)]
    longp = sum(1 for x in paras if len(x.split()) > 70)
    blocks = len(re.findall(r'<(Tabs|Steps|More|LayerStack|Cards|Stats|WorkedExample|QA|FormulaCard)\b', body))
    # owner rule 7 Dec 2026: no repeated template section headings between the video and the FAQ
    tmpl = re.findall(r'^## *((?:Key formulas for|Common mistakes with|Worked example:|Related reading|Applications of|Advantages and (?:disadvantages|limitations) of).*|.*\binterview and viva questions\b.*)$', body, re.M | re.I)
    h2n = len(re.findall(r'^## ', body, re.M))
    missing = [n for n, ok in [
        (f'{words} words, need 1000 to 1300', 1000 <= words <= 1300),
        (f'{h2n} H2 sections, need 2 to 6', 2 <= h2n <= 6),
        (f'{longp} paragraph(s) over 70 words', longp == 0),
        ('2 interactive blocks (Tabs/Steps/More or v2 blocks)', blocks >= 2),
        ('Short answer 40-60 words', 40 <= sa_words <= 60),
        *[(f'template heading "{h.strip()}" (write a heading for this topic)', False) for h in tmpl],
        ('v2 format (design: v2, <Featured>)', bool(re.search(r'^design:\s*v2', fm, re.M)) and '<Featured' in body),
    ] if not ok]
    print(f"{f.split('/')[-1]}: {words} words, dashes={dashes}, bad calculators={bad}, missing={missing}")
