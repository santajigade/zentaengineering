// Video spec for /manufacturing-engineering/six-sigma-dmaic/. Facts from the article only.
// Top: the five DMAIC phases in order as chevrons. Bottom left: process spread between the specification
// limits, wide before (tails beyond the limits are defects) and narrow after the project (less variation).
// Bottom right: the worked example, DPMO 3000 before and 300 after, bars drawn to scale.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const ph=['Define','Measure','Analyse','Improve','Control'], ids=['d','m','a','i','c'];
const W=188, X0=30;
const chev=(k)=>{const x=X0+k*W, y=40, h=120, n=34;
 const d=k==0?`M${x} ${y} H${x+W-4} L${x+W-4+n} ${y+h/2} L${x+W-4} ${y+h} H${x} Z`:`M${x} ${y} H${x+W-4} L${x+W-4+n} ${y+h/2} L${x+W-4} ${y+h} H${x} L${x+n} ${y+h/2} Z`;
 return `<g class="part" id="${ids[k]}"><path d="${d}" fill="${k%2?NV:TL}" stroke="${LB}" stroke-width="4"/>${t(x+W/2+(k?14:0),y+h/2+9,ph[k],26)}</g>`;};
const g=(s,pk)=>{let p='';for(let x=60;x<=640;x+=5){const y=680-pk*Math.exp(-((x-350)**2)/(2*s*s));p+=(p?' L':'M')+x+' '+y.toFixed(1);}return p;};
const tail=(s,pk,a,b)=>{let p=`M${a} 680`;for(let x=a;x<=b;x+=5){p+=` L${x} ${(680-pk*Math.exp(-((x-350)**2)/(2*s*s))).toFixed(1)}`;}return p+` L${b} 680 Z`;};
BLUE['six-sigma-dmaic'] = {
 pill:'MANUFACTURING', title:'How <em>Six Sigma DMAIC</em> Works',
 svg:`${[0,1,2,3,4].map(chev).join('')}
 <path d="M60 200 H950" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M60 200 H944" stroke="#fff" stroke-width="3" style="--p:1s"/>
 <g class="part" id="before"><path d="M60 680 H640" stroke="${LB}" stroke-width="4"/>
  <path d="M140 300 V680 M560 300 V680" stroke="#F5B800" stroke-width="4" stroke-dasharray="12 8"/>
  ${t(140,288,'LSL',26,'middle','#F5B800')}${t(560,288,'USL',26,'middle','#F5B800')}
  <path d="${tail(120,140,60,140)}" fill="#ff5a4a"/><path d="${tail(120,140,560,640)}" fill="#ff5a4a"/>
  <path d="${g(120,140)}" stroke="#9fb6c8" stroke-width="5" fill="none" stroke-dasharray="14 8"/>
  ${t(600,725,'Before',24,'middle','#9fb6c8')}${t(95,725,'Defects',24,'middle','#ff7a6b')}</g>
 <g class="part" id="after"><path d="${g(45,340)}" stroke="#fff" stroke-width="6" fill="${TL}" fill-opacity=".35"/>
  <path class="flow" d="${g(45,340)}" stroke="${TL}" stroke-width="4" fill="none" style="--p:1.4s"/>${t(350,725,'After',24)}</g>
 <g class="part" id="bars"><path d="M700 680 H970" stroke="${LB}" stroke-width="4"/>${t(835,288,'DPMO',28,'middle','#F5B800')}
  <rect x="720" y="380" width="100" height="300" fill="#ff5a4a" stroke="${LB}" stroke-width="3"/>${t(770,365,'3000',28)}
  <rect x="860" y="650" width="100" height="30" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(910,635,'300',28)}
  ${t(770,725,'Before',24)}${t(910,725,'After',24)}</g>
`,
 labels:[],
 steps:[['<b>Define</b> the problem, then <b>Measure</b> current performance as DPMO and sigma level.',['d','m','before']],
        ['<b>Analyse</b> finds the root causes of variation and <b>Improve</b> fixes them, so the spread narrows.',['a','i','after']],
        ['<b>Control</b> charts and a control plan hold the gains. Example: DPMO fell from 3000 to 300.',['c','bars']]],
 fact:['6σ = 3.4 DPMO','A six sigma process makes about 3.4 defects per million opportunities.'],
 end:'The five phases and their tools, sigma levels, DPMO, belts and roles, and a worked moulding story.',
 caption:'What is Six Sigma DMAIC? Define, Measure, Analyse, Improve and Control: a data driven way to cut variation and defects.',
 tags:['#SixSigma','#DMAIC','#QualityEngineering','#LeanSixSigma','#ZentaEngineering']};
})();
