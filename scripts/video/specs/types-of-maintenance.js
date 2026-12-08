// Video spec for /manufacturing-engineering/types-of-maintenance/. Facts from the article only.
// Three timelines of equipment condition against time (time runs left to right):
// breakdown (run to failure, unplanned downtime), preventive (restored at fixed intervals), predictive (work when the measured condition reaches an alarm level).
(()=>{
const T=(x,y,s,fs=28,a='start',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const ax=y=>`<path d="M220 ${y} V${y-150} M220 ${y} H965" stroke="${LB}" stroke-width="3" fill="none" marker-end="url(#ah)"/>`;
const wr=(x,y)=>`<g transform="translate(${x} ${y}) rotate(45)"><rect x="-5" y="-6" width="10" height="30" rx="3" fill="#F5B800"/><circle cx="0" cy="-12" r="13" fill="#F5B800"/><rect x="-5" y="-30" width="10" height="16" fill="${NV}"/></g>`;
const L=(d,fl)=>`<path d="${d}" fill="none" stroke="${TL}" stroke-width="8" stroke-linejoin="round"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" style="--p:${fl}"/>`;
const b1='M230 70 L520 95 L560 120 L580 195 H670 V70 L960 95';
const b2='M230 300 L400 330 V300 L570 330 V300 L740 330 V300 L910 330 V300 L960 309';
let b3='M230 535';for(let i=1;i<=20;i++){const x=230+i*20;b3+=` L${x} ${(535+75*Math.pow(i/20,2.2)).toFixed(1)}`;}b3+=' V535';for(let i=1;i<=15;i++){const x=630+i*22;b3+=` L${x} ${(535+40*Math.pow(i/15,2.2)).toFixed(1)}`;}
BLUE['types-of-maintenance'] = {
 pill:'MANUFACTURING', title:'How the <em>Types of Maintenance</em> Work',
 svg:`<g class="part" id="lane1">${T(30,70,'Breakdown',28)}${T(30,104,'run to fail',24,'start','#cfe6f5')}${ax(215)}${L(b1,'1.4s')}</g>
 <g class="part" id="fail"><circle class="pulse" cx="572" cy="160" r="16" fill="#ff7a45"/><path d="M582 205 H668" stroke="#ff7a45" stroke-width="6"/></g>
 <g class="part" id="lane2">${T(30,300,'Preventive',28)}${T(30,334,'time or usage',24,'start','#cfe6f5')}${ax(445)}${L(b2,'1.4s')}</g>
 <g class="part" id="tools">${[400,570,740,910].map(x=>wr(x,390)).join('')}<path d="M400 420 V430 H570 V420" stroke="#F5B800" stroke-width="4" fill="none"/></g>
 <g class="part" id="lane3">${T(30,530,'Predictive',28)}${T(30,564,'monitored',24,'start','#cfe6f5')}${ax(705)}${L(b3,'1.4s')}</g>
 <g class="part" id="alarm"><path d="M230 610 H960" stroke="#ff7a45" stroke-width="4" stroke-dasharray="14 10"/>
  ${[310,390,470,550].map((x,i)=>`<circle class="pulse" cx="${x}" cy="${(535+75*Math.pow((x-230)/400,2.2)).toFixed(1)}" r="9" fill="#fff"/>`).join('')}${wr(630,650)}</g>`,
 labels:[[520,200,'Failure',566,168,'end'],[485,494,'Fixed interval',485,430,'middle'],[950,670,'Alarm level',880,612,'end']],
 steps:[['<b>Breakdown</b>: equipment runs until it fails, then it is repaired, with <b>unplanned downtime</b>.',['lane1','fail']],
        ['<b>Preventive</b>: tasks at <b>fixed intervals</b> of time or usage, such as oil changes every 2000 hours.',['lane2','tools']],
        ['<b>Predictive</b>: condition is monitored, and work starts when measurements show <b>deterioration</b>.',['lane3','alarm']]],
 fact:['A = MTBF ÷ (MTBF + MTTR)','Predictive example: availability rises from 97.4% to 99.7%.'],
 end:'Breakdown, preventive, predictive and proactive maintenance, RCM, TPM, OEE and a worked availability example.',
 caption:'Breakdown, preventive or predictive? How the main types of maintenance keep machines running.',
 tags:['#Maintenance','#PredictiveMaintenance','#ManufacturingEngineering','#Reliability','#ZentaEngineering']};
})();
