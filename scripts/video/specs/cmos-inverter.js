// Video spec for /cmos-inverter/. Facts from the article only.
// Left: CMOS inverter schematic. PMOS (gate bubble) from VDD to the output, NMOS from the output to ground,
// joined gates are the input, joined drains the output, load capacitance CL to ground.
// Until 6.6 s the input is low: PMOS on, current flows VDD > PMOS > output and charges CL (output high).
// From 6.6 s the input is high: NMOS on, CL discharges through the NMOS to ground (output low).
// Right: voltage transfer characteristic, Vout against Vin, switching threshold VM near VDD/2; a dot marks the state.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const sub=(a,b)=>`${a}<tspan baseline-shift="sub" font-size="18">${b}</tspan>`;
const W=`stroke="${LB}" stroke-width="4" fill="none"`;
// VTC plot: Vin 0..1 on X, Vout 0..1 on Y
const X=v=>740+220*v, Y=v=>560-380*v;
let vtc='';
for(let i=0;i<=60;i++){const v=i/60;const o=1/(1+Math.exp((v-0.5)*26));vtc+=(i?' L':'M')+X(v).toFixed(1)+' '+Y(o).toFixed(1);}
// transistor: channel bar at x=400, gate plate at x=375 between y0 and y1
const mos=(y0,y1,p)=>`<path d="M400 ${y0} V${y1}" stroke="#fff" stroke-width="7"/><path d="M378 ${y0+12} V${y1-12}" stroke="#fff" stroke-width="6"/>
 <path d="M400 ${y0+20} H450 M400 ${y1-20} H450" ${W}/>
 ${p?`<circle cx="362" cy="${(y0+y1)/2}" r="12" fill="${NV}" stroke="#fff" stroke-width="4"/><path d="M350 ${(y0+y1)/2} H230" ${W}/>`:`<path d="M378 ${(y0+y1)/2} H230" ${W}/>`}`;
BLUE['cmos-inverter'] = {
 pill:'ELECTRONICS', title:'How a <em>CMOS Inverter</em> Works',
 svg:`<style>.cw1{animation:cw1 22s linear both}@keyframes cw1{0%,29.6%{opacity:1}30.4%,100%{opacity:0}}
 .cw2{animation:cw2 22s linear both}@keyframes cw2{0%,29.6%{opacity:0}30.4%,100%{opacity:1}}</style>
 <g class="part" id="rails"><path d="M240 70 H640" stroke="${LB}" stroke-width="6"/>${txt(230,80,sub('V','DD'),30,'#fff','end')}
  <path d="M450 70 V170 M450 290 V470 M450 590 V680 M450 380 H660 M600 380 V528 M600 556 V680 M380 680 H660" ${W}/>
  <path d="M568 528 H632 M568 556 H632" stroke="#fff" stroke-width="7"/>${txt(644,552,sub('C','L'),28,'#fff','start')}
  <path d="M480 700 H520 M488 714 H512 M496 728 H504" stroke="${LB}" stroke-width="4"/><path d="M500 680 V700" ${W}/>
  <circle cx="450" cy="380" r="9" fill="#fff"/><circle cx="600" cy="380" r="7" fill="#fff"/>
  <path d="M40 380 H230 V230 M230 380 V530" ${W}/><circle cx="230" cy="380" r="9" fill="#fff"/>
  ${txt(40,360,'IN',30,'#fff','start')}${txt(660,360,'OUT',30,'#fff','end')}</g>
 <g class="part" id="pmos">${mos(150,310,1)}${txt(320,140,'PMOS',26)}</g>
 <g class="part" id="nmos">${mos(450,610,0)}${txt(320,650,'NMOS',26)}</g>
 <g class="part" id="charge"><g class="cw1"><path class="flow" d="M450 72 V170 H412 V290 H450 V380 H600 V524" fill="none" stroke="#fff" stroke-width="5" style="--p:.8s"/>
  ${txt(470,240,'ON',28,'#F5B800','start')}${txt(470,550,'OFF',28,'#7fd3ff','start')}
  ${txt(40,450,'IN = 0',28,'#7fd3ff','start')}${txt(468,440,'OUT = 1',26,'#F5B800','start')}</g></g>
 <g class="part" id="discharge"><g class="cw2"><path class="flow" d="M600 524 V380 H450 V470 H412 V590 H450 V678" fill="none" stroke="#fff" stroke-width="5" style="--p:.8s"/>
  ${txt(470,240,'OFF',28,'#7fd3ff','start')}${txt(470,550,'ON',28,'#F5B800','start')}
  ${txt(40,450,'IN = 1',28,'#F5B800','start')}${txt(468,440,'OUT = 0',26,'#7fd3ff','start')}</g></g>
 <g class="part" id="vtc"><path d="M740 150 V560 H970" ${W}/>
  <path d="M${X(.5)} 560 V${Y(.5)} H740" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="10 8" fill="none"/>
  <path d="${vtc}" fill="none" stroke="#F5B800" stroke-width="7" stroke-linejoin="round"/>
  ${txt(970,600,sub('V','in'),26,'#fff','end')}${txt(740,130,sub('V','out'),26,'#fff','middle')}
  ${txt(X(.5)-8,600,sub('V','M'),26,'#fff','end')}${txt(726,Y(1)+8,sub('V','DD'),24,'#fff','end')}${txt(726,568,'0',24,'#fff','end')}
  <circle class="cw1 pulse" cx="${X(0)}" cy="${Y(1)}" r="13" fill="#fff"/><circle class="cw2 pulse" cx="${X(1)}" cy="${Y(0)}" r="13" fill="#fff"/></g>`,
 labels:[[870,712,'Threshold',X(.5),Y(.5),'middle']],
 steps:[['Input <b>low</b>: the <b>PMOS</b> is on and the NMOS off, so the output is pulled up to <b>VDD</b> (logic 1).',['pmos','charge']],
        ['Input <b>high</b>: the <b>NMOS</b> is on and the PMOS off, so the load discharges to <b>ground</b> (logic 0).',['nmos','discharge']],
        ['The output flips near <b>VDD / 2</b>. One transistor is always off, so <b>static power</b> is almost zero.',['vtc']]],
 fact:['P<sub>dyn</sub> = α C<sub>L</sub> V<sub>DD</sub>² f','Power is used mainly when the output switches the load capacitance.'],
 end:'Circuit, transfer curve, noise margins, transistor sizing, propagation delay and power with a worked example.',
 caption:'One PMOS, one NMOS and almost no idle power: how the CMOS inverter works.',
 tags:['#CMOS','#VLSI','#Inverter','#ElectronicsEngineering','#ZentaEngineering']};
})();
