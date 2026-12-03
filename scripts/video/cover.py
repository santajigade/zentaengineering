import asyncio, sys
from playwright.async_api import async_playwright
import os
H=os.path.dirname(os.path.abspath(__file__))
os.makedirs('/tmp/social',exist_ok=True)
slugs=sys.argv[1:]
CARD="""<div id="cv" style="position:absolute;left:60px;right:60px;top:TOPpx;display:flex;align-items:center;gap:34px;background:rgba(6,22,48,.95);border:5px solid #F5B800;border-radius:28px;padding:30px 40px">
<div style="flex:none;width:SZpx;height:SZpx;border-radius:50%;background:#F5B800;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 10 10" width="45%" height="45%"><path d="M3 2L8.5 5L3 8Z" fill="#0b2545"/></svg></div>
<div><div style="font-size:FSpx;font-weight:800;line-height:1.15">Explained in <span style="color:#F5B800;white-space:nowrap">22 seconds</span></div><div style="font-size:SSpx;font-weight:500;color:#cfe6f5;margin-top:10px">Watch how it works, step by step</div></div></div>"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for s in slugs:
            for h,top,sz,fs,ss in [(1920,1360,130,62,38),(1350,975,96,48,30)]:
                pg=await b.new_page(viewport={'width':1080,'height':h})
                await pg.goto(f'file://{H}/blue.html?v={s}'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(500); await pg.evaluate('fitTitle()')
                await pg.evaluate('seek(2.95)')
                card=CARD.replace('TOP',str(top)).replace('SZ',str(sz)).replace('FS',str(fs)).replace('SS',str(ss))
                await pg.evaluate("h=>document.body.insertAdjacentHTML('beforeend',h)",card)
                await pg.screenshot(path=f'/tmp/social/{s}-1080x{h}-cover.jpg',type='jpeg',quality=92)
                await pg.close()
        await b.close()
asyncio.run(m())
