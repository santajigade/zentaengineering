// Video spec for /computer-science/unit-testing-best-practices/. Facts from the article only.
// Five test inputs flow into ma_to_percent (range check, then scale or raise); results are checked on the right.
// Bottom: total coverage with one test (67%) and with five boundary tests (100%).
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,c='#fff',p='1s')=>`<path class="flow" d="${d}" fill="none" stroke="${c}" stroke-width="4" marker-end="url(${c==='#fff'?'#ahw':'#ah'})" style="--p:${p}"/>`;
const ys=[230,300,370,440,510];
const ins=['12 mA','4 mA','20 mA','3.9 mA','20.1 mA'];
const outs=['50%','0%','100%','ValueError','ValueError'];
const chip=(x,y,t,f)=>`<rect x="${x}" y="${y-28}" width="200" height="56" rx="12" fill="${f}" stroke="${LB}" stroke-width="3"/>${txt(x+100,y+9,t,26)}`;
BLUE['unit-testing-best-practices'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Unit Testing</em> Works',
 svg:`<g class="part" id="inputs">${ys.map((y,i)=>chip(30,y,ins[i],i===0?TL:NV)).join('')}
  ${ys.map(y=>fl(`M234 ${y} H294`,'#fff','.8s')).join('')}</g>
 <g class="part" id="func"><rect x="300" y="190" width="400" height="360" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${txt(500,236,'ma_to_percent()',30,'#F5B800')}
  <path d="M440 275 L550 330 L440 385 L330 330 Z" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(440,339,'IN RANGE?',24)}
  ${fl('M552 330 H586','#fff','.6s')}<rect x="590" y="305" width="100" height="50" rx="10" fill="#e5654f" stroke="#fff" stroke-width="3"/>${txt(640,339,'RAISE',24)}
  ${txt(566,300,'NO',24,LB)}
  ${fl('M440 387 V426','#fff','.6s')}<rect x="360" y="430" width="160" height="56" rx="10" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(440,467,'SCALE %',24)}
  ${txt(470,416,'YES',24,LB,'start')}</g>
 <g class="part" id="outputs">${ys.map(y=>fl(`M704 ${y} H764`,'#fff','.8s')).join('')}
  ${ys.map((y,i)=>chip(770,y,outs[i],i>2?'#8a3b30':TL)).join('')}</g>
 <g class="part" id="cov1">${txt(30,636,'1 TEST',26,'#fff','start')}<rect x="200" y="606" width="700" height="44" rx="8" fill="none" stroke="${LB}" stroke-width="3"/>
  <rect x="200" y="606" width="469" height="44" rx="8" fill="#F5B800"/>${txt(690,639,'67%',28,'#fff','start')}</g>
 <g class="part" id="cov2">${txt(30,704,'5 TESTS',26,'#fff','start')}<rect x="200" y="674" width="700" height="44" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  ${txt(550,707,'100%',28)}</g>`,
 labels:[[130,150,'Test inputs',130,200,'middle'],[870,150,'Results',870,200,'middle']],
 steps:[['Each test runs <b>Arrange, Act, Assert</b>: set up inputs, make one call, check the result.',['inputs','func']],
        ['One test at <b>12 mA</b> passes, but the raise line never runs: only <b>67%</b> coverage.',['func','cov1']],
        ['Tests at <b>4, 12, 20, 3.9 and 20.1 mA</b> reach <b>100%</b> and check both limits.',['inputs','outputs','cov2']]],
 fact:['67% to 100% coverage','Five boundary tests check both limits of the 4 to 20 mA scaler.'],
 end:'Small tests, boundary inputs, branch coverage, brittle and flaky tests, and a checklist for your next change.',
 caption:'One green test is not enough. Unit testing best practices with a worked Python example.',
 tags:['#UnitTesting','#SoftwareTesting','#Python','#ComputerScience','#ZentaEngineering']};
})();
