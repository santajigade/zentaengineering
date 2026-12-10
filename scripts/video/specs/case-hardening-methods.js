// Video spec for /case-hardening-methods/. Facts from the article only.
// Left: cross section of a low carbon steel bar in a carbon rich gas at 925 °C. Carbon diffuses inward from the
// whole surface, so arrows point radially in; the high carbon case is a ring, the core stays low carbon.
// Right: carbon against depth from the article's worked example (Cs 1.00%, C0 0.20%, sqrt(Dt) = 0.478 mm),
// an error function profile that passes 0.50% C at 0.6 mm.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const f=v=>v.toFixed(1), CX=262, CY=450, R=190, RC=148;
const erf=x=>{const t=1/(1+0.3275911*x);return 1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);};
const X=d=>600+350*d/2, Y=c=>640-430*c/1.1, C=d=>0.2+0.8*(1-erf(d/(2*0.478)));
let prof='';for(let d=0;d<=2.0001;d+=0.04)prof+=(d?' L':'M')+f(X(d))+' '+f(Y(C(d)));
let arr='';for(let a=0;a<360;a+=45){const [x1,y1]=P(CX,CY,R+50,a-90),[x2,y2]=P(CX,CY,R+8,a-90);
 arr+=`<path class="flow" d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.9s"/>`;}
const px=X(0.6), py=Y(0.5);
BLUE['case-hardening-methods'] = {
 pill:'MATERIALS', title:'How <em>Case Hardening</em> Works',
 svg:`<defs><radialGradient id="chg" cx="0.5" cy="0.5" r="0.5"><stop offset="0.74" stop-color="${NV}"/><stop offset="0.86" stop-color="${TL}" stop-opacity="0.7"/><stop offset="1" stop-color="${TL}"/></radialGradient></defs>
 <g class="part" id="gas">${txt(CX,105,'Carbon rich gas, 925 °C',28,'middle','#F5B800')}${arr}</g>
 <g class="part" id="bar"><circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#chg)" stroke="${LB}" stroke-width="6"/>
  <circle cx="${CX}" cy="${CY}" r="${RC}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  ${txt(CX,CY-6,'Tough core',30)}${txt(CX,CY+30,'low carbon',24,'middle',LB)}</g>
 <g class="part" id="chart"><path d="M${X(0)} 150V${Y(0)}H${X(2.05)}" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(X(0)-12,175,'C %',26,'end')}${txt(X(2.05),Y(0)+40,'Depth, mm',26,'end')}
  <path d="M${X(0)} ${f(Y(0.2))}H${X(2)}" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/>
  <path d="M${X(0)} ${f(py)}H${f(px)}V${Y(0)}" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
  <path d="${prof}" fill="none" stroke="#F5B800" stroke-width="7"/>
  ${txt(X(0)+16,f(Y(1)-14),'C<tspan font-size="18" dy="6">s</tspan><tspan dy="-6"> 1.00%</tspan>',24,'start')}
  ${txt(X(2),f(Y(0.2)-14),'C<tspan font-size="18" dy="6">0</tspan><tspan dy="-6"> 0.20%</tspan>',24,'end')}
  ${txt(X(0)-12,f(py+9),'0.50',24,'end')}${txt(f(px),Y(0)+40,'0.6',24)}
  <circle class="pulse" cx="${f(px)}" cy="${f(py)}" r="12" fill="#fff" stroke="#F5B800" stroke-width="4"/></g>`,
 labels:[[110,735,'Hard case',...P(CX,CY,R-18,128).map(f),'start'],[960,112,'Carbon profile',f(X(0.35)),f(Y(C(0.35))),'end']],
 steps:[['Low carbon steel is heated to <b>850 to 950 °C</b> in a carbon rich gas, and carbon diffuses into its surface.',['gas']],
        ['Quenching turns the high carbon <b>case</b> into hard martensite, about 58 to 62 HRC, while the core stays tough.',['bar']],
        ['Carbon falls with depth, and case depth grows with <b>√time</b>: twice the depth needs about four times the time.',['chart']]],
 fact:['x = k√t','k is about 0.635 mm per square root hour at 925&nbsp;°C.'],
 end:'Carburizing, nitriding, carbonitriding, induction hardening, Fick\'s law and a worked carburizing time example.',
 caption:'A hard skin over a tough core: how carburizing case hardens a steel part.',
 tags:['#CaseHardening','#Carburizing','#HeatTreatment','#MaterialsEngineering','#ZentaEngineering']};
})();
