// Video spec for /safety-engineering/root-cause-analysis-methods/. Facts from the article only.
// Top: fishbone (Ishikawa) diagram for the article's pump bearing failure with the 6M bones; causes flow along the bones
// into the spine and on to the problem at the head. Bottom: the article's 5 Whys chain, read from the symptom
// (bearing overheated) to the root cause (no specialist review of procedures); the chain flows left to right.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const SY=250, bx=[200,420,640];
const top=['Man','Machine','Method'], bot=['Material','Measurement','Environment'];
const ctop=['Untrained','Vibration','No PM task'], cbot=['Supplier','Temp check','Heat'];
let bones='';
bx.forEach((x,i)=>{
 bones+=`<path d="M${x-80} 70 L${x} ${SY}" stroke="${LB}" stroke-width="5"/><path class="flow" d="M${x-80} 70 L${x} ${SY}" stroke="#fff" stroke-width="3" style="--p:1.2s"/>`;
 bones+=`<path d="M${x-80} 430 L${x} ${SY}" stroke="${LB}" stroke-width="5"/><path class="flow" d="M${x-80} 430 L${x} ${SY}" stroke="#fff" stroke-width="3" style="--p:1.2s"/>`;
 bones+=t(x-80,52,top[i],26,'middle','#cfe6f5')+t(x-80,468,bot[i],26,'middle','#cfe6f5');
 bones+=`<path d="M${x-40} 160 H${x}" stroke="${LB}" stroke-width="3"/>`+t(x+6,168,ctop[i],24,'start');
 bones+=`<path d="M${x-40} 340 H${x}" stroke="${LB}" stroke-width="3"/>`+t(x+6,348,cbot[i],24,'start');
});
const W=[['Bearing','overheated'],['Pump','misaligned'],['Motor not','realigned'],['Procedure','lacks step'],['No expert','review']];
let chain='';
W.forEach((w,i)=>{const x=30+i*192.5;
 if(i<4) chain+=`<path d="M${x+170} 650 H${x+192}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>`;
 if(i<4) chain+=`<rect x="${x}" y="590" width="170" height="120" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4" class="rcs" style="animation-delay:${i}s"/>`+t(x+85,622,'WHY '+(i+1),22,'middle','#7fd3ff')+t(x+85,660,w[0],24)+t(x+85,692,w[1],24);
});
BLUE['root-cause-analysis-methods'] = {
 pill:'SAFETY', title:'How <em>Root Cause Analysis</em> Works',
 svg:`<style>.rcs{animation:rcs 5s linear infinite}@keyframes rcs{0%,18%{stroke:#fff;stroke-width:8}20%,100%{stroke:#7fd3ff;stroke-width:4}}</style>
 <g class="part" id="spine"><path d="M30 ${SY} H792" stroke="${LB}" stroke-width="7" marker-end="url(#ah)"/><path class="flow" d="M30 ${SY} H780" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="head"><path d="M800 ${SY-90} H920 Q985 ${SY} 920 ${SY+90} H800 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(878,SY-25,'Pump',26)}${t(878,SY+9,'bearing',26)}${t(878,SY+43,'failure',26)}</g>
 <g class="part" id="bones">${bones}</g>
 <g class="part" id="whys">${chain}</g>
 <g class="part" id="root"><rect x="${30+4*192.5}" y="590" width="170" height="120" rx="12" fill="#F5B800" stroke="${LB}" stroke-width="4" class="pulse"/>
  ${t(30+4*192.5+85,622,'WHY 5',22,'middle','#0e3a5c')}${t(30+4*192.5+85,660,W[4][0],24,'middle','#0e3a5c')}${t(30+4*192.5+85,692,W[4][1],24,'middle','#0e3a5c')}</g>`,
 labels:[[880,110,'Effect',880,160,'middle'],[30,545,'5 Whys',115,590,'start'],[970,545,'Root cause',885,590,'end']],
 steps:[['<b>Define the problem</b> precisely, like repeated pump bearing failures, at the fish <b>head</b>.',['head','spine']],
        ['A <b>fishbone diagram</b> sorts possible causes into bones, using the <b>6 Ms</b> in manufacturing.',['bones']],
        ['The <b>5 Whys</b> follows the evidence to a fixable <b>root cause</b>: weak procedure control.',['whys','root']]],
 fact:['Fix causes, not symptoms','Three bearing failures in six months traced to a missing alignment step.'],
 end:'The 7 step RCA process, 5 Whys, fishbone, fault trees, a worked pump example and strong versus weak actions.',
 caption:'Why does the pump keep failing? Root cause analysis with the 5 Whys and a fishbone diagram finds the fix that sticks.',
 tags:['#RootCauseAnalysis','#5Whys','#FishboneDiagram','#SafetyEngineering','#ZentaEngineering']};
})();
