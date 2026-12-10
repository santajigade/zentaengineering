// Video spec for /compiled-vs-interpreted-languages/. Facts from the article only.
// Three lanes, code flows left to right towards the CPU: ahead of time compiler, pure interpreter, bytecode plus virtual machine with JIT.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h,f,t1,t2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="4"/>`+(t2?txt(x+w/2,y+h/2-6,t1)+txt(x+w/2,y+h/2+30,t2,24,'#cfe6f5'):txt(x+w/2,y+h/2+10,t1));
const ar=(x1,x2,y,p='0.9s')=>`<path d="M${x1} ${y} H${x2}" stroke="${LB}" stroke-width="12" opacity=".4"/><path class="flow" d="M${x1} ${y} H${x2}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:${p}"/>`;
const H=110, R=[60,300,540];
const src=y=>box(30,y,170,H,NV,'Source','code'), cpu=y=>box(820,y,150,H,NV,'CPU');
BLUE['compiled-vs-interpreted-languages'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Compiled vs Interpreted</em> Languages Work',
 svg:`<g class="part" id="l1">${src(R[0])}${box(260,R[0],230,H,TL,'Compiler','whole program')}${box(550,R[0],210,H,TL,'Machine','code')}${cpu(R[0])}
  ${ar(200,256,R[0]+55)}${ar(490,546,R[0]+55)}${ar(760,816,R[0]+55)}</g>
 <g class="part" id="l2">${src(R[1])}${box(260,R[1],500,H,TL,'Interpreter','translate and execute each statement')}${cpu(R[1])}
  ${ar(200,256,R[1]+55)}${ar(760,816,R[1]+55)}</g>
 <g class="part" id="l3">${src(R[2])}${box(260,R[2],230,H,TL,'Bytecode','compiler')}${box(550,R[2],210,H,TL,'Virtual','machine')}${cpu(R[2])}
  ${ar(200,256,R[2]+55)}${ar(490,546,R[2]+55)}${ar(760,816,R[2]+55)}</g>
 <g class="part" id="jit"><rect x="560" y="${R[2]+H+12}" width="190" height="44" rx="10" fill="#F5B800"/>${txt(655,R[2]+H+43,'JIT: hot code',24,NV)}</g>`,
 labels:[[260,232,'Before run time',375,R[0]+H,'start'],[260,472,'While the program runs',510,R[1]+H,'start'],[40,730,'C#, Java, Python',115,R[2]+H,'start']],
 steps:[['A <b>compiler</b> translates the whole program to <b>machine code</b> before it runs: C, C++, Rust, Go.',['l1']],
        ['An <b>interpreter</b> translates and executes the program <b>statement by statement</b> while it runs.',['l2']],
        ['Java, C# and Python compile to <b>bytecode</b>; a <b>virtual machine</b> interprets it and <b>JIT</b> compiles hot code.',['l3','jit']]],
 fact:['Before or during run time','Compiled code runs at full hardware speed; an interpreter starts immediately and runs anywhere.'],
 end:'Compiler stages, interpreters, bytecode and JIT, a C vs Python loop, transpilers and a full comparison.',
 caption:'Compiled or interpreted: the difference is when your code is translated into something the CPU can run.',
 tags:['#Programming','#Compiler','#Interpreter','#ComputerScience','#ZentaEngineering']};
})();
