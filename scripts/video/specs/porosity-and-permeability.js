// Video spec for /petroleum-engineering/porosity-and-permeability/. Facts from the article only.
// Core plug test from the worked example: brine enters at high pressure P1 on the left, flows through the connected pores
// between sand grains and leaves at lower pressure P2 on the right. Darcy: q = k A dP / (mu L).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let g='';for(let i=0;i<6;i++)for(let j=0;j<4;j++)g+=`<circle cx="${250+i*90}" cy="${240+j*90}" r="39" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;
BLUE['porosity-and-permeability'] = {
 pill:'PETROLEUM', title:'How <em>Porosity and Permeability</em> Work',
 svg:`<g class="part" id="plug"><rect x="190" y="190" width="620" height="400" fill="${NV}"/><path d="M190 190 H810 M190 590 H810" stroke="${LB}" stroke-width="5"/>
  <ellipse cx="190" cy="390" rx="42" ry="200" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="10 8"/><ellipse cx="810" cy="390" rx="42" ry="200" fill="none" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="pores"><path class="flow" d="M198 285 H800 M198 375 H800 M198 465 H800" stroke="#7fd3ff" stroke-width="8" style="--p:.8s"/></g>
 <g class="part" id="grains">${g}</g>
 <g class="part" id="inlet"><rect x="30" y="340" width="118" height="100" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M42 390 H128" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:.8s"/>${t(89,320,'P1, high',26)}</g>
 <g class="part" id="outlet"><rect x="852" y="340" width="118" height="100" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M864 390 H950" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:.8s"/>${t(911,320,'P2, low',26)}</g>
 <g class="part" id="dims"><path d="M190 650 H810" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>
  <path d="M190 610 V680 M810 610 V680" stroke="#fff" stroke-width="3"/>${t(500,700,'L = 5 cm',28)}</g>`,
 labels:[[300,130,'Pore space',295,285,'start'],[880,120,'Sand grains',700,203,'end'],[960,730,'A = 10 cm²',842,560,'end']],
 steps:[['<b>Porosity</b> is the fraction of rock that is pore space between <b>grains</b>: φ = Vp ÷ Vb.',['grains','pores']],
        ['A <b>pressure drop</b> pushes brine through the connected pores of a <b>core plug</b>, high to low pressure.',['inlet','pores','outlet']],
        ['<b>Darcy\'s law</b>, q = k A ΔP ÷ (μ L), turns the measured flow rate into <b>permeability k</b>.',['plug','dims']]],
 fact:['k = 0.125 D = 125 mD','5 cm plug, 10 cm², 1 cP brine at 0.5 cm³/s under 2 atm.'],
 end:'Types of porosity, Darcy\'s law, permeability ratings and how cores, logs and well tests measure both.',
 caption:'Porosity sets how much oil or gas a rock stores; permeability sets how easily it flows to the well.',
 tags:['#PetroleumEngineering','#Reservoir','#Porosity','#Permeability','#ZentaEngineering']};
})();
