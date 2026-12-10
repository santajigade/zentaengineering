// Video spec for /safety-engineering/fmea-explained/. Facts from the article only.
// Top: the FMEA chain. Effect rated by severity S, cause by occurrence O, current controls by detection D, then
// RPN = S × O × D. Bottom: the article's brake hose crimping PFMEA as a worksheet: crimp too loose 10 × 3 × 6 = 180,
// label misprinted 4 × 5 × 5 = 100, and crimp after automatic measurement and die monitoring 10 × 2 × 2 = 40.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const bx=[[30,'EFFECT','Severity S'],[270,'CAUSE','Occurrence O'],[510,'CONTROL','Detection D']];
const cols=[30,420,545,670,795,970];
const row=(y,h,cells,fill,c='#fff')=>`<rect x="30" y="${y}" width="940" height="${h}" fill="${fill}" stroke="${LB}" stroke-width="3"/>`+
 cells.map((s,i)=>t(i==0?50:(cols[i]+cols[i+1])/2,y+h/2+10,s,i==0?28:32,i==0?'start':'middle',c)).join('')+
 cols.slice(1,5).map(x=>`<path d="M${x} ${y} V${y+h}" stroke="${LB}" stroke-width="3"/>`).join('');
BLUE['fmea-explained'] = {
 pill:'SAFETY', title:'How an <em>FMEA</em> Works',
 svg:`<g class="part" id="chain">${bx.map(([x,a,b])=>`<rect x="${x}" y="40" width="200" height="130" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(x+100,94,a,28)}${t(x+100,136,b,24,'middle','#0e3a5c')}`).join('')}
  ${[230,470,710].map(x=>`<path class="flow" d="M${x+2} 105 H${x+36}" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/>`).join('')}
  <rect x="750" y="40" width="220" height="130" rx="12" fill="${NV}" stroke="#F5B800" stroke-width="5"/>${t(860,94,'RPN',32,'middle','#F5B800')}${t(860,138,'S × O × D',28)}
  ${t(500,222,'Each rated 1 to 10, so RPN runs from 1 to 1000',26,'middle','#cfe6f5')}</g>
 <g class="part" id="head">${row(260,80,['Failure mode','S','O','D','RPN'],NV,'#7fd3ff')}</g>
 <g class="part" id="row1">${row(340,96,['Crimp too loose','10','3','6','180'],'rgba(207,63,58,.55)')}<rect class="pulse" x="805" y="352" width="155" height="72" rx="10" fill="none" stroke="#F5B800" stroke-width="5"/></g>
 <g class="part" id="row2">${row(436,96,['Label misprinted','4','5','5','100'],'rgba(14,58,92,.7)')}</g>
 <g class="part" id="row3"><path class="flow" d="M14 400 V580" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.9s"/>
  ${row(560,110,['Crimp after actions','10','2','2','40'],'rgba(46,158,91,.6)')}</g>`,
 labels:[[500,738,'Severity stays 10',482,672,'start']],
 steps:[['For each <b>failure mode</b>, rate the <b>severity</b> of its effect, <b>occurrence</b> of its cause and <b>detection</b>.',['chain','head']],
        ['Multiply: <b>RPN = S × O × D</b>. A loose brake hose crimp scores 10 × 3 × 6 = <b>180</b>, the top priority.',['row1','row2']],
        ['Automatic crimp measurement and die life monitoring cut it to <b>10 × 2 × 2 = 40</b>. Severity stays 10.',['row3']]],
 fact:['RPN = S × O × D','The 2019 AIAG-VDA Action Priority table gives most weight to severity.'],
 end:'Types of FMEA, the ten steps, rating scales, RPN and Action Priority, with a brake hose example.',
 caption:'Severity, occurrence and detection: how an FMEA ranks failure modes before they happen.',
 tags:['#FMEA','#RiskAnalysis','#Reliability','#QualityEngineering','#ZentaEngineering']};
})();
