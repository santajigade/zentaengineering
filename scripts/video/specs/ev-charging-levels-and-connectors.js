// Video spec for /renewable-energy/ev-charging-levels-and-connectors/. Facts from the article only.
// Schematic: grid AC feeds an AC charger (Level 1 or 2) and a DC fast charger. AC goes through the car's onboard
// charger (AC to DC) to the battery; the DC charger rectifies off-board and feeds the battery directly.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const sine=(x,y)=>`<path d="M${x} ${y} q15 -26 30 0 t30 0" fill="none" stroke="#fff" stroke-width="4"/>`;
BLUE['ev-charging-levels-and-connectors'] = {
 pill:'RENEWABLE ENERGY', title:'How <em>EV Charging Levels</em> Work',
 svg:`<g class="part" id="grid">${box(30,40,240,100)}${t(150,85,'Grid AC',28)}${sine(120,115)}
  <path d="M70 140 V600" stroke="${LB}" stroke-width="8"/></g>
 <g class="part" id="car"><rect x="400" y="230" width="570" height="450" rx="60" fill="none" stroke="${LB}" stroke-width="5" stroke-dasharray="18 10"/>
  <circle cx="500" cy="690" r="38" fill="${NV}" stroke="${LB}" stroke-width="5"/><circle cx="870" cy="690" r="38" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(920,280,'Car',26,'end')}</g>
 <g class="part" id="ac">${box(120,270,210,150,TL)}${t(225,330,'Level 1/2',26)}${t(225,370,'AC charger',26)}
  <path d="M70 345 H120" stroke="${LB}" stroke-width="8"/>
  <path d="M330 345 H470" stroke="${LB}" stroke-width="10"/><path class="flow" d="M70 345 H120 M330 345 H470" stroke="#fff" stroke-width="4" style="--p:.9s"/></g>
 <g class="part" id="obc">${box(470,280,230,130,TL)}${t(585,335,'Onboard',26)}${t(585,375,'charger',26)}
  <path d="M700 345 H835 V450" fill="none" stroke="${LB}" stroke-width="10"/><path class="flow" d="M700 345 H835 V450" fill="none" stroke="#fff" stroke-width="4" style="--p:.9s"/></g>
 <g class="part" id="dc">${box(120,520,210,160,NV)}${t(225,585,'DC fast',26)}${t(225,625,'Rectifier',26)}
  <path d="M70 600 H120" stroke="${LB}" stroke-width="8"/>
  <path d="M330 600 H720" stroke="#F5B800" stroke-width="12"/><path class="flow" d="M70 600 H120 M330 600 H720" stroke="#fff" stroke-width="4" style="--p:.45s"/></g>
 <g class="part" id="bat">${box(720,450,230,170,NV)}<g class="pulse">${[0,1,2,3].map(i=>`<rect x="${745+i*48}" y="525" width="36" height="70" fill="${TL}"/>`).join('')}</g>${t(835,500,'Battery',26)}</g>`,
 labels:[[420,190,'AC: 1.4 to 22 kW',400,345,'start'],[410,480,'DC: 50 to 350+ kW',500,595,'start']],
 steps:[['On <b>AC</b>, a Level 1 socket (1.4 to 2.3 kW) or a Level 2 wallbox (3.7 to 22 kW) feeds the car.',['grid','ac']],
        ['The car\'s <b>onboard charger</b> turns AC into DC for the battery, and limits power to typically 7.4 to 11 kW.',['obc','bat']],
        ['<b>DC fast</b> chargers, 50 to 350 kW or more, rectify off-board and feed the <b>battery</b> directly.',['dc','bat']]],
 fact:['t ≈ E × ΔSoC ÷ (P × η)','A 60 kWh car, 20 to 80%: about 3.6 h on AC, 23 min on DC.'],
 end:'AC vs DC, Level 1, Level 2 and DC fast charging, Type 1, Type 2, CCS, CHAdeMO, NACS and GB/T, and a charging time example.',
 caption:'Level 1, Level 2 or DC fast: where the AC from the grid becomes DC decides how fast an EV charges.',
 tags:['#ElectricVehicles','#EVCharging','#DCFastCharging','#RenewableEnergy','#ZentaEngineering']};
})();
