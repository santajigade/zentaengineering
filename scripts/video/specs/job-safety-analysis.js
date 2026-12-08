// Video spec for /job-safety-analysis/. Facts from the article only.
// JSA form for the fan belt change (risk before and after controls) and the hierarchy of controls.
(()=>{
const T=(x,y,s,a,c)=>`<text x="${x}" y="${y}" text-anchor="${a||'start'}" fill="${c||'#fff'}" font-family="Open Sans" font-weight="800" font-size="${s||26}">`;
const rows=[['1 Isolate fan','Start up','15','5'],['2 Remove guard','Cut hand','6','4'],['3 Replace belt','Caught','12','4'],['4 Refit, test','Guard off','8','4']];
const Y=i=>192+i*104;
const hier=['Elimination','Substitution','Engineering','Administrative','PPE'];
BLUE['job-safety-analysis'] = {
 pill:'SAFETY', title:'How a <em>Job Safety Analysis</em> Works',
 svg:`<g class="part" id="form"><rect x="30" y="60" width="580" height="590" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="30" y="60" width="580" height="80" rx="12" fill="${TL}"/>
  ${T(50,112,26)}JOB STEP</text>${T(290,112,26)}HAZARD</text>${T(595,112,26,'end')}RISK</text>
  <path d="M30 140 H610 M275 140 V650 M440 140 V650" stroke="${LB}" stroke-width="3"/>
  <g id="steps">${rows.map((r,i)=>`${T(48,Y(i)+8,25)}${r[0]}</text>${T(290,Y(i)+8,25)}${r[1]}</text><path d="M30 ${Y(i)+52} H610" stroke="${LB}" stroke-width="2" opacity=".6"/>`).join('')}</g></g>
 <g class="part" id="risk">${rows.map((r,i)=>`${T(470,Y(i)+8,28,'middle',+r[2]>=10?'#F5B800':'#fff')}${r[2]}</text><path d="M498 ${Y(i)} H540" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>${T(575,Y(i)+8,28,'middle')}${r[3]}</text>`).join('')}
  <rect x="30" y="558" width="580" height="90" rx="10" fill="${TL}" opacity=".6"/>${T(48,612,26)}TOTAL</text>${T(470,612,28,'middle','#F5B800')}41</text><path d="M498 604 H540" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>${T(575,612,28,'middle')}17</text></g>
 <g class="part" id="hier">${hier.map((h,i)=>{const w=360-i*32,x=800-w/2,y=150+i*104;return `<rect x="${x}" y="${y}" width="${w}" height="86" rx="10" fill="${i<3?TL:NV}" stroke="${LB}" stroke-width="3"/>${T(800,y+53,25,'middle')}${h}</text>`;}).join('')}</g>
 <g class="part" id="eff"><path class="flow" d="M985 650 V160" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:1s"/></g>
 <g class="part" id="loop"><path class="flow" d="M320 655 V700 H20 V100 H28" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:1.2s"/></g>`,
 labels:[[800,80,'Hierarchy of controls',800,145,'middle'],[640,740,'Review and update',320,700,'middle']],
 steps:[['A JSA breaks one task into <b>job steps</b> and lists the <b>hazards</b> of each, with the workers who do it.',['form','steps']],
        ['Controls follow the <b>hierarchy</b>: elimination, substitution, engineering, administrative, then <b>PPE</b>.',['hier','eff']],
        ['For a fan belt change, <b>lockout</b> and a stopped pulley help cut the total risk from <b>41 to 17</b>.',['risk','loop']]],
 fact:['Risk = likelihood × severity','The belt change JSA total falls 41 to 17, about 59 percent.'],
 end:'When to use a JSA, the six steps, risk scoring, a worked belt change example and common mistakes.',
 caption:'How a job safety analysis works: job steps, hazards, the hierarchy of controls and risk before and after.',
 tags:['#JobSafetyAnalysis','#SafetyEngineering','#WorkplaceSafety','#EngineeringStudents','#ZentaEngineering']};
})();
