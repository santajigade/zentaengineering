// Video spec for /lng-process/. Facts from the article only.
// Feed gas is cleaned in an amine absorber (gas flows up), then liquefied in a cryogenic heat exchanger cooled by a
// closed refrigerant loop (compressor, expansion valve, shell side downflow), let down through a valve into a full
// containment tank near atmospheric pressure (boil off gas leaves the roof), then loaded into an LNG carrier.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const bow=(x,y,v)=>v?`<path d="M${x-16} ${y-20} L${x+16} ${y-20} L${x-16} ${y+20} L${x+16} ${y+20} Z" fill="${NV}" stroke="#fff" stroke-width="3"/>`
 :`<path d="M${x-20} ${y-16} L${x+20} ${y+16} V${y-16} L${x-20} ${y+16} Z" fill="${NV}" stroke="#fff" stroke-width="3"/>`;
let coil='M300 560';for(let y=540;y>=170;y-=37){coil+=` L345 ${y} L300 ${y-18}`;}
BLUE['lng-process'] = {
 pill:'PETROLEUM', title:'How the <em>LNG Process</em> Works',
 svg:`<g class="part" id="feed"><path d="M30 660 H100 V560" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M30 660 H100 V566" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="absorber"><rect x="45" y="110" width="110" height="450" rx="44" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[200,260,320,380,440,500].map(y=>`<path d="M60 ${y} H140" stroke="${LB}" stroke-width="3"/>`).join('')}
  <path class="flow" d="M100 540 V130" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="gasline"><path d="M100 110 V60 H215 V560 H275" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M100 108 V60 H215 V560 H270" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="mche"><rect x="275" y="130" width="100" height="450" rx="40" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="${coil}" fill="none" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <path class="flow" d="${coil}" fill="none" stroke="#fff" stroke-width="2.5" style="--p:1.2s"/></g>
 <g class="part" id="loop"><path d="M325 580 V646 M363 690 H440 V160 H377" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M363 690 H440 V160 H380" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1s"/>
  <path class="flow" d="M360 165 V565 M325 584 V646" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1s"/>
  ${bow(440,330,true)}
  <circle cx="325" cy="690" r="40" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:1s">${[0,60,120,180,240,300].map(a=>{const[p,q]=P(325,690,30,a);return `<path d="M325 690 L${p.toFixed(1)} ${q.toFixed(1)}" stroke="#fff" stroke-width="5"/>`;}).join('')}</g></g>
 <g class="part" id="product"><path d="M325 130 V60 H560 V200" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M325 128 V60 H560 V196" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>${bow(470,60,false)}</g>
 <g class="part" id="tank"><path d="M500 540 V210 Q650 140 800 210 V540 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M525 520 V225 Q650 170 775 225 V520 Z" fill="none" stroke="${LB}" stroke-width="3"/>
  <rect x="528" y="320" width="244" height="197" fill="${TL}"/>
  ${txt(650,410,'LNG',28)}${txt(650,450,'−162 °C',28)}</g>
 <g class="part" id="bog"><path d="M740 182 V90 H965" fill="none" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M740 182 V90 H950" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="ship"><path d="M800 470 H880 V582" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M800 470 H880 V578" fill="none" stroke="#fff" stroke-width="3" style="--p:1.2s"/>
  <circle cx="775" cy="625" r="38" fill="${TL}" stroke="${LB}" stroke-width="4"/><circle cx="880" cy="625" r="38" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="922" y="585" width="40" height="45" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M690 630 H975 L945 720 H715 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>`,
 labels:[[30,722,'Feed gas',50,660,'start'],[190,30,'Amine absorber',120,130,'start'],[395,742,'Compressor',362,700,'start'],
         [455,615,'Exchanger',372,500,'start'],[830,250,'LNG tank',780,300,'start'],[850,40,'Boil off gas',850,90,'middle'],[832,756,'LNG carrier',832,700,'middle']],
 steps:[['Feed gas is cleaned first: <b>amine</b> absorbs CO₂ to below about 50 ppm, so nothing freezes in the cold section.',['feed','absorber']],
        ['Gas at 50 to 70 bar is cooled by a <b>refrigerant loop</b> in a cryogenic exchanger until it is liquid at <b>−162 °C</b>.',['gasline','mche','loop']],
        ['LNG is stored near atmospheric pressure, kept cold by its own <b>boil off</b>, then shipped in an <b>LNG carrier</b>.',['product','tank','bog','ship']]],
 fact:['LNG takes 1/600 of gas volume','450 ÷ 0.75 = 600: one 170 000 m³ cargo gives about 102 million m³ of gas.'],
 end:'Pretreatment, C3MR and cascade liquefaction, storage, shipping, regasification and a cargo volume example.',
 caption:'How natural gas becomes LNG: cleaning, cryogenic liquefaction at minus 162 °C, storage and shipping.',
 tags:['#LNG','#NaturalGas','#PetroleumEngineering','#GasProcessing','#ZentaEngineering']};
})();
