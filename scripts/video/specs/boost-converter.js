// Video spec for /boost-converter/. Facts from the article only.
// Circuit: Vin (long plate +), series inductor L to the switch node, switch S from the switch node to ground,
// diode D from the switch node to the output, output capacitor C and load. Conventional current.
// Step 1 shows the ON state, step 2 the OFF state, then it alternates with a slowed 2 s period with D about 0.58: ON (first 58 percent), current Vin > L > S > ground
// while C feeds the load; OFF, current Vin > L > D > C and load > ground. Bottom: inductor current rises during ON, falls during OFF.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=`stroke="${LB}" stroke-width="5" fill="none"`;
let coil='M170 200';for(let i=0;i<4;i++)coil+=` a25 25 0 0 1 50 0`;
let zz='M860 300';for(let i=0;i<6;i++)zz+=` L${i%2?842:878} ${300+160*(i+0.5)/6}`;zz+=' L860 460';
// inductor current triangle: 3 periods, D = 0.583
let tri='',x=120;const P=280,D=0.583;tri=`M${x} 705`;for(let i=0;i<3;i++){tri+=` L${(x+P*D).toFixed(0)} 635 L${x+P} 705`;x+=P;}
let shade='';x=120;for(let i=0;i<3;i++){shade+=`<rect x="${x}" y="615" width="${(P*D).toFixed(0)}" height="100" fill="#F5B800" opacity=".13"/>`;x+=P;}
const ON=`<path d="M440 330V430" stroke="#fff" stroke-width="7"/><path class="flow" d="M90 366V200H440V560H90V396" fill="none" stroke="#F5B800" stroke-width="6" style="--p:.6s"/>
 <path class="flow" d="M700 362V200H860V560H700V398" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.6s"/>
 <rect x="770" y="40" width="200" height="56" rx="12" fill="#F5B800"/>${txt(870,79,'SWITCH ON',26,NV)}`;
const OFF=`<path d="M440 330L486 418" stroke="#fff" stroke-width="7"/><path class="flow" d="M90 366V200H860V560H90V396" fill="none" stroke="#fff" stroke-width="6" style="--p:.6s"/>
 <rect x="770" y="40" width="200" height="56" rx="12" fill="#fff"/>${txt(870,79,'SWITCH OFF',26,NV)}`;
BLUE['boost-converter'] = {
 pill:'ELECTRONICS', title:'How a <em>Boost Converter</em> Works',
 svg:`<style>.ph1{animation:ph1 2s linear infinite}@keyframes ph1{0%,57.9%{opacity:1}58.3%,100%{opacity:0}}
 .ph2{animation:ph2 2s linear infinite}@keyframes ph2{0%,57.9%{opacity:0}58.3%,100%{opacity:1}}
 .s1{animation:s1 22s linear both}@keyframes s1{0%,29.8%{opacity:1}30.2%,100%{opacity:0}}
 .s2{animation:s2 22s linear both}@keyframes s2{0%,29.8%{opacity:0}30.2%,46.2%{opacity:1}46.6%,100%{opacity:0}}
 .s3{animation:s3 22s linear both}@keyframes s3{0%,46.2%{opacity:0}46.6%,100%{opacity:1}}</style>
 <g class="part" id="src"><path d="M90 200V370 M90 392V560 H860" ${W}/><path d="M58 370H122" stroke="#fff" stroke-width="7"/><path d="M72 392H108" stroke="#fff" stroke-width="7"/>
  ${txt(132,392,'Vin',28,'#fff','start')}${txt(56,352,'+',28,'#fff','middle')}</g>
 <g class="part" id="ind"><path d="M90 200H170 M370 200H440" ${W}/><path d="${coil}" fill="none" stroke="#fff" stroke-width="6"/>${txt(270,150,'L',30)}</g>
 <g class="part" id="sw"><path d="M440 200V330 M440 430V560" ${W}/><circle cx="440" cy="330" r="7" fill="#fff"/><circle cx="440" cy="430" r="7" fill="#fff"/>
  ${txt(410,392,'S',30,'#fff','end')}</g>
 <g class="part" id="diode"><path d="M440 200H510 M570 200H700" ${W}/><path d="M510 166 L510 234 L570 200 Z" fill="${TL}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M570 166V234" stroke="#fff" stroke-width="6"/>${txt(540,150,'D',30)}</g>
 <g class="part" id="cap"><path d="M700 200V366 M700 394V560" ${W}/><path d="M660 366H740 M660 394H740" stroke="#fff" stroke-width="7"/>${txt(756,390,'C',30,'#fff','start')}</g>
 <g class="part" id="load"><path d="M700 200H860V300 M860 460V560" ${W}/><path d="${zz}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>${txt(900,390,'Load',26,'#fff','start')}
  <circle cx="440" cy="200" r="8" fill="#fff"/><circle cx="700" cy="200" r="8" fill="#fff"/><circle cx="440" cy="560" r="8" fill="#fff"/><circle cx="700" cy="560" r="8" fill="#fff"/></g>
 <g class="part" id="on"><g class="s1">${ON}</g><g class="s3"><g class="ph1">${ON}</g></g></g>
 <g class="part" id="off"><g class="s2">${OFF}</g><g class="s3"><g class="ph2">${OFF}</g></g></g>
 <g class="part" id="wave">${shade}<path d="M120 720H960" stroke="${LB}" stroke-width="3"/><path d="${tri}" fill="none" stroke="#F5B800" stroke-width="6" stroke-linejoin="round"/>
  ${txt(108,690,'i<tspan baseline-shift="sub" font-size="20">L</tspan>',30,'#fff','end')}</g>`,
 labels:[[270,95,'Inductor',270,176,'middle'],[560,95,'Diode',540,170,'middle'],[330,490,'Switch',436,440,'end']],
 steps:[['Switch <b>on</b>: the <b>inductor</b> current rises through S, while the <b>capacitor</b> alone supplies the load.',['ind','sw','on']],
        ['Switch <b>off</b>: the inductor keeps its current flowing, so <b>Vin and L in series</b> feed the output through D.',['diode','off']],
        ['The controller repeats this at f<sub>sw</sub> and adjusts the <b>duty cycle D</b> to hold the output.',['wave']]],
 fact:['V<sub>out</sub> = V<sub>in</sub> / (1 − D)','Example: 5 V to 12 V needs D = 1 − 5 / 12 = 0.583.'],
 end:'Circuit, volt-second balance, design equations, a 5 V to 12 V design example, losses and practical limits.',
 caption:'Store energy in an inductor, then release it on top of the input: how a boost converter steps DC up.',
 tags:['#BoostConverter','#PowerElectronics','#DCDC','#Electronics','#ZentaEngineering']};
})();
