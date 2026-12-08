// Video spec for /time-and-motion-study/. Facts from the article only.
// Motion study: bins in fixed places inside the normal reach area, both hands move together to the fixture.
// Time study: stopwatch (hand turns clockwise), observed 1.60 min x 110% rating = 1.76 min normal, x 1.15 = 2.02 min standard.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,c='#fff',p='1s')=>`<path class="flow" d="${d}" fill="none" stroke="${c}" stroke-width="5" marker-end="url(${c==='#fff'?'#ahw':'#ah'})" style="--p:${p}"/>`;
const box=(y,a,b,f)=>`<rect x="560" y="${y}" width="410" height="80" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>${txt(580,y+51,a,26,'#fff','start')}${txt(950,y+51,b,30,'#fff','end')}`;
BLUE['time-and-motion-study'] = {
 pill:'MANUFACTURING', title:'How <em>Time and Motion Study</em> Works',
 svg:`<g class="part" id="therb">${[['GRASP',30,100],['POSITION',280,100],['ASSEMBLE',30,180],['RELEASE',280,180]].map(([t,x,y])=>`<rect x="${x}" y="${y}" width="230" height="60" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>${txt(x+115,y+40,t,24)}`).join('')}</g>
 <g class="part" id="table"><rect x="20" y="320" width="500" height="290" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M130 720 Q270 600 410 720 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/><circle cx="270" cy="685" r="38" fill="${NV}" stroke="#fff" stroke-width="4"/></g>
 <g class="part" id="reach"><path d="M30 610 A160 160 0 0 1 350 610" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M190 610 A160 160 0 0 1 510 610" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="bins"><rect x="60" y="480" width="100" height="64" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(110,522,'BIN',24)}
  <rect x="380" y="480" width="100" height="64" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(430,522,'BIN',24)}
  <rect x="225" y="470" width="90" height="80" rx="8" fill="${LB}" stroke="#fff" stroke-width="3"/>${txt(270,520,'JIG',26,NV)}</g>
 <g class="part" id="hands"><circle cx="195" cy="585" r="18" fill="#fff"/><circle cx="345" cy="585" r="18" fill="#fff"/>
  ${fl('M120 550 Q150 600 214 540','#fff','.8s')}${fl('M420 550 Q390 600 326 540','#fff','.8s')}</g>
 <g class="part" id="watch"><rect x="725" y="30" width="30" height="26" rx="4" fill="${LB}"/><circle cx="740" cy="170" r="110" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  ${Array.from({length:12},(_,i)=>{const [x1,y1]=P(740,170,100,i*30),[x2,y2]=P(740,170,84,i*30);return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff" stroke-width="5"/>`}).join('')}
  <g class="spin-cw" style="--p:3s"><circle cx="740" cy="170" r="96" fill="none"/><path d="M740 180 V88" stroke="#F5B800" stroke-width="7" stroke-linecap="round"/></g><circle cx="740" cy="170" r="10" fill="#fff"/></g>
 <g class="part" id="obs">${box(300,'OBSERVED','1.60 min',NV)}</g>
 <g class="part" id="norm"><path d="M640 382 V438" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${txt(670,420,'× 110%',26,'#F5B800','start')}${box(445,'NORMAL','1.76 min',NV)}</g>
 <g class="part" id="std"><path d="M640 527 V583" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${txt(670,565,'× 1.15',26,'#F5B800','start')}${box(590,'STANDARD','2.02 min',TL)}</g>`,
 labels:[[30,62,'Therbligs',60,98,'start'],[30,295,'Normal reach area',190,452,'start'],[560,735,'Per drilled part',700,672,'start']],
 steps:[['<b>Motion study</b> comes first: tools in fixed places in the <b>normal reach area</b>, both hands moving together.',['therb','table','reach','bins','hands']],
        ['A <b>stopwatch time study</b> times several cycles. The drilling job averages <b>1.60 min</b>.',['watch','obs']],
        ['Rating 110% gives <b>normal time 1.76 min</b>. 15% allowances give <b>standard time 2.02 min</b>.',['norm','std']]],
 fact:['450 ÷ 2.02 ≈ 222 parts per shift','Standard output for an 8 hour shift with a 30 min meal break.'],
 end:'Method study steps, therbligs, motion economy, rating, allowances, PMTS and a worked drilling example.',
 caption:'How long should a job take? Motion study, stopwatch timing, rating and allowances in one picture.',
 tags:['#TimeStudy','#MotionStudy','#IndustrialEngineering','#WorkStudy','#ZentaEngineering']};
})();
