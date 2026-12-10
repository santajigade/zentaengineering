// Video spec for /marine-propeller-types/. Facts from the article only.
// Top: FPP (small one piece hub) and CPP (larger hub, blades on palms) seen from aft, four blades each,
// turning clockwise as seen from aft for ahead running. Bottom: CPP oil path from the hydraulic power unit
// to the OD box on the shaft line, along the bore of the hollow shaft to the servo piston in the hub.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const blades=(cx,cy,rh,fill)=>[15,105,195,285].map(a=>`<ellipse cx="${cx}" cy="${cy-rh-62}" rx="44" ry="74" transform="rotate(${a} ${cx} ${cy})" fill="${fill}" stroke="${LB}" stroke-width="4"/>`).join('');
const FX=230, CX=740, PY=235;
BLUE['marine-propeller-types'] = {
 pill:'MARINE', title:'How <em>Marine Propeller Types</em> Work',
 svg:`<g class="part" id="fpp"><g class="spin-cw" style="--p:2.2s"><circle cx="${FX}" cy="${PY}" r="168" fill="none"/>
  ${blades(FX,PY,30,TL)}<circle cx="${FX}" cy="${PY}" r="34" fill="${NV}" stroke="#fff" stroke-width="5"/></g>
  ${txt(FX,PY+10,'FPP',26)}</g>
 <g class="part" id="cpp"><g class="spin-cw" style="--p:2.2s"><circle cx="${CX}" cy="${PY}" r="190" fill="none"/>
  ${blades(CX,PY,52,TL)}<circle cx="${CX}" cy="${PY}" r="58" fill="${NV}" stroke="#fff" stroke-width="5"/>
  ${[15,105,195,285].map(a=>{const [x,y]=P(CX,PY,40,a-90);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="none" stroke="${LB}" stroke-width="3"/>`;}).join('')}</g>
  ${txt(CX,PY+10,'CPP',26)}</g>
 <g class="part" id="unit"><rect x="40" y="480" width="190" height="96" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(135,520,'Hydraulic',24)}${txt(135,552,'power unit',24)}
  <path d="M230 528H380V592" fill="none" stroke="#F5B800" stroke-width="6"/></g>
 <g class="part" id="shaft"><rect x="250" y="592" width="600" height="56" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="350" y="576" width="80" height="88" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(390,700,'OD box',24)}
  <path class="flow" d="M430 612H850" stroke="#F5B800" stroke-width="6" style="--p:.8s"/>
  <path class="flow" d="M850 630H430" stroke="#fff" stroke-width="4" style="--p:.8s"/></g>
 <g class="part" id="hub"><path d="M850 570H930L965 620L930 670H850Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <ellipse cx="890" cy="530" rx="16" ry="40" fill="${TL}" stroke="${LB}" stroke-width="3" transform="rotate(-14 890 530)"/>
  <ellipse cx="890" cy="710" rx="16" ry="40" fill="${TL}" stroke="${LB}" stroke-width="3" transform="rotate(14 890 710)"/>
  <rect class="pulse" x="872" y="598" width="26" height="44" fill="#F5B800" stroke="#fff" stroke-width="3"/></g>`,
 labels:[[FX,462,'Fixed pitch',FX,PY+34,'middle'],[CX,462,'Controllable pitch',CX,PY+58,'middle'],
         [580,545,'Hollow shaft oil bore',620,612,'middle'],[680,735,'Servo piston',880,640,'middle']],
 steps:[['A propeller blade is a <b>rotating wing</b>: its lift gives <b>thrust</b>, and the engine supplies the torque.',['fpp','cpp']],
        ['An <b>FPP</b> is cast in one piece. Thrust changes only with shaft speed, and the shaft reverses to go astern.',['fpp']],
        ['A <b>CPP</b> turns its blades with a hydraulic <b>servo piston</b>, so it goes astern without reversing the shaft.',['unit','shaft','hub','cpp']]],
 fact:['J = V<sub>a</sub> / (n D)','Worked example: P/D 0.83, real slip about 31%, J = 0.58.'],
 end:'FPP and CPP compared, pitch, slip and advance ratio, when to use which, and a worked example.',
 caption:'Fixed pitch or controllable pitch? How marine propellers make thrust and go astern.',
 tags:['#MarinePropeller','#MarineEngineering','#CPP','#ShipPropulsion','#ZentaEngineering']};
})();
