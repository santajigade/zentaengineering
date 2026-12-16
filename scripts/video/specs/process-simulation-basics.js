// Video spec for /process-simulation-basics/. Facts from the article only.
// Flowsheet: fresh feed 100 kmol/h A, mixer, reactor 50 % per pass, separator, splitter 90 % recycle and 10 % purge, recycle torn at the tear block.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="18" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['process-simulation-basics'] = {
 pill:'CHEMICAL', title:'How <em>Process Simulation</em> Works',
 svg:`<g class="part" id="feed">${fl('M30 280 H128')}${txt(75,238,'100 kmol/h',22)}</g>
 <g class="part" id="mixer"><circle cx="180" cy="280" r="52" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(180,289,'MIX',26)}</g>
 <g class="part" id="link1">${fl('M232 280 H300')}${fl('M500 280 H620')}</g>
 <g class="part" id="reactor"><rect x="300" y="200" width="200" height="160" rx="16" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(400,270,'REACTOR',28)}${txt(400,315,'50% per pass',24)}</g>
 <g class="part" id="separator"><rect x="620" y="150" width="140" height="300" rx="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(690,295,'SEP',30)}</g>
 <g class="part" id="product">${fl('M760 200 H970')}</g>
 <g class="part" id="splitter">${fl('M690 450 V528','.8s')}<path d="M690 530 L740 580 L690 630 L640 580 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${fl('M740 580 H970')}${txt(860,630,'10%',26)}</g>
 <g class="part" id="recycle">${fl('M640 580 H520')}${fl('M380 580 H180 V336','1.4s')}${txt(275,630,'R',30)}</g>
 <g class="part" id="tear"><rect x="380" y="540" width="140" height="80" rx="12" fill="${NV}" stroke="#F5B800" stroke-width="4" stroke-dasharray="14 8"/>${txt(450,590,'TEAR',28,'#F5B800')}</g>`,
 labels:[[34,420,'Feed',70,290,'start'],[180,120,'Mixer',180,224,'middle'],[400,120,'Reactor',400,196,'middle'],[690,90,'Separator',690,146,'middle'],[970,140,'Product B',880,192,'end'],[970,700,'Purge',900,590,'end'],[450,710,'Recycle guess',450,624,'middle']],
 steps:[['The solver <b>guesses</b> the torn recycle stream R, then calculates each unit in order.',['tear','mixer','reactor']],
        ['One pass gives <b>g(R) = 0.45 × (100 + R)</b>. Direct substitution needs <b>12 passes</b>.',['separator','splitter','recycle']],
        ['<b>Wegstein</b> uses the slope between passes: q = −0.818 lands on <b>R = 81.82 kmol/h</b>.',['tear']]],
 fact:['R = 81.82 kmol/h','Reactor feed 181.82, purge 9.09, overall conversion 90.9 percent.'],
 end:'Sequential modular and equation oriented solvers, property packages, tear streams and Wegstein.',
 caption:'Why does a recycle loop need a guess? Here is how a process simulator converges one.',
 tags:['#ProcessSimulation','#ChemicalEngineering','#DWSIM','#EngineeringStudents','#ZentaEngineering']};
})();
