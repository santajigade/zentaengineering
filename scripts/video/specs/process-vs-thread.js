// Video spec for /computer-science/process-vs-thread/. Facts from the article only.
// One process box: shared code, global data, heap and open files on top; three threads below, each with its own registers, PC and stack.
// Threads 1 and 3 run in parallel on two CPU cores (multi-core), thread 2 is ready and waits for a CPU. Running threads access shared memory.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const sh=(x,s)=>`<rect x="${x}" y="105" width="190" height="90" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(x+95,159,s,26)}`;
const th=(x,n,state)=>`<rect x="${x}" y="290" width="250" height="250" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${t(x+125,330,'Thread '+n,28)}${t(x+125,360,state,24,'middle','#7fd3ff')}
 <rect x="${x+25}" y="370" width="200" height="50" rx="8" fill="${TL}" stroke="#fff" stroke-width="2"/>${t(x+125,404,'Registers, PC',24)}
 <rect x="${x+45}" y="432" width="160" height="30" fill="#fff" opacity=".9"/><rect x="${x+45}" y="464" width="160" height="30" fill="#fff" opacity=".7"/><rect x="${x+45}" y="496" width="160" height="30" fill="#fff" opacity=".5"/>
 ${t(x+125,488,'Stack',24,'middle','#0e3a5c')}`;
BLUE['process-vs-thread'] = {
 pill:'COMPUTER SCIENCE', title:'How a <em>Process</em> and a <em>Thread</em> Work',
 svg:`<g class="part" id="proc"><rect x="30" y="40" width="940" height="530" rx="18" fill="none" stroke="${LB}" stroke-width="5"/>${t(500,85,'PROCESS: one private address space',26,'middle','#7fd3ff')}</g>
 <g class="part" id="shared">${sh(60,'Code')}${sh(290,'Global data')}${sh(520,'Heap')}${sh(750,'Open files')}</g>
 <g class="part" id="t1">${th(70,1,'running')}</g>
 <g class="part" id="t2">${th(375,2,'ready, waiting')}</g>
 <g class="part" id="t3">${th(680,3,'running')}</g>
 <g class="part" id="access"><path d="M195 286 V206" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M195 286 V212" stroke="#fff" stroke-width="3"/>
  <path d="M805 286 V206" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M805 286 V212" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="cores"><rect x="70" y="645" width="250" height="85" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(195,698,'CPU core 1',26)}
  <rect x="680" y="645" width="250" height="85" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(805,698,'CPU core 2',26)}
  <circle class="pulse" cx="100" cy="687" r="10" fill="#F5B800"/><circle class="pulse" cx="710" cy="687" r="10" fill="#F5B800"/>
  <path d="M195 544 V634" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M195 544 V628" stroke="#fff" stroke-width="3"/>
  <path d="M805 544 V634" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M805 544 V628" stroke="#fff" stroke-width="3"/></g>`,
 labels:[[310,258,'Shared by all threads',245,198,'start'],[310,620,'Own stack per thread',268,528,'start']],
 steps:[['A <b>process</b> is a running program with its own private <b>address space</b>: code, data, heap and files.',['proc','shared']],
        ['Each <b>thread</b> keeps its own <b>stack</b>, registers and program counter and shares everything else.',['t1','t2','t3']],
        ['On a <b>multi-core</b> CPU, threads of one process run truly in parallel on different <b>cores</b>.',['cores','t1','t3','access']]],
 fact:['No lock: often under 2,000,000','Two threads each add 1 a million times; a lock or atomic always gives 2,000,000.'],
 end:'What each one owns, process states, context switching, race conditions, deadlock and when to use each.',
 caption:'Process vs thread: a process owns its memory, threads share it and each keep their own stack.',
 tags:['#OperatingSystems','#Concurrency','#Multithreading','#ComputerScience','#ZentaEngineering']};
})();
