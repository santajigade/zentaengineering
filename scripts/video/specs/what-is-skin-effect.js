// Video spec for /electrical-engineering/what-is-skin-effect/. Facts from the article only.
// Left: cross-section of a round copper conductor carrying AC, dense current dots in the outer layer, few at the centre.
// Right: current density against depth, falling exponentially to 37 % at one skin depth. Bottom: copper skin depths.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const dots=(n,r,rad)=>{let o='';for(let i=0;i<n;i++){const [x,y]=P(250,330,r,i*360/n+(r%7)*5);o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}" fill="#fff"/>`;}return o;};
let curve='M560 120';for(let i=1;i<=40;i++){const x=560+i*10;curve+=` L${x} ${(520-400*Math.exp(-(i*10)/120)).toFixed(1)}`;}
BLUE['what-is-skin-effect'] = {
 pill:'ELECTRICAL', title:'How the <em>Skin Effect</em> Works',
 svg:`<g class="part" id="cond"><circle cx="250" cy="330" r="220" fill="${NV}" stroke="${LB}" stroke-width="7"/><circle cx="250" cy="330" r="150" fill="#124a70"/><circle cx="250" cy="330" r="80" fill="#15577f"/>${dots(4,40,7)}</g>
 <g class="part" id="outer"><path d="M30 330a220 220 0 1 0 440 0a220 220 0 1 0 -440 0Z M100 330a150 150 0 1 1 300 0a150 150 0 1 1 -300 0Z" fill="${TL}" fill-rule="evenodd"/><circle class="pulse" cx="250" cy="330" r="185" fill="none" stroke="#F5B800" stroke-width="5"/>${dots(30,200,8)}${dots(22,165,7)}${dots(10,115,6)}</g>
 <g class="part" id="graph"><path d="M560 100 V520 H980" stroke="${LB}" stroke-width="6" fill="none"/><path d="${curve}" stroke="#fff" stroke-width="7" fill="none"/>${T(548,132,'100%',26,'end')}${T(770,565,'Depth',28,'middle',LB)}</g>
 <g class="part" id="mark"><path d="M680 372 V520 M560 372 H680" stroke="#F5B800" stroke-width="5" stroke-dasharray="12 10"/><circle class="pulse" cx="680" cy="372" r="14" fill="#F5B800"/>${T(548,382,'37%',26,'end','#F5B800')}${T(680,560,'δ',34,'middle','#F5B800')}</g>
 <g class="part" id="v50"><rect x="40" y="610" width="440" height="100" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${T(260,672,'50 Hz: δ = 9.22 mm',34)}</g>
 <g class="part" id="v1m"><rect x="520" y="610" width="440" height="100" rx="12" fill="${TL}" stroke="#fff" stroke-width="5"/>${T(740,672,'1 MHz: δ = 65.2 µm',34)}</g>`,
 labels:[[250,60,'Copper conductor',250,110,'middle'],[860,220,'Current density',720,414,'middle']],
 steps:[['AC does not fill the whole wire. The <b>skin effect</b> crowds current into the <b>outer layer</b>.',['cond','outer']],
        ['Current density falls with depth. At one <b>skin depth δ</b> it is down to <b>37 %</b>.',['graph','mark']],
        ['In copper, δ is <b>9.22 mm</b> at 50 Hz but only <b>65.2 µm</b> at 1 MHz.',['v50','v1m']]],
 fact:['δ = √(ρ ÷ π f μ<sub>0</sub> μ<sub>r</sub>)','Copper: 9.22 mm at 50 Hz.'],
 end:'Why AC crowds outwards, copper skin depths from 50 Hz to 1 GHz, a 30 mm rod at 1 MHz, and litz wire.',
 caption:'Why does a thick copper bar carry AC mostly in its outer layer? That is the skin effect.',
 tags:['#SkinEffect','#SkinDepth','#ACResistance','#ElectricalEngineering','#ZentaEngineering']};
})();
