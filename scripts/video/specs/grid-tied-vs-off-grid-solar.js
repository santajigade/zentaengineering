// Video spec for /grid-tied-vs-off-grid-solar/. Facts from the article only.
// Hybrid layout in daytime: PV DC to the hybrid inverter, AC to the loads and exported to the grid, DC charging the battery.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="12" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const cells=()=>{let s='';for(let r=0;r<4;r++)for(let c=0;c<6;c++){const yb=336+r*36, x=160+(448-yb)*0.5+c*46;s+=`<path d="M${x} ${yb} h40 l14 -28 h-40 z" fill="${NV}" stroke="${LB}" stroke-width="2"/>`;}return s;};
BLUE['grid-tied-vs-off-grid-solar'] = {
 pill:'RENEWABLE', title:'How <em>Grid-Tied, Off-Grid and Hybrid</em> Solar Work',
 svg:`<g class="part" id="sun"><circle class="pulse" cx="140" cy="110" r="52" fill="#F5B800"/>
  ${[0,1,2].map(i=>`<path class="flow" d="M${200+i*40} ${130+i*12} L${270+i*60} ${290}" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" marker-end="url(#ah)" style="--p:.8s"/>`).join('')}</g>
 <g class="part" id="panel"><path d="M150 448 L222 304 H514 L442 448 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${cells()}
  <path d="M300 448 V560 M420 448 V560 M260 560 H460" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="dc">${fl('M470 420 H560 V380 H600')}${txt(540,450,'DC',24)}</g>
 <g class="part" id="inv"><rect x="600" y="300" width="150" height="160" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(645,345,'DC',22)}<path d="M615 410 L735 350" stroke="${LB}" stroke-width="3"/>${txt(705,440,'AC',22)}</g>
 <g class="part" id="batt"><rect x="615" y="560" width="120" height="84" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="637" y="546" width="22" height="14" fill="${LB}"/><rect x="691" y="546" width="22" height="14" fill="${LB}"/>
  ${txt(675,612,'DC',22)}${fl('M675 460 V540','.9s')}</g>
 <g class="part" id="load"><path d="M800 290 V215 L870 160 L940 215 V290 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="852" y="235" width="36" height="55" fill="${TL}" stroke="${LB}" stroke-width="3"/>${fl('M750 330 H870 V296','.9s')}</g>
 <g class="part" id="grid"><path d="M900 680 L930 420 L960 680 M912 580 H948 M906 630 H954 M880 440 H980 M890 480 H970" fill="none" stroke="${LB}" stroke-width="5"/>
  ${fl('M750 420 H812 V560 H900','.9s')}</g>`,
 labels:[[30,250,'Sunlight',180,170],[110,640,'PV array',300,470,'middle'],[675,250,'Hybrid inverter',675,300,'middle'],[480,700,'Battery',615,610,'middle'],[985,120,'Loads',905,190,'end'],[985,380,'Grid',932,425,'end']],
 steps:[['<b>Grid-tied:</b> no battery. Loads use solar first and the surplus is <b>exported to the grid</b>.',['panel','inv','load','grid']],
        ['<b>Off-grid:</b> a battery carries the load, sized for the <b>worst month</b> and days of autonomy.',['panel','dc','batt']],
        ['<b>Hybrid:</b> grid plus battery. In an outage it separates from the grid and backs up the loads.',['inv','batt','load']]],
 fact:['C = E × N ÷ (η × DoD)','4.8 kWh a day for 2 days needs about 13.0 kWh of battery.'],
 end:'Power flow, outages, battery and array sizing, and a worked off-grid example.',
 caption:'Grid-tied, off-grid or hybrid solar? How each one handles surplus power and a power cut.',
 tags:['#SolarPV','#OffGridSolar','#RenewableEnergy','#EngineeringStudents','#ZentaEngineering']};
})();
