// Video spec for /soil-moisture-sensors/. Facts from the article only.
// Soil cross section with three sensors: TDR (pulse travels down the rods, reflects at the open ends, echo returns),
// capacitance probe (fringing field between two ring electrodes reaches into the soil), and a tensiometer
// (water leaves through the ceramic cup into drying soil, the gauge reads the suction).
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const G=260;
let dots='';const rnd=(i)=>{const v=Math.sin(i*12.9898)*43758.5453;return v-Math.floor(v);};
for(let i=0;i<70;i++){const x=40+920*rnd(i+1),y=G+20+460*rnd(i+101);
 if(Math.abs(x-170)<70||Math.abs(x-500)<120||Math.abs(x-830)<70)continue;dots+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3+4*rnd(i+7)).toFixed(1)}" fill="#c9a66b" fill-opacity="0.45"/>`;}
const gx=830,gy=110;
let ticks='';for(let a=150;a<=390;a+=30){const [x1,y1]=P(gx,gy,40,a),[x2,y2]=P(gx,gy,50,a);ticks+=`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;}
BLUE['soil-moisture-sensors'] = {
 pill:'AGRICULTURAL', title:'How <em>Soil Moisture Sensors</em> Work',
 svg:`<g class="part" id="soil"><rect x="30" y="${G}" width="940" height="480" fill="#8a6d3b" fill-opacity="0.28"/>${dots}
  <path d="M30 ${G}H970" stroke="#c9a66b" stroke-width="6"/></g>
 <g class="part" id="tdr"><rect x="60" y="60" width="220" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${txt(170,117,'TDR unit',30)}
  <path d="M170 150V205M130 205H210M130 205V${G}M210 205V${G}" stroke="${LB}" stroke-width="5" fill="none"/>
  <rect x="123" y="${G}" width="14" height="400" fill="#cfe9f7" stroke="${LB}" stroke-width="3"/><rect x="203" y="${G}" width="14" height="400" fill="#cfe9f7" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M108 290V620" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.7s"/>
  <path class="flow" d="M232 620V290" stroke="#F5B800" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:.7s"/>
  ${txt(96,470,'Pulse',26,'end')}${txt(246,470,'Echo',26,'start','#F5B800')}</g>
 <g class="part" id="cap"><rect x="480" y="220" width="40" height="440" rx="18" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="472" y="420" width="56" height="26" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="472" y="530" width="56" height="26" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <g class="pulse" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="10 8">
   <path d="M528 438C590 450 590 526 528 538"/><path d="M528 430C650 444 650 532 528 546"/>
   <path d="M472 438C410 450 410 526 472 538"/><path d="M472 430C350 444 350 532 472 546"/></g></g>
 <g class="part" id="tens"><circle cx="${gx}" cy="${gy}" r="58" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="${ticks}" stroke="#fff" stroke-width="4"/><path d="M${gx} ${gy}L${gx-30} ${gy-30}" stroke="#F5B800" stroke-width="6" stroke-linecap="round"/><circle cx="${gx}" cy="${gy}" r="7" fill="#fff"/>
  ${txt(gx,gy+40,'kPa',22)}
  <rect x="812" y="168" width="36" height="440" fill="${NV}" stroke="${LB}" stroke-width="5"/><rect x="818" y="172" width="24" height="434" fill="${TL}"/>
  <ellipse cx="830" cy="640" rx="36" ry="42" fill="#e8d3a8" stroke="${LB}" stroke-width="4"/>
  <g fill="none" stroke="#fff" stroke-width="5"><path class="flow" d="M868 640H950" marker-end="url(#ahw)" style="--p:1.4s"/><path class="flow" d="M792 640H710" marker-end="url(#ahw)" style="--p:1.4s"/></g></g>`,
 labels:[[300,340,'TDR probe',218,340,'start'],[500,195,'Capacitance probe',500,222,'middle'],[740,122,'Vacuum gauge',774,110,'end'],
         [370,732,'Ring electrodes',474,546,'middle'],[970,732,'Ceramic cup',852,672,'end']],
 steps:[['A <b>TDR probe</b> times a pulse down its rods and back. Water, with a permittivity of about 80, slows it most.',['tdr']],
        ['A <b>capacitance probe</b> uses the soil as its dielectric, so the oscillator frequency shifts with water content.',['cap']],
        ['As soil dries, water leaves a <b>tensiometer</b> through its <b>ceramic cup</b>. It reads tension up to about 80 kPa.',['tens']]],
 fact:['K<sub>a</sub> = (c t / 2L)²','Water permittivity is about 80, dry soil minerals about 3 to 5.'],
 end:'TDR, capacitance, resistance blocks, tensiometers, neutron probes, calibration, installation and a worked TDR example.',
 caption:'TDR, capacitance and tensiometer: how soil moisture sensors tell a grower when to irrigate.',
 tags:['#SoilMoisture','#Irrigation','#PrecisionAgriculture','#AgriculturalEngineering','#ZentaEngineering']};
})();
