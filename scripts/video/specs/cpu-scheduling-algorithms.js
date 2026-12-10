// Video spec for /computer-science/cpu-scheduling-algorithms/. Facts from the article only.
// Worked example: P1 6, P2 8, P3 7, P4 3 ms, all arrive at 0. FCFS 6,14,21,24 (avg wait 10.25 ms),
// SJF P4,P1,P3,P2 ends 3,9,16,24 (avg 7 ms), RR q=4: P1 0-4, P2 4-8, P3 8-12, P4 12-15, P1 15-17, P2 17-21, P3 21-24 (avg 13.25 ms).
// A white time cursor sweeps the three Gantt charts from 0 to 24 ms.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const C={P1:'#13a89e',P2:'#2f6fa8',P3:'#6a55b0',P4:'#b8741a'};
const X=ms=>170+ms*800/24;
const row=(y,segs,name,avg)=>{let s=t(30,y+30,name,26,'start')+t(30,y+62,avg,24,'start','#F5B800');let b=new Set([0]);
 for(const [p,a,e] of segs){s+=`<rect x="${X(a)}" y="${y}" width="${X(e)-X(a)}" height="60" fill="${C[p]}" stroke="${LB}" stroke-width="3"/>`+t((X(a)+X(e))/2,y+39,p,24);b.add(e);}
 for(const v of b) s+=t(X(v),y+88,v,22,'middle','#cfe6f5');return s;};
const q=(x,p,ms)=>`<rect x="${x}" y="95" width="120" height="100" rx="12" fill="${C[p]}" stroke="${LB}" stroke-width="4"/>${t(x+60,138,p,30)}${t(x+60,176,ms+' ms',24)}`;
BLUE['cpu-scheduling-algorithms'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>CPU Scheduling</em> Works',
 svg:`<style>.cur{animation:cur 6s linear infinite}@keyframes cur{from{transform:translateX(0)}to{transform:translateX(800px)}}</style>
 <g class="part" id="queue"><rect x="25" y="80" width="555" height="130" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>${q(40,'P4',3)}${q(175,'P3',7)}${q(310,'P2',8)}${q(445,'P1',6)}</g>
 <g class="part" id="cpu"><rect x="725" y="70" width="245" height="150" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="790" y="100" width="115" height="90" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/>${t(847,157,'CPU',30)}
  <path d="M770 115h20M770 145h20M770 175h20M905 115h20M905 145h20M905 175h20" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="disp"><path class="flow" d="M585 145H715" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>${t(652,128,'dispatch',22,'middle','#cfe6f5')}</g>
 <g class="part" id="fcfs">${row(270,[['P1',0,6],['P2',6,14],['P3',14,21],['P4',21,24]],'FCFS','10.25 ms')}</g>
 <g class="part" id="sjf">${row(400,[['P4',0,3],['P1',3,9],['P3',9,16],['P2',16,24]],'SJF','7 ms')}</g>
 <g class="part" id="rr">${row(530,[['P1',0,4],['P2',4,8],['P3',8,12],['P4',12,15],['P1',15,17],['P2',17,21],['P3',21,24]],'RR q=4','13.25 ms')}</g>
 <g class="part" id="clk"><g class="cur"><path d="M170 258V600" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><circle cx="170" cy="254" r="7" fill="#fff"/></g></g>`,
 labels:[[30,52,'Ready queue',200,80,'start'],[970,52,'CPU core',848,70,'end'],[300,705,'Time quantum 4 ms',236,590,'start']],
 steps:[['The scheduler picks a process from the <b>ready queue</b> and the <b>dispatcher</b> gives it the CPU.',['queue','disp','cpu']],
        ['<b>SJF</b> runs the shortest burst first: P4, P1, P3, P2, giving the lowest average wait of <b>7 ms</b>.',['sjf']],
        ['<b>Round robin</b> gives each process a <b>4 ms</b> slice in turn, so all start within 12 ms.',['rr']]],
 fact:['WT = TAT − burst','Average wait: FCFS 10.25, SJF 7, RR 13.25 ms.'],
 end:'FCFS, SJF, SRTF, priority, round robin and multilevel queues, with criteria, Gantt charts and a worked example.',
 caption:'Same four processes, three schedulers: how FCFS, SJF and round robin share one CPU core.',
 tags:['#OperatingSystems','#CPUScheduling','#RoundRobin','#ComputerScience','#ZentaEngineering']};
})();
