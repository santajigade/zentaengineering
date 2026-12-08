// Video spec for /active-vs-passive-filters/. Facts from the article only.
// Top: passive RC low pass (R series, C shunt) loaded directly by RL. Bottom: the same RC with a unity gain
// op amp buffer between the capacitor and RL. Signal flows from the source to the load.
(()=>{
const txt=(x,y,t,s=26,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=(d)=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="4"/>`;
const resH=(x1,x2,y)=>{let d=`M${x1} ${y}`;const n=6,w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+w*(i+.5)} ${y+(i%2?16:-16)}`;return `<path d="${d} L${x2} ${y}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;};
const resV=(x,y1,y2)=>{let d=`M${x} ${y1}`;const n=6,h=(y2-y1)/n;for(let i=0;i<n;i++)d+=` L${x+(i%2?16:-16)} ${y1+h*(i+.5)}`;return `<path d="${d} L${x} ${y2}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;};
const cap=(x,y)=>`<path d="M${x-30} ${y} H${x+30} M${x-30} ${y+20} H${x+30}" stroke="#fff" stroke-width="7"/>`;
const src=(x,y)=>`<circle cx="${x}" cy="${y}" r="34" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M${x-18} ${y} Q${x-9} ${y-18} ${x} ${y} T${x+18} ${y}" fill="none" stroke="#fff" stroke-width="4"/>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="${LB}"/>`;
// passive row: signal y 120, ground y 330. active row: signal y 530, ground y 700.
BLUE['active-vs-passive-filters'] = {
 pill:'ELECTRONICS', title:'How <em>Active vs Passive Filters</em> Work',
 svg:`<g class="part" id="psrc">${src(80,225)}${W('M80 191 V120 H170 M80 259 V330 H880')}${txt(80,380,'V<tspan font-size="20" dy="6">in</tspan>',26)}</g>
 <g class="part" id="pR">${resH(170,320,120)}${txt(245,95,'R',28)}</g>
 <g class="part" id="pC">${W('M320 120 H880 M420 120 V215 M420 235 V330')}${cap(420,215)}${dot(420,120)}${dot(420,330)}${txt(475,235,'C',28,'start')}</g>
 <g class="part" id="pRL">${W('M880 120 V150 M880 300 V330')}${resV(880,150,300)}${txt(908,235,'R<tspan font-size="20" dy="6">L</tspan>',28,'start')}</g>
 <g class="part" id="psig"><path class="flow" d="M80 160 V128 H870 V180" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:1s"/></g>
 <g class="part" id="asrc">${src(80,615)}${W('M80 581 V530 H170 M80 649 V700 H880')}${txt(80,748,'V<tspan font-size="20" dy="6">in</tspan>',26)}</g>
 <g class="part" id="aR">${resH(170,320,530)}${txt(245,505,'R',28)}</g>
 <g class="part" id="aC">${W('M320 530 H560 M420 530 V605 M420 625 V700')}${cap(420,605)}${dot(420,530)}${dot(420,700)}${txt(475,625,'C',28,'start')}</g>
 <g class="part" id="amp"><path d="M560 420 V580 L720 500 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(576,482,'-',34,'start')}${txt(574,542,'+',30,'start')}
  ${W('M720 500 H880 M780 500 V390 H520 V470 H560')}${dot(780,500)}</g>
 <g class="part" id="aRL">${W('M880 500 V545 M880 675 V700')}${resV(880,545,675)}${txt(908,620,'R<tspan font-size="20" dy="6">L</tspan>',28,'start')}</g>
 <g class="part" id="asig"><path class="flow" d="M80 570 V538 H555" fill="none" stroke="#F5B800" stroke-width="4" style="--p:1s"/><path class="flow" d="M725 492 H870 V570" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:1s"/></g>`,
 labels:[[600,60,'Passive RC low pass',300,112,'start'],[845,262,'Load shifts fc',866,240,'end'],
         [500,360,'Op amp buffer',620,445,'start'],[845,672,'Load has little effect',866,640,'end']],
 steps:[['A <b>passive filter</b> uses only R, L and C. This RC low pass has <b>f<sub>c</sub> = 1 / (2π R C)</b> = 1592 Hz.',['pR','pC']],
        ['A 10 kΩ <b>load</b> becomes part of the circuit: gain falls to <b>0.5</b> (-6 dB) and f<sub>c</sub> doubles to <b>3183 Hz</b>.',['pRL','psig']],
        ['An <b>active filter</b> adds an op amp buffer, so the load has little effect: <b>1592 Hz</b> and gain 1 return.',['amp','aRL','asig']]],
 fact:['f<sub>c</sub> = 1 / (2π R C)','With R = 10 kΩ and C = 10 nF, f<sub>c</sub> = 1592 Hz. First order falls 20 dB per decade.'],
 end:'Comparison table, Sallen-Key and multiple feedback stages, a worked loading example and when to use each.',
 caption:'Active or passive filter? See how a load shifts an RC filter and how an op amp buffer fixes it.',
 tags:['#Filters','#OpAmp','#ElectronicsEngineering','#AnalogElectronics','#ZentaEngineering']};
})();
