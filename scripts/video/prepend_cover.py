"""Put the cover image at the start of each social video for 0.4 s.
Usage: python3 scripts/video/prepend_cover.py <slugs>  (after make.py social and cover.py)
Overwrites /tmp/social/<slug>-1080x{1920,1350}.mp4."""
import subprocess, sys, os
D = '/tmp/social'
for s in sys.argv[1:]:
    for h in (1920, 1350):
        v, c = f'{D}/{s}-1080x{h}.mp4', f'{D}/{s}-1080x{h}-cover.jpg'
        if not (os.path.exists(v) and os.path.exists(c)): continue
        out = v + '.tmp.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error',
            '-loop', '1', '-framerate', '30', '-t', '0.4', '-i', c, '-i', v,
            '-filter_complex',
            '[0:v]scale=1080:%d,format=yuv420p,setsar=1[a];[1:v]format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1:a=0[v];[1:a]adelay=400:all=1[au]' % h,
            '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast',
            '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
        os.replace(out, v)
        print('ok', v)
