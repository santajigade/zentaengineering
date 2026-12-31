// Video spec for /chemical-engineering/what-is-fouling-factor/. Facts from the article only.
// Plane wall view of a tube wall: hot fluid left, inside deposit, metal wall, outside deposit, cold fluid right.
// Heat flows from hot to cold (left to right); the five resistances below are in series.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
const box=(x,t)=>`<rect x="${x}" y="600" width="160" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/><text x="${x+80}" y="651" text-anchor="middle" ${F} font-size="30" fill="#fff">${t}</text>`;
BLUE['what-is-fouling-factor'] = {
 pill:'CHEMICAL', title:'How a <em>Fouling Factor</em> Works',
 svg:`<g class="part" id="hot"><rect x="30" y="60" width="300" height="360" fill="#7a2f2a" stroke="${LB}" stroke-width="5"/>
  <text x="180" y="120" text-anchor="middle" ${F} font-size="36" fill="#fff">HOT</text>
  <path d="M90 160 V400 M270 160 V400" stroke="#e5654f" stroke-width="12" fill="none"/>
  <path class="flow" d="M90 160 V400 M270 160 V400" stroke="#fff" stroke-width="4" fill="none" style="--p:1.2s"/></g>
 <g class="part" id="depin"><rect x="330" y="60" width="70" height="360" fill="#a0784f" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="wall"><rect x="400" y="60" width="100" height="360" fill="#9aa5b1" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="depout"><rect x="500" y="60" width="60" height="360" fill="#c9b27c" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="cold"><rect x="560" y="60" width="410" height="360" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <text x="790" y="120" text-anchor="middle" ${F} font-size="36" fill="#fff">COLD</text>
  <path d="M900 400 V160" stroke="${LB}" stroke-width="12" fill="none"/>
  <path class="flow" d="M900 400 V160" stroke="#fff" stroke-width="4" fill="none" style="--p:1.2s"/></g>
 <g class="part" id="heat"><path d="M150 280 H820" stroke="#e5654f" stroke-width="14" fill="none"/>
  <path class="flow" d="M150 280 H820" stroke="#fff" stroke-width="5" fill="none" style="--p:1s"/>
  <path d="M818 258 L860 280 L818 302 Z" fill="#e5654f"/></g>
 <g class="part" id="chain"><path d="M10 640 H990" stroke="#fff" stroke-width="5"/>
  ${box(40,'1/h')}${box(230,'R f,i')}${box(420,'Wall')}${box(610,'R f,o')}${box(800,'1/h')}</g>`,
 labels:[[355,500,'Inside deposit',365,425,'end'],[540,500,'Outside deposit',530,425,'start']],
 steps:[['A <b>dirt film</b> builds up on both sides of the tube wall as the fluids run.',['depin','depout','hot','cold']],
        ['Heat crosses <b>five resistances in series</b>, and each deposit adds its own <b>R<sub>f</sub></b>.',['heat','chain']],
        ['Extra area = <b>U clean × R<sub>f</sub></b>: 1500 W/m²K with 0.0005 m²K/W means <b>75 %</b> more.',['chain','wall']]],
 fact:['1/U<sub>d</sub> = 1/U + R<sub>f,i</sub> + R<sub>f,o</sub>','In the worked example U falls from 1500 to 857 W/m²K.'],
 end:'Design values for 19 fluids, why tables disagree, and the area fouling costs.',
 caption:'Why do heat exchangers get bought bigger than they need to be on day one? The fouling factor.',
 tags:['#FoulingFactor','#HeatExchanger','#HeatTransfer','#ChemicalEngineering','#ZentaEngineering']};
})();
