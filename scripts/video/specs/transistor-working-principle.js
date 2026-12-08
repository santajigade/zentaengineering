// Video spec for /transistor-working-principle/. Facts from the article only.
// NPN cross section in common emitter: wide N+ emitter, thin P base, large N collector. VBE battery
// forward biases BE (+ on base), VCC makes the collector more positive (BC reverse biased, wider depletion).
// White dots are electrons: they move emitter to collector; a few recombine in the base and leave by the base lead
// toward the + side of VBE. Conventional current is the opposite way (not drawn).
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const dots=(d,p='1.1s',w=14)=>`<path class="flow" d="${d}" stroke="#fff" stroke-width="${w}" fill="none" style="stroke-dasharray:0 30;stroke-linecap:round;--p:${p}"/>`;
// battery: long plate (+) and short plate (-), vertical, centred at (x,y), + on top
const batt=(x,y,L=0)=>`<path d="M${x} ${y-40} V${y-12} M${x} ${y+12} V${y+40}" stroke="${LB}" stroke-width="4"/>
 <path d="M${x-34} ${y-12} H${x+34}" stroke="#fff" stroke-width="6"/><path d="M${x-18} ${y+12} H${x+18}" stroke="#fff" stroke-width="9"/>
 ${txt(L?x-44:x+44,y-6,'+',30,'#fff',L?'end':'start')}${txt(L?x-44:x+44,y+34,'−',30,'#fff',L?'end':'start')}`;
BLUE['transistor-working-principle'] = {
 pill:'ELECTRONICS', title:'How a <em>Transistor</em> Works',
 svg:`<g class="part" id="wires"><path d="M90 330 H45 V725 H955 V330 H910" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M455 470 V725" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(70,312,'E',30,'#fff')}${txt(930,312,'C',30,'#fff')}${txt(482,530,'B',30,'#fff','start')}</g>
 <g class="part" id="emitter"><rect x="90" y="170" width="330" height="300" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(255,215,'N+',30)}</g>
 <g class="part" id="base"><rect x="420" y="170" width="70" height="300" fill="#c98a3a" stroke="${LB}" stroke-width="4"/>${txt(455,215,'P',30)}</g>
 <g class="part" id="collector"><rect x="490" y="170" width="420" height="300" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(740,215,'N',30)}</g>
 <g class="part" id="depl"><rect x="490" y="172" width="60" height="296" fill="#fff" opacity=".14"/><path d="M550 172 V468" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <rect x="410" y="172" width="10" height="296" fill="#fff" opacity=".14"/></g>
 <g class="part" id="vbe">${batt(455,630)}${txt(395,638,'V<tspan baseline-shift="sub" font-size="20">BE</tspan>',28,'#fff','end')}</g>
 <g class="part" id="vcc">${batt(955,560,1)}${txt(870,568,'V<tspan baseline-shift="sub" font-size="20">CC</tspan>',28,'#fff','end')}</g>
 <g class="part" id="electrons">${[265,320,375,425].map(y=>dots(`M110 ${y} H895`)).join('')}</g>
 <g class="part" id="ib">${dots('M130 448 H440 Q455 448 455 470 V575','1.1s',12)}</g>`,
 labels:[[90,60,'Emitter',200,180,'start'],[455,60,'Thin base',455,180,'middle'],[930,60,'Collector',780,180,'end'],
         [710,660,'Depletion region',530,455,'middle'],[60,600,'Electrons',150,425,'start']],
 steps:[['The base emitter junction is <b>forward biased</b>, about 0.6 to 0.7 V, so the emitter <b>injects electrons</b>.',['emitter','vbe','electrons']],
        ['The base is thin and lightly doped, so only a few electrons recombine. They form the small <b>base current</b>.',['base','ib']],
        ['The reverse biased <b>collector junction</b> sweeps the rest into the collector as <b>I<sub>C</sub></b>.',['collector','depl','vcc']]],
 fact:['I<sub>C</sub> ≈ β I<sub>B</sub>','β is typically about 50 to 300 for small signal transistors.'],
 end:'Construction, current equations, operating regions and a solved transistor switch example.',
 caption:'How does a small base current control a big collector current? The BJT working principle in 22 seconds.',
 tags:['#Transistor','#BJT','#ElectronicsEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
