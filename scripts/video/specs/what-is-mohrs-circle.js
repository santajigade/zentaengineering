// Video spec for /mechanical-engineering/what-is-mohrs-circle/. Facts from the article only.
// Left: Mohr's circle for σx = 80, σy = -40, τxy = 45 MPa, shear plotted positive downward (scale 3.6 px per MPa, origin x 260, axis y 380).
// Right: the original element and the principal element turned 18.4° counterclockwise; the arc on the circle turns 36.9° counterclockwise.
(()=>{
const T=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const Y='#F5B800', R='#ff7a59';
const k=3.6, x0=260, y0=380, cx=x0+20*k, r=75*k;
const X=[x0+80*k, y0+45*k], Yp=[x0-40*k, y0-45*k], s1=x0+95*k, s2=x0-55*k;
const arc=`M${X[0]} ${X[1]} A${r} ${r} 0 0 0 ${s1} ${y0}`;
const el=(ex,ey,rot,inner)=>`<g transform="rotate(${-rot} ${ex} ${ey})"><rect x="${ex-55}" y="${ey-55}" width="110" height="110" fill="${TL}" stroke="${LB}" stroke-width="5"/>${inner}</g>`;
const e1x=830,e1y=215,e2x=830,e2y=560;
const shear=(ex,ey)=>[`M${ex+70} ${ey+45}V${ey-45}`,`M${ex-70} ${ey-45}V${ey+45}`,`M${ex-45} ${ey-70}H${ex+45}`,`M${ex+45} ${ey+70}H${ex-45}`].map(d=>`<path d="${d}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>`).join('');
const arr=(ds,c)=>ds.map(d=>`<path d="${d}" stroke="${c}" stroke-width="7" marker-end="url(#ah)"/>`).join('');
const tens=(ex,ey,c)=>arr([`M${ex+85} ${ey}H${ex+135}`,`M${ex-85} ${ey}H${ex-135}`],c);
const comp=(ex,ey,c)=>arr([`M${ex} ${ey-135}V${ey-88}`,`M${ex} ${ey+135}V${ey+88}`],c);
BLUE['what-is-mohrs-circle'] = {
 pill:'MECHANICAL', title:'How <em>Mohr\'s Circle</em> Works',
 svg:`<g class="part" id="axes"><path d="M30 ${y0}H660" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/><path d="M${x0} 60V735" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>
  ${T(650,y0-16,'σ',30,'end',LB)}${T(x0+14,728,'+τ down',26,'start',LB)}</g>
 <g class="part" id="circle"><circle cx="${cx}" cy="${y0}" r="${r}" stroke="${LB}" stroke-width="6" fill="${NV}" fill-opacity="0.55"/>
  <path d="M${X[0]} ${X[1]}L${Yp[0]} ${Yp[1]}" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/>
  <circle cx="${cx}" cy="${y0}" r="10" fill="#fff"/>${T(cx+16,y0-16,'C = 20',26,'start')}
  <path d="M${cx} ${y0}V${y0-r}" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/>${T(cx+14,y0-r+60,'R = 75',26,'start')}</g>
 <g class="part" id="pts"><circle cx="${X[0]}" cy="${X[1]}" r="13" fill="#fff"/><circle cx="${Yp[0]}" cy="${Yp[1]}" r="13" fill="#fff"/>
  ${T(X[0]-10,X[1]+50,'X (80, 45)',26,'start')}${T(Yp[0]-22,Yp[1]-14,'Y',28,'end')}</g>
 <g class="part" id="arc"><path d="${arc}" stroke="${R}" stroke-width="9" fill="none" marker-end="url(#ah)"/><path class="flow" style="--p:1s" d="${arc}" stroke="#fff" stroke-width="3" fill="none"/>
  <circle class="pulse" cx="${s1}" cy="${y0}" r="13" fill="${Y}"/><circle class="pulse" cx="${s2}" cy="${y0}" r="13" fill="${Y}"/>
  ${T(s1+12,X[1]-50,'2θp',28,'start',R)}</g>
 <g class="part" id="elem1">${el(e1x,e1y,0,shear(e1x,e1y)+tens(e1x,e1y,'#7fd3ff')+comp(e1x,e1y,R))}</g>
 <g class="part" id="elem2"><path d="M${e2x} ${e2y}H${e2x+130}" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>${el(e2x,e2y,18.43,tens(e2x,e2y,Y)+comp(e2x,e2y,R))}
  ${T(e2x-50,e2y-165,'θp = 18.4° CCW',26,'middle',R)}</g>`,
 labels:[[490,320,'σ1 = 95',s1-6,y0-6,'middle'],[170,470,'σ2 = -55',s2+6,y0+6,'middle']],
 steps:[['Plot the x face at <b>(80, 45)</b> and the y face at <b>(-40, -45)</b>, shear plotted positive down.',['axes','pts','elem1']],
        ['Join them: centre <b>C = 20 MPa</b>, radius <b>R = 75 MPa</b>, the maximum in-plane shear.',['circle','pts']],
        ['Turn <b>2θp = 36.9°</b> on the circle to reach <b>σ1 = 95 MPa</b>. The element turns <b>18.4°</b>.',['arc','elem2']]],
 fact:['σ1,2 = C ± R','σx = 80, σy = -40, τxy = 45 MPa gives 95 and -55 MPa.'],
 end:'Construction step by step, the 2θ rule, shear sign conventions and absolute maximum shear.',
 caption:'How do you find principal stresses without pages of trigonometry? Draw Mohr\'s circle.',
 tags:['#MechanicalEngineering','#MohrsCircle','#StrengthOfMaterials','#PrincipalStress','#ZentaEngineering']};
})();
