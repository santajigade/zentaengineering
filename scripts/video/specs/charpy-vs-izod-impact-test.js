// Video spec for /materials-engineering/charpy-vs-izod-impact-test/. Facts from the article only.
// Left: Charpy from above, 6 px per mm (55 x 10 bar, notch opposite the striker). Right: Izod from the side,
// 6 px per mm (75 x 10 bar, notch at grip level 28 mm from the top, struck 22 mm above it on the notched face).
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['charpy-vs-izod-impact-test'] = {
 pill:'MATERIALS', title:'How <em>Charpy vs Izod</em> Tests Work',
 svg:`<g class="part" id="heads">${T(235,60,'CHARPY',38)}${T(765,60,'IZOD',38)}${T(235,100,'from above',26,'middle',LB)}${T(765,100,'from the side',26,'middle',LB)}<path d="M500 40V720" stroke="${LB}" stroke-width="2.5" stroke-dasharray="8 8"/></g>
 <g class="part" id="cbar"><path d="M40 240H115V315H40ZM355 240H430V315H355Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M70 315H228L235 327L242 315H400V375H70Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="chit"><path d="M212 500L228 383H242L258 500Z" fill="#fff"/><path class="flow" d="M235 640V520" stroke="#F5B800" stroke-width="7" fill="none"/>
  <path d="M215 548L235 520L255 548" fill="none" stroke="#F5B800" stroke-width="7"/></g>
 <g class="part" id="ibar"><path d="M655 338H735V620H655ZM795 338H875V620H795Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M735 170H795V620H735V345L747 338L735 331Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${T(695,500,'Vise',26)}${T(835,500,'Vise',26)}</g>
 <g class="part" id="ihit"><path d="M640 180L731 199V213L640 232Z" fill="#fff"/><path class="flow" d="M530 206H620" stroke="#F5B800" stroke-width="7" fill="none"/>
  <path d="M596 186L624 206L596 226" fill="none" stroke="#F5B800" stroke-width="7"/></g>`,
 labels:[[235,185,'Notch',235,318,'middle'],[330,470,'Striker',246,440,'start'],[235,700,'Bar 55 mm','','','middle'],[525,300,'Notch',738,338,'start'],[765,700,'Bar 75 mm','','','middle']].filter(l=>l[3]!==''),
 steps:[['Both tests break a <b>notched bar</b> with one pendulum swing and read the <b>absorbed energy</b> in joules.',['cbar','ibar']],
        ['<b>Charpy</b> rests the bar on two supports and strikes it <b>opposite the notch</b>.',['cbar','chit']],
        ['<b>Izod</b> clamps the bar upright and strikes the <b>notched face</b>, 22 mm above the notch.',['ibar','ihit']]],
 fact:['Cold bars: use Charpy','ASTM E23 allows 5 s from bath to blow. Izod is done at room temperature.'],
 end:'Specimen sizes, standards, the energy formula worked out and a one minute choice table.',
 caption:'Charpy vs Izod: same notch, same pendulum idea, so why can only one of them be run cold?',
 tags:['#CharpyTest','#IzodTest','#MaterialsTesting','#MaterialsEngineering','#ZentaEngineering']};
})();
