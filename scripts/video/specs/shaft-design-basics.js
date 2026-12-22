// Video spec for /mechanical-engineering/shaft-design-basics/. Facts from the article only.
// Side view: coupling, shaft on bearings A and B, gear between them, bending moment diagram below, end view spinning.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const sy=360; // shaft centre line
BLUE['shaft-design-basics'] = {
 pill:'MECHANICAL', title:'How <em>Shaft Design</em> Works',
 svg:`<g class="part" id="shaft"><rect x="90" y="${sy-24}" width="760" height="48" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="coupling"><rect x="30" y="${sy-60}" width="70" height="120" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="bearings"><rect x="170" y="${sy-55}" width="60" height="110" fill="${TL}" fill-opacity="0.6" stroke="${LB}" stroke-width="4"/>
  <rect x="740" y="${sy-55}" width="60" height="110" fill="${TL}" fill-opacity="0.6" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="torque"><path class="flow" style="--p:1s" d="M100 ${sy}H530" stroke="#fff" stroke-width="6"/>${T(380,sy-44,'Torque T',28)}</g>
 <g class="part" id="gear"><rect x="530" y="${sy-130}" width="60" height="260" fill="#f5b800" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="load"><path d="M560 60V${sy-140}" stroke="#ff7a59" stroke-width="8" marker-end="url(#ah)"/>${T(580,90,'W',30,'start','#ff7a59')}</g>
 <g class="part" id="bm"><path d="M200 650H770" stroke="${LB}" stroke-width="4"/><path d="M200 650L560 545L770 650Z" fill="${TL}" fill-opacity="0.5" stroke="${LB}" stroke-width="4"/>
  ${T(485,715,'Bending moment M, peak under the gear',28)}</g>
 <g class="part" id="endview"><g class="spin-cw"><circle cx="880" cy="140" r="70" fill="#f5b800" stroke="${LB}" stroke-width="4"/><circle cx="880" cy="140" r="20" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M880 70V95" stroke="#fff" stroke-width="8"/></g>${T(880,250,'End view',26)}</g>`,
 labels:[[65,215,'Coupling',65,sy-62,'middle'],[200,500,'Bearing A',200,sy+57,'middle'],[770,500,'Bearing B',770,sy+57,'middle'],[700,190,'Gear',592,250,'start']],
 steps:[['Torque from the coupling twists the shaft up to the <b>gear</b>. Power sets it: <b>P = T ω</b>.',['coupling','shaft','torque']],
        ['The gear load <b>bends</b> the shaft between the bearings. Bending peaks <b>under the gear</b>.',['gear','load','bm','bearings']],
        ['Combine both as <b>√(M² + T²)</b> to size the diameter. A keyseat there raises it.',['shaft','bm']]],
 fact:['15 kW, 720 rpm: D ≥ 28.3 mm','400 N·m bending, design factor 2.0, Tresca theory.'],
 end:'Stress formulas, Tresca and von Mises sizing, keyseat factors and a 15 kW shaft solved step by step.',
 caption:'Shaft design: how thick must a shaft be when it twists and bends at the same time?',
 tags:['#ShaftDesign','#MachineDesign','#MechanicalEngineering','#StrengthOfMaterials','#ZentaEngineering']};
})();
