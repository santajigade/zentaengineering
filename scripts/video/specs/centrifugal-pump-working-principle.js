// Video spec for /centrifugal-pump-working-principle/. Facts from the article only.
// Left: end view of an end suction pump. Impeller turns clockwise (spin-cw), vanes curved backwards against rotation.
// Volute outer wall grows from r 140 at the tongue to r 260, discharge leaves tangentially at the top going right
// (top of a clockwise wheel moves right). Right: head against flow, pump curve falling from shut-off head,
// system curve (static head + friction rising with Q squared), duty point where they cross.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const CX=300, CY=420, f=v=>v.toFixed(1);
const R=t=>140+120*t/360, A=t=>-90+t;
let vol='';for(let t=0;t<=360;t+=6){const [x,y]=P(CX,CY,R(t),A(t));vol+=(t?' L':'M')+f(x)+' '+f(y);}
let mid='';for(let t=24;t<=360;t+=6){const [x,y]=P(CX,CY,(125+R(t))/2+2,A(t));mid+=(t>24?' L':'M')+f(x)+' '+f(y);}
let vanes='';for(let k=0;k<6;k++){const a=k*60,[x1,y1]=P(CX,CY,44,a),[xc,yc]=P(CX,CY,88,a-18),[x2,y2]=P(CX,CY,118,a-55);
 vanes+=`M${f(x1)} ${f(y1)} Q${f(xc)} ${f(yc)} ${f(x2)} ${f(y2)} `;}
const X=q=>620+330*q, Y=h=>680-290*h;
let pc='',sc='';for(let q=0;q<=1.001;q+=0.05){pc+=(q?' L':'M')+f(X(q))+' '+f(Y(1-0.6*q*q));sc+=(q?' L':'M')+f(X(q))+' '+f(Y(0.3+0.7*q*q));}
const qd=Math.sqrt(0.7/1.3), hd=1-0.6*qd*qd;
BLUE['centrifugal-pump-working-principle'] = {
 pill:'MECHANICAL', title:'How a <em>Centrifugal Pump</em> Works',
 svg:`<g class="part" id="volute"><path d="${vol} H960 V${CY-140} H${CX} Z" fill="${NV}" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  <path class="flow" d="${mid} H940" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s" marker-end="url(#ahw)"/></g>
 <g class="part" id="impeller"><g class="spin-cw" style="--p:1.6s"><circle cx="${CX}" cy="${CY}" r="122" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="${vanes}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g></g>
 <g class="part" id="eye"><circle cx="${CX}" cy="${CY}" r="42" fill="${NV}" stroke="#fff" stroke-width="4"/>
  <circle cx="${CX}" cy="${CY}" r="16" fill="#fff"/><circle class="pulse" cx="${CX}" cy="${CY}" r="30" fill="none" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="chart"><path d="M${X(0)} ${Y(1.12)} V${Y(0)} H${X(1.05)}" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(X(0)-14,Y(1.05),'H',28,'end')}${txt(X(1.05),Y(0)+36,'Q',28,'end')}
  <path d="${pc}" fill="none" stroke="#F5B800" stroke-width="7"/><path d="${sc}" fill="none" stroke="#fff" stroke-width="5"/>
  ${txt(X(0.03),Y(1)-14,'Pump',24,'start')}${txt(X(1),Y(1)-14,'System',24,'end')}
  <circle class="pulse" cx="${f(X(qd))}" cy="${f(Y(hd))}" r="13" fill="#fff" stroke="#F5B800" stroke-width="4"/></g>`,
 labels:[[30,110,'Eye (suction in)',CX-28,CY-24,'start'],[40,725,'Volute casing',150,610,'start'],[470,725,'Impeller vanes',360,500,'middle'],
         [840,128,'Discharge',840,CY-256,'middle'],[960,655,'Duty point',f(X(qd)+6),f(Y(hd)+12),'end']],
 steps:[['Liquid flows into the <b>impeller eye</b> along the shaft, where the pressure falls below suction pressure.',['eye']],
        ['The rotating <b>impeller vanes</b> throw it outwards, raising both its pressure and its velocity.',['impeller']],
        ['The <b>volute</b> area grows, so velocity turns into <b>pressure</b>. It runs where pump and system curves cross.',['volute','chart']]],
 fact:['P<sub>shaft</sub> = ρgQH / η','Affinity laws: Q varies with speed, H with speed squared, power with speed cubed.'],
 end:'Main parts, head and flow, pump curves, NPSH and cavitation, priming and a worked pump power example.',
 caption:'Impeller, volute and the pump curve: how a centrifugal pump turns shaft power into head.',
 tags:['#CentrifugalPump','#Pumps','#MechanicalEngineering','#FluidMechanics','#ZentaEngineering']};
})();
