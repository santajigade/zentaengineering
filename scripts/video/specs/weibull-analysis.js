// Video spec for /safety-engineering/weibull-analysis/. Facts from the article only.
// Hazard rate h(t) = (beta/eta)(t/eta)^(beta-1) plotted in units of eta for beta 0.5, 1 and 3.
// x: t/eta 0..1.5 maps to 140..900; y: eta*h 0..3.5 maps to 640..120. Curves computed exactly.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const b05='M150 121 L155 211 L163 290 L175 359 L191 405 L216 448 L241 474 L292 504 L343 523 L419 540 L495 551 L596 562 L697 569 L799 575 L900 579';
const b3='M140 640 L170 638 L201 634 L231 626 L262 614 L292 600 L322 582 L353 561 L383 537 L414 510 L444 480 L474 446 L505 409 L535 369 L566 326 L596 279 L626 229 L657 176 L687 120';
BLUE['weibull-analysis'] = {
 pill:'SAFETY', title:'How <em>Weibull Analysis</em> Works',
 svg:`<g class="part" id="axes"><path d="M140 100 V640 H920" fill="none" stroke="${LB}" stroke-width="5"/>
  ${t(140,680,'0',24)}${t(647,680,'η',26)}${t(900,680,'1.5η',24)}
  <path d="M647 640 V120" stroke="${LB}" stroke-width="2" stroke-dasharray="10 8" opacity=".6"/>
  ${t(520,725,'Age t',26)}
  <text x="70" y="380" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26" transform="rotate(-90 70 380)">Hazard rate h(t)</text></g>
 <g class="part" id="early"><path d="${b05}" fill="none" stroke="${TL}" stroke-width="7"/>
  <path class="flow" d="${b05}" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="random"><path d="M140 491 H900" fill="none" stroke="#fff" stroke-width="7"/>
  <path class="flow" d="M140 491 H900" fill="none" stroke="${LB}" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="wear"><path d="${b3}" fill="none" stroke="#e5654f" stroke-width="7"/>
  <path class="flow" d="${b3}" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>`,
 labels:[[260,250,'β = 0.5: falling',172,370,'start'],[860,440,'β = 1: constant',820,491,'end'],[760,190,'β = 3: wear-out',650,175,'start']],
 steps:[['Weibull analysis fits failure times with two numbers: shape <b>β</b> and characteristic life <b>η</b>.',['axes']],
        ['<b>β below 1</b>: early failures. <b>β = 1</b>: random. <b>β above 1</b>: wear-out.',['early','random','wear']],
        ['Only when <b>β is above 1</b> does planned replacement before failure pay off.',['wear']]],
 fact:['R(t) = exp[−(t/η)^β]','63.2% of units have failed by t = η, whatever β.'],
 end:'Shape and scale, the Weibull plot, median ranks, B10 life and a worked six failure example.',
 caption:'Falling, flat or rising failure rate? Weibull analysis explained with shape and scale parameters.',
 tags:['#ReliabilityEngineering','#WeibullAnalysis','#Maintenance','#EngineeringStudents','#ZentaEngineering']};
})();
