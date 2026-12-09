// Video spec for /cable-sizing/. Facts from the article only.
// One line diagram: 415 V supply, breaker In, 80 m cable route, motor load. Current flows supply to load.
// Below: cable cross section (3 cores), grouped cables heating in 35 C ambient, voltage falling along the route.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const xs=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${NV}" stroke="${LB}" stroke-width="4"/>${[-90,30,150].map(a=>{const [x,y]=P(cx,cy,r*0.48,a);return `<circle cx="${x}" cy="${y}" r="${r*0.4}" fill="${TL}" stroke="${LB}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*0.26}" fill="#e08a3c"/>`}).join('')}`;
BLUE['cable-sizing'] = {
 pill:'ELECTRICAL', title:'How <em>Cable Sizing</em> Works',
 svg:`<g class="part" id="supply">${box(30,140,150,150)}${txt(105,205,'415 V',30)}${txt(105,245,'3 phase',26)}</g>
 <g class="part" id="brk">${box(240,165,120,100,TL)}<path d="M268 215L334 200" stroke="#fff" stroke-width="7"/><circle cx="268" cy="215" r="8" fill="#fff"/><circle cx="334" cy="215" r="8" fill="#fff"/>${txt(300,140,'In',30)}</g>
 <g class="part" id="cable"><path d="M180 215H240M360 215H800" stroke="${LB}" stroke-width="18"/><path d="M180 215H240M360 215H800" stroke="${NV}" stroke-width="8"/>
  <path class="flow" d="M185 215H795" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:.7s"/>
  <path d="M370 300H790" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>${txt(580,335,'L = 80 m',28)}</g>
 <g class="part" id="motor"><circle cx="880" cy="215" r="82" fill="${NV}" stroke="${LB}" stroke-width="4"/><g class="spin-cw" style="--p:1.5s"><circle cx="880" cy="215" r="48" fill="${TL}" stroke="${LB}" stroke-width="3"/><path d="M880 170V260M835 215H925" stroke="#fff" stroke-width="5"/></g></g>
 <g class="part" id="xsec">${xs(160,560,120)}${txt(160,722,'S, mm²',28)}</g>
 <g class="part" id="heat">${[400,470,540].map(x=>xs(x,600,32)).join('')}<path d="M360 640H580" stroke="${LB}" stroke-width="6"/>
  <g class="pulse">${[395,470,545].map(x=>`<path d="M${x-12} 550q-12 -18 0 -36t0 -36M${x+12} 550q-12 -18 0 -36t0 -36" fill="none" stroke="#ff8a3d" stroke-width="4"/>`).join('')}</g>
  ${txt(470,700,'35 °C, grouped',26)}</g>
 <g class="part" id="vd"><path d="M640 450V660H960" stroke="${LB}" stroke-width="3" fill="none"/>${txt(650,440,'V',26,'#fff','start')}
  <path d="M640 500L950 560" stroke="#F5B800" stroke-width="6"/><path d="M950 500V560" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>
  <path d="M640 500H960" stroke="#fff" stroke-width="2" stroke-dasharray="8 8"/>${txt(800,610,'Vd = 8.8 V',28,'#F5B800')}${txt(960,700,'route length',24,'#fff','end')}</g>`,
 labels:[[105,90,'Supply',105,140,'middle'],[560,90,'Cable',560,205,'middle'],[880,350,'Motor load',880,297,'middle'],[340,430,'Conductor',187,520,'start']],
 steps:[['Find the <b>design current</b> Ib, then pick a breaker so that <b>Ib ≤ In ≤ Iz</b>.',['supply','brk','cable','motor']],
        ['Derate for heat: <b>It ≥ In ÷ (Ca × Cg × Ci)</b>. 100 A at 35&nbsp;°C, grouped, needs <b>133 A</b>.',['xsec','heat']],
        ['Check <b>voltage drop</b>: 1.1 mV/A/m × 100 A × 80 m = <b>8.8 V</b>, about 2.1 percent.',['vd','cable']]],
 fact:['S ≥ √(I² t) ÷ k','10 kA for 0.1 s, Cu PVC (k = 115): 27.5&nbsp;mm², so 35&nbsp;mm² passes.'],
 end:'Design current, protection, derating, voltage drop and short circuit checks with worked examples.',
 caption:'Which cable size? Design current, derating, voltage drop and short circuit withstand, step by step.',
 tags:['#CableSizing','#ElectricalEngineering','#VoltageDrop','#PowerSystems','#ZentaEngineering']};
})();
