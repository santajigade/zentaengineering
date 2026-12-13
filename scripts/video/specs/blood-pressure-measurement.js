// Video spec for /blood-pressure-measurement/. Facts from the article only.
// Arm with cuff over the artery, sensor and valve; the graph shows cuff pressure falling at 2.5 mmHg/s (within 2 to 3),
// Korotkoff sounds between systolic 120 and diastolic 80, oscillations peaking near 98 mmHg (0.45 SBP + 0.55 DBP).
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const RED='#ff5a5a', YE='#F5B800';
const X=t=>90+t*21.25, Y=p=>430+(170-p)*1.6, B=725;
const tS=16,tM=24.8,tD=32;
const env=t=>75*Math.exp(-(((t-tM)/(t<tM?7.5:8.5))**2));
let osc='';for(let t=0;t<=40.001;t+=0.1){osc+=(osc?'L':'M')+X(t).toFixed(1)+' '+(B-env(t)*Math.abs(Math.sin(Math.PI*t))).toFixed(1)}
let ticks='';for(let t=tS;t<=tD;t++){ticks+=`<path d="M${X(t)} 614V640" stroke="${RED}" stroke-width="5"/>`}
BLUE['blood-pressure-measurement'] = {
 pill:'BIOMEDICAL', title:'How <em>Blood Pressure Measurement</em> Works',
 svg:`<g class="part" id="arm"><rect x="30" y="170" width="460" height="150" rx="70" fill="#c98f74" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="artery"><path d="M40 285H480" stroke="${RED}" stroke-width="8" opacity=".45"/><g class="pulse"><path d="M60 285H470" stroke="${RED}" stroke-width="14" stroke-linecap="round"/></g></g>
 <g class="part" id="cuff"><rect x="150" y="135" width="190" height="220" rx="18" fill="${NV}" stroke="${LB}" stroke-width="5" opacity=".92"/>${txt(245,255,'CUFF',30)}</g>
 <g class="part" id="steth"><circle cx="410" cy="330" r="26" fill="${TL}" stroke="#fff" stroke-width="4"/><path d="M410 356V400" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="tube"><path d="M245 135V80H560" stroke="${LB}" stroke-width="8" fill="none" opacity=".4"/><path class="flow" d="M245 135V80H560" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:1s"/></g>
 <g class="part" id="sensor"><rect x="565" y="40" width="200" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(665,80,'Sensor',28)}${txt(665,112,'+ valve',26,'#7fd3ff')}
  <path class="flow" d="M665 132V180" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/>${txt(665,210,'air out',24,'#7fd3ff')}</g>
 <g class="part" id="display"><rect x="790" y="40" width="180" height="200" rx="14" fill="#08263d" stroke="${LB}" stroke-width="4"/>
  ${txt(880,110,'120/80',38,YE)}${txt(880,150,'mmHg',24,'#7fd3ff')}${txt(880,205,'MAP 93',30,'#fff')}</g>
 <g class="part" id="graph"><path d="M90 440V606H950" stroke="${LB}" stroke-width="3" fill="none"/>
  <path d="M90 ${Y(120)}H950M90 ${Y(98)}H950M90 ${Y(80)}H950" stroke="${LB}" stroke-width="2" stroke-dasharray="8 8" opacity=".6"/>
  <path d="M${X(0)} ${Y(160)}L${X(40)} ${Y(60)}" stroke="#fff" stroke-width="5"/><path class="flow" d="M${X(0)} ${Y(160)}L${X(40)} ${Y(60)}" stroke="${YE}" stroke-width="3" style="--p:1s"/>
  ${txt(945,Y(120)-8,'Systolic 120',24,RED,'end')}${txt(945,Y(98)-8,'Peak 98',24,TL,'end')}${txt(945,Y(80)-8,'Diastolic 80',24,RED,'end')}
  ${txt(80,Y(160)+8,'160',24,'#7fd3ff','end')}${txt(80,Y(60)+8,'60',24,'#7fd3ff','end')}</g>
 <g class="part" id="korot">${ticks}${txt(X(tS)-14,636,'Korotkoff',24,RED,'end')}</g>
 <g class="part" id="osc"><path d="M90 650V${B}H950" stroke="${LB}" stroke-width="3" fill="none"/><path d="${osc}" fill="none" stroke="${TL}" stroke-width="3"/>
  <circle class="pulse" cx="${X(tM)}" cy="${B-75}" r="9" fill="${YE}"/>${txt(100,700,'Oscillations',24,TL,'start')}</g>`,
 labels:[[600,330,'Stethoscope',436,330,'start'],[60,400,'Artery',120,292,'start']],
 steps:[['The <b>cuff</b> squeezes until blood stops in the artery, then a valve lets it fall at <b>2 to 3 mmHg/s</b>.',['cuff','arm','tube','sensor','graph']],
        ['The first <b>Korotkoff sound</b> marks <b>systolic</b>; when the sounds disappear, that is <b>diastolic</b>.',['steth','artery','korot']],
        ['A <b>sensor</b> in the monitor tracks cuff <b>oscillations</b>. They peak near <b>0.45 SBP + 0.55 DBP</b>.',['osc','sensor','display']]],
 fact:['MAP = (SBP + 2 DBP) / 3','For 120/80 that is 93 mmHg; the oscillation peak sits near 98 mmHg.'],
 end:'Korotkoff and oscillometric methods, the arterial line, where each fails and a worked 120/80 example.',
 caption:'What is the cuff really doing when it squeezes your arm? Korotkoff sounds, oscillations and the mean pressure.',
 tags:['#BloodPressure','#BiomedicalEngineering','#MedicalDevices','#Sensors','#ZentaEngineering']};
})();
