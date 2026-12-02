#!/usr/bin/env python3
"""Print the article files to post after a deploy (max 5), live ones only.

  python3 scripts/social/new_articles.py <git range or ""> <github event name>

push: articles added in the git range. schedule: also articles whose pubDate is today
(scheduled articles that went live with this build). post.py skips any already posted.
"""
import datetime, glob, os, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import MAX_POSTS, ROOT, article, is_live  # noqa: E402

rng, event = (sys.argv[1:] + ['', ''])[:2]
files = []
if rng:
    r = subprocess.run(['git', 'diff', '--name-only', '--diff-filter=A', rng, '--', 'src/content/articles'],
                       cwd=ROOT, capture_output=True, text=True)
    files = [os.path.join(ROOT, f) for f in r.stdout.split() if f.endswith(('.md', '.mdx'))]
if event == 'schedule':
    today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    for f in glob.glob(os.path.join(ROOT, 'src/content/articles/*/*.md*')):
        if f not in files and article(f)['pubDate'] == today:
            files.append(f)
out = [f for f in files if os.path.exists(f) and is_live(article(f))][:MAX_POSTS]
print(' '.join(os.path.relpath(f, ROOT) for f in out))
