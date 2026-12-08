// Video spec for /electrical-engineering/thevenins-theorem/. Facts from the article only (solved example).
// Top: 24 V source, R1 = 6 ohm series, R2 = 3 ohm shunt, R3 = 2 ohm series to A and B, load RL = 4 ohm.
// With the load: source current 3 A, R2 carries 2 A, load 1 A (conventional current leaves the + terminal; dash speed follows current).
// Bottom: Thevenin equivalent Vth = 8 V in series with Rth = 4 ohm, same 1 A in RL.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const zh=(x1,x2,y)=>{let d=`M${x1} ${y}`;const n=6,w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+w*(i+.25)} ${y-20} L${x1+w*(i+.75)} ${y+20}`;return d+` L${x2} ${y}`;};
const zv=(x,y1,y2)=>{let d=`M${x} ${y1}`;const n=6,w=(y2-y1)/n;for(let i=0;i<n;i++)d+=` L${x+20} ${y1+w*(i+.25)} L${x-20} ${y1+w*(i+.75)}`;return d+` L${x} ${y2}`;};
const W=`stroke="${LB}" stroke-width="6" fill="none" stroke-linejoin="round"`;
const R=`stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"`;
const bat=(x,y)=>`<path d="M${x-50} ${y-30} H${x+50}" stroke="#fff" stroke-width="8"/><path d="M${x-26} ${y} H${x+26}" stroke="#fff" stroke-width="12"/><path d="M${x-50} ${y+30} H${x+50}" stroke="#fff" stroke-width="8"/><path d="M${x-26} ${y+60} H${x+26}" stroke="#fff" stroke-width="12"/>`;
const term=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="13" fill="#F5B800"/>${T(x,y-24,s,30,'middle','#F5B800')}`;
BLUE['thevenins-theorem'] = {
 pill:'ELECTRICAL', title:"How <em>Thevenin's Theorem</em> Works",
 svg:`<g class="part" id="wires"><path d="M100 165 V90 H190 M350 90 H520 M680 90 H880 V140 M880 280 V330 H100 V255 M420 90 V140 M420 280 V330" ${W}/></g>
 <g class="part" id="src">${bat(100,180)}${T(165,175,'+',34,'start','#F5B800')}${T(165,240,'24 V',28,'start')}</g>
 <g class="part" id="r1"><path d="${zh(190,350,90)}" ${R}/>${T(270,52,'R1 = 6 Ω',28)}</g>
 <g class="part" id="r2"><path d="${zv(420,140,280)}" ${R}/>${T(452,220,'R2 = 3 Ω',28,'start')}</g>
 <g class="part" id="r3"><path d="${zh(520,680,90)}" ${R}/>${T(600,52,'R3 = 2 Ω',28)}</g>
 <g class="part" id="ab">${term(780,90,'A')}<circle cx="780" cy="330" r="13" fill="#F5B800"/>${T(780,372,'B',30,'middle','#F5B800')}</g>
 <g class="part" id="rl"><path d="${zv(880,140,280)}" ${R}/>${T(912,220,'RL',28,'start')}${T(912,254,'4 Ω',28,'start')}</g>
 <g class="part" id="itop"><path class="flow" d="M100 158 V90 H412" stroke="#fff" stroke-width="4" fill="none" style="--p:.45s"/><path class="flow" d="M412 330 H100 V262" stroke="#fff" stroke-width="4" fill="none" style="--p:.45s"/>
  <path class="flow" d="M420 98 V136 M420 284 V322" stroke="#fff" stroke-width="4" fill="none" style="--p:.7s"/>
  <path class="flow" d="M428 90 H880 V136 M880 284 V330 H428" stroke="#fff" stroke-width="4" fill="none" style="--p:1.4s"/></g>
 <path d="M500 395 V445" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>
 <g class="part" id="eqv"><path d="M100 555 V480 H300 M460 480 H880 V530 M880 670 V720 H100 V645" ${W}/>${term(780,480,'A')}<circle cx="780" cy="720" r="13" fill="#F5B800"/>${T(750,706,'B',30,'end','#F5B800')}
  ${bat(100,570)}${T(165,565,'+',34,'start','#F5B800')}<path d="${zv(880,530,670)}" ${R}/>${T(912,610,'RL',28,'start')}${T(912,644,'4 Ω',28,'start')}
  <path class="flow" d="M100 548 V480 H880 V526 M880 674 V720 H100 V652" stroke="#fff" stroke-width="4" fill="none" style="--p:1.4s"/>${T(620,530,'1.0 A',28,'middle','#F5B800')}</g>
 <g class="part" id="vth">${T(165,630,'Vth = 8 V',30,'start','#F5B800')}</g>
 <g class="part" id="rth"><path d="${zh(300,460,480)}" ${R}/>${T(380,442,'Rth = 4 Ω',30,'middle','#F5B800')}</g>`,
 labels:[],
 steps:[['Any linear circuit seen from <b>A and B</b> acts like one source <b>Vth</b> in series with one resistance <b>Rth</b>.',['wires','ab','eqv']],
        ['Remove the load: <b>Vth</b> is the open circuit voltage, 24 × 3 ÷ (6 + 3) = <b>8 V</b>.',['src','r1','r2','vth']],
        ['Short the source: R1 parallel R2, plus R3, gives <b>Rth</b> = 2 + 2 = <b>4 Ω</b>.',['r1','r2','r3','rth']]],
 fact:['I<sub>L</sub> = V<sub>th</sub> ÷ (R<sub>th</sub> + R<sub>L</sub>)','Example: 8 V and 4 Ω give 1.0 A and 4.0 W in a 4 Ω load.'],
 end:'The step by step method, dependent sources, Norton form, maximum power transfer and a solved example.',
 caption:"How does Thevenin's theorem work? Any linear network becomes one source and one resistor.",
 tags:['#TheveninsTheorem','#CircuitAnalysis','#ElectricalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
