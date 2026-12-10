// Video spec for /materials-engineering/fatigue-failure/. Facts from the article only.
// Top left: stepped shaft in rotating bending (fully reversed, R = −1 with the minus sign U+2212), crack at the fillet.
// Bottom left: fatigue fracture surface. Beach marks grow outward from the origin at the surface, then the rough final
// fracture zone on the far side. Right: schematic S-N curves on log N: steel levels off at the endurance limit near 10^6,
// aluminium keeps falling.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff',r='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}"${r}>${s}</text>`;
const OX=250, OY=398; // crack origin on the fracture surface
const X=n=>630+(n-3)*55, Y=s=>s;
BLUE['fatigue-failure'] = {
 pill:'MATERIALS', title:'How <em>Fatigue Failure</em> Works',
 svg:`<style>.bm{opacity:0;animation:bm 5s linear infinite}@keyframes bm{0%{opacity:0}8%,85%{opacity:1}95%,100%{opacity:0}}
 .ck{transform-box:fill-box;transform-origin:top center;animation:ck 5s linear infinite}@keyframes ck{0%{transform:scaleY(.2)}80%,100%{transform:scaleY(1)}}</style>
 <defs><clipPath id="ffsurf"><circle cx="250" cy="550" r="152"/></clipPath>
 <pattern id="ffrough" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#5f7f99"/><circle cx="4" cy="5" r="3" fill="#cfe6f5"/><circle cx="12" cy="12" r="2.5" fill="${NV}"/></pattern></defs>
 <g class="part" id="shaft"><rect x="30" y="70" width="40" height="200" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path d="M70 90 H190 Q210 90 210 120 H440 V220 H210 Q210 250 190 250 H70 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M60 170 H460" stroke="${NV}" stroke-width="3" stroke-dasharray="14 8"/>
  <path d="M330 104 A26 74 0 1 1 330 236" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" transform="translate(-30 0)"/>
  <path d="M430 40 V108" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>${t(452,60,'F',30,'start','#F5B800')}
  ${t(240,312,'Rotating bending, R = −1',26)}</g>
 <g class="part" id="crack"><path class="ck" d="M211 121 L218 138 L214 152 L219 166" fill="none" stroke="#ff6b5a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="part" id="surface"><circle cx="250" cy="550" r="152" fill="url(#ffrough)" stroke="${LB}" stroke-width="4"/>
  <g clip-path="url(#ffsurf)"><circle cx="${OX}" cy="${OY}" r="215" fill="${TL}"/>
  ${[55,100,145,190].map((r,i)=>`<circle class="bm" cx="${OX}" cy="${OY}" r="${r}" fill="none" stroke="#fff" stroke-width="4" style="animation-delay:${i*0.9}s"/>`).join('')}
  <circle cx="${OX}" cy="${OY}" r="215" fill="none" stroke="${NV}" stroke-width="5"/></g>
  <circle class="pulse" cx="${OX}" cy="${OY+6}" r="12" fill="#ff6b5a"/></g>
 <g class="part" id="axes"><path d="M630 80 V620 H975" fill="none" stroke="${LB}" stroke-width="4"/>
  ${[3,6,9].map(n=>t(X(n),660,`10<tspan dy="-12" font-size="20">${n}</tspan>`,26))}
  ${t(780,712,'Cycles N (log)',26,'middle','#cfe6f5')}${t(650,62,'Stress S',26,'start','#cfe6f5')}</g>
 <g class="part" id="steel"><path d="M${X(3)} 140 L${X(6)} 360 H${X(9)}" fill="none" stroke="#F5B800" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${X(6)} 360 V620" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="8 6"/><circle class="pulse" cx="${X(6)}" cy="360" r="11" fill="#fff"/></g>
 <g class="part" id="alu"><path d="M${X(3)} 260 L${X(6)} 450 L${X(9)} 540" fill="none" stroke="#cfe6f5" stroke-width="7" stroke-dasharray="18 10" stroke-linejoin="round"/></g>`,
 labels:[[310,392,'Origin',262,402,'start'],[410,480,'Beach marks',372,500,'start'],[410,732,'Final fracture',340,670,'start'],[150,44,'Fillet crack',214,124,'start'],
         [760,140,'Steel',680,180,'start'],[860,320,'Endurance limit',880,358,'middle'],[970,596,'Aluminium',900,527,'end']],
 steps:[['A crack <b>initiates</b> at a stress concentration such as a <b>fillet</b>, notch or scratch, far below yield.',['shaft','crack']],
        ['It <b>grows</b> a little each cycle, leaving <b>beach marks</b>, until the remaining section <b>fractures suddenly</b>.',['surface']],
        ['On the <b>S-N curve</b> steel levels off at an <b>endurance limit</b> beyond about 10⁶ to 10⁷ cycles. Aluminium does not.',['steel','alu']]],
 fact:['S<sub>e</sub>′ ≈ 0.5 × UTS','For many steels, up to about 700 MPa for UTS up to 1400 MPa.'],
 end:'Cyclic stress terms, crack stages, the S-N curve, the Goodman line with a shaft example, and prevention.',
 caption:'Why parts crack far below their yield strength: fatigue initiation, beach marks and the S-N curve.',
 tags:['#Fatigue','#SNCurve','#MaterialsEngineering','#FailureAnalysis','#ZentaEngineering']};
})();
