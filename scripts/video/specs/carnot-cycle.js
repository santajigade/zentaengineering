// Video spec for /carnot-cycle/. Facts from the article only.
// Left: P-V diagram computed for an ideal gas with gamma 1.4 and TH/TL 1.5 (as in the article figure), V2/V1 = 3.
// Isotherms PV = const, adiabats PV^1.4 = const (steeper). The engine cycle runs clockwise 1-2-3-4-1, shown by flow dashes.
// Right: T-s diagram, a rectangle: horizontal isotherms at TH and TL, vertical isentropes, traced clockwise.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const f=v=>v.toFixed(1), g=1.4, r=Math.pow(1.5,1/(g-1));
const V1=1,P1=1,V2=3,P2=1/3,V3=V2*r,P3=P2*Math.pow(V2/V3,g),V4=V1*r,P4=P3*V3/V4;
const X=v=>90+410*(v-0.7)/(V3-0.5), Y=p=>650-560*p/1.05;
const iso=(va,vb,c)=>{let s='';for(let i=0;i<=40;i++){const v=va+(vb-va)*i/40;s+=(i?' L':'M')+f(X(v))+' '+f(Y(c/v));}return s;};
const adi=(va,vb,c)=>{let s='';for(let i=0;i<=40;i++){const v=va+(vb-va)*i/40;s+=(i?' L':'M')+f(X(v))+' '+f(Y(c/Math.pow(v,g)));}return s;};
const p12=iso(V1,V2,P1*V1), p23=adi(V2,V3,P2*Math.pow(V2,g)), p34=iso(V3,V4,P3*V3), p41=adi(V4,V1,P4*Math.pow(V4,g));
const area=p12+p23.replace('M',' L')+p34.replace('M',' L')+p41.replace('M',' L')+'Z';
const S1=680,S2=930,TH=170,TLy=520;
BLUE['carnot-cycle'] = {
 pill:'MECHANICAL', title:'How the <em>Carnot Cycle</em> Works',
 svg:`<g class="part" id="axes"><path d="M90 60V650H560" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(70,80,'P',30,'end')}${txt(560,694,'V',30,'end')}
  <path d="${area}" fill="${TL}" opacity=".45"/></g>
 <g class="part" id="exp"><path d="${p12}" fill="none" stroke="#ff7a59" stroke-width="7"/><path d="${p23}" fill="none" stroke="#fff" stroke-width="6"/>
  <path class="flow" d="${p12}${p23.replace('M',' L')}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/></g>
 <g class="part" id="comp"><path d="${p34}" fill="none" stroke="${LB}" stroke-width="7"/><path d="${p41}" fill="none" stroke="#fff" stroke-width="6"/>
  <path class="flow" d="${p34}${p41.replace('M',' L')}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/></g>
 <g class="part" id="pts">${[[V1,P1,'1',26,-6],[V2,P2,'2',14,-20],[V3,P3,'3',10,-20],[V4,P4,'4',-22,32]].map(([v,p,n,dx,dy])=>
   `<circle cx="${f(X(v))}" cy="${f(Y(p))}" r="9" fill="#fff"/>${txt(f(X(v)+dx),f(Y(p)+dy),n,28,'middle')}`).join('')}</g>
 <g class="part" id="ts"><path d="M640 60V650H970" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(624,80,'T',30,'end')}${txt(970,694,'s',30,'end')}
  <rect x="${S1}" y="${TH}" width="${S2-S1}" height="${TLy-TH}" fill="${TL}" opacity=".45"/>
  <path d="M${S1} ${TH}H${S2}" stroke="#ff7a59" stroke-width="7"/><path d="M${S2} ${TLy}H${S1}" stroke="${LB}" stroke-width="7"/>
  <path d="M${S2} ${TH}V${TLy} M${S1} ${TLy}V${TH}" stroke="#fff" stroke-width="6"/>
  <path class="flow" d="M${S1} ${TH}H${S2}V${TLy}H${S1}Z" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/>
  ${txt(S1-12,TH+9,'T<tspan font-size="18">H</tspan>',26,'end')}${txt(S1-12,TLy+9,'T<tspan font-size="18">L</tspan>',26,'end')}
  ${txt((S1+S2)/2,(TH+TLy)/2+10,'W net',28)}
  ${txt((S1+S2)/2,TH-18,'Q<tspan font-size="18">H</tspan> in',26,'middle','#ff7a59')}${txt((S1+S2)/2,TLy+42,'Q<tspan font-size="18">L</tspan> out',26,'middle',LB)}</g>`,
 labels:[[300,150,'Isothermal at TH',f(X(1.8)),f(Y(1/1.8)),'start'],[540,420,'Adiabats',f(X(5)),f(Y(P2*Math.pow(V2,g)/Math.pow(5,g))),'end'],
         [330,740,'Net work area',f(X(2.2)),f(Y((1/2.2+P4*Math.pow(V4,g)/Math.pow(2.2,g))/2)),'middle']],
 steps:[['The gas expands at <b>TH</b> taking in heat <b>QH</b>, then expands <b>adiabatically</b> until it cools to <b>TL</b>.',['exp']],
        ['It is compressed at <b>TL</b>, rejecting heat <b>QL</b>, then compressed <b>adiabatically</b> back to TH.',['comp']],
        ['On the <b>T-s diagram</b> the cycle is a rectangle, and the enclosed area is the <b>net work</b>.',['ts']]],
 fact:['η = 1 − T<sub>L</sub> / T<sub>H</sub>','800 K and 300 K give 62.5%: 312.5 kJ of work from 500 kJ.'],
 end:'The four processes, P-V and T-s diagrams, the efficiency derivation, a worked example and the reversed cycle.',
 caption:'The Carnot cycle sets the upper limit for any heat engine: η = 1 minus TL over TH, in kelvin.',
 tags:['#CarnotCycle','#Thermodynamics','#MechanicalEngineering','#HeatEngine','#ZentaEngineering']};
})();
