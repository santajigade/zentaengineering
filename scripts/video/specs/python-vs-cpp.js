// Video spec for /python-vs-cpp/. Facts from the article only.
// Three lanes, the same RMS job on 1,000,000 samples flows left to right to the CPU: pure Python loop, NumPy, C++.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h,f,t1,t2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="4"/>`+(t2?txt(x+w/2,y+h/2-6,t1)+txt(x+w/2,y+h/2+30,t2,24,'#cfe6f5'):txt(x+w/2,y+h/2+10,t1));
const ar=(x1,x2,y,p='0.9s')=>`<path d="M${x1} ${y} H${x2}" stroke="${LB}" stroke-width="12" opacity=".4"/><path class="flow" d="M${x1} ${y} H${x2}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:${p}"/>`;
const tag=(y,t)=>`<rect x="780" y="${y}" width="190" height="48" rx="10" fill="#F5B800"/>${txt(875,y+34,t,28,NV)}`;
const H=110, R=[40,280,520];
const cpu=y=>box(820,y,150,H,NV,'CPU');
BLUE['python-vs-cpp'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Python vs C++</em> Speed Works',
 svg:`<g class="part" id="l1">${box(30,R[0],190,H,NV,'Python','loop')}${box(280,R[0],480,H,TL,'Interpreter','bytecode for every sample')}${cpu(R[0])}
  ${ar(220,276,R[0]+55,'2.4s')}${ar(760,816,R[0]+55,'2.4s')}${tag(R[0]+H+12,'48.7 ms')}</g>
 <g class="part" id="l2">${box(30,R[1],190,H,NV,'NumPy','np.mean')}${box(280,R[1],480,H,TL,'One call','pre-compiled C loop inside')}${cpu(R[1])}
  ${ar(220,276,R[1]+55)}${ar(760,816,R[1]+55)}${tag(R[1]+H+12,'0.80 ms')}</g>
 <g class="part" id="l3">${box(30,R[2],190,H,NV,'C++')}${box(280,R[2],480,H,TL,'g++ -O2','machine code built before run')}${cpu(R[2])}
  ${ar(220,276,R[2]+55)}${ar(760,816,R[2]+55)}${tag(R[2]+H+12,'0.59 ms')}</g>`,
 labels:[[40,250,'1,000,000 samples',125,R[0]+H,'start'],[40,490,'Same RMS job',125,R[1]+H,'start'],[40,730,'Best of three runs',125,R[2]+H,'start']],
 steps:[['A <b>pure Python loop</b> sends each of 1,000,000 samples through the <b>interpreter</b>: 48.7 ms.',['l1']],
        ['<b>NumPy</b> makes one call and runs the loop in <b>pre-compiled C code</b>: 0.80 ms.',['l2']],
        ['<b>C++</b> built with <b>g++ -O2</b> runs as machine code: 0.59 ms.',['l3']]],
 fact:['48.7 / 0.59 = 82.5','C++ ran 82 times faster than the loop, but NumPy came within 1.36 times of C++.'],
 end:'Memory per value, the GIL, RAII, pybind11, MicroPython and a decision table for your project.',
 caption:'Python or C++? We timed the same RMS calculation three ways, and NumPy closed most of the gap.',
 tags:['#Python','#Cpp','#NumPy','#Programming','#ZentaEngineering']};
})();
