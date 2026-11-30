// Video spec for /how-solar-pv-systems-work/. Facts from the article only.
// Grid-tied PV: sunlight on the modules, DC to the inverter, AC through the meter to the grid.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="12" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const cells=()=>{let s='';for(let r=0;r<4;r++)for(let c=0;c<6;c++){const yb=336+r*36, x=160+(448-yb)*0.5+c*46;s+=`<path d="M${x} ${yb} h40 l14 -28 h-40 z" fill="${NV}" stroke="${LB}" stroke-width="2"/>`;}return s;};
BLUE['how-solar-pv-systems-work'] = {
 pill:'RENEWABLE', title:'How <em>Solar PV Systems</em> Work',
 svg:`<g class="part" id="sun"><circle class="pulse" cx="140" cy="110" r="52" fill="#F5B800"/>
  ${[0,1,2].map(i=>`<path class="flow" d="M${200+i*40} ${130+i*12} L${270+i*60} ${290}" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" marker-end="url(#ah)" style="--p:.8s"/>`).join('')}</g>
 <g class="part" id="panel"><path d="M150 448 L222 304 H514 L442 448 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${cells()}
  <path d="M300 448 V560 M420 448 V560 M260 560 H460" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="dc">${fl('M470 420 H560 V380 H600')}${txt(540,450,'DC',24)}</g>
 <g class="part" id="inv"><rect x="600" y="300" width="150" height="160" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(645,345,'DC',22)}<path d="M615 410 L735 350" stroke="${LB}" stroke-width="3"/>${txt(705,440,'AC',22)}</g>
 <g class="part" id="ac">${fl('M750 380 H800 V552','.9s')}<rect x="770" y="560" width="60" height="64" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/>${txt(800,599,'kWh',18)}</g>
 <g class="part" id="grid"><path d="M900 680 L930 420 L960 680 M912 580 H948 M906 630 H954 M880 440 H980 M890 480 H970" fill="none" stroke="${LB}" stroke-width="5"/>
  ${fl('M830 592 H900','.9s')}</g>`,
 labels:[[30,250,'Sunlight',180,170],[110,640,'PV modules',300,470,'middle'],[675,250,'Inverter + MPPT',675,300,'middle'],[700,700,'Meter',785,622,'end'],[960,380,'Grid',930,425,'end']],
 steps:[['Sunlight creates electron and hole pairs at the <b>p-n junction</b>. This <b>photovoltaic effect</b> drives DC current.',['sun','panel']],
        ['Modules in series form <b>strings</b> that raise the voltage, commonly to <b>600 to 1500 V DC</b>.',['panel','dc']],
        ['The <b>inverter</b> tracks the maximum power point and converts DC to <b>grid synchronised AC</b>.',['inv','ac','grid']]],
 fact:['E = P<sub>peak</sub> × H × PR','A 5.4 kWp array with 1800 h and PR 0.80 gives about 7776 kWh a year.'],
 end:'The photovoltaic effect, cell to array, grid-tied, off-grid and hybrid systems and an energy example.',
 caption:'How does sunlight become grid power? Solar cells, strings and the inverter in one simple diagram.',
 tags:['#SolarPV','#RenewableEnergy','#SolarPower','#EngineeringStudents','#ZentaEngineering']};
})();
