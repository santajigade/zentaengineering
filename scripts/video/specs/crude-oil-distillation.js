// Video spec for /petroleum-engineering/crude-oil-distillation/. Facts from the article only.
// Crude enters the electrostatic desalter, is heated in a fired furnace coil, enters the flash zone near the bottom
// of the atmospheric column; vapours rise through trays (cooler at the top), products drawn by boiling range;
// atmospheric residue from the bottom goes to the vacuum column, which gives VGO and vacuum residue.
(()=>{
const txt=(x,y,t,s=24,a='start',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const pipe=(d,sp,m='url(#ahw)')=>`<path d="${d}" stroke="${LB}" stroke-width="12" fill="none" stroke-linejoin="round"/><path class="flow" d="${d}" stroke="#fff" stroke-width="5" fill="none" style="--p:${sp}s" marker-end="${m}"/>`;
const trays=[110,170,230,290,350,410,470,530].map(y=>`<path d="M${y%120===50?444:450} ${y} H${y%120===50?540:546}" stroke="${LB}" stroke-width="4"/>`).join('');
BLUE['crude-oil-distillation'] = {
 pill:'PETROLEUM', title:'How <em>Crude Oil Distillation</em> Works',
 svg:`<g class="part" id="desalter"><rect x="90" y="560" width="140" height="80" rx="40" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   <path d="M118 588 H202 M118 612 H202" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 8"/>
   ${pipe('M0 600 H84',1)}${txt(6,580,'Crude',24)}</g>
 <g class="part" id="furnace"><rect x="260" y="440" width="120" height="220" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   <path d="M280 640 q8 -30 16 0 M310 640 q8 -30 16 0 M340 640 q8 -30 16 0" class="pulse" stroke="#F5B800" stroke-width="6" fill="none" stroke-linecap="round"/>
   ${pipe('M230 600 H262',1,'none')}
   <path d="M262 600 H360 V560 H280 V520 H360 V480" stroke="#fff" stroke-width="5" fill="none" class="flow" style="--p:1s"/>
   ${pipe('M360 480 H405 V575 H426',1)}</g>
 <g class="part" id="column"><rect x="430" y="40" width="130" height="680" rx="50" fill="${NV}" opacity=".95" stroke="${LB}" stroke-width="5"/>${trays}
   <path class="flow" d="M470 570 V80 M520 570 V80" stroke="#fff" stroke-width="5" stroke-linecap="round" style="stroke-dasharray:3 26;--p:1.4s"/>
   <path class="flow" d="M495 90 V560" stroke="#F5B800" stroke-width="4" stroke-linecap="round" style="stroke-dasharray:3 22;--p:1.8s"/>
   ${txt(495,640,'FLASH',24,'middle')}${txt(495,668,'ZONE',24,'middle')}</g>
 <g class="part" id="products">${pipe('M495 40 V22 H950',1.2)}${txt(580,58,'Gas + naphtha 30 to 180 °C',24)}
   ${pipe('M560 150 H950',1.2)}${txt(580,184,'Kerosene 150 to 250 °C',24)}
   ${pipe('M560 280 H950',1.2)}${txt(580,314,'Diesel 230 to 350 °C',24)}</g>
 <g class="part" id="residue">${pipe('M495 720 V745 H760 V650 H786',1.4)}${txt(590,680,'Residue',24)}${txt(590,708,'above 350 °C',24)}</g>
 <g class="part" id="vacuum"><rect x="790" y="440" width="180" height="270" rx="50" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   <rect x="815" y="470" width="130" height="50" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="815" y="620" width="130" height="50" fill="${TL}" stroke="${LB}" stroke-width="3"/>
   ${txt(880,566,'VACUUM',24,'middle')}${txt(880,596,'COLUMN',24,'middle')}
   ${pipe('M880 440 V412 H985',1.2)}${txt(985,398,'VGO 350 to 550 °C',24,'end')}
   ${pipe('M880 710 V738 H985',1.2)}</g>`,
 labels:[[160,520,'Desalter',160,556,'middle'],[320,722,'Furnace',320,664,'middle'],[40,300,'Atmospheric column',430,330,'start']],
 steps:[['Desalted crude is preheated, then a <b>furnace</b> heats it to about <b>350 to 380 °C</b> and partly vaporises it.',['desalter','furnace']],
        ['Vapours rise through <b>30 to 50 trays</b> and cool; naphtha, kerosene and diesel are drawn off by <b>boiling range</b>.',['column','products']],
        ['The <b>vacuum column</b> splits the residue into gas oils and vacuum residue <b>without cracking</b>.',['residue','vacuum']]],
 fact:['°API = 141.5 ÷ SG − 131.5','A crude with SG 0.85 is 35 °API, a light crude.'],
 end:'Desalting, the furnace, both columns, fractions and boiling ranges, and an API and yield example.',
 caption:'From crude to petrol, kerosene and diesel: how a refinery crude distillation unit splits oil by boiling range.',
 tags:['#CrudeOil','#Refinery','#Distillation','#PetroleumEngineering','#ZentaEngineering']};
})();
