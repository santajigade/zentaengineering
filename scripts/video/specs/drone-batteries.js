// Video spec for /aerospace-engineering/drone-batteries/. Facts from the article only.
// 4S LiPo pack: four cells in series (minus left, plus right). Conventional current in flight leaves the pack
// positive, goes through the ESCs to the motor and returns on the negative lead; inside the pack it runs cell to cell
// left to right. Five balance taps (pack minus, three junctions, pack plus) go down to the balance plug.
(()=>{
const T=(x,y,t,s=26,w=800)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="${w}" font-size="${s}">${t}</text>`;
const cx=[60,250,440,630];
const cells=cx.map((x,i)=>`<rect x="${x}" y="260" width="150" height="110" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${T(x+75,308,'Cell '+(i+1),26,800)}${T(x+75,345,'3.7 V',24,700)}${T(x+16,288,'−',24,800)}${T(x+134,288,'+',24,800)}`).join('');
const taps=[45,230,420,610,805];
BLUE['drone-batteries'] = {
 pill:'AEROSPACE', title:'How <em>Drone Batteries</em> Work',
 svg:`<g class="part" id="cells">${cells}<path d="M210 315 H250 M400 315 H440 M590 315 H630" stroke="${LB}" stroke-width="7"/>
  <path class="flow" d="M210 315 H250 M400 315 H440 M590 315 H630" stroke="#fff" stroke-width="4" style="--p:.8s"/></g>
 <g class="part" id="leads"><path d="M780 315 H830 V220" fill="none" stroke="#e5654f" stroke-width="9"/>
  <path d="M760 120 H30 V315 H60" fill="none" stroke="${LB}" stroke-width="9"/>
  <path class="flow" d="M780 315 H830 V226" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s"/>
  <path class="flow" d="M760 120 H30 V315 H60" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s"/></g>
 <g class="part" id="esc"><rect x="760" y="80" width="200" height="140" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(860,160,'ESCs',30)}</g>
 <g class="part" id="motor"><path d="M880 220 V550 M900 220 V550 M920 220 V550" stroke="${LB}" stroke-width="4"/>
  <circle cx="900" cy="600" r="50" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw"><path d="M830 600 H970" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="900" cy="600" r="10" fill="${LB}"/></g></g>
 <g class="part" id="bal">${taps.map(x=>`<path d="M${x} 315 V520" stroke="#F5B800" stroke-width="4"/><circle cx="${x}" cy="315" r="8" fill="#F5B800"/>`).join('')}
  <rect x="20" y="520" width="790" height="64" rx="10" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${T(415,562,'Balance plug: 5 pins to the charger',26,700)}</g>`,
 labels:[[260,205,'4 × 3.7 V = 14.8 V nominal',260,258,'middle'],[400,75,'Main lead, negative',400,116,'middle'],[740,232,'Main lead, positive',830,272,'end'],[985,715,'Motor and propeller',900,652,'end']],
 steps:[['Four <b>3.7 V</b> cells in series make a <b>4S</b> pack: 14.8 V nominal, 16.8 V full.',['cells']],
        ['The <b>C rating</b> sets maximum current: 25C × 5.2 Ah = <b>130 A</b> for the motors.',['leads','esc','motor']],
        ['The <b>balance lead</b> taps every cell, so the charger stops each one at <b>4.2 V</b>.',['bal']]],
 fact:['t = f × Ah ÷ I','4S 5200 mAh, 80% used, 18 A hover: about 14 minutes.'],
 end:'Pack voltage, C rating, LiPo, LiHV and Li-ion cells, safe charging, air travel limits and a worked flight time example.',
 caption:'What do 4S, 5200 mAh and 25C on a drone battery mean? Voltage, current and flight time explained.',
 tags:['#DroneBatteries','#LiPo','#UAV','#EngineeringStudents','#ZentaEngineering']};
})();
