// Video spec for /aerospace-engineering/aircraft-stability/. Facts from the article only.
// Top: side view, aircraft facing right (nose right, tail left). CG ahead of the neutral point (NP is aft, to the left).
// A vertical gust (arrows up) raises the nose; extra lift acts upward at the NP behind the CG, giving a clockwise
// (nose-down) moment about the CG, shown as a clockwise arc. The aircraft pitches nose up (CSS negative rotation)
// then settles back with a damped oscillation about the CG. Bottom: damped, constant and growing time histories.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const CX=520, CY=230, f=v=>v.toFixed(1);
const curve=(x0,k)=>{let d='';for(let i=0;i<=100;i++){const s=i/100, A=k<0?60*Math.exp(k*4*s):k>0?60*Math.exp(k*4*(s-1)):42, y=610-A*Math.sin(s*5*2*Math.PI);d+=(i?' L':'M')+f(x0+s*270)+' '+f(y);}return d;};
const [a1x,a1y]=P(CX,CY,95,200), [a2x,a2y]=P(CX,CY,95,330);
const plot=(id,x0,k,name)=>`<g class="part" id="${id}"><path d="M${x0} 520V700M${x0} 610H${x0+280}" stroke="${LB}" stroke-width="3"/>
  <path d="${curve(x0,k)}" fill="none" stroke="#F5B800" stroke-width="3" opacity=".45"/><path class="flow" d="${curve(x0,k)}" fill="none" stroke="#F5B800" stroke-width="5" style="--p:1.2s"/>${t(x0+140,725,name,26)}</g>`;
BLUE['aircraft-stability'] = {
 pill:'AEROSPACE', title:'How <em>Aircraft Stability</em> Works',
 svg:`<style>.pitch{transform-box:view-box;transform-origin:${CX}px ${CY}px;animation:pitch 6s ease-in-out infinite}
 @keyframes pitch{0%,8%{transform:rotate(0)}22%{transform:rotate(-7deg)}40%{transform:rotate(3.5deg)}56%{transform:rotate(-1.6deg)}70%{transform:rotate(.7deg)}82%,100%{transform:rotate(0)}}</style>
 <g class="part" id="plane"><g class="pitch">
  <path d="M120 215H800Q900 222 920 236Q900 252 800 258H220L120 215Z" fill="${NV}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M120 215L80 110H130L200 215Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M90 232H230" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path d="M430 240Q470 222 600 232Q620 236 600 242Q470 252 430 240Z" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <path d="M440 300L456 272L472 300Z" fill="#F5B800"/>${t(456,330,'NP',26)}${t(CX,300,'CG',26)}
  <circle cx="${CX}" cy="${CY}" r="18" fill="#fff" stroke="${NV}" stroke-width="3"/><path d="M${CX} ${CY-18}A18 18 0 0 1 ${CX+18} ${CY}H${CX}ZM${CX} ${CY+18}A18 18 0 0 1 ${CX-18} ${CY}H${CX}Z" fill="${NV}"/>
 </g></g>
 <g class="part" id="gust"><path class="flow" d="M330 420V320M450 420V340M570 420V340M690 420V320" stroke="${LB}" stroke-width="5" style="--p:.7s" marker-end="url(#ah)"/>${t(800,410,'Gust',26,'start',LB)}</g>
 <g class="part" id="lift"><path d="M456 222V70" stroke="#F5B800" stroke-width="8" marker-end="url(#ah)"/>${t(440,80,'ΔL',30,'end','#F5B800')}</g>
 <g class="part" id="moment"><path class="flow" d="M${f(a1x)} ${f(a1y)}A95 95 0 0 1 ${f(a2x)} ${f(a2y)}" fill="none" stroke="#fff" stroke-width="6" style="--p:.9s" marker-end="url(#ahw)"/></g>
 ${plot('pos',40,-0.55,'Positive')}${plot('neu',360,0,'Neutral')}${plot('neg',680,0.55,'Negative')}`,
 labels:[[980,90,'Nose-down moment',604,170,'end'],[30,90,'Tail',100,150,'start']],
 steps:[['A gust raises the nose. The extra <b>lift acts at the neutral point</b>, which sits behind the CG.',['gust','lift']],
        ['With the <b>CG ahead of the neutral point</b>, that lift gives a nose-down moment that restores trim.',['plane','moment']],
        ['<b>Dynamic stability</b>: the oscillation that follows dies out, stays constant or grows.',['pos','neu','neg']]],
 fact:['SM = h<sub>n</sub> − h','Static margin 0.12 gives Cm<sub>α</sub> = −0.60 per rad.'],
 end:'Static and dynamic stability about all three axes, static margin, tail volume, flight modes and a worked example.',
 caption:'Aircraft stability: with the CG ahead of the neutral point, a gust makes a nose-down moment that restores trim.',
 tags:['#AircraftStability','#FlightMechanics','#AerospaceEngineering','#Aviation','#ZentaEngineering']};
})();
