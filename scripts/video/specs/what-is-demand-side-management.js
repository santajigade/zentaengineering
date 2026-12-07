// Video spec for /renewable-energy/what-is-demand-side-management/. Facts from the article only.
// Daily load curve of the worked example: 300 kW at night, 700 kW by day, 1000 kW from 18:00 to 22:00, 400 kW late.
// Load shifting moves the 300 kW evening batch load (4 h, 1200 kWh) into the 00:00 to 06:00 valley (+200 kW).
// Scale: x 100 + 35 px per hour, y 680 - 0.54 px per kW.
(()=>{
const T=(x,y,t,s=26,w=800,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="${w}" font-size="${s}">${t}</text>`;
BLUE['what-is-demand-side-management'] = {
 pill:'RENEWABLE', title:'How <em>Demand Side Management</em> Works',
 svg:`<g class="part" id="axes"><path d="M100 90 V680 H960" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M100 410 H940 M100 140 H940" stroke="${LB}" stroke-width="1.5" stroke-dasharray="8 10" opacity=".5"/>
  ${T(88,418,'500',24,700,'end')}${T(88,148,'1000',24,700,'end')}${T(88,688,'0',24,700,'end')}
  ${T(100,718,'0 h',24,700)}${T(310,718,'6 h',24,700)}${T(520,718,'12 h',24,700)}${T(730,718,'18 h',24,700)}${T(930,718,'24 h',24,700)}</g>
 <g class="part" id="curve"><path d="M100 680 V410 H310 V302 H870 V464 H940 V680 Z" fill="${TL}" opacity=".55"/>
  <path d="M100 410 H310 V302 H870 V464 H940" fill="none" stroke="${LB}" stroke-width="6"/>
  ${T(520,368,'Day 700 kW',26)}</g>
 <g class="part" id="peak"><g class="pulse"><rect x="730" y="140" width="140" height="162" fill="${NV}" stroke="#F5B800" stroke-width="5" stroke-dasharray="14 10"/></g>
  ${T(800,215,'300 kW',26)}${T(800,250,'4 h',24,700)}</g>
 <g class="part" id="valley"><rect x="100" y="410" width="210" height="108" fill="#F5B800"/>
  ${T(205,458,'+200 kW',26,800,'middle',NV)}${T(205,492,'6 h',24,700,'middle',NV)}
  <path d="M100 518 H310" stroke="${NV}" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="shift"><path d="M790 130 C 640 30, 320 30, 215 395" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M790 130 C 640 30, 320 30, 215 392" fill="none" stroke="#fff" stroke-width="4" style="--p:1s" marker-end="url(#ahw)"/></g>`,
 labels:[[520,240,'Peak 1000 to 700 kW',728,220,'middle'],[130,610,'Night 300 to 500 kW',205,520,'start']],
 steps:[['A load curve shows demand over a day. This plant peaks at <b>1000 kW</b> from 18:00 to 22:00.',['curve','peak']],
        ['<b>Load shifting</b> moves a 300 kW batch load for 4 h into the night, so night load rises to <b>500 kW</b>.',['shift','valley']],
        ['Same <b>15,000 kWh</b> a day, but the peak falls to <b>700 kW</b> and load factor rises from 0.625 to <b>0.893</b>.',['curve','axes']]],
 fact:['LF = Pavg ÷ Pmax','625 kW average: 0.625 before, 0.893 after the shift.'],
 end:'Six load shape objectives, load shifting steps, demand response programs, load factor and a worked peak shaving example.',
 caption:'Why do factories run some loads at night? Load shifting cuts the peak from 1000 kW to 700 kW with the same daily energy.',
 tags:['#DemandSideManagement','#LoadShifting','#EnergyManagement','#EngineeringStudents','#ZentaEngineering']};
})();
