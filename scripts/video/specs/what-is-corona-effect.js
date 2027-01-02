// Video spec for /electrical-engineering/what-is-corona-effect/. Facts from the article only.
// Left: conductor cross-section with radial field lines and a thin ionised shell of air (corona) that glows.
// Right: corona onset voltage against conductor diameter (EEPower Table 1, delta = 1.0). Bottom: the 345 kV worked example.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let field='';for(let i=0;i<8;i++){const a=22.5+i*45;const [x1,y1]=P(250,320,155,a);const [x2,y2]=P(250,320,245,a);field+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${LB}" stroke-width="6" stroke-linecap="round"/>`;}
let ions='';for(let i=0;i<10;i++){const [x,y]=P(250,320,118,i*36+10);ions+=`<circle class="pulse" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#fff"/>`;}
const V=[[18,186],[25,225],[32,258],[38,282],[45,305]];
let bars='';V.forEach(([d,v],i)=>{const h=v*400/305, x=578+i*80;bars+=`<rect x="${x}" y="${(560-h).toFixed(1)}" width="60" height="${h.toFixed(1)}" fill="${TL}" stroke="#fff" stroke-width="3"/>`+T(x+30,(548-h).toFixed(1),v,28)+T(x+30,602,d,28,'middle',LB);});
BLUE['what-is-corona-effect'] = {
 pill:'ELECTRICAL', title:'How the <em>Corona Effect</em> Works',
 svg:`<g class="part" id="field">${field}</g>
 <g class="part" id="cond"><circle cx="250" cy="320" r="90" fill="${NV}" stroke="${LB}" stroke-width="7"/>${T(250,330,'Conductor',26)}</g>
 <g class="part" id="shell"><path d="M110 320a140 140 0 1 0 280 0a140 140 0 1 0 -280 0Z M160 320a90 90 0 1 1 180 0a90 90 0 1 1 -180 0Z" fill="#8f6fe0" fill-opacity="0.75" fill-rule="evenodd"/><circle class="pulse" cx="250" cy="320" r="140" fill="none" stroke="#F5B800" stroke-width="5"/>${ions}</g>
 <g class="part" id="bars"><path d="M562 100 V560 H980" stroke="${LB}" stroke-width="6" fill="none"/>${bars}</g>
 <g class="part" id="ex"><rect x="40" y="630" width="920" height="96" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${T(500,690,'345 kV line: corona starts at 298.7 kV',34)}</g>`,
 labels:[[760,70,'Onset kV rms vs Ø mm',760,110,'middle']],
 steps:[['High voltage makes the strongest <b>electric field</b> right at the conductor surface.',['cond','field']],
        ['Above about <b>30 kV/cm</b> peak, that air <b>ionises</b>: a violet glow, a hiss and power loss.',['shell']],
        ['Thicker conductors raise the onset: <b>186 kV</b> at 18 mm, <b>305 kV</b> at 45 mm.',['bars','ex']]],
 fact:['V<sub>0</sub> = 21.1 δ m<sub>0</sub> r ln(D/r)','Peek: corona onset voltage per phase.'],
 end:'Peek\'s onset, glow and loss formulas, a 345 kV line worked out, and a table of fixes.',
 caption:'Why does a high voltage line hiss on a foggy morning? That is the corona effect.',
 tags:['#CoronaEffect','#TransmissionLines','#PowerSystems','#ElectricalEngineering','#ZentaEngineering']};
})();
