// Video spec for /ship-electrical-power-system/. Facts from the article only.
// Single line diagram: DG1 to DG3 and a shaft generator feed the main switchboard bus (with a bus tie breaker).
// The bus feeds large motors and a 440/230 V transformer to a distribution board, and the emergency switchboard
// through the interconnector. The emergency generator feeds the emergency switchboard and its essential loads.
// Shore power connects to the main switchboard. Power flows from the sources down to the loads.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const RD='#ff7a6b';
const gen=(x,y,t,f)=>`<circle cx="${x}" cy="${y}" r="52" fill="${f}" stroke="${LB}" stroke-width="4"/>${txt(x,y+10,t,28)}`;
const brk=(x,y)=>`<rect x="${x-13}" y="${y-13}" width="26" height="26" fill="${NV}" stroke="#fff" stroke-width="3"/>`;
const GX=[100,250,400,560];
BLUE['ship-electrical-power-system'] = {
 pill:'MARINE', title:'How a <em>Ship Electrical Power System</em> Works',
 svg:`<g class="part" id="gens">${gen(100,140,'DG1',TL)}${gen(250,140,'DG2',TL)}${gen(400,140,'DG3',TL)}${gen(560,140,'SG',NV)}
  ${GX.map(x=>`<path d="M${x} 192V290" stroke="${LB}" stroke-width="5"/>${brk(x,240)}`).join('')}
  ${GX.map(x=>`<path class="flow" d="M${x} 192V290" stroke="#fff" stroke-width="3" style="--p:.9s"/>`).join('')}</g>
 <g class="part" id="bus"><path d="M40 300H650" stroke="${LB}" stroke-width="14"/>
  <rect x="306" y="284" width="38" height="32" fill="${NV}" stroke="#fff" stroke-width="4"/>
  ${txt(480,350,'MSB 440 V',26)}</g>
 <g class="part" id="shore"><path d="M650 300H730" stroke="${LB}" stroke-width="5"/>
  <rect x="730" y="250" width="200" height="100" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(830,292,'Shore',26)}${txt(830,326,'power',26)}</g>
 <g class="part" id="motors">
  ${[100,250].map(x=>`<path d="M${x} 307V440" stroke="${LB}" stroke-width="5"/><circle cx="${x}" cy="495" r="52" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(x,505,'M',34)}
  <g class="spin-cw" style="--p:1.6s"><path d="M${x} 457V470 M${x+38} 495H${x+25} M${x} 533V520 M${x-38} 495H${x-25}" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
  <path class="flow" d="M${x} 307V440" stroke="#fff" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="tx"><path d="M400 307V380" stroke="${LB}" stroke-width="5"/>
  <circle cx="400" cy="415" r="34" fill="none" stroke="#fff" stroke-width="5"/><circle cx="400" cy="463" r="34" fill="none" stroke="#fff" stroke-width="5"/>
  <path d="M400 497V560" stroke="${LB}" stroke-width="5"/>
  <rect x="345" y="560" width="110" height="80" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(400,595,'DB',26)}${txt(400,626,'230 V',24)}
  <path class="flow" d="M400 307V380 M400 497V560" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="inter"><path d="M560 307V600H640" fill="none" stroke="${LB}" stroke-width="5"/>${brk(560,450)}
  <path class="flow" d="M560 307V600H640" fill="none" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="esb"><path d="M630 610H970" stroke="${RD}" stroke-width="14"/>
  ${[690,800,910].map(x=>`<path d="M${x} 617V680" stroke="${RD}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M${x} 617V680" stroke="#fff" stroke-width="3"/>`).join('')}
  ${txt(800,728,'Essential loads',26,RD)}</g>
 <g class="part" id="eg"><circle cx="880" cy="470" r="52" fill="#6b2a2a" stroke="${RD}" stroke-width="4"/>${txt(880,480,'EG',28)}
  <path d="M880 522V603" stroke="${RD}" stroke-width="5"/><path class="flow" d="M880 522V603" stroke="#fff" stroke-width="3"/>
  <circle class="pulse" cx="880" cy="470" r="62" fill="none" stroke="#fff" stroke-width="3"/></g>`,
 labels:[[640,60,'Generators',600,100,'start'],[325,222,'Bus tie',325,284,'middle'],[970,395,'Emergency gen.',930,445,'end'],
         [520,710,'Interconnector',590,600,'middle'],[40,620,'Motors',85,550,'start'],[470,500,'440/230 V',435,450,'start']],
 steps:[['Diesel and shaft generators feed the <b>main switchboard</b> at 440 V or 690 V, split by a <b>bus tie</b>.',['gens','bus']],
        ['It supplies large <b>motors</b>, and <b>transformers</b> step down to 230 V for lighting and small power.',['motors','tx']],
        ['After a blackout the <b>emergency generator</b> starts and supplies essential services within <b>45 s</b>.',['eg','esb','inter']]],
 fact:['I = P ÷ (√3 × V × pf)','1550 kW on three 900 kW sets is 57%, about 850 A per generator.'],
 end:'Generators, switchboards, insulated neutral, load sharing, blackout recovery and shore power.',
 caption:'No grid at sea: how a ship makes, shares and protects its own electrical power.',
 tags:['#MarineEngineering','#ShipElectrical','#Switchboard','#EmergencyGenerator','#ZentaEngineering']};
})();
