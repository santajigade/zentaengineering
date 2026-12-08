// Video spec for /plc-ladder-logic/. Facts from the article only.
// The article's two rungs. Rung 1: START (momentary) in parallel with seal-in contact M, in series with STOP and OL
// (healthy NC field devices, so their contacts are true at rest), driving the MOTOR coil.
// Rung 2: M enables TON T1 (PT 5 s), whose output drives the FAN coil.
// Timeline matched to the step cards (22 s): START held 3.4 to 5.4 s, MOTOR on at 3.5 s, seal-in contact true on the
// next scan (3.6 s) and holding after START is released, TON runs 5 s, FAN on at 8.5 s. Power flow runs left to right.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const R1=230, BR=370, R2=600;
const flow=(d,cls)=>`<g class="${cls}"><path class="flow" d="${d}" stroke="#fff" stroke-width="6" fill="none" style="--p:.8s"/></g>`;
// contact: two bars at x and x+44, wires to them drawn separately; fill shows the contact is true
const contact=(x,y,tag,cls,ty)=>`<rect class="${cls}" x="${x}" y="${y-32}" width="44" height="64" fill="${TL}"/>
 <path d="M${x} ${y-36} V${y+36} M${x+44} ${y-36} V${y+36}" stroke="#fff" stroke-width="7"/>${txt(x+22,ty??(y-50),tag,26)}`;
const coil=(x,y,tag,cls)=>`<circle class="${cls}" cx="${x}" cy="${y}" r="38" fill="${TL}"/><circle cx="${x}" cy="${y}" r="38" fill="none" stroke="#fff" stroke-width="6"/>${txt(x,y-56,tag,26)}`;
const pc=t=>(t/22*100).toFixed(2);
const on=(n,a,b=22)=>`.${n}{animation:${n} 22s linear infinite}@keyframes ${n}{0%,${pc(a)}%{opacity:0}${pc(a+.05)}%,${pc(b)}%{opacity:1}${b<22?`${pc(b+.05)}%,100%{opacity:0}`:''}}`;
BLUE['plc-ladder-logic'] = {
 pill:'AUTOMATION', title:'How <em>PLC Ladder Logic</em> Works',
 svg:`<style>
 ${on('kst',3.4,5.4)} ${on('kmo',3.5)} ${on('kse',3.6)} ${on('kfa',8.5)}
 .ktm{transform-box:fill-box;transform-origin:left center;animation:ktm 22s linear infinite}@keyframes ktm{0%,${pc(3.5)}%{transform:scaleX(0)}${pc(8.5)}%,100%{transform:scaleX(1)}}
 </style>
 <g class="part" id="rails"><path d="M50 120 V690 M950 120 V690" stroke="${LB}" stroke-width="10"/>
  <path d="M50 ${R1} H140 M184 ${R1} H300 V${R1} M90 ${R1} V${BR} H140 M184 ${BR} H300 V${R1} M300 ${R1} H390 M434 ${R1} H540 M584 ${R1} H782 M858 ${R1} H950" stroke="${LB}" stroke-width="4" fill="none"/>
  <path d="M50 ${R2} H140 M184 ${R2} H330 M640 ${R2} H782 M858 ${R2} H950" stroke="${LB}" stroke-width="4" fill="none"/></g>
 <g class="part" id="start">${flow(`M50 ${R1} H300`,'kst')}${contact(140,R1,'START','kst')}</g>
 <g class="part" id="seal">${flow(`M50 ${R1} H90 V${BR} H300 V${R1}`,'kse')}${contact(140,BR,'M','kmo',BR+66)}</g>
 <g class="part" id="motor">${flow(`M300 ${R1} H950`,'kmo')}${contact(390,R1,'STOP','')}${contact(540,R1,'OL','')}${coil(820,R1,'MOTOR','kmo')}</g>
 <g class="part" id="timer">${flow(`M50 ${R2} H330`,'kmo')}${contact(140,R2,'M','kmo')}
  <rect x="330" y="${R2-95}" width="310" height="190" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(485,R2-50,'TON  T1',30)}${txt(485,R2+2,'PT = 5 s',28,'#cfe6f5')}
  <rect x="360" y="${R2+40}" width="250" height="30" rx="6" fill="none" stroke="${LB}" stroke-width="3"/><rect class="ktm" x="363" y="${R2+43}" width="244" height="24" rx="4" fill="#F5B800"/></g>
 <g class="part" id="fan">${flow(`M640 ${R2} H950`,'kfa')}${coil(820,R2,'FAN','kfa')}</g>`,
 labels:[[30,60,'Power rail',50,130,'start'],[500,60,'Series contacts',412,150,'middle'],[970,60,'Output coil',850,250,'end'],
         [300,470,'Seal-in',184,370,'start'],[330,748,'On delay timer',485,695,'start']],
 steps:[['Pressing <b>START</b> closes the path through STOP and OL, so the <b>MOTOR coil</b> turns on.',['start','motor']],
        ['The <b>M contact</b> in parallel seals in, so the rung stays true after START is released.',['seal']],
        ['In rung 2 a <b>TON timer</b> starts the fan only after the motor has run for <b>5 seconds</b>.',['timer','fan']]],
 fact:['Delay = input + 2 × scan + output','A 3 ms input, 10 ms scan and 1 ms output give 24 ms worst case.'],
 end:'Ladder symbols, the scan cycle, AND, OR and NOT, seal-in circuits, timers, counters and a response time example.',
 caption:'How does a PLC read a ladder diagram? Rails, contacts, coils, the seal-in rung and a TON timer in 22 seconds.',
 tags:['#PLC','#LadderLogic','#IndustrialAutomation','#EngineeringStudents','#ZentaEngineering']};
})();
