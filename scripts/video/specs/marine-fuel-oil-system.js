// Video spec for /marine-fuel-oil-system/. Facts from the article only.
// Schematic: settling tank, separator, two service tanks; fuel from the service tank in use goes to the supply pump
// (about 4 bar), venting box, circulating pump (10 bar), heater and filter to the engine; surplus returns to the venting box.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const pipe=d=>`<path d="${d}" stroke="${LB}" stroke-width="8" fill="none" stroke-linejoin="round"/>`;
const fl=(d,p='1s')=>`<path class="flow" d="${d}" stroke="#ff9a62" stroke-width="4" fill="none" style="--p:${p}"/>`;
const pump=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="42" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-cw" style="--p:1.2s"><path d="M${cx} ${cy-30} V${cy+30} M${cx-30} ${cy} H${cx+30}" stroke="#fff" stroke-width="6"/></g>`;
BLUE['marine-fuel-oil-system'] = {
 pill:'MARINE', title:'How a <em>Marine Fuel Oil System</em> Works',
 svg:`
 <g class="part" id="pipes">${pipe('M210 185 H270 M440 185 H470 V125 H510 M470 185 V245 H510')}
  ${pipe('M710 125 H760 V330 H90 V518 M710 245 H760')}
  ${pipe('M132 560 H175 M315 560 H348 M432 560 H470 M600 560 H640 M730 560 H830')}
  ${pipe('M900 450 V410 H245 V500')}</g>
 <g class="part" id="settling"><rect x="40" y="110" width="170" height="150" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${txt(125,178,'Settling',28)}${txt(125,212,'tank',28)}</g>
 <g class="part" id="separator"><rect x="270" y="145" width="170" height="80" rx="40" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${txt(355,194,'Separator',28)}</g>
 <g class="part" id="tanks"><rect x="510" y="80" width="200" height="90" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="510" y="200" width="200" height="90" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${txt(610,134,'Service tank 1',24)}${txt(610,254,'Service tank 2',24)}</g>
 <g class="part" id="topflow">${fl('M210 185 H270','1.4s')}${fl('M440 185 H470 V125 H510','1.4s')}${fl('M470 185 V245 H510','1.4s')}</g>
 <g class="part" id="supply">${pump(90,560)}${txt(108,490,'4 bar',28,'#ff9a62','start')}</g>
 <g class="part" id="venting"><rect x="175" y="500" width="140" height="120" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${txt(245,553,'Venting',26)}${txt(245,585,'box',26)}</g>
 <g class="part" id="supplyflow">${fl('M710 125 H760 V330 H90 V518')}${fl('M710 245 H760')}${fl('M132 560 H175')}</g>
 <g class="part" id="circ">${pump(390,560)}${txt(390,490,'10 bar',28,'#ff9a62')}</g>
 <g class="part" id="heater"><rect x="470" y="515" width="130" height="90" rx="8" fill="#a8432a" stroke="${LB}" stroke-width="5"/>${txt(535,569,'Heater',26)}</g>
 <g class="part" id="filter"><rect x="640" y="525" width="90" height="70" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>${txt(685,569,'Filter',24)}</g>
 <g class="part" id="engine"><rect x="830" y="450" width="140" height="220" rx="12" fill="${TL}" stroke="${LB}" stroke-width="5"/>${txt(900,568,'Engine',30)}</g>
 <g class="part" id="loopflow">${fl('M315 560 H348')}${fl('M432 560 H470')}${fl('M600 560 H640')}${fl('M730 560 H830')}
  ${fl('M900 450 V410 H245 V500','1.6s')}${txt(600,395,'Surplus returns',24,'#fff')}</g>`,
 labels:[[30,715,'Supply pump',90,602,'start'],[480,715,'Circulating pump',390,602,'middle'],[970,715,'Fuel pumps',900,670,'end']],
 steps:[['The <b>separator</b> cuts cat fines from <b>80 ppm</b> to <b>15 ppm</b>, then fuel fills <b>two service tanks</b>.',['settling','separator','tanks','topflow']],
        ['The <b>supply pump</b> holds about <b>4 bar</b>, so fuel does not gasify in the <b>venting box</b>.',['supply','venting','supplyflow']],
        ['The <b>circulating pump</b> at <b>10 bar</b> drives fuel through the <b>heater</b> and filter; surplus returns.',['circ','heater','filter','engine','loopflow']]],
 fact:['Each service tank: 8 h at MCR','SOLAS asks for two service tanks for each fuel type.'],
 end:'Tanks, separators, the booster loop, a sizing example and a safe changeover to distillate.',
 caption:'From bunker tank to injector: how a marine fuel oil system cleans, pressurises and heats heavy fuel.',
 tags:['#MarineEngineering','#MarineEngineer','#HeavyFuelOil','#ShipEngineRoom','#ZentaEngineering']};
})();
