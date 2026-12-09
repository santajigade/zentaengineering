// Video spec for /chemical-engineering/cstr-vs-pfr/. Facts from the article only.
// Left: ideal CSTR, agitated tank fed at top, drained at bottom, uniform composition (one shade) equal to the outlet.
// Right: ideal PFR, tube with plug flow left to right, shading fades from high reactant concentration at the inlet to low at the outlet.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const loops=y=>[`M300 ${y-4} H370 V${y-70} H260 V${y-26}`,`M300 ${y+4} H370 V${y+70} H260 V${y+26}`,`M160 ${y-4} H90 V${y-70} H200 V${y-26}`,`M160 ${y+4} H90 V${y+70} H200 V${y+26}`]
 .map(d=>`<path class="flow" d="${d}" fill="none" stroke="${LB}" stroke-width="4" marker-end="url(#ah)" style="--p:1s"/>`).join('');
BLUE['cstr-vs-pfr'] = {
 pill:'CHEMICAL', title:'How <em>CSTR and PFR</em> Reactors Work',
 svg:`<defs><linearGradient id="pfrgrad" x1="0" x2="1"><stop offset="0" stop-color="${TL}"/><stop offset="1" stop-color="#cdeeea" stop-opacity=".25"/></linearGradient></defs>
 <g class="part" id="cstr"><rect x="60" y="200" width="340" height="400" rx="40" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="5"/>
  <path d="M30 240 H62" stroke="${LB}" stroke-width="10"/><path class="flow" d="M30 240 H62" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>
  <path d="M400 560 H470" stroke="${LB}" stroke-width="10"/><path class="flow" d="M380 560 H470" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/></g>
 <g class="part" id="agit"><rect x="185" y="70" width="90" height="70" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(230,114,'M',28)}
  <path d="M230 140 V420" stroke="#fff" stroke-width="8"/><path d="M160 420 H300" stroke="#fff" stroke-width="8"/><rect x="152" y="398" width="18" height="44" fill="#fff"/><rect x="290" y="398" width="18" height="44" fill="#fff"/>${loops(420)}</g>
 <g class="part" id="pfr"><rect x="520" y="340" width="420" height="120" rx="20" fill="url(#pfrgrad)" stroke="${LB}" stroke-width="5"/>
  <path d="M480 400 H520 M940 400 H975" stroke="${LB}" stroke-width="10"/>
  ${[0,1,2,3].map(i=>`<path class="flow" d="M530 ${364+i*24} H930" stroke="#fff" stroke-width="4" style="--p:1.4s"/>`).join('')}
  ${t(590,320,'HIGH',24,'middle','#F5B800')}${t(870,320,'LOW',24,'middle','#F5B800')}</g>
 <g class="part" id="v1">${t(230,670,'CSTR about 1800 L',30)}</g>
 <g class="part" id="v2">${t(730,530,'PFR about 461 L',30)}</g>`,
 labels:[[30,195,'Feed',60,238,'start'],[470,640,'Outlet',450,562,'middle'],[540,120,'Same composition',380,280,'start'],[560,220,'Concentration falls',730,340,'start'],[960,640,'Plug flow',900,430,'end']],
 steps:[['A <b>CSTR</b> is perfectly mixed. Every point has the <b>outlet composition</b>, so feed is diluted at once.',['cstr','agit']],
        ['A <b>PFR</b> is a tube with no back-mixing, so the <b>concentration falls along its length</b>.',['pfr']],
        ['The PFR works at <b>high concentration</b> near its inlet, so its rate is higher and it needs <b>less volume</b>.',['v1','v2','pfr']]],
 fact:['1800 L vs 461 L','First order, k = 0.5 per min, 100 L/min, 90 percent conversion.'],
 end:'Design equations, the Levenspiel plot, tanks in series, selectivity and when to choose each reactor.',
 caption:'Why does a tube reactor need less volume than a stirred tank? CSTR vs PFR in one picture.',
 tags:['#ChemicalEngineering','#ReactorDesign','#CSTR','#EngineeringStudents','#ZentaEngineering']};
})();
