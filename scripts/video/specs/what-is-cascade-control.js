// Video spec for /instrumentation-control/what-is-cascade-control/. Facts from the article only.
// Steam heated water heater: steam enters from the left through the control valve and FT into the coil.
// FIC (secondary) moves the valve from the FT signal; TIC (primary) sets the FIC setpoint from the TT on the hot water outlet.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const bub=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="42" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(x,y+10,s,28)}`;
const steam='M30 520 H560 H830 V580 H600 V640 H860 H970';
BLUE['what-is-cascade-control'] = {
 pill:'INSTRUMENTATION', title:'How <em>Cascade Control</em> Works',
 svg:`<g class="part" id="tank"><rect x="560" y="300" width="300" height="400" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="566" y="340" width="288" height="354" rx="10" fill="${TL}" opacity="0.35"/>
  <path d="M380 670 H560" stroke="${LB}" stroke-width="14"/><path class="flow" d="M380 670 H560" stroke="#fff" stroke-width="3" style="--p:1.4s"/>
  ${t(380,650,'Cold water',24,'start')}
  <path d="M860 340 H970" stroke="${LB}" stroke-width="14"/><path class="flow" d="M860 340 H970" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="pipe"><path d="${steam}" fill="none" stroke="${LB}" stroke-width="14" stroke-linejoin="round"/>
  <path class="flow" d="${steam}" fill="none" stroke="#fff" stroke-width="3" style="--p:0.8s"/>${t(40,500,'Steam',26,'start')}</g>
 <g class="part" id="valve"><path d="M190 495 L250 545 V495 L190 545 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M220 520 V455" stroke="${LB}" stroke-width="5"/><path d="M180 455 A40 30 0 0 1 260 455 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="ft"><rect x="385" y="500" width="30" height="40" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M400 500 V442" stroke="${LB}" stroke-width="4"/>${bub(400,400,'FT')}</g>
 <g class="part" id="fic">${bub(220,150,'FIC')}
  <path class="flow" d="M220 192 V425" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" style="--p:0.6s"/>
  <path class="flow" d="M372 370 L250 182" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" style="--p:0.6s"/></g>
 <g class="part" id="tic">${bub(560,150,'TIC')}
  <path class="flow" d="M518 150 H262" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" style="--p:1.6s"/></g>
 <g class="part" id="tt"><path d="M930 340 V292" stroke="${LB}" stroke-width="4"/>${bub(930,250,'TT')}
  <path class="flow" d="M930 208 V110 H600 V108" fill="none" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 10" style="--p:1.6s"/></g>`,
 labels:[[690,60,'Primary TIC',590,120,'start'],[30,60,'Secondary FIC',190,118,'start'],[40,620,'Steam valve',205,540,'start'],[710,745,'Water heater',710,692,'middle']],
 steps:[['A <b>steam pressure dip</b> cuts the flow. The <b>FIC</b> opens the valve before the tank cools.',['pipe','valve','ft','fic']],
        ['The <b>primary TIC</b> sets the steam flow setpoint. The whole flow loop is its actuator.',['tic','tt','tank']],
        ['Make the inner loop <b>3 to 5 times faster</b>, and tune it first.',['fic','ft','valve']]],
 fact:['Inner loop 3 to 5 times faster','Tune the inner loop first, then the outer loop.'],
 end:'The speed rule, tuning order, plant examples and a checklist for when cascade pays off.',
 caption:'Why does a steam heater need two controllers on one valve? Cascade control explained.',
 tags:['#Instrumentation','#ProcessControl','#CascadeControl','#EngineeringStudents','#ZentaEngineering']};
})();
