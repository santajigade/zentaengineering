// Video spec for /instrumentation-control/ziegler-nichols-tuning/. Facts from the article only.
// Proportional only loop at the ultimate gain: SP into summing junction, P controller (Kc = Ku), process, PV fed back.
// Below: the process variable cycling with constant amplitude; Tu marked from peak to peak.
(()=>{
const t=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wave='M60 560 C 100 470, 130 440, 170 440 S 260 690, 300 680 S 390 450, 430 440 S 520 690, 560 680 S 650 450, 690 440 S 780 690, 820 680 S 910 450, 950 440';
BLUE['ziegler-nichols-tuning'] = {
 pill:'INSTRUMENTATION', title:'How <em>Ziegler Nichols Tuning</em> Works',
 svg:`<g class="part" id="loop"><path d="M30 160 H95" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <circle cx="130" cy="160" r="32" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(130,170,'Σ',30)}
  <path d="M162 160 H250" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path d="M530 160 H600" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path d="M860 160 H960 V320 H130 V200" fill="none" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M162 160 H250" stroke="#fff" stroke-width="3" style="--p:0.8s"/>
  <path class="flow" d="M530 160 H600" stroke="#fff" stroke-width="3" style="--p:0.8s"/>
  <path class="flow" d="M860 160 H960 V320 H130 V200" fill="none" stroke="#fff" stroke-width="3" style="--p:0.8s"/>
  ${t(40,140,'SP',26,'start')}${t(905,145,'PV',26,'middle')}</g>
 <g class="part" id="ctrl"><rect x="255" y="100" width="275" height="120" rx="14" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${t(392,155,'P only',32)}${t(392,195,'Kc = Ku',28)}</g>
 <g class="part" id="proc"><rect x="605" y="100" width="255" height="120" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(732,172,'Process',32)}</g>
 <g class="part" id="wave"><path d="M60 400 V720 H970" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M60 560 H960" stroke="${LB}" stroke-width="2" stroke-dasharray="10 10" opacity="0.6"/>
  <path d="${wave}" fill="none" stroke="#fff" stroke-width="7"/></g>
 <g class="part" id="tu"><circle class="pulse" cx="170" cy="440" r="12" fill="#F5B800"/><circle class="pulse" cx="430" cy="440" r="12" fill="#F5B800"/>
  <path d="M170 410 V385 M430 410 V385 M180 395 H420" stroke="#F5B800" stroke-width="5"/>${t(300,375,'Tu',34,'middle','#F5B800')}</g>`,
 labels:[[600,400,'Constant amplitude',690,445,'start'],[40,60,'I and D off',300,105,'start']],
 steps:[['Switch off I and D. Raise the <b>P gain</b> until the loop cycles with <b>constant amplitude</b>.',['ctrl','loop','wave']],
        ['That gain is the <b>ultimate gain Ku</b>. The time from peak to peak is the <b>ultimate period Tu</b>.',['wave','tu']],
        ['Classic PID: <b>Kp = 0.6 Ku</b>, <b>Ti = Tu/2</b> and <b>Td = Tu/8</b>.',['ctrl','proc']]],
 fact:['Kp = 0.6 Ku, Ti = Tu/2, Td = Tu/8','The 1942 classic rule aims at quarter wave decay.'],
 end:'The ultimate gain test, the full P, PI and PID table, a worked example and gentler rule sets.',
 caption:'Two numbers from one test give you PID gains. Ziegler Nichols tuning explained.',
 tags:['#Instrumentation','#ProcessControl','#PIDTuning','#EngineeringStudents','#ZentaEngineering']};
})();
