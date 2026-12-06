"""Social cover JPGs: /tmp/social/<slug>-1080x1920-cover.jpg and -1080x1350-cover.jpg.

Owner rule, 6 Dec 2026: the cover shows the real content (title, drawing with labels and
step 1 card), not an "Explained in 22 seconds" card.
"""
import asyncio, sys
from playwright.async_api import async_playwright
import os
H=os.path.dirname(os.path.abspath(__file__))
os.makedirs('/tmp/social',exist_ok=True)
slugs=sys.argv[1:]
CHROME=next((p for p in ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'] if os.path.exists(p)),None)
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':CHROME} if CHROME else {}))
        for s in slugs:
            for h in (1920,1350):
                pg=await b.new_page(viewport={'width':1080,'height':h})
                await pg.goto(f'file://{H}/blue.html?v={s}'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(500); await pg.evaluate('fitTitle()')
                await pg.evaluate('seek(3.6)')  # step 1 card fully in, all parts and labels built
                await pg.screenshot(path=f'/tmp/social/{s}-1080x{h}-cover.jpg',type='jpeg',quality=92)
                await pg.close()
        await b.close()
asyncio.run(m())
