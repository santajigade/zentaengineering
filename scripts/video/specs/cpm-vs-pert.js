// Video spec for /civil-engineering/cpm-vs-pert/. Facts from the article only.
// Activity-on-node network of the six-activity foundation job; critical path A, B, D, F flows left to right.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const node=(id,x,y,name,te,sl,crit)=>`<g class="part" id="${id}"><rect x="${x}" y="${y}" width="210" height="140" rx="14" fill="${crit?TL:NV}" stroke="${crit?'#f5b800':LB}" stroke-width="5"/>
 ${t(x+105,y+44,name,25)}${t(x+105,y+86,'TE '+te+' d',28,'middle','#e8fbff')}${t(x+105,y+122,'slack '+sl,26,'middle','#e8fbff')}</g>`;
const edge=(d,crit)=>crit?`<path d="${d}" stroke="#f5b800" stroke-width="8" marker-end="url(#ah)"/><path class="flow" style="--p:1s" d="${d}" stroke="#fff" stroke-width="4" stroke-dasharray="14 16"/>`
 :`<path d="${d}" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>`;
BLUE['cpm-vs-pert'] = {
 pill:'CIVIL', title:'How <em>CPM and PERT</em> Schedule a Job',
 svg:`<g class="part" id="crit">${edge('M230 130H267',1)}${edge('M430 200L590 474',1)}${edge('M740 500L820 418',1)}</g>
 <g class="part" id="other">${edge('M485 130H522',0)}${edge('M230 550H522',0)}${edge('M720 200L790 262',0)}</g>
 ${node('A',20,60,'A Clear site',3,0,1)}${node('B',275,60,'B Excavate',5,0,1)}${node('E',530,60,'E Drains',2,2,0)}
 ${node('C',20,480,'C Bend rebar',6,2,0)}${node('D',530,480,'D Rebar, forms',4,0,1)}${node('F',760,270,'F Pour',2,0,1)}`,
 labels:[[150,370,'Critical path',509,336,'middle'],[380,690,'2 days slack',380,556,'middle']],
 steps:[['CPM uses <b>one time</b> per activity: a forward and backward pass give a <b>12 day</b> finish.',['A','B','C','D','E','F']],
        ['PERT uses three: <b>TE = (O + 4M + P)/6</b>, so excavation grows from 4 to <b>5 days</b>.',['B','D']],
        ['Zero slack path <b>A, B, D, F</b> takes <b>14 days</b>, with only a <b>15 %</b> chance of day 12.',['crit','A','B','D','F']]],
 fact:['Mean 14 d, σ = 1.94 d','85 % chance of finishing by day 16.'],
 end:'Forward and backward pass, slack, PERT variance, completion odds and how to pick a method.',
 caption:'One foundation job, two schedules: how CPM and PERT differ.',
 tags:['#CPM','#PERT','#ProjectScheduling','#ConstructionManagement','#ZentaEngineering']};
})();
