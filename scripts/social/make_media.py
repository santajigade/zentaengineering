#!/usr/bin/env python3
"""Make the social file for each article into public/social/ (so it is live after the deploy).

  python3 scripts/social/make_media.py <slug or .mdx path> [...]

Video (preferred): public/videos/<slug>-9x16.mp4 upscaled to public/social/<slug>.mp4,
  1080x1920, H.264 + AAC (silent track added if none), max 90 s. The vertical video already
  shows the title and zentaengineering.com. If only the 16x9 video exists, it is centred on a
  1080x1920 navy card with the title above and zentaengineering.com below.
Fallback (no explainer video): a 12 s 1080x1920 video of a card with the title and 3 key points,
  so every post is a video.
Needs ffmpeg and Pillow.
"""
import json, os, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import ROOT, article, files_from_args  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

OUT = os.path.join(ROOT, 'public/social')
FONTS = os.path.join(ROOT, 'scripts/fonts')
MARK = os.path.join(ROOT, 'design/logo/final/png/zenta-engineering-mark-white-512.png')
NAVY, NAVY2, YELLOW, TEAL, WHITE, SOFT = (11, 37, 69), (19, 49, 92), (245, 184, 0), (19, 168, 158), (255, 255, 255), (159, 217, 212)


def font(w, s):
    return ImageFont.truetype(os.path.join(FONTS, 'OpenSans-%s.ttf' % w), s)


def wrap(d, text, f, maxw):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    return lines + ([cur] if cur else [])


def fit(d, text, maxw, sizes, w, maxlines):
    for s in sizes:
        f = font(w, s)
        ls = wrap(d, text, f, maxw)
        if len(ls) <= maxlines:
            return f, ls, s
    return f, ls[:maxlines], s


def grid(img, step=60):
    d = ImageDraw.Draw(img)
    for x in range(0, img.width, step):
        d.line([(x, 0), (x, img.height)], fill=NAVY2, width=1)
    for y in range(0, img.height, step):
        d.line([(0, y), (img.width, y)], fill=NAVY2, width=1)


def brand(img, d, x, y, size=64):
    if os.path.exists(MARK):
        m = Image.open(MARK).convert('RGBA').resize((size, size))
        img.paste(m, (x, y), m)
    f = font(800, int(size * 0.55))
    d.text((x + size + 18, y + size / 2), 'Zenta Engineering', font=f, fill=WHITE, anchor='lm')


def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type:format=duration', '-of', 'json', path],
                       capture_output=True, text=True, check=True)
    j = json.loads(r.stdout)
    return float(j['format']['duration']), any(s['codec_type'] == 'audio' for s in j['streams'])


def video(a, src, vertical):
    out = os.path.join(OUT, a['slug'] + '.mp4')
    dur, has_audio = probe(src)
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-i', src]
    if vertical:
        vf = '[0:v]scale=1080:1920:flags=lanczos,fps=30,format=yuv420p[v]'
    else:
        bg = '/tmp/social_bg_%s.png' % a['slug']
        img = Image.new('RGB', (1080, 1920), NAVY)
        grid(img)
        d = ImageDraw.Draw(img)
        brand(img, d, 70, 150)
        f, ls, s = fit(d, a['title'], 940, [72, 64, 56, 50], 800, 4)
        y = 290
        for ln in ls:
            d.text((70, y), ln, font=f, fill=WHITE)
            y += int(s * 1.22)
        d.text((540, 1600), 'zentaengineering.com', font=font(600, 44), fill=SOFT, anchor='mm')
        d.text((540, 1680), 'Full article: link in bio', font=font(600, 36), fill=YELLOW, anchor='mm')
        img.save(bg)
        cmd += ['-loop', '1', '-i', bg]
        vf = '[0:v]scale=1080:-2:flags=lanczos[s];[1:v][s]overlay=0:(H-h)/2:shortest=1,fps=30,format=yuv420p[v]'
    if not has_audio:
        cmd += ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo']
    aidx = (1 if vertical else 2) if not has_audio else 0
    cmd += ['-filter_complex', vf, '-map', '[v]', '-map', '%d:a' % aidx, '-t', str(min(dur, 89.5)),
            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-profile:v', 'high', '-r', '30', '-g', '60',
            '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', out]
    subprocess.run(cmd, check=True)
    return out


