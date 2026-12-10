// Video spec for /heat-exchanger-types/. Facts from the article only.
// Single pass shell and tube exchanger. Tube side enters the front channel head (left), flows through the tubes
// and leaves the rear head (right). Shell side enters at the top right and zigzags left around three
// segmental baffles (top, bottom, top) to the outlet at the bottom left.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const TY=[305,365,425,485];
BLUE['heat-exchanger-types'] = {
 pill:'CHEMICAL', title:'How a <em>Heat Exchanger</em> Works',
 svg:`<g class="part" id="shell"><rect x="170" y="250" width="660" height="290" rx="10" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M750 160 V250" stroke="${LB}" stroke-width="40"/><path d="M250 540 V630" stroke="${LB}" stroke-width="40"/></g>
 <g class="part" id="heads"><path d="M170 270 H90 Q40 395 90 520 H170 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/><path d="M830 270 H910 Q960 395 910 520 H830 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M10 395 H60" stroke="${LB}" stroke-width="34"/><path d="M940 395 H995" stroke="${LB}" stroke-width="34"/></g>
 <g class="part" id="tubes">${TY.map(y=>`<path d="M170 ${y} H830" stroke="${TL}" stroke-width="18"/>`).join('')}
  ${TY.map(y=>`<path class="flow" d="M170 ${y} H830" stroke="#fff" stroke-width="4" style="--p:.8s"/>`).join('')}
  <path class="flow" d="M10 395 H60" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/><path class="flow" d="M940 395 H990" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="sheets"><path d="M170 250 V540 M830 250 V540" stroke="#fff" stroke-width="12"/></g>
 <g class="part" id="baffles"><path d="M335 250 V455 M665 250 V455 M500 335 V540" stroke="${LB}" stroke-width="12"/></g>
 <g class="part" id="shellflow"><path class="flow" d="M750 165 V500 H580 V290 H415 V500 H250 V625" fill="none" stroke="#F5B800" stroke-width="6" stroke-linejoin="round" style="--p:1s" marker-end="url(#ah)"/></g>`,
 labels:[[970,120,'Shell side in',772,175,'end'],[40,720,'Shell side out',255,615,'start'],[30,230,'Tube side in',35,380,'start'],
         [970,720,'Tube side out',968,410,'end'],[500,200,'Baffles',500,340,'middle'],[560,640,'Tube sheet',826,540,'middle']],
 steps:[['One fluid flows through the <b>tube bundle</b>, the other through the <b>shell</b> around the tubes.',['tubes','shell']],
        ['<b>Baffles</b> support the tubes and direct the shell side fluid across the bundle to raise heat transfer.',['baffles','shellflow']],
        ['Heat crosses the <b>tube wall</b> without the fluids mixing. All types are sized with <b>Q = U A ΔTlm F</b>.',['tubes']]],
 fact:['Q = U A ΔT<sub>lm</sub> F','Oil cooler example: 500 kW duty, LMTD 69.5 K, area 14.4 m².'],
 end:'Shell and tube, double pipe, plate, air cooled and spiral types, LMTD, fouling and a sizing example.',
 caption:'Tubes, shell and baffles: how a shell and tube heat exchanger moves heat between two fluids.',
 tags:['#HeatExchanger','#ShellAndTube','#ChemicalEngineering','#HeatTransfer','#ZentaEngineering']};
})();
