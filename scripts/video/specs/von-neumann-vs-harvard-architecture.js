// Video spec for /computer-science/von-neumann-vs-harvard-architecture/. Facts from the article only.
// Left: Von Neumann, CPU and one memory (instructions + data) on one shared bus, fetch and data take turns.
// Right: Harvard, CPU with separate instruction and data memories on separate buses, used at the same time.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const cpu=(x,w)=>`<rect x="${x}" y="110" width="${w}" height="150" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(x+w/2,180,'CPU',38)}${T(x+w/2,222,'ALU, control, registers',24,'middle','#cfe6f5')}`;
const mem=(x,w,a,b,f)=>`<rect x="${x}" y="530" width="${w}" height="180" rx="14" fill="${f}" stroke="${LB}" stroke-width="4"/>
 ${[0,1,2,3].map(i=>`<path d="M${x+20} ${620+i*20} H${x+w-20}" stroke="#fff" stroke-width="5" opacity=".55"/>`).join('')}${T(x+w/2,568,a,26)}${T(x+w/2,600,b,26)}`;
BLUE['von-neumann-vs-harvard-architecture'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Von Neumann vs Harvard</em> Architecture Works',
 svg:`${T(250,62,'VON NEUMANN',30,'middle','#F5B800')}${T(750,62,'HARVARD',30,'middle','#F5B800')}
 <path d="M500 40 V730" stroke="${LB}" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>
 <g class="part" id="vcpu">${cpu(90,320)}</g>
 <g class="part" id="vmem">${mem(60,380,'Instructions','+ data',TL)}</g>
 <g class="part" id="vbus"><path d="M250 262 V528" stroke="${LB}" stroke-width="22"/>
  <path class="flow" d="M250 520 V270" stroke="#fff" stroke-width="5" style="--p:1.6s"/></g>
 <g class="part" id="hcpu">${cpu(560,380)}</g>
 <g class="part" id="imem">${mem(530,200,'Instruction','memory',NV)}</g>
 <g class="part" id="dmem">${mem(760,210,'Data','memory',TL)}</g>
 <g class="part" id="ibus"><path d="M630 262 V528" stroke="${LB}" stroke-width="18"/><path class="flow" d="M630 520 V270" stroke="#fff" stroke-width="5" style="--p:.7s"/></g>
 <g class="part" id="dbus"><path d="M865 262 V528" stroke="${LB}" stroke-width="18"/><path class="flow" d="M858 520 V270" stroke="#fff" stroke-width="4" style="--p:.7s"/><path class="flow" d="M872 270 V520" stroke="#fff" stroke-width="4" style="--p:.7s"/></g>`,
 labels:[[290,405,'One bus',255,395,'start'],[750,350,'Fetch',638,395,'middle'],[750,470,'Data',857,440,'middle']],
 steps:[['<b>Von Neumann</b>: one memory holds instructions and data, and one <b>shared bus</b> carries both in turn.',['vcpu','vmem','vbus']],
        ['<b>Harvard</b>: separate <b>instruction</b> and <b>data</b> memories and buses, so both are accessed together.',['hcpu','imem','dmem','ibus','dbus']],
        ['If 40 percent of instructions need data, Von Neumann needs <b>1.4</b> bus cycles each, Harvard <b>1.0</b>.',['vbus','ibus','dbus']]],
 fact:['1.4 vs 1.0 bus cycles','Modern CPUs are modified Harvard: shared main memory, split L1 caches.'],
 end:'Both architectures, the Von Neumann bottleneck, modified Harvard designs and where each is used.',
 caption:'One shared bus or two? How Von Neumann and Harvard architectures fetch instructions and data.',
 tags:['#VonNeumann','#HarvardArchitecture','#ComputerArchitecture','#ComputerScience','#ZentaEngineering']};
})();
