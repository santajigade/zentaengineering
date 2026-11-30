// Video spec for /material-balance/. Facts from the article only.
// Dilution example: 100 kg/h of 20 percent NaOH plus water W into a mixer gives P of 5 percent NaOH. Flows enter and leave the boundary.
(()=>{
const txt=(x,y,t,s=24,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="18" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['material-balance'] = {
 pill:'CHEMICAL', title:'How a <em>Material Balance</em> Works',
 svg:`<g class="part" id="boundary"><rect x="300" y="190" width="400" height="400" rx="20" fill="none" stroke="#F5B800" stroke-width="4" stroke-dasharray="16 10"/></g>
 <g class="part" id="feed">${fl('M40 330 H392')}${txt(150,300,'100 kg/h',26)}${txt(150,380,'20% NaOH',24)}</g>
 <g class="part" id="water">${fl('M500 60 V268','1.2s')}${txt(455,140,'W',30)}</g>
 <g class="part" id="mixer"><path d="M392 270 H608 V520 A108 50 0 0 1 392 520 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M500 250 V470" stroke="#fff" stroke-width="6"/>
  <path d="M440 470 H560" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>
 <g class="part" id="prod">${fl('M608 500 H960','1s')}${txt(840,470,'P',30)}${txt(840,550,'5% NaOH',24)}</g>`,
 labels:[[280,660,'System boundary',302,580,'end'],[40,470,'Feed',100,340],[545,100,'Pure water',505,92],[500,670,'Mixer',500,572,'middle'],[960,660,'Product',900,510,'end']],
 steps:[['Draw a <b>boundary</b>. Input + generation − output − consumption = <b>accumulation</b>.',['boundary']],
        ['At <b>steady state</b> with no reaction, input equals output for <b>each component</b>.',['feed','water','mixer']],
        ['NaOH is the <b>tie component</b>: 0.20 × 100 = 0.05 × P, so <b>P = 400 kg/h</b> and W = 300 kg/h.',['prod']]],
 fact:['W = 300 kg/h,&nbsp; P = 400 kg/h','Check water: 80 + 300 = 380 kg/h in, 0.95 × 400 = 380 kg/h out.'],
 end:'The general balance, a step by step method, reactions, recycle, bypass and purge.',
 caption:'How much water dilutes 20 percent NaOH to 5 percent? A material balance answers it in two lines.',
 tags:['#MaterialBalance','#ChemicalEngineering','#MassBalance','#EngineeringStudents','#ZentaEngineering']};
})();
