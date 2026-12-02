#!/usr/bin/env python3
"""Post articles to the Zenta Engineering Facebook Page and its linked Instagram account.

  python3 scripts/social/post.py [--where both|facebook|instagram] [--force] [--dry-run] <slug or .mdx> [...]

Needs public/social/<slug>.mp4 already live on zentaengineering.com (make_media.py
runs before the build). Secrets in env: ZE_FB_PAGE_ID, ZE_FB_PAGE_TOKEN (Page token with
pages_manage_posts, instagram_basic, instagram_content_publish). Skips quietly if missing.
Every post is a video: Facebook Page video + Instagram Reel (share_to_feed), with the cover
public/social/<slug>-cover.jpg (the vertical poster) as thumbnail.
Without --force, an article already posted (URL or title found in the last 50 posts) is skipped.
At most 5 articles per run, 20 seconds apart. Tokens are never printed.
"""
import os, sys, time, urllib.error

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import MAX_POSTS, SITE, api, api_multipart, article, cover_path, caption, err, files_from_args, is_live, media_url  # noqa: E402


def recent_fb(page, token):
    d = api(page + '/posts', {'fields': 'message', 'limit': 50, 'access_token': token})
    return ' '.join(p.get('message', '') for p in d.get('data', []))


def recent_ig(ig, token):
    d = api(ig + '/media', {'fields': 'caption', 'limit': 50, 'access_token': token})
    return [p.get('caption', '').split('\n', 1)[0].strip() for p in d.get('data', [])]


def post_fb(page, token, a, url, kind):
    msg = caption(a, 'facebook')
    fields = {'file_url': url, 'description': msg, 'title': a['title'], 'access_token': token}
    cov = cover_path(a['slug'])
    vid = (api_multipart(page + '/videos', fields, {'thumb': cov}) if cov else api(page + '/videos', fields, post=True))['id']
    link = None
    for _ in range(6):
        try:
            link = api(vid, {'fields': 'permalink_url', 'access_token': token}).get('permalink_url')
            if link:
                break
        except urllib.error.HTTPError:
            pass
        time.sleep(5)
    link = ('https://www.facebook.com' + link) if link and link.startswith('/') else (link or 'https://www.facebook.com/' + vid)
    print('Facebook posted:', a['slug'], link)


def post_ig(ig, token, a, url, kind):
    p = {'caption': caption(a, 'instagram'), 'access_token': token,
         'media_type': 'REELS', 'video_url': url, 'share_to_feed': 'true'}
    if cover_path(a['slug']):
        p['cover_url'] = '%s/social/%s-cover.jpg' % (SITE, a['slug'])
    cid = api(ig + '/media', p, post=True)['id']
    st = None
    for _ in range(60):  # up to 10 minutes for video processing
        st = api(cid, {'fields': 'status_code', 'access_token': token}).get('status_code')
        if st in ('FINISHED', 'ERROR', 'EXPIRED'):
            break
        time.sleep(10)
    if st != 'FINISHED':
        print('Instagram media not ready for', a['slug'], st)
        return
    mid = api(ig + '/media_publish', {'creation_id': cid, 'access_token': token}, post=True)['id']
    link = api(mid, {'fields': 'permalink', 'access_token': token}).get('permalink')
    print('Instagram posted:', a['slug'], link)


def main(argv):
    where = argv[argv.index('--where') + 1] if '--where' in argv else 'both'
    force, dry = '--force' in argv, '--dry-run' in argv
    args = [x for i, x in enumerate(argv) if not (x.startswith('--') or (i and argv[i - 1] == '--where'))]
    arts = [a for a in map(article, files_from_args(args)) if is_live(a) or force or dry][:MAX_POSTS]
    if not arts:
        print('Nothing to post.')
        return
    if dry:
        for a in arts:
            for pl in ('facebook', 'instagram'):
                print('---- %s %s\n%s\n' % (pl, a['slug'], caption(a, pl)))
        return
    page, token = os.environ.get('ZE_FB_PAGE_ID', ''), os.environ.get('ZE_FB_PAGE_TOKEN', '')
    if not (page and token):
        print('Social posting skipped: ZE_FB_PAGE_ID or ZE_FB_PAGE_TOKEN secret not set.')
        return
    do_fb, do_ig = where in ('both', 'facebook'), where in ('both', 'instagram')
    ig = None
    if do_ig:
        try:
            ig = api(page, {'fields': 'instagram_business_account', 'access_token': token}).get('instagram_business_account', {}).get('id')
        except urllib.error.HTTPError as e:
            print('Instagram skipped:', err(e))
        if not ig:
            print('Instagram skipped: no Instagram account linked to the Page (or token lacks instagram_basic).')
            do_ig = False
    seen_fb, seen_ig = '', []
    if not force:
        try:
            seen_fb = recent_fb(page, token) if do_fb else ''
        except urllib.error.HTTPError as e:
            print('Facebook skipped, could not check earlier posts:', err(e))
            do_fb = False
        try:
            seen_ig = recent_ig(ig, token) if do_ig else []
        except urllib.error.HTTPError as e:
            print('Instagram skipped, could not check earlier posts:', err(e))
            do_ig = False
    for i, a in enumerate(arts):
        if i:
            time.sleep(20)
        url, kind = media_url(a['slug'])
        if not url:
            print('Skipped', a['slug'], ': social video not live in /social/')
            continue
        if do_fb:
            if a['url'] in seen_fb:
                print('Facebook: already posted', a['slug'])
            else:
                try:
                    post_fb(page, token, a, url, kind)
                except urllib.error.HTTPError as e:
                    print('Facebook error for', a['slug'], err(e))
        if do_ig:
            if a['title'] in seen_ig:
                print('Instagram: already posted', a['slug'])
            else:
                try:
                    post_ig(ig, token, a, url, kind)
                except urllib.error.HTTPError as e:
                    print('Instagram error for', a['slug'], err(e))


if __name__ == '__main__':
    main(sys.argv[1:])
