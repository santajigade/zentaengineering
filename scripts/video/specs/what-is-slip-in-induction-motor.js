// Video spec for /electrical-engineering/what-is-slip-in-induction-motor/. Facts from the article only.
// Field turns clockwise at synchronous speed (2 s per turn); the rotor turns the same way, slower (2.1 s), to show slip.
// Right: speed bars for the article's worked example, 4 pole 60 Hz, Ns = 1800 rpm, N = 1713 rpm, s = 4.8 %.
(()=>{
const CX=330, CY=395, F='font-family="Open Sans" font-weight="800"';
const BX1=720, BX2=860, BASE=690, TOP=110; // bar x positions, baseline, top for 1800 rpm
const h=(n)=> (BASE-TOP)*n/1800;
BLUE['what-is-slip-in-induction-motor'] = {
 pill:'ELECTRICAL', title:'How <em>Slip</em> Works in an Induction Motor',
 svg:`<g class="part" id="stator">${ring(CX,CY,300,215,TL)}</g>
 <g class="part" id="rotor"><g class="spin-cw" style="--p:2.1s"><circle cx="${CX}" cy="${CY}" r="198" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g id="bars">${Array.from({length:16},(_,i)=>`<rect x="${CX-10}" y="${CY-186}" width="20" height="34" rx="5" fill="#c9d3de" stroke="#fff" stroke-width="2" transform="rotate(${i*22.5} ${CX} ${CY})"/>`).join('')}</g>
  <circle cx="${CX}" cy="${CY}" r="42" fill="#c9d3de" stroke="#fff" stroke-width="3"/><rect x="${CX-8}" y="${CY-42}" width="16" height="16" fill="${NV}"/></g></g>
 <g class="part" id="field"><g class="spin-cw" style="--p:2s"><circle cx="${CX}" cy="${CY}" r="208" fill="#000" opacity="0"/>
  ${[-60,0,60].map(dx=>`<path d="M${CX+dx} ${CY+150-Math.abs(dx)} V${CY-135+Math.abs(dx)}" stroke="#F5B800" stroke-width="${dx?6:9}" opacity=".9" marker-end="url(#ah)"/>`).join('')}
 </g></g>
 <g class="part" id="speed">
  <rect x="${BX1-45}" y="${BASE-h(1800)}" width="90" height="${h(1800)}" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="${BX2-45}" y="${BASE-h(1713)}" width="90" height="${h(1713)}" fill="#c9d3de" stroke="#fff" stroke-width="4"/>
  <path d="M${BX1-70} ${BASE} H${BX2+70}" stroke="${LB}" stroke-width="4"/>
  <path d="M${BX2-45} ${BASE-h(1800)} H${BX2+45}" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 8"/>
  <text x="${BX1}" y="${BASE-h(1800)/2}" text-anchor="middle" ${F} font-size="28" fill="#fff" transform="rotate(-90 ${BX1} ${BASE-h(1800)/2})">Ns = 1800 rpm</text>
  <text x="${BX2}" y="${BASE-h(1713)/2}" text-anchor="middle" ${F} font-size="28" fill="${NV}" transform="rotate(-90 ${BX2} ${BASE-h(1713)/2})">N = 1713 rpm</text>
 </g>`,
 labels:[[30,60,'Rotating field',CX,CY-120],[30,745,'Rotor bars',P(CX,CY,170,135)[0],P(CX,CY,170,135)[1]],
         [640,745,'Stator',P(CX,CY,258,55)[0],P(CX,CY,258,55)[1]],[985,60,'Slip 4.8 %',BX2,BASE-h(1800)+14,'end']],
 steps:[['The stator field turns at <b>synchronous speed</b>, N<sub>s</sub> = 120f/p: <b>1800 rpm</b> for 4 poles at 60 Hz.',['field','stator']],
        ['The rotor speeds up but never catches the field: at zero slip no flux cuts the bars, so <b>no torque</b>.',['rotor','field']],
        ['Under load it settles a little slower: <b>1713 rpm</b> against 1800 rpm is a slip of <b>4.8 %</b>.',['speed']]],
 fact:['s = (N<sub>s</sub> − N) ÷ N<sub>s</sub>','Rotor copper loss = s × air gap power, so rated slip stays near 2 to 5 %.'],
 end:'Synchronous speed, slip from standstill to full load, rotor frequency and the rotor power split.',
 caption:'Why does an induction motor always run a little below synchronous speed? Slip, from standstill to full load, in 22 seconds.',
 tags:['#InductionMotor','#ElectricalEngineering','#ElectricMotor','#EngineeringStudents','#ZentaEngineering']};
})();
