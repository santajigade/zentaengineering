// Video spec for /mining-engineering/froth-flotation/. Facts from the article only.
// Mechanical flotation cell, side section: conditioned slurry feed enters the tank; air goes down the central
// shaft to the impeller, which disperses it into fine bubbles; hydrophobic particles (dark) ride the rising bubbles
// into the froth layer, which overflows the lip into the launder as concentrate; gangue sinks to the tailings outlet.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const pipe=(d,sp,m='url(#ahw)')=>`<path d="${d}" stroke="${LB}" stroke-width="12" fill="none" stroke-linejoin="round"/><path class="flow" d="${d}" stroke="#fff" stroke-width="5" fill="none" style="--p:${sp}s" marker-end="${m}"/>`;
const cols=[250,300,350,410,550,610,660,710];
const bub=cols.map((x,k)=>`<path class="flow" d="M${x} 560 V300" stroke="#fff" stroke-width="20" stroke-linecap="round" style="stroke-dasharray:0 52;--p:${1.6+(k%3)*.25}s"/>
  <path class="flow" d="M${x+9} 551 V291" stroke="#1b1b1b" stroke-width="9" stroke-linecap="round" style="stroke-dasharray:0 52;--p:${1.6+(k%3)*.25}s"/>`).join('');
const gangue=[270,380,580,690].map((x,k)=>`<path class="flow" d="M${x} 470 V660" stroke="#c9975b" stroke-width="10" stroke-linecap="round" style="stroke-dasharray:0 44;--p:${2.4+k*.2}s"/>`).join('');
const froth=[];for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=222+i*38+(r%2)*19;if(x<748)froth.push(`<circle cx="${x}" cy="${222+r*26}" r="15" fill="#F5B800" stroke="${NV}" stroke-width="3"/>`);}
BLUE['froth-flotation'] = {
 pill:'MINING', title:'How <em>Froth Flotation</em> Works',
 svg:`<g class="part" id="tank"><path d="M200 200 V680 H760 V200" fill="${NV}" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="feed">${pipe('M10 430 H196',1.2)}</g>
 <g class="part" id="air"><rect x="420" y="40" width="120" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(480,84,'MOTOR')}
   <rect x="466" y="110" width="28" height="480" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
   ${pipe('M640 150 H500',1,'none')}<path class="flow" d="M480 150 V575" stroke="${NV}" stroke-width="6" style="--p:1s"/></g>
 <g class="part" id="impeller"><path d="M400 600 H560 L540 640 H420 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
   <g class="pulse"><path d="M410 620 h140" stroke="#fff" stroke-width="6"/><path d="M430 600 v40 M480 600 v40 M530 600 v40" stroke="#fff" stroke-width="5"/></g></g>
 <g class="part" id="bubbles">${bub}</g>
 <g class="part" id="gangue">${gangue}</g>
 <g class="part" id="froth">${froth.join('')}</g>
 <g class="part" id="launder"><path d="M760 200 V300 H900 V200" fill="none" stroke="${LB}" stroke-width="6"/>
   <path class="flow" d="M700 214 Q770 170 820 250" stroke="#fff" stroke-width="6" fill="none" style="--p:1s" marker-end="url(#ahw)"/>${pipe('M900 280 H985',1)}</g>
 <g class="part" id="tails">${pipe('M760 650 H985',1.4)}</g>`,
 labels:[[30,380,'Slurry feed',100,424,'start'],[30,150,'Froth layer',220,222,'start'],[660,100,'Air in',620,146,'start'],
         [280,730,'Impeller',420,630,'middle'],[990,370,'Concentrate',940,290,'end'],[880,610,'Tailings',880,644,'middle']],
 steps:[['<b>Collectors</b> make the target mineral <b>hydrophobic</b>, and the impeller disperses air into fine bubbles.',['feed','air','impeller']],
        ['Hydrophobic particles <b>attach to rising bubbles</b>; hydrophilic <b>gangue</b> stays in the pulp.',['bubbles','gangue']],
        ['The <b>froth overflows</b> into the launder as <b>concentrate</b>, and the gangue leaves as <b>tailings</b>.',['froth','launder','tails']]],
 fact:['R = c(f − t) ÷ f(c − t)','0.80% Cu feed, 28% concentrate, 0.08% tails: about 90% recovery.'],
 end:'Surface chemistry, reagents, cells and columns, circuits, grade and recovery with a copper example.',
 caption:'How do bubbles pick copper out of crushed rock? Froth flotation, hydrophobic particles and the froth that overflows as concentrate.',
 tags:['#FrothFlotation','#MineralProcessing','#Mining','#MiningEngineering','#ZentaEngineering']};
})();
