// Video spec for /chemical-engineering/what-is-ficks-law/. Facts from the article only.
// Three regions: high concentration, a stagnant film of thickness L, low concentration. Net flux J left to right; below, the concentration profile falls linearly across the film.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const RD='#ff7a59', YL='#f5b800';
BLUE['what-is-ficks-law'] = {
 pill:'CHEMICAL', title:'How <em>Fick\'s Law</em> Works',
 svg:`<g class="part" id="high"><rect x="30" y="120" width="300" height="290" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/><circle cx="133" cy="178" r="9" fill="#fff"/><circle cx="220" cy="158" r="9" fill="#fff"/><circle cx="190" cy="231" r="9" fill="#fff"/><circle cx="62" cy="267" r="9" fill="#fff"/><circle cx="56" cy="248" r="9" fill="#fff"/><circle cx="65" cy="163" r="9" fill="#fff"/><circle cx="160" cy="347" r="9" fill="#fff"/><circle cx="79" cy="196" r="9" fill="#fff"/><circle cx="214" cy="377" r="9" fill="#fff"/><circle cx="201" cy="239" r="9" fill="#fff"/><circle cx="308" cy="152" r="9" fill="#fff"/><circle cx="276" cy="212" r="9" fill="#fff"/><circle cx="85" cy="169" r="9" fill="#fff"/><circle cx="129" cy="344" r="9" fill="#fff"/><circle cx="94" cy="285" r="9" fill="#fff"/><circle cx="217" cy="233" r="9" fill="#fff"/><circle cx="193" cy="156" r="9" fill="#fff"/><circle cx="62" cy="191" r="9" fill="#fff"/><circle cx="228" cy="247" r="9" fill="#fff"/><circle cx="130" cy="286" r="9" fill="#fff"/><circle cx="167" cy="215" r="9" fill="#fff"/><circle cx="259" cy="315" r="9" fill="#fff"/><circle cx="111" cy="284" r="9" fill="#fff"/><circle cx="187" cy="359" r="9" fill="#fff"/><circle cx="241" cy="212" r="9" fill="#fff"/><circle cx="309" cy="170" r="9" fill="#fff"/><circle cx="158" cy="329" r="9" fill="#fff"/><circle cx="87" cy="262" r="9" fill="#fff"/><circle cx="57" cy="307" r="9" fill="#fff"/><circle cx="251" cy="283" r="9" fill="#fff"/></g>
 <g class="part" id="film"><rect x="350" y="120" width="300" height="290" fill="${TL}" stroke="${LB}" stroke-width="5"/><circle cx="404" cy="218" r="9" fill="#fff"/><circle cx="396" cy="289" r="9" fill="#fff"/><circle cx="391" cy="254" r="9" fill="#fff"/><circle cx="402" cy="376" r="9" fill="#fff"/><circle cx="386" cy="306" r="9" fill="#fff"/><circle cx="369" cy="315" r="9" fill="#fff"/><circle cx="394" cy="388" r="9" fill="#fff"/><circle cx="401" cy="211" r="9" fill="#fff"/><circle cx="458" cy="307" r="9" fill="#fff"/><circle cx="442" cy="255" r="9" fill="#fff"/><circle cx="448" cy="169" r="9" fill="#fff"/><circle cx="444" cy="332" r="9" fill="#fff"/><circle cx="447" cy="202" r="9" fill="#fff"/><circle cx="458" cy="358" r="9" fill="#fff"/><circle cx="519" cy="252" r="9" fill="#fff"/><circle cx="540" cy="361" r="9" fill="#fff"/><circle cx="551" cy="356" r="9" fill="#fff"/><circle cx="528" cy="244" r="9" fill="#fff"/><circle cx="606" cy="361" r="9" fill="#fff"/><circle cx="632" cy="178" r="9" fill="#fff"/></g>
 <g class="part" id="low"><rect x="670" y="120" width="300" height="290" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/><circle cx="733" cy="198" r="9" fill="#fff"/><circle cx="749" cy="261" r="9" fill="#fff"/><circle cx="844" cy="206" r="9" fill="#fff"/><circle cx="687" cy="245" r="9" fill="#fff"/></g>
 <g class="part" id="flux"><path d="M360 460H640" stroke="${RD}" stroke-width="10" marker-end="url(#ah)"/><path class="flow" style="--p:0.9s" d="M360 460H630" stroke="#fff" stroke-width="4" fill="none"/>
  ${T(500,505,'J = -D dc/dx',30,'middle',RD)}</g>
 <g class="part" id="plot"><path d="M30 720H970" stroke="${LB}" stroke-width="4" fill="none"/>
  <path d="M30 560H350L650 690H970" stroke="${YL}" stroke-width="8" fill="none"/>
  ${T(190,545,'c1',30,'middle',YL)}${T(810,675,'c2',30,'middle',YL)}${T(500,752,'position x',24,'middle',LB)}</g>`,
 labels:[[180,70,'High c',180,120,'middle'],[500,70,'Film, L',500,120,'middle'],[820,70,'Low c',820,120,'middle']],
 steps:[['Molecules spread from <b>high</b> to <b>low concentration</b> with no stirring at all.',['high','low']],
        ['At steady state the concentration falls in a <b>straight line</b> across the film.',['film','plot']],
        ['The <b>flux J</b> is proportional to that gradient: <b>J = -D dc/dx</b>.',['flux','plot']]],
 fact:['J = -D dc/dx','CO2 at 25 °C: D is 16 mm²/s in air, 0.0016 mm²/s in water.'],
 end:'Real D values for gases, liquids and solids, a 5 mm film example, temperature effects and the second law.',
 caption:'Why does CO2 diffuse about 10,000 times faster in air than in water? Fick\'s law explained.',
 tags:['#MassTransfer','#Diffusion','#FicksLaw','#ChemicalEngineering','#ZentaEngineering']};
})();
