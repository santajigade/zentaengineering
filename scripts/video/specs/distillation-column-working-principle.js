// Video spec for /distillation-column-working-principle/. Facts from the article only.
// Tray column: feed enters mid column. Liquid flows across each tray and down the downcomers (zigzag, downwards);
// vapour from the reboiler rises through the trays. Overhead vapour goes to the condenser, condensate to the
// reflux drum; part returns to the top tray as reflux, the rest leaves as distillate. Bottom liquid goes to the
// reboiler, which returns vapour to the column; bottoms product leaves the reboiler.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const L=330, Rw=500, ty=[250,300,350,400,450,500,550,600];
let trays='', liq=`M${Rw} 212 H${Rw-12} V230`;
ty.forEach((y,i)=>{const gapLeft=i%2===0; // tray 0 drains at the left
 if(gapLeft){trays+=`M${L+40} ${y} H${Rw} M${L+40} ${y-22} V${y+30} `;}else{trays+=`M${L} ${y} H${Rw-40} M${Rw-40} ${y-22} V${y+30} `;}
 const xe=gapLeft?L+20:Rw-20; liq+=` V${y-8} H${xe} V${i<7?ty[i+1]-8:660}`;});
const pipe=(d,w=20)=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="${w+8}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${NV}" stroke-width="${w}" stroke-linejoin="round"/>`;
BLUE['distillation-column-working-principle'] = {
 pill:'CHEMICAL', title:'How a <em>Distillation Column</em> Works',
 svg:`<g class="part" id="column"><rect x="${L}" y="110" width="${Rw-L}" height="600" rx="70" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <rect x="${L+4}" y="660" width="${Rw-L-8}" height="44" rx="20" fill="${TL}" opacity=".8"/>
  <path d="${trays}" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="${liq}" fill="none" stroke="${TL}" stroke-width="7" style="--p:1.4s"/></g>
 <g class="part" id="feed">${pipe(`M40 425 H${L}`)}<path class="flow" d="M40 425 H${L+6}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="vapour">${[385,445].map(x=>`<path class="flow" d="M${x} 640 V140" stroke="#fff" stroke-width="5" style="--p:.8s"/>`).join('')}</g>
 <g class="part" id="top">${pipe(`M415 112 V55 H680 V80`)}<path class="flow" d="M415 110 V55 H680 V78" fill="none" stroke="#fff" stroke-width="4"/>
  <rect x="600" y="80" width="170" height="60" rx="16" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M615 110 q14 -18 28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#fff" stroke-width="4"/>
  ${pipe(`M680 140 V176`)}<rect x="590" y="176" width="200" height="70" rx="35" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="596" y="214" width="188" height="28" rx="12" fill="${TL}"/></g>
 <g class="part" id="reflux">${pipe(`M590 228 H${Rw}`,16)}<path class="flow" d="M590 228 H${Rw+4}" stroke="${TL}" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="distillate">${pipe(`M740 246 V300 H960`,16)}<path class="flow" d="M740 246 V300 H955" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="reboiler">${pipe(`M415 708 V740 H700 V722`,16)}<path class="flow" d="M415 708 V740 H700 V724" fill="none" stroke="${TL}" stroke-width="6"/>
  <rect x="600" y="636" width="220" height="86" rx="40" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M625 690 h170 M625 672 h170" stroke="#e5654f" stroke-width="5"/>
  ${pipe(`M660 636 V625 H${Rw}`,16)}<path class="flow" d="M660 636 V625 H${Rw+4}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  ${pipe(`M820 690 H960`,16)}<path class="flow" d="M820 690 H955" stroke="${TL}" stroke-width="6" marker-end="url(#ah)"/></g>`,
 labels:[[40,380,'Feed',90,420,'start'],[40,200,'Rectifying',L,300,'start'],[40,560,'Stripping',L,540,'start'],
         [960,60,'Condenser',770,100,'end'],[960,180,'Reflux drum',790,200,'end'],[960,350,'Distillate',920,300,'end'],
         [960,600,'Reboiler',800,650,'end'],[960,750,'Bottoms',920,690,'end']],
 steps:[['<b>Feed</b> enters mid column. The <b>reboiler</b> boils bottom liquid into vapour that rises up the trays.',['feed','reboiler','vapour']],
        ['On each <b>tray</b>, rising vapour meets falling liquid and picks up the <b>light component</b>.',['column','vapour']],
        ['The <b>condenser</b> liquefies the top vapour. Part returns as <b>reflux</b>, the rest leaves as <b>distillate</b>.',['top','reflux','distillate']]],
 fact:['R = L / D','Practical designs use about 1.2 to 1.5 times the minimum reflux ratio.'],
 end:'Relative volatility, column parts, each stage, reflux ratio and a Fenske minimum stages example.',
 caption:'Reboiler, trays, condenser and reflux: how a distillation column separates a mixture.',
 tags:['#Distillation','#ChemicalEngineering','#ProcessEngineering','#Refinery','#ZentaEngineering']};
})();
