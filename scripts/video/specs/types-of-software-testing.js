// Video spec for /types-of-software-testing/. Facts from the article only.
// Test pyramid: many fast unit tests at the base, fewer integration tests, few slow end to end tests at the top.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,c='#fff',p='1s')=>`<path class="flow" d="${d}" fill="none" stroke="${c}" stroke-width="4" marker-end="url(${c==='#fff'?'#ahw':'#ah'})" style="--p:${p}"/>`;
const sq=(x,y)=>`<rect class="pulse" x="${x}" y="${y}" width="26" height="26" rx="5" fill="#fff" stroke="${LB}" stroke-width="2"/>`;
const hw=y=>(y-40)*290/670;
const band=(y1,y2,f)=>`<path d="M${330-hw(y1)} ${y1} H${330+hw(y1)} L${330+hw(y2)} ${y2} H${330-hw(y2)} Z" fill="${f}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>`;
BLUE['types-of-software-testing'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Software Testing</em> Works',
 svg:`<g class="part" id="base">${band(480,710,TL)}${txt(330,555,'UNIT',34)}
  ${Array.from({length:14},(_,i)=>sq(166+(i%7)*48,575+Math.floor(i/7)*40)).join('')}${txt(330,690,'MANY, FAST',26,NV)}</g>
 <g class="part" id="mid">${band(265,470,NV)}${txt(330,350,'INTEGRATION',30)}
  ${[0,1,2,3].map(i=>sq(258+i*40,385)).join('')}</g>
 <g class="part" id="top">${band(40,255,NV)}${txt(330,200,'E2E',30)}${sq(317,215)}</g>
 <g class="part" id="e2eico"><path d="M440 150 H680" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/>
  <rect x="690" y="40" width="280" height="200" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M690 80 H970" stroke="${LB}" stroke-width="3"/>
  ${[720,745,770].map(x=>`<circle cx="${x}" cy="60" r="8" fill="${LB}"/>`).join('')}
  ${[[740,'1'],[830,'2'],[920,'3']].map(([x,n])=>`<circle cx="${x}" cy="160" r="30" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(x,170,n,26)}`).join('')}
  ${fl('M772 160 H794','#fff','.7s')}${fl('M862 160 H884','#fff','.7s')}</g>
 <g class="part" id="intico"><path d="M520 370 H680" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/>
  <rect x="690" y="310" width="140" height="120" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(760,380,'APP',30)}
  <path d="M880 320 V420 A45 14 0 0 0 970 420 V320" fill="${NV}" stroke="${LB}" stroke-width="4"/><ellipse cx="925" cy="320" rx="45" ry="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(925,385,'DB',26)}${fl('M832 350 H872','#fff','.6s')}${fl('M878 400 H838','#F5B800','.6s')}</g>
 <g class="part" id="unitico"><path d="M600 600 H680" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/>
  <rect x="690" y="540" width="140" height="120" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(760,612,'f(x)',34)}
  <rect x="870" y="555" width="100" height="90" rx="10" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>${txt(920,610,'MOCK',24)}
  ${fl('M866 600 H836','#fff','.6s')}</g>`,
 labels:[[985,495,'Real database',925,450,'end'],[985,735,'Test double',920,648,'end']],
 steps:[['<b>Unit tests</b> check one function or class in isolation, with dependencies replaced by <b>test doubles</b>.',['base','unitico']],
        ['<b>Integration tests</b> check that real components work together, such as the app with its <b>database</b>.',['mid','intico']],
        ['<b>System</b> and <b>end to end</b> tests drive the whole app like a user. Keep them few: they are slow.',['top','e2eico']]],
 fact:['Many unit, few E2E tests','The test pyramid keeps feedback fast and failures easy to diagnose.'],
 end:'Unit, integration, system and acceptance tests, the test pyramid, black and white box, and a test design example.',
 caption:'Unit, integration, system and acceptance testing and the test pyramid, explained in one picture.',
 tags:['#SoftwareTesting','#UnitTesting','#QA','#ComputerScience','#ZentaEngineering']};
})();
