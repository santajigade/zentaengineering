// Video spec for /electrical-engineering/synchronous-generator-working-principle/. Facts from the article only.
// Two pole rotor turns clockwise; N pole passes coil A, then B (120 deg clockwise), then C, so phases follow a, b, c.
(()=>{
const t=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['synchronous-generator-working-principle'] = {
 pill:'ELECTRICAL', title:'How a <em>Synchronous Generator</em> Works',
 svg:`<g class="part" id="stator">${ring(290,390,290,185,NV)}<circle cx="290" cy="158" r="30" fill="#ff8a80" stroke="${LB}" stroke-width="4"/>${t(290,168,"A",28,"middle","#0e3a5c")}<circle cx="491" cy="274" r="30" fill="#7fe0d6" stroke="${LB}" stroke-width="4"/>${t(491,284,"C'",28,"middle","#0e3a5c")}<circle cx="491" cy="506" r="30" fill="#ffd75e" stroke="${LB}" stroke-width="4"/>${t(491,516,"B",28,"middle","#0e3a5c")}<circle cx="290" cy="622" r="30" fill="#ff8a80" stroke="${LB}" stroke-width="4"/>${t(290,632,"A'",28,"middle","#0e3a5c")}<circle cx="89" cy="506" r="30" fill="#7fe0d6" stroke="${LB}" stroke-width="4"/>${t(89,516,"C",28,"middle","#0e3a5c")}<circle cx="89" cy="274" r="30" fill="#ffd75e" stroke="${LB}" stroke-width="4"/>${t(89,284,"B'",28,"middle","#0e3a5c")}</g>
 <g class="part" id="rotor"><g class="spin-cw" style="--p:3s"><rect x="260" y="270" width="60" height="240" rx="8" fill="#fff" stroke="${LB}" stroke-width="4"/>
  <path d="M222 232 H358 L346 270 H234 Z" fill="#ff8a80" stroke="${LB}" stroke-width="4"/>
  <path d="M222 548 H358 L346 510 H234 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle cx="290" cy="390" r="18" fill="#F5B800"/></g></g>
 <g class="part" id="waves"><path d="M630 400 H965 M630 290 V510" stroke="${LB}" stroke-width="3" fill="none"/><path d="M630 400 L640 383 L650 367 L660 351 L670 338 L680 327 L690 318 L700 313 L710 310 L720 311 L730 315 L740 322 L750 332 L760 344 L770 359 L780 375 L790 391 L800 409 L810 425 L820 441 L830 456 L840 468 L850 478 L860 485 L870 489 L880 490 L890 487 L900 482 L910 473 L920 462 L930 449 L940 433 L950 417 L960 400" stroke="#ff8a80" stroke-width="7" fill="none"/><path d="M630 478 L640 485 L650 489 L660 490 L670 487 L680 482 L690 473 L700 462 L710 449 L720 433 L730 417 L740 400 L750 383 L760 367 L770 351 L780 338 L790 327 L800 318 L810 313 L820 310 L830 311 L840 315 L850 322 L860 332 L870 344 L880 359 L890 375 L900 391 L910 409 L920 425 L930 441 L940 456 L950 468 L960 478" stroke="#ffd75e" stroke-width="7" fill="none"/><path d="M630 322 L640 332 L650 344 L660 359 L670 375 L680 391 L690 409 L700 425 L710 441 L720 456 L730 468 L740 478 L750 485 L760 489 L770 490 L780 487 L790 482 L800 473 L810 462 L820 449 L830 433 L840 417 L850 400 L860 383 L870 367 L880 351 L890 338 L900 327 L910 318 L920 313 L930 310 L940 311 L950 315 L960 322" stroke="#7fe0d6" stroke-width="7" fill="none"/>
  ${t(690,280,'a',34,'middle','#ff8a80')}${t(800,280,'b',34,'middle','#ffd75e')}${t(910,280,'c',34,'middle','#7fe0d6')}</g>`,
 labels:[[640,170,"Stator winding",472,255,'start'],[640,640,'DC field rotor',330,450,'start'],[800,560,'120° apart',800,500,'middle']],
 steps:[['The <b>rotor</b> carries a <b>DC field</b>. Turning it sweeps flux past the fixed <b>stator coils</b>.',['rotor']],
        ['Coils <b>A</b>, <b>B</b> and <b>C</b> sit <b>120°</b> apart, so the three phase voltages come out 120° apart.',['stator','waves']],
        ['Speed is locked to frequency: a <b>32 pole</b> hydro unit turns at <b>225 rpm</b> for 60 Hz.',['rotor']]],
 fact:['Ns = 120 f / P','2 poles at 60 Hz: 3600 rpm. 32 poles: 225 rpm.'],
 end:'The EMF equation, salient and round rotors, the load angle, a worked example and how to synchronize.',
 caption:'How can a 225 rpm hydro generator and a 3600 rpm turbo generator both make 60 Hz?',
 tags:['#SynchronousGenerator','#Alternator','#ElectricalEngineering','#PowerGeneration','#ZentaEngineering']};
})();
