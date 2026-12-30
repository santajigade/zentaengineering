// Video spec for /safety-engineering/what-is-bathtub-curve/. Facts from the article only.
// Hazard (failure rate) against age: falling early failure wall, flat useful life floor h = lambda, rising wear-out wall.
// A dashed marker travels left to right along the curve, following the population's age.
(()=>{
const T=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const Y='#F5B800';
const curve='M110 90C150 380 230 520 330 530L660 530C780 530 880 420 940 100';
BLUE['what-is-bathtub-curve'] = {
 pill:'SAFETY', title:'How the <em>Bathtub Curve</em> Works',
 svg:`<g class="part" id="axes"><path d="M80 700V40" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/><path d="M60 680H975" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>
  ${T(100,62,'Failure rate',26,'start',LB)}${T(965,725,'Age',26,'end',LB)}</g>
 <g class="part" id="early"><rect x="84" y="80" width="246" height="596" fill="${NV}" opacity=".9"/><path d="M110 90C150 380 230 520 330 530" stroke="#fff" stroke-width="9" fill="none"/>
  ${T(207,640,'β below 1',28)}</g>
 <g class="part" id="useful"><rect x="330" y="80" width="330" height="596" fill="${NV}" opacity=".6"/><path d="M330 530L660 530" stroke="#fff" stroke-width="9" fill="none"/>
  ${T(495,590,'h(t) = λ',32,'middle',Y)}${T(495,640,'Constant rate',28)}</g>
 <g class="part" id="wear"><rect x="660" y="80" width="300" height="596" fill="${NV}" opacity=".9"/><path d="M660 530C780 530 880 420 940 100" stroke="#fff" stroke-width="9" fill="none"/>
  ${T(810,640,'β above 1',28)}</g>
 <g class="part" id="age"><path class="flow" style="--p:2s" d="${curve}" stroke="${TL}" stroke-width="5" fill="none"/></g>`,
 labels:[[180,300,'Early failures',150,330,'start'],[495,420,'Useful life',495,522,'middle'],[800,300,'Wear-out',880,360,'end']],
 steps:[['New units fail first: the <b>failure rate falls</b> as weak units drop out.',['axes','early','age']],
        ['In the <b>useful life</b> failures are random and the rate stays flat, <b>h(t)&nbsp;=&nbsp;λ</b>.',['useful','age']],
        ['Then <b>wear-out</b> begins and the failure rate rises again.',['wear','age']]],
 fact:['63.2% failed at t = α','For every Weibull shape, F = 0.6321 at t = α.'],
 end:'Each life phase, the exponential and Weibull models, burn-in and a worked example on one 5,000 hour scale.',
 caption:'Why do new products and very old ones fail more often than the rest? The bathtub curve explains it.',
 tags:['#BathtubCurve','#Reliability','#FailureRate','#SafetyEngineering','#ZentaEngineering']};
})();
