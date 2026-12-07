// Video spec for /mining-engineering/surface-vs-underground-mining/. Facts from the article only.
// Cross section. Left: open pit with benches over shallow ore; haul trucks carry waste up the benches to a waste dump.
// Right: headframe and shaft to a deep orebody; ore moves along the levels to the shaft and is hoisted up.
// The skip rises in the shaft, so the rope on the shaft side of the sheave moves up and over to the hoist: the sheave turns clockwise.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['surface-vs-underground-mining'] = {
 pill:'MINING', title:'How <em>Surface and Underground Mining</em> Work',
 svg:`<g class="part" id="earth"><path d="M30 160 H40 L75 230 H125 L160 300 H210 L245 370 H355 L390 300 H440 L475 230 H525 L560 160 H970 V735 H30 Z" fill="${NV}"/>
  <path d="M560 160 H970" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="ore1"><path d="M245 370 H355 L378 420 Q350 490 290 485 Q230 475 232 415 Z" fill="#F5B800" opacity=".85" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="pit"><path d="M30 160 H40 L75 230 H125 L160 300 H210 L245 370 H355 L390 300 H440 L475 230 H525 L560 160" stroke="${LB}" stroke-width="7" fill="none"/></g>
 <g class="part" id="haul"><path d="M345 362 L382 292 H432 L467 222 H517 L552 152 H600" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>
  <path class="flow" d="M345 362 L382 292 H432 L467 222 H517 L552 152 H600" stroke="${TL}" stroke-width="5" fill="none" style="--p:.7s"/></g>
 <g class="part" id="dump"><path d="M585 158 L620 90 H685 L720 158 Z" fill="#8a6d3b" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="ore2"><path d="M800 400 L935 385 L965 590 L950 725 L805 720 L780 550 Z" fill="#F5B800" opacity=".85" stroke="#fff" stroke-width="3"/>
  <rect x="820" y="455" width="50" height="75" fill="#fff" opacity=".85"/><rect x="885" y="585" width="50" height="75" fill="#fff" opacity=".85"/></g>
 <g class="part" id="levels"><path d="M762 430 H905 M762 560 H925 M762 690 H905" stroke="${LB}" stroke-width="12"/>
  <path class="flow" d="M895 430 H766 M915 560 H766 M895 690 H766" stroke="#fff" stroke-width="4" style="--p:.8s"/></g>
 <g class="part" id="shaft"><rect x="740" y="160" width="22" height="550" fill="#0a2238" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M751 705 V165" stroke="#F5B800" stroke-width="6" style="--p:.6s"/></g>
 <g class="part" id="headframe"><path d="M722 160 L758 40 L808 160" stroke="${LB}" stroke-width="7" fill="none"/>
  <path d="M751 160 V48" stroke="#fff" stroke-width="3"/><path d="M786 52 L870 100" stroke="#fff" stroke-width="3"/>
  <g transform="translate(769 48)"><g class="spin-cw" style="--p:1.2s"><circle r="18" fill="${TL}" stroke="#fff" stroke-width="4"/><path d="M-18 0 H18 M0 -18 V18" stroke="#fff" stroke-width="3"/></g></g>
  <rect x="840" y="92" width="125" height="66" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(902,134,'Hoist',26)}</g>
`,
 labels:[[330,90,'Open pit',300,330,'end'],[150,600,'Benches',140,300,'middle'],
  [420,580,'Shallow ore',330,470,'start'],[800,40,'Headframe',792,110,'start'],[620,60,'Waste dump',650,92,'middle'],[720,300,'Shaft',740,300,'end'],
  [720,500,'Levels',790,560,'end'],[890,300,'Stope',845,455,'middle'],[770,735,'Deep orebody',805,705,'end']],
 steps:[['Shallow, wide deposits are mined from the surface in an <b>open pit</b> of benches 10 to 15 m high.',['pit','ore1']],
        ['Haul trucks carry waste to a <b>dump</b>. The <b>stripping ratio</b> is waste removed per tonne of ore.',['haul','dump']],
        ['Deep ore is reached through a <b>shaft</b> with hoists and mined from <b>stopes</b> off the levels.',['shaft','headframe','levels','ore2']]],
 fact:['SR<sub>be</sub> = (C<sub>ug</sub> − C<sub>op</sub>) ÷ C<sub>w</sub>','A pushback stays open pit while its stripping ratio is below this value.'],
 end:'Open pit, strip and underground methods, a side by side comparison and a break-even stripping ratio example.',
 caption:'Surface or underground? Shallow ore comes out of an open pit, deep ore through shafts and stopes. The break-even stripping ratio decides.',
 tags:['#Mining','#OpenPit','#UndergroundMining','#MiningEngineering','#ZentaEngineering']};
})();
