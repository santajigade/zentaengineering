// Video spec for /pipeline-leak-detection/. Facts from the article only.
// Pump at left pushes liquid along the pipe to a terminal. A leak nearer PT A sends pressure waves both ways to PT A and PT B, which report to SCADA.
(()=>{
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const wave=(d)=>`<path d="${d}" fill="none" stroke="#ff7a7a" stroke-width="6" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#ff7a7a" stroke-width="5" marker-end="url(#ah)" style="--p:.5s"/>`;
const pt=(x)=>`<path d="M${x} 395 V332" stroke="${LB}" stroke-width="5"/><circle cx="${x}" cy="310" r="22" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M${x} 310 L${x+12} 300" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
BLUE['pipeline-leak-detection'] = {
 pill:'PETROLEUM', title:'How <em>Pipeline Leak Detection</em> Works',
 svg:`<g class="part" id="pump"><circle cx="90" cy="420" r="45" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M70 395 L118 420 L70 445 Z" fill="#fff"/></g>
 <g class="part" id="pipe"><rect x="135" y="395" width="730" height="50" fill="${TL}" stroke="${LB}" stroke-width="4"/>${fl('M150 420 H850','1s')}</g>
 <g class="part" id="terminal"><rect x="865" y="350" width="90" height="140" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="scada"><path d="M230 288 V225 H380 M770 288 V225 H620" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  <rect x="380" y="200" width="240" height="50" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="500" y="234" text-anchor="middle" fill="#fff" font-size="26" font-weight="700">SCADA and CPM</text></g>
 <g class="part" id="pta">${pt(230)}</g>
 <g class="part" id="ptb">${pt(770)}</g>
 <g class="part" id="leak"><path class="pulse" d="M423 450 C410 472 406 486 423 498 C440 486 436 472 423 450 Z" fill="#ff7a7a"/></g>
 <g class="part" id="waves">${wave('M410 368 H255')}${wave('M436 368 H745')}</g>
 <g class="part" id="dims"><path d="M230 640 H770 M230 625 V655 M423 625 V655 M770 625 V655" stroke="${LB}" stroke-width="3"/>
  <text x="326" y="690" text-anchor="middle" fill="${LB}" font-size="28">x</text><text x="596" y="690" text-anchor="middle" fill="${LB}" font-size="28">L - x</text></g>`,
 labels:[[90,540,'Pump',90,467,'middle'],[160,300,'PT A',206,310,'end'],[840,300,'PT B',794,310,'start'],
         [600,322,'Pressure wave',600,362,'middle'],[330,545,'Leak',412,482,'end'],[680,545,'Flow',680,447,'middle'],
         [910,560,'Terminal',910,492,'middle']],
 steps:[['A leak makes the pressure fall suddenly. The drop travels both ways as a <b>pressure wave</b>.',['leak','waves']],
        ['<b>PT A</b> and <b>PT B</b> time stamp the drop. The <b>arrival time difference</b> gives the leak distance x.',['pta','ptb','scada','dims']],
        ['A <b>mass balance</b> compares flow in, flow out and <b>line pack</b> to catch slow leaks.',['pump','pipe','terminal']]],
 fact:['Leak at 21.5 km','A 60 km line, a = 1130 m/s, drop reaches A 15.0 s before B.'],
 end:'Internal CPM and external methods, pressure wave timing, a worked example and interview questions.',
 caption:'How do operators find a leak on a 60 km pipeline? Pressure wave timing and mass balance, explained.',
 tags:['#LeakDetection','#Pipelines','#OilAndGas','#PetroleumEngineering','#ZentaEngineering']};
})();
