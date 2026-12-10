"""Shared helpers for Facebook and Instagram posting of Zenta Engineering articles.

Reads an article .mdx (front matter), its explainer video spec (scripts/video/specs/<slug>.js)
for 3 key points and hashtags, and builds the captions.
"""
import datetime, html, json, os, re, time, urllib.error, urllib.parse, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SITE = 'https://zentaengineering.com'
G = 'https://graph.facebook.com/v27.0/'
MAX_POSTS = 5
UA = {'User-Agent': 'Mozilla/5.0 (compatible; ZentaBot/1.0)'}

DISC_TAGS = {
    'mechanical-engineering': '#MechanicalEngineering', 'electrical-engineering': '#ElectricalEngineering',
    'electronics-engineering': '#Electronics', 'civil-engineering': '#CivilEngineering',
    'chemical-engineering': '#ChemicalEngineering', 'instrumentation-control': '#Instrumentation',
    'computer-science': '#ComputerScience', 'ai-data-engineering': '#DataEngineering',
    'automation-robotics': '#Automation', 'renewable-energy': '#RenewableEnergy',
    'environmental-engineering': '#EnvironmentalEngineering', 'manufacturing-engineering': '#Manufacturing',
    'aerospace-engineering': '#AerospaceEngineering', 'marine-engineering': '#MarineEngineering',
    'materials-engineering': '#MaterialsScience', 'mining-engineering': '#MiningEngineering',
    'petroleum-engineering': '#PetroleumEngineering', 'safety-engineering': '#SafetyEngineering',
    'telecommunication-engineering': '#Telecom', 'biomedical-engineering': '#BiomedicalEngineering',
    'agricultural-engineering': '#AgriculturalEngineering',
}


