// Video spec for /environmental-impact-assessment/. Facts from the article only.
// Serpentine flowchart of the eight EIA stages; a highlight walks through them in order; consultation feeds back to the report.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const X=[40,370,700], Yr=[90,320,550], W=260, H=110;
// stage: [col,row,line1,line2]
const S=[[0,0,'1 Screening',''],[1,0,'2 Scoping',''],[2,0,'3 Baseline','studies'],[2,1,'4 Impact','prediction'],[1,1,'5 Mitigation','and alternatives'],[0,1,'6 EIA report','and EMP'],[0,2,'Public','consultation'],[1,2,'7 Review and','decision'],[2,2,'8 Monitoring','']];
const box=(i)=>{const [c,r,a,b]=S[i],x=X[c],y=Yr[r];return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 <rect class="seq" style="animation-delay:${i}s" x="${x}" y="${y}" width="${W}" height="${H}" rx="14" fill="${TL}"/>
 ${b?txt(x+W/2,y+48,a)+txt(x+W/2,y+84,b,22,'#cfe6f5'):txt(x+W/2,y+66,a)}`;};
const g=(id,ids)=>`<g class="part" id="${id}">${ids.map(box).join('')}</g>`;
BLUE['environmental-impact-assessment'] = {
 pill:'ENVIRONMENTAL', title:'How an <em>Environmental Impact Assessment</em> Works',
 svg:`<style>.seq{opacity:0;animation:eiaseq 9s linear infinite}@keyframes eiaseq{0%{opacity:0}2%{opacity:.85}10%{opacity:.85}12%{opacity:0}100%{opacity:0}}</style>
 <g class="part" id="arrows">${fl('M300 145 H362')}${fl('M630 145 H692')}${fl('M830 200 V312')}${fl('M700 375 H638')}${fl('M370 375 H308')}${fl('M170 430 V542')}${fl('M300 605 H362')}${fl('M630 605 H692')}
  <path class="flow" d="M290 580 Q335 490 290 440" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:1.2s"/></g>
 ${g('scr',[0,1])}${g('base',[2,3])}${g('mit',[4,5])}${g('dec',[6,7,8])}`,
 labels:[[400,500,'Comments go back into the report',318,512,'start']],
 steps:[['<b>Screening</b> decides if a full EIA is needed. <b>Scoping</b> sets the key issues and terms of reference.',['scr']],
        ['<b>Baseline studies</b> describe air, water, noise, ecology and people. <b>Impacts</b> are then predicted and rated.',['base']],
        ['<b>Mitigation</b>, the report and <b>EMP</b>, public consultation, a <b>decision</b>, then monitoring.',['mit','dec']]],
 fact:['S = M × R','Impact magnitude times receptor sensitivity, each scored, for example, from 1 to 5.'],
 end:'Every EIA step, baseline parameters, impact rating, the mitigation hierarchy and a worked PM10 example.',
 caption:'Before a plant, mine or highway is approved, an EIA predicts its effects. Here are the steps in order.',
 tags:['#EIA','#EnvironmentalEngineering','#Sustainability','#Environment','#ZentaEngineering']};
})();
