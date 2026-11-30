// Video spec for /mine-dust-control/. Facts from the article only.
// Plan view of a continuous miner heading: intake air up the left side, across the face, return down the right side.
// Drum sprays wet the coal; the flooded-bed scrubber draws air in near the drum and exhausts cleaned air at the rear towards the return; operator upwind.
(()=>{
const fl=(d,p='1.4s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="12" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['mine-dust-control'] = {
 pill:'MINING', title:'How <em>Mine Dust Control</em> Works',
 svg:`<g class="part" id="ribs"><rect x="200" y="90" width="600" height="35" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="200" y="125" width="30" height="600" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="770" y="125" width="30" height="600" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="air">${fl('M280 715 V160 H720 V715','1.6s')}</g>
 <g class="part" id="drum"><rect x="370" y="185" width="260" height="48" rx="12" fill="#F5B800" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="sprays"><circle class="pulse" cx="400" cy="207" r="9" fill="#fff"/><circle class="pulse" cx="467" cy="207" r="9" fill="#fff"/><circle class="pulse" cx="533" cy="207" r="9" fill="#fff"/><circle class="pulse" cx="600" cy="207" r="9" fill="#fff"/></g>
 <g class="part" id="miner"><rect x="420" y="233" width="160" height="300" rx="14" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="scrubber"><path d="M450 250 V500 H580" fill="none" stroke="${NV}" stroke-width="16"/><path class="flow" d="M450 250 V500 H690" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="operator"><circle cx="330" cy="600" r="22" fill="#fff" stroke="${LB}" stroke-width="4"/></g>`,
 labels:[[500,60,'Coal face',500,92,'middle'],[110,640,'Intake air',275,640,'middle'],[110,560,'Operator',305,600,'middle'],
         [110,330,'Scrubber',445,330,'middle'],[900,150,'Water sprays',600,200,'middle'],[900,640,'Return air',725,640,'middle'],
         [900,440,'Cleaned air',660,500,'middle']],
 steps:[['Sprays on the <b>cutting drum</b> wet the coal so fine dust sticks to it.',['drum','sprays']],
        ['A <b>flooded-bed scrubber</b> draws dusty air in near the drum and exhausts cleaned air.',['miner','scrubber']],
        ['Intake air sweeps the face to the return. The <b>operator</b> stays <b>upwind</b>.',['air','operator']]],
 fact:['Limit 1.5 mg/m³ per shift','30 CFR 70.100, US underground coal mines.'],
 end:'Dust sources, control methods, limits and sampling, an airflow example and interview questions.',
 caption:'How do mines keep coal and silica dust out of the air miners breathe? Sprays, scrubbers and airflow, explained.',
 tags:['#MineSafety','#Mining','#DustControl','#MiningEngineering','#ZentaEngineering']};
})();
