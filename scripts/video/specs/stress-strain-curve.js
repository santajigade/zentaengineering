// Video spec for /materials-engineering/stress-strain-curve/. Facts from the article only.
// Schematic stress strain curve of mild steel (strain axis not to scale): elastic line, upper yield and drop,
// Lüders plateau, strain hardening to the UTS, necking and fracture; dashed true stress curve keeps rising.
(()=>{
const T=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const Y='#F5B800', R='#ff7a59';
const eng='M80 700L150 330L160 270L172 350L210 342L250 352L290 342L330 348C450 290 560 150 640 145C740 148 830 210 880 280';
const tru='M330 348C450 260 560 120 660 98C760 78 840 70 910 64';
BLUE['stress-strain-curve'] = {
 pill:'MATERIALS', title:'How the <em>Stress Strain Curve</em> Works',
 svg:`<g class="part" id="axes"><path d="M80 730V40" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/><path d="M50 700H970" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>
  ${T(100,60,'Stress',26,'start',LB)}${T(960,740,'Strain (not to scale)',26,'end',LB)}</g>
 <g class="part" id="elastic"><path d="M80 700L150 330" stroke="#fff" stroke-width="8"/>${T(180,560,'Slope E',28,'start')}</g>
 <g class="part" id="yield"><path d="M150 330L160 270L172 350L210 342L250 352L290 342L330 348" stroke="#fff" stroke-width="8" stroke-linejoin="round" fill="none"/>
  <circle class="pulse" cx="160" cy="270" r="13" fill="${Y}"/></g>
 <g class="part" id="hard"><path d="M330 348C450 290 560 150 640 145" stroke="#fff" stroke-width="8" fill="none"/><circle class="pulse" cx="640" cy="145" r="13" fill="${Y}"/></g>
 <g class="part" id="neck"><path d="M640 145C740 148 830 210 880 280" stroke="#fff" stroke-width="8" fill="none"/>
  <path d="M864 264L896 296M896 264L864 296" stroke="${R}" stroke-width="7"/></g>
 <g class="part" id="true"><path d="${tru}" stroke="${R}" stroke-width="6" stroke-dasharray="16 12" fill="none"/>${T(560,60,'True stress',28,'end',R)}</g>
 <g class="part" id="load"><path class="flow" style="--p:1.6s" d="${eng}" stroke="${TL}" stroke-width="4" fill="none" stroke-linejoin="round"/></g>`,
 labels:[[220,200,'Upper yield',162,268,'start'],[250,450,'Lüders plateau',250,355,'start'],[640,270,'UTS',640,152,'middle'],[880,400,'Fracture',880,300,'middle']],
 steps:[['On the elastic line stress rises in proportion to strain, with slope <b>E</b>.',['axes','elastic','load']],
        ['At the <b>upper yield point</b> stress drops, and Lüders bands sweep the bar at the <b>lower yield</b>.',['yield','load']],
        ['Strain hardening lifts it to the <b>UTS</b>, then the bar <b>necks</b> and breaks.',['hard','neck','true']]],
 fact:['E250: yield 250, UTS 410 MPa','IS 2062 minimums, with 23% elongation on a 5.65√S₀ gauge length.'],
 end:'IS 2062 grade limits, measured yield drops, true stress from lab readings and a certificate checklist.',
 caption:'Why does mild steel suddenly lose stress just after it starts to yield? Read its stress strain curve.',
 tags:['#MaterialsEngineering','#StressStrainCurve','#MildSteel','#TensileTest','#ZentaEngineering']};
})();
