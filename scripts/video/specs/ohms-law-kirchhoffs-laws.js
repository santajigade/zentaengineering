// Video spec for /electrical-engineering/ohms-law-kirchhoffs-laws/. Facts from the article only (worked example).
// 12 V source, R1 = 4 ohm in series with R2 = 6 ohm parallel R3 = 12 ohm. Conventional current leaves the + terminal,
// 1.5 A through R1, splits at node A into 1.0 A (R2) and 0.5 A (R3), rejoins at node B and returns to the - terminal.
// Dash speed is proportional to current: 1.5 A fastest, 0.5 A slowest.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const zh=(x1,x2,y)=>{let d=`M${x1} ${y}`;const n=6,w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+w*(i+.25)} ${y-22} L${x1+w*(i+.75)} ${y+22}`;return d+` L${x2} ${y}`;};
const zv=(x,y1,y2)=>{let d=`M${x} ${y1}`;const n=6,w=(y2-y1)/n;for(let i=0;i<n;i++)d+=` L${x+22} ${y1+w*(i+.25)} L${x-22} ${y1+w*(i+.75)}`;return d+` L${x} ${y2}`;};
const W=`stroke="${LB}" stroke-width="6" fill="none" stroke-linejoin="round"`;
BLUE['ohms-law-kirchhoffs-laws'] = {
 pill:'ELECTRICAL', title:"How <em>Ohm's Law and Kirchhoff's Laws</em> Work",
 svg:`<g class="part" id="wires"><path d="M120 330 V110 H300 M500 110 H860 V250 M860 470 V650 H120 V430 M600 110 V250 M600 470 V650" ${W}/></g>
 <g class="part" id="src"><path d="M70 330 H170" stroke="#fff" stroke-width="8"/><path d="M95 365 H145" stroke="#fff" stroke-width="12"/><path d="M70 400 H170" stroke="#fff" stroke-width="8"/><path d="M95 430 H145" stroke="#fff" stroke-width="12"/>
  ${t(190,320,'+',34,'start','#F5B800')}${t(190,450,'12 V',30,'start')}</g>
 <g class="part" id="r1"><path d="${zh(300,500,110)}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>${t(400,72,'R1 = 4 Ω',28)}${t(400,175,'6 V',28,'middle','#F5B800')}</g>
 <g class="part" id="r2"><path d="${zv(600,250,470)}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>${t(640,350,'R2 = 6 Ω',28,'start')}${t(640,388,'6 V',28,'start','#F5B800')}</g>
 <g class="part" id="r3"><path d="${zv(860,250,470)}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>${t(900,350,'R3 =',28,'start')}${t(900,388,'12 Ω',28,'start')}</g>
 <g class="part" id="nodes"><circle cx="600" cy="110" r="14" fill="#F5B800"/><circle cx="600" cy="650" r="14" fill="#F5B800"/>${t(600,70,'A',32,'middle','#F5B800')}${t(600,705,'B',32,'middle','#F5B800')}</g>
 <g class="part" id="imain"><path class="flow" d="M120 300 V110 H292 M508 110 H592" stroke="#fff" stroke-width="4" fill="none" style="--p:.6s"/><path class="flow" d="M592 650 H120 V440" stroke="#fff" stroke-width="4" fill="none" style="--p:.6s"/>
  <path d="M190 110 H250" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>${t(220,160,'1.5 A',28,'middle','#F5B800')}</g>
 <g class="part" id="i2"><path class="flow" d="M600 118 V245 M600 475 V642" stroke="#fff" stroke-width="4" fill="none" style="--p:.9s"/><path d="M570 150 V205" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>${t(548,190,'1.0 A',28,'end','#F5B800')}</g>
 <g class="part" id="i3"><path class="flow" d="M608 110 H860 V245 M860 475 V650 H608" stroke="#fff" stroke-width="4" fill="none" style="--p:1.8s"/><path d="M890 150 V205" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>${t(910,190,'0.5 A',28,'start','#F5B800')}</g>
 <g class="part" id="loop"><path class="pulse" d="M290 240 H530 V560 H290 Z" fill="none" stroke="#F5B800" stroke-width="4" stroke-dasharray="14 10" rx="20"/>${t(410,410,'KVL loop',28,'middle','#F5B800')}</g>`,
 labels:[[40,560,'Source',120,500,'start'],[960,40,'Node A: KCL',612,104,'end'],[960,740,'Node B',614,654,'end']],
 steps:[["Ohm's law, <b>V = I × R</b>: 12 V across 4 + 4 = 8 Ω drives <b>1.5 A</b> from the source.",['src','r1','imain']],
        ['<b>KCL</b> at node A: <b>1.5 A</b> in equals 1.0 A through R2 plus 0.5 A through R3 out.',['nodes','i2','i3']],
        ['<b>KVL</b> around the loop: the 12 V rise minus <b>6 V</b> on R1 and 6 V on R2 equals zero.',['loop','r1','r2']]],
 fact:['V = I × R','KCL: current in equals current out. KVL: loop voltages sum to zero.'],
 end:'Ohm\'s law, KCL and KVL, series and parallel resistors, a fully checked worked example and their limits.',
 caption:"How do Ohm's law and Kirchhoff's laws work? V = IR, current in equals current out, and loop voltages sum to zero.",
 tags:['#ElectricalEngineering','#OhmsLaw','#Kirchhoff','#CircuitAnalysis','#ZentaEngineering']};
})();
