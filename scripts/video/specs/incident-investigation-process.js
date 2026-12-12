// Video spec for /safety-engineering/incident-investigation-process/. Facts from the article only.
// Four OSHA steps in a loop: scene, facts, root causes, actions, with feedback to the start.
(()=>{
const t=(x,y,s,fs=30,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(id,x,y,n,l1,l2,fill)=>`<g class="part" id="${id}"><rect x="${x}" y="${y}" width="420" height="230" rx="20" fill="${fill}" stroke="${LB}" stroke-width="5"/>${t(x+210,y+70,'Step '+n,34,'middle','#ffd84d')}${t(x+210,y+130,l1,34)}${t(x+210,y+178,l2,34)}</g>`;
const ar=(d)=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="8" marker-end="url(#ah)"/><path class="flow" style="--p:.9s" d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 12"/>`;
BLUE['incident-investigation-process'] = {
 pill:'SAFETY', title:'How an <em>Incident Investigation</em> Works',
 svg:`${box('b1',40,40,1,'Preserve and','record the scene',NV)}
 ${box('b2',540,40,2,'Collect','information',NV)}
 ${box('b3',540,490,3,'Find the','root causes',NV)}
 ${box('b4',40,490,4,'Implement','corrective actions',TL)}
 <g class="part" id="arrows">${ar('M462 155H530')}${ar('M750 272V480')}${ar('M538 605H470')}${ar('M150 488V282')}</g>`,
 labels:[[300,400,'Feed back',160,385,'start']],
 steps:[['Make the area safe, then <b>preserve and record the scene</b> with photos and sketches.',['b1']],
        ['<b>Interview promptly</b>: fact-finding, not fault-finding. Pull the records.',['b2']],
        ['Keep asking <b>why</b> to reach the <b>root cause</b>, then act on it and feed back.',['b3','b4','arrows']]],
 fact:['Not complete until fixed','OSHA: actions must address the root causes.'],
 end:'The four steps, HSG245 levels, interview tips, a near miss example and SMART actions.',
 caption:'Scene, facts, root causes, actions: how an incident investigation works.',
 tags:['#IncidentInvestigation','#SafetyEngineering','#RootCauseAnalysis','#NearMiss','#ZentaEngineering']};
})();
