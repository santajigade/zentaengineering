// Video spec for /types-of-beams/. Facts from the article only.
(()=>{
const T=(x,y,s,a='start',f=26)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${f}">${s}</text>`;
const udl=(y)=>`<path d="M80 ${y-75} H560" stroke="#fff" stroke-width="4"/>`+[80,140,200,260,320,380,440,500,560].map(x=>`<path class="flow" d="M${x} ${y-75} V${y-16}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.9s"/>`).join('');
const beam=(y)=>`<rect x="70" y="${y-12}" width="500" height="24" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;
const wall=(x,y,d)=>`<rect x="${d<0?x-24:x}" y="${y-60}" width="24" height="120" fill="${NV}" stroke="${LB}" stroke-width="3"/>`+[0,1,2,3,4,5].map(i=>`<path d="M${x+(d<0?-24:24)} ${y-50+i*20} l${d*-16} 14" stroke="${LB}" stroke-width="2"/>`).join('');
const bar=(y,w,v)=>`<rect x="680" y="${y-18}" width="${w}" height="40" fill="#F5B800"/>`+T(690+w,y+12,v,'start',28);
window.__beams={T,udl,beam,wall,bar};
})();
BLUE['types-of-beams'] = (()=>{const {T,udl,beam,wall,bar}=window.__beams;return {
 pill:'CIVIL', title:'How <em>Types of Beams</em> Work',
 svg:`<g class="part" id="ss">${udl(150)}${beam(150)}
  <path d="M80 162 L56 205 H104 Z" fill="${NV}" stroke="${LB}" stroke-width="3"/><path d="M44 210 H116" stroke="${LB}" stroke-width="3"/>
  <path d="M560 162 L536 195 H584 Z" fill="${NV}" stroke="${LB}" stroke-width="3"/><circle cx="545" cy="203" r="7" fill="${LB}"/><circle cx="575" cy="203" r="7" fill="${LB}"/><path d="M524 212 H596" stroke="${LB}" stroke-width="3"/>
  <path d="M80 165 Q320 215 560 165" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="cant">${udl(390)}${wall(70,390,-1)}${beam(390)}
  <path d="M70 405 Q350 412 568 455" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="fix">${udl(630)}${wall(70,630,-1)}${wall(570,630,1)}${beam(630)}
  <path d="M70 645 C150 645 220 664 320 664 C420 664 490 645 570 645" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="bar1">${T(680,110,'Simply supported')}${bar(150,40,'45 kN·m')}</g>
 <g class="part" id="bar2">${T(680,350,'Cantilever')}${bar(390,160,'180 kN·m')}</g>
 <g class="part" id="bar3">${T(680,590,'Fixed both ends')}${bar(630,27,'30 kN·m')}</g>`,
 labels:[[320,40,'w = 10 kN/m',320,72,'middle'],[30,262,'Pin',70,212],[610,262,'Roller',570,215,'end'],[100,500,'Fixed end',60,452],[600,500,'Free end',568,465,'end']],
 steps:[['Beams are named by their <b>supports</b>. A pin gives 2 reactions, a roller 1, a fixed end 2 and a moment.',['ss']],
        ['Load a <b>6 m beam</b> with <b>10 kN/m</b>. Simply supported, the peak moment is wL² ÷ 8 = <b>45 kN·m</b>.',['ss','bar1']],
        ['As a <b>cantilever</b> it rises to 180 kN·m. Fixed at both ends it falls to <b>30 kN·m</b>.',['cant','fix','bar2','bar3']]],
 fact:['M<sub>max</sub> = wL² ÷ 8','For the same load, a cantilever carries a moment four times larger.'],
 end:'Support types, six beam types, determinate and indeterminate beams, and one beam loaded three ways.',
 caption:'Why do supports matter so much? One 6 m beam, three support types, three very different moments in 22 seconds.',
 tags:['#StructuralEngineering','#CivilEngineering','#Beams','#EngineeringStudents','#ZentaEngineering']};})();
