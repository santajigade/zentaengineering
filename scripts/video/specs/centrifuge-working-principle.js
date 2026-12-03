// Video spec for /centrifuge-working-principle/. Facts from the article only.
// Left: top view, rotor with six tubes turning clockwise inside the chamber. Right: section through a fixed-angle
// rotor on its spin axis; particles move outward and down each tube to a pellet on the outer wall at r max.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const CX=250, CY=420;
let tubes='', pel='';
for(let k=0;k<6;k++){const [x,y]=P(CX,CY,115,k*60);const [px,py]=P(CX,CY,130,k*60);
 tubes+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="24" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>`;
 pel+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="#F5B800"/>`;}
BLUE['centrifuge-working-principle'] = {
 pill:'BIOMEDICAL', title:'How a <em>Centrifuge</em> Works',
 svg:`<g class="part" id="chamber"><circle cx="${CX}" cy="${CY}" r="205" fill="none" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="rotor"><g class="spin-cw" style="--p:1.6s"><circle cx="${CX}" cy="${CY}" r="170" fill="${TL}" stroke="${LB}" stroke-width="4"/>${tubes}${pel}<circle cx="${CX}" cy="${CY}" r="28" fill="${NV}" stroke="${LB}" stroke-width="3"/></g></g>
 <path d="M${P(CX,CY,228,-120).map(v=>v.toFixed(1)).join(' ')} A228 228 0 0 1 ${P(CX,CY,228,-60).map(v=>v.toFixed(1)).join(' ')}" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/>
 ${txt(CX,172,'ω',34,'#fff')}
 <g class="part" id="section"><path d="M730 250 V650" stroke="#cfe6f5" stroke-width="3" stroke-dasharray="14 10"/>
  <path d="M600 300 H860 L920 520 H540 Z" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M756.4 328.5 L783.6 311.5 L883.6 471.5 L856.4 488.5 Z" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <path d="M703.6 328.5 L676.4 311.5 L576.4 471.5 L603.6 488.5 Z" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="flow"><path class="flow" d="M774 332 L860 470" stroke="${NV}" stroke-width="6" style="--p:1.4s"/><path class="flow" d="M686 332 L600 470" stroke="${NV}" stroke-width="6" style="--p:1.4s"/></g>
 <g class="part" id="pellet"><circle class="pulse" cx="872" cy="468" r="11" fill="#F5B800"/><circle class="pulse" cx="588" cy="468" r="11" fill="#F5B800"/></g>
 <g class="part" id="radii"><path d="M756 330 V570 M884 472 V625" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M730 570 H752" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/><path d="M730 625 H880" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>
  ${txt(766,578,'r min',24,'#fff','start')}${txt(894,633,'r max',24,'#fff','start')}</g>`,
 labels:[[60,140,'Rotor',150,300,'start'],[60,700,'Chamber',110,568,'start'],[960,170,'Tube',800,340,'end'],[960,420,'Pellet',884,462,'end'],[640,700,'Spin axis',730,640,'end']],
 steps:[['The <b>rotor</b> spins the sample tubes at N rpm inside a guarded chamber.',['rotor','chamber']],
        ['Each particle feels a <b>relative centrifugal force</b> of thousands of g and moves outward.',['section','flow']],
        ['Dense particles collect as a <b>pellet</b> at r max, on the outer wall of the tube.',['pellet','radii']]],
 fact:['RCF = 1.118 × 10⁻⁵ r N²','With r = 9.5 cm, about 4340 rpm gives 2000 × g.'],
 end:'RCF and rpm, sedimentation, rotor types, the k-factor run time and a worked lab example.',
 caption:'Why does spinning separate blood and pellet cells? The centrifuge working principle and the RCF formula.',
 tags:['#Centrifuge','#BiomedicalEngineering','#LabInstruments','#EngineeringStudents','#ZentaEngineering']};
})();