def image(a):
    W, H = 1080, 1350
    img = Image.new('RGB', (W, H), NAVY)
    grid(img)
    d = ImageDraw.Draw(img)
    brand(img, d, 70, 70)
    d.rounded_rectangle([70, 180, 70 + d.textlength(a['discipline'].replace('-', ' ').upper(), font=font(600, 28)) + 48, 232],
                        radius=26, outline=YELLOW, width=3)
    d.text((94, 206), a['discipline'].replace('-', ' ').upper(), font=font(600, 28), fill=YELLOW, anchor='lm')
    f, ls, s = fit(d, a['title'], 940, [70, 62, 56, 50], 800, 3)
    y = 270
    for ln in ls:
        d.text((70, y), ln, font=f, fill=WHITE)
        y += int(s * 1.2)
    d.rectangle([70, y + 24, 190, y + 30], fill=YELLOW)
    y += 70
    pts = a['points'][:3]
    room = (1170 - y - 30 * len(pts)) // max(len(pts), 1)
    for i, p in enumerate(pts):
        for sp in (36, 33, 30, 28, 26, 24):
            fp = font(600, sp)
            lp = wrap(d, p, fp, 760)
            if len(lp) * sp * 1.3 + 40 <= room:
                break
        hgt = min(max(int(len(lp) * sp * 1.3) + 56, 110), room)
        d.rounded_rectangle([70, y, 1010, y + hgt], radius=22, fill=NAVY2, outline=(40, 80, 130), width=2)
        d.ellipse([100, y + hgt / 2 - 34, 168, y + hgt / 2 + 34], fill=TEAL)
        d.text((134, y + hgt / 2), str(i + 1), font=font(800, 36), fill=WHITE, anchor='mm')
        ty = y + hgt / 2 - len(lp) * sp * 1.3 / 2
        for ln in lp:
            d.text((200, ty), ln, font=fp, fill=WHITE)
            ty += sp * 1.3
        y += hgt + 30
    d.text((70, 1270), 'zentaengineering.com', font=font(800, 38), fill=SOFT, anchor='lm')
    d.text((1010, 1270), 'Full article: link in bio', font=font(600, 32), fill=YELLOW, anchor='rm')
    # Always post a video: put the 1080x1350 card on a 1080x1920 grid and make a 12 s clip
    # with a slow zoom and a silent audio track.
    full = Image.new('RGB', (1080, 1920), NAVY)
    grid(full)
    full.paste(img, (0, 285))
    png = '/tmp/social_card_%s.png' % a['slug']
    full.save(png)
    cover(a, full)
    out = os.path.join(OUT, a['slug'] + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-framerate', '30', '-i', png,
                    '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '12',
                    '-vf', "scale=2160:3840,zoompan=z='min(1+0.0008*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=360:s=1080x1920:fps=30,format=yuv420p",
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-profile:v', 'high', '-g', '60',
                    '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', out], check=True)
    return out


def cover(a, card=None):
    """public/social/<slug>-cover.jpg, 1080x1920: the vertical poster (title and full drawing)."""
    out = os.path.join(OUT, a['slug'] + '-cover.jpg')
    poster = os.path.join(ROOT, 'public/videos', a['slug'] + '-9x16-poster.webp')
    if card is not None:
        img = card
    elif os.path.exists(poster):
        img = Image.open(poster).convert('RGB').resize((1080, 1920), Image.LANCZOS)
    else:
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-sseof', '-1', '-i', os.path.join(OUT, a['slug'] + '.mp4'),
                        '-frames:v', '1', out], check=True)
        return out
    img.save(out, quality=90)
    return out


def make(path):
    a = article(path)
    os.makedirs(OUT, exist_ok=True)
    v9 = os.path.join(ROOT, 'public/videos', a['slug'] + '-9x16.mp4')
    v16 = os.path.join(ROOT, 'public/videos', a['slug'] + '-16x9.mp4')
    try:
        if os.path.exists(v9) or os.path.exists(v16):
            out = video(a, v9, True) if os.path.exists(v9) else video(a, v16, False)
            cover(a)
            return out
    except Exception as e:
        print('Video failed for', a['slug'], e, '(using card video)')
    return image(a)


if __name__ == '__main__':
    for p in files_from_args(sys.argv[1:]):
        print('Made', os.path.relpath(make(p), ROOT))