def clean(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    s = html.unescape(s).replace('\u2014', ', ').replace('\u2013', ' to ').replace('**', '')
    return re.sub(r'\s+', ' ', s).strip()


def article_path(slug):
    for d in sorted(os.listdir(os.path.join(ROOT, 'src/content/articles'))):
        for ext in ('.mdx', '.md'):
            p = os.path.join(ROOT, 'src/content/articles', d, slug + ext)
            if os.path.exists(p):
                return p
    return None


def _fm(raw, k):
    m = re.search(r'^%s:\s*(.*)$' % k, raw, re.M)
    if not m:
        return ''
    v = m.group(1).strip()
    if v.startswith('"'):
        try:
            return json.loads(v)
        except Exception:
            return v.strip('"')
    return v.strip("'")


def _spec(slug):
    p = os.path.join(ROOT, 'scripts/video/specs', slug + '.js')
    if not os.path.exists(p):
        return [], []
    s = open(p, encoding='utf-8').read()
    steps = []
    m = re.search(r'steps\s*:\s*\[(.*?)\]\s*\]\s*,\s*\n?\s*fact', s, re.S)
    if m:
        steps = [clean(x.replace("\\'", "'")) for x in re.findall(r"\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*\[", m.group(1))]
    t = re.search(r'tags\s*:\s*\[(.*?)\]', s, re.S)
    tags = re.findall(r"'(#\w+)'", t.group(1)) if t else []
    return steps[:3], tags


def _sentences(txt):
    txt = clean(re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', txt))
    return [x.strip() for x in re.split(r'(?<=[.!?])\s+', txt) if 20 < len(x.strip()) <= 150]


def _points_from_body(body, fm=''):
    key = re.search(r'<Key[^>]*>(.*?)</Key>', body, re.S)
    pts = _sentences(key.group(1)) if key else []
    for ans in re.findall(r'^\s+a:\s*"(.*)"\s*$', fm, re.M):
        if len(pts) >= 3:
            break
        s = _sentences(ans)
        if s:
            pts.append(s[0])
    if len(pts) < 3:
        pts += [clean(h) for h in re.findall(r'^## (.+)$', body, re.M) if 'interview' not in h.lower() and 'faq' not in h.lower()]
    return pts[:3]


def article(path):
    raw = open(path, encoding='utf-8').read()
    m = re.match(r'^---\r?\n(.*?)\r?\n---\r?\n(.*)$', raw, re.S)
    fm, body = (m.group(1), m.group(2)) if m else ('', raw)
    slug = os.path.basename(path).rsplit('.', 1)[0]
    disc = _fm(fm, 'discipline') or os.path.basename(os.path.dirname(path))
    steps, tags = _spec(slug)
    pub = _fm(fm, 'pubDate')[:10]
    return {
        'slug': slug, 'discipline': disc, 'title': clean(_fm(fm, 'title')), 'description': clean(_fm(fm, 'description')),
        'pubDate': pub, 'draft': _fm(fm, 'draft').lower() == 'true', 'reviewed': bool(_fm(fm, 'reviewedDate')),
        'url': '%s/%s/%s/' % (SITE, disc, slug), 'points': steps if len(steps) == 3 else _points_from_body(body, fm),
        'tags': tags,
    }


def is_live(a):
    """Same rule as src/lib/content.ts: not draft, reviewed, pubDate (00:00 UTC) not in the future."""
    if a['draft'] or not a['reviewed'] or not a['pubDate']:
        return False
    return datetime.date.fromisoformat(a['pubDate']) <= datetime.datetime.now(datetime.timezone.utc).date()


def hashtags(a):
    tags = [t for t in a['tags'] if t.lower() != '#zentaengineering']
    if len(tags) < 4:
        tags += [DISC_TAGS.get(a['discipline'], '#Engineering'), '#Engineering', '#EngineeringStudents', '#STEM', '#LearnEngineering']
    tags = list(dict.fromkeys(tags))[:6]
    return ' '.join(tags + ['#ZentaEngineering'])


def caption(a, platform):
    lines = [a['title'], '', a['description']]
    if a['points']:
        lines += [''] + ['\u2705 ' + p for p in a['points'][:3]]
    lines += ['', ('Read the full article: ' + a['url'] + '?utm_source=facebook&utm_medium=social&utm_campaign=' + a['url'].rstrip('/').rsplit('/',1)[-1]) if platform == 'facebook' else 'Full article: link in bio', '', hashtags(a)]
    return clean_dashes('\n'.join(lines))[:2200]


def clean_dashes(s):
    return s.replace('\u2014', ', ').replace('\u2013', ' to ')


def media_url(slug):
    """Public URL of the social video, or None if it is not live."""
    for ext in ('mp4',):
        local = os.path.join(ROOT, 'public/social', '%s.%s' % (slug, ext))
        if not os.path.exists(local):
            continue
        url = '%s/social/%s.%s' % (SITE, slug, ext)
        for _ in range(6):
            try:
                urllib.request.urlopen(urllib.request.Request(url, method='HEAD', headers=UA), timeout=30)
                return url, ext
            except Exception:
                time.sleep(10)
        print('Not live yet:', url)
    return None, None


def api(path, params, post=False):
    data = urllib.parse.urlencode(params).encode()
    url = G + path if post else G + path + '?' + data.decode()
    req = urllib.request.Request(url, data=data if post else None)
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read())


def api_multipart(path, fields, files):
    """POST multipart/form-data (fields: dict, files: {name: local path})."""
    import uuid
    b = uuid.uuid4().hex
    body = b''
    for k, v in fields.items():
        body += ('--%s\r\nContent-Disposition: form-data; name="%s"\r\n\r\n%s\r\n' % (b, k, v)).encode()
    for k, fp in files.items():
        body += ('--%s\r\nContent-Disposition: form-data; name="%s"; filename="%s"\r\nContent-Type: image/jpeg\r\n\r\n'
                 % (b, k, os.path.basename(fp))).encode() + open(fp, 'rb').read() + b'\r\n'
    body += ('--%s--\r\n' % b).encode()
    req = urllib.request.Request(G + path, data=body, headers={'Content-Type': 'multipart/form-data; boundary=' + b})
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read())


def cover_path(slug):
    p = os.path.join(ROOT, 'public/social', slug + '-cover.jpg')
    return p if os.path.exists(p) else None


def err(e):
    """Graph API error text without any token."""
    try:
        return json.loads(e.read().decode()).get('error', {}).get('message', '')[:300]
    except Exception:
        return str(e)[:300]


def files_from_args(args):
    out = []
    for x in args:
        if x.startswith('--'):
            continue
        p = x if os.path.exists(x) else article_path(x)
        if p:
            out.append(p)
        else:
            print('No article found for', x)
    return out
