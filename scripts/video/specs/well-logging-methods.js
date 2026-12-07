// Video spec for /petroleum-engineering/well-logging-methods/. Facts from the article only.
// Left: wireline logging. A logging unit at surface winds the armoured cable onto its drum, pulling the
// sonde up the borehole at a steady speed (cable moves up, drum turns so its top moves toward the truck).
// Right: log tracks against the same depths. Gamma ray high in shale, low in sands.
// Resistivity high in the oil sand, low in the water sand. Curves are recorded from the bottom up.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
// layer tops (y): shale 200, oil sand 300, shale 420, water sand 490, shale 610 to 730
const L=[[200,300,'Shale','#2a4a63'],[300,420,'Oil sand','#8a6d1c'],[420,490,'Shale','#2a4a63'],[490,610,'Water sand','#0f6b72'],[610,730,'Shale','#2a4a63']];
const bands=(x,w)=>L.map(([a,b,n,c])=>`<rect x="${x}" y="${a}" width="${w}" height="${b-a}" fill="${c}" fill-opacity=".55"/>`).join('');
// gamma ray: high (right) in shale, low (left) in sands. Track x 590..770
const gr='M752 730 V614 L620 606 V494 L748 486 V424 L615 416 V304 L750 296 V200';
// resistivity: low (left) except high in oil sand. Track x 800..970
const rt='M820 730 V614 L815 606 V494 L822 486 V424 L948 416 V304 L822 296 V200';
BLUE['well-logging-methods'] = {
 pill:'PETROLEUM', title:'How <em>Well Logging</em> Works',
 svg:`<g class="part" id="ground">${bands(250,300)}
  <path d="M30 200 H560" stroke="${LB}" stroke-width="5"/>
  ${L.map(([a,b,n])=>t(470,(a+b)/2+9,n,24)).join('')}
  <rect x="318" y="200" width="44" height="530" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="truck"><rect x="40" y="90" width="200" height="100" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <circle cx="80" cy="190" r="18" fill="#fff" stroke="${LB}" stroke-width="3"/><circle cx="200" cy="190" r="18" fill="#fff" stroke="${LB}" stroke-width="3"/>
  ${t(140,130,'Logging',24)}${t(140,160,'unit',24)}
  <g class="spin-ccw" style="--p:2s"><circle cx="275" cy="135" r="30" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M275 105 V165 M245 135 H305" stroke="#fff" stroke-width="5"/></g></g>
 <g class="part" id="cable"><path d="M340 40 V60" stroke="${LB}" stroke-width="5"/><path d="M300 40 H380" stroke="${LB}" stroke-width="5"/>
  <circle cx="340" cy="78" r="18" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M340 540 V78 Q340 62 325 66 L278 105" stroke="#fff" stroke-width="4" fill="none"/>
  <path class="flow" d="M340 540 V78 Q340 62 325 66 L278 105" stroke="${TL}" stroke-width="4" fill="none" style="--p:.8s"/>
  <path d="M398 520 V440" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/></g>
 <g class="part" id="sonde"><rect x="328" y="540" width="24" height="150" rx="10" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <g class="pulse"><circle cx="340" cy="580" r="7" fill="#F5B800"/><circle cx="340" cy="650" r="7" fill="#F5B800"/></g></g>
 <g class="part" id="grtrack">${bands(590,180)}<rect x="590" y="200" width="180" height="530" fill="none" stroke="${LB}" stroke-width="4"/>
  ${t(680,185,'Gamma ray',26)}
  <path d="${gr}" stroke="#fff" stroke-width="6" fill="none"/>
  <path class="flow" d="${gr}" stroke="${TL}" stroke-width="6" fill="none" style="--p:1.2s"/></g>
 <g class="part" id="rttrack">${bands(800,170)}<rect x="800" y="200" width="170" height="530" fill="none" stroke="${LB}" stroke-width="4"/>
  ${t(885,185,'Resistivity',26)}
  <path d="${rt}" stroke="#ff7a6b" stroke-width="6" fill="none"/>
  <path class="flow" d="${rt}" stroke="#fff" stroke-width="3" fill="none" style="--p:1.2s"/></g>
`,
 labels:[[540,60,'Cable',345,110,'start'],[160,640,'Sonde',326,640,'end'],[150,450,'Pulled up',395,480,'end']],
 steps:[['On <b>wireline</b>, sondes are lowered on an armoured cable and record as they are <b>pulled up</b>.',['truck','cable','sonde']],
        ['<b>Gamma ray</b> reads high in radioactive <b>shale</b> and low in clean sandstone.',['grtrack','ground']],
        ['<b>Resistivity</b> rises where hydrocarbons replace salty water, so the <b>oil sand</b> stands out.',['rttrack']]],
 fact:['Sw = (a Rw ÷ (φ<sup>m</sup> Rt))<sup>1/n</sup>','Archie: 20% porosity and Rt 20 Ω·m give 25% water, 75% oil.'],
 end:'Gamma ray, SP, resistivity, density, neutron and sonic logs, wireline vs LWD and an Archie example.',
 caption:'How do engineers see inside a well? Logging tools on a cable read gamma ray and resistivity foot by foot to find oil.',
 tags:['#WellLogging','#Petrophysics','#PetroleumEngineering','#OilAndGas','#ZentaEngineering']};
})();
