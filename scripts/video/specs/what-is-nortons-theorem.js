// Video spec for /electrical-engineering/what-is-nortons-theorem/. Facts from the article only (solved example).
// Top: 24 V source, R1 = 6 ohm series, R2 = 12 ohm shunt, R3 = 2 ohm series to A; A and B shorted: I_N = 2.67 A.
// Conventional current leaves the + terminal; source current 3.11 A, short current 2.67 A, R2 0.44 A (dash speed follows current).
// Bottom: Norton equivalent, 2.67 A source (arrow up) in parallel with R_N = 6 ohm and load RL = 6 ohm: 1.33 A each.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const zh=(x1,x2,y)=>{let d=`M${x1} ${y}`;const n=6,w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+w*(i+.25)} ${y-20} L${x1+w*(i+.75)} ${y+20}`;return d+` L${x2} ${y}`;};
const zv=(x,y1,y2)=>{let d=`M${x} ${y1}`;const n=6,w=(y2-y1)/n;for(let i=0;i<n;i++)d+=` L${x+20} ${y1+w*(i+.25)} L${x-20} ${y1+w*(i+.75)}`;return d+` L${x} ${y2}`;};
const W=`stroke="${LB}" stroke-width="6" fill="none" stroke-linejoin="round"`;
const R=`stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"`;
const bat=(x,y)=>`<path d="M${x-50} ${y-30} H${x+50}" stroke="#fff" stroke-width="8"/><path d="M${x-26} ${y} H${x+26}" stroke="#fff" stroke-width="12"/><path d="M${x-50} ${y+30} H${x+50}" stroke="#fff" stroke-width="8"/><path d="M${x-26} ${y+60} H${x+26}" stroke="#fff" stroke-width="12"/>`;
const term=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#F5B800"/>`;
BLUE['what-is-nortons-theorem'] = {
 pill:'ELECTRICAL', title:"How <em>Norton's Theorem</em> Works",
 svg:`<g class="part" id="wires"><path d="M100 165 V90 H190 M350 90 H520 M680 90 H820 M820 330 H100 V255 M420 90 V140 M420 280 V330" ${W}/></g>
 <g class="part" id="src">${bat(100,180)}${T(165,175,'+',34,'start','#F5B800')}${T(165,240,'24 V',28,'start')}</g>
 <g class="part" id="r1"><path d="${zh(190,350,90)}" ${R}/>${T(270,52,'R1 = 6 Ω',28)}</g>
 <g class="part" id="r2"><path d="${zv(420,140,280)}" ${R}/>${T(452,220,'R2 = 12 Ω',28,'start')}</g>
 <g class="part" id="r3"><path d="${zh(520,680,90)}" ${R}/>${T(600,52,'R3 = 2 Ω',28)}</g>
 <g class="part" id="short"><path d="M820 90 V330" stroke="#ff7a59" stroke-width="8"/>${term(820,90)}${term(820,330)}${T(850,100,'A',30,'start','#F5B800')}${T(850,340,'B',30,'start','#F5B800')}${T(795,220,'I<tspan font-size="20">N</tspan> = 2.67 A',30,'end','#ff7a59')}
  <path class="flow" d="M428 90 H820 V330 H428" stroke="#fff" stroke-width="4" fill="none" style="--p:.6s"/></g>
 <g class="part" id="itop"><path class="flow" d="M100 158 V90 H412" stroke="#fff" stroke-width="4" fill="none" style="--p:.5s"/><path class="flow" d="M412 330 H100 V262" stroke="#fff" stroke-width="4" fill="none" style="--p:.5s"/>
  <path class="flow" d="M420 98 V136 M420 284 V322" stroke="#fff" stroke-width="4" fill="none" style="--p:2.4s"/></g>
 <path d="M500 395 V445" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>
 <g class="part" id="eqv"><path d="M150 535 V480 H700 V540 M700 660 V720 H150 V665 M420 480 V540 M420 660 V720" ${W}/>
  <circle cx="150" cy="600" r="62" fill="${NV}" stroke="#fff" stroke-width="6"/><path d="M150 640 V572" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>
  ${term(600,480)}${term(600,720)}${T(600,462,'A',30,'middle','#F5B800')}${T(600,758,'B',30,'middle','#F5B800')}
  <path d="${zv(700,540,660)}" ${R}/>${T(732,598,'RL',28,'start')}${T(732,632,'6 Ω',28,'start')}
  <path class="flow" d="M150 530 V480 H700 V536 M700 664 V720 H150 V670 M420 480 V536 M420 664 V720" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="in">${T(230,590,'I<tspan font-size="20">N</tspan>',30,'start','#F5B800')}${T(230,630,'2.67 A',30,'start','#F5B800')}</g>
 <g class="part" id="rn"><path d="${zv(420,540,660)}" ${R}/>${T(452,598,'R<tspan font-size="20">N</tspan>',30,'start','#F5B800')}${T(452,632,'6 Ω',30,'start','#F5B800')}</g>`,
 labels:[],
 steps:[['Any linear circuit seen from <b>A and B</b> acts like a current source <b>I<sub>N</sub></b> in parallel with <b>R<sub>N</sub></b>.',['wires','eqv']],
        ['Short A and B: the current in the short is <b>I<sub>N</sub> = 2.67 A</b>.',['src','r1','r2','r3','short','itop','in']],
        ['Turn the source off: 6 parallel 12 is 4 Ω, plus R3 gives <b>R<sub>N</sub> = 6 Ω</b>.',['r1','r2','r3','rn']]],
 fact:['I<sub>L</sub> = I<sub>N</sub> × R<sub>N</sub> ÷ (R<sub>N</sub> + R<sub>L</sub>)','A 6 Ω load takes 1.33 A and the most power.'],
 end:'The four steps, a solved 24 V example, three loads compared, dependent sources and AC circuits.',
 caption:"How does Norton's theorem work? Any linear network becomes one current source and one resistor.",
 tags:['#NortonsTheorem','#CircuitAnalysis','#ElectricalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
