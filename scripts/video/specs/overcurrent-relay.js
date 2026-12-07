// Video spec for /electrical-engineering/overcurrent-relay/. Facts from the article only.
// Single line: source busbar, circuit breaker, CT, feeder, fault. Fault current flows left to right to the fault.
// CT secondary goes down to the 50/51 relay, trip signal goes up to the breaker.
// Plot: IEC standard inverse curve with TMS 0.1 on log axes (t 0.1 to 10 s, I/Is 1 to 20), example point PSM 10, t 0.297 s.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X=M=>470+Math.log10(M)/Math.log10(20)*470, Y=s=>690-(Math.log10(s)+1)/2*390;
const curve='M'+Array.from({length:61},(_,i)=>{const M=1.08*Math.pow(20/1.08,i/60);return X(M).toFixed(1)+' '+Y(0.014/(Math.pow(M,0.02)-1)).toFixed(1);}).join(' L');
BLUE['overcurrent-relay'] = {
 pill:'ELECTRICAL', title:'How an <em>Overcurrent Relay</em> Works',
 svg:`<g class="part" id="line"><path d="M50 60 V240" stroke="${LB}" stroke-width="14"/>
  <path d="M57 150 H880" stroke="${LB}" stroke-width="7"/><path class="flow" d="M60 150 H875" stroke="#fff" stroke-width="3" style="--p:.5s"/>
  <path class="pulse" d="M890 110 L860 165 H900 L870 235" stroke="#ef4444" stroke-width="8" fill="none" stroke-linejoin="round"/>
  ${t(950,128,'Fault',28,'middle','#ef4444')}</g>
 <g class="part" id="cb"><rect x="120" y="110" width="80" height="80" rx="6" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(160,160,'CB',28)}</g>
 <g class="part" id="ct">${ring(290,150,42,30,TL)}<path d="M290 192 V300" stroke="${TL}" stroke-width="6"/>
  <path class="flow" d="M290 194 V298" stroke="#fff" stroke-width="3" style="--p:.6s"/>${t(305,262,'1 A or 5 A',24,'start')}</g>
 <g class="part" id="relay"><rect x="40" y="300" width="360" height="270" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(220,350,'Relay 50/51',32,'middle','#F5B800')}
  <rect x="70" y="372" width="300" height="52" rx="8" fill="${TL}"/>${t(220,408,'I &gt; Is ?',28)}
  <rect x="70" y="436" width="300" height="52" rx="8" fill="${TL}"/>${t(220,472,'Timer runs',28)}
  <rect x="70" y="500" width="300" height="52" rx="8" fill="${TL}"/>${t(220,536,'Trip',28)}</g>
 <g class="part" id="trip"><path d="M160 300 V198" stroke="#F5B800" stroke-width="6" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M160 300 V204" stroke="#fff" stroke-width="3" fill="none" style="--p:.5s"/></g>
 <g class="part" id="plot"><path d="M470 280 V690 H960" stroke="${LB}" stroke-width="4" fill="none"/>
  <path d="M${X(1)} 300 V690" stroke="#ef4444" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="${curve}" stroke="${TL}" stroke-width="7" fill="none"/>
  <path d="M831 598 V690 M470 598 H831" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>
  <circle class="pulse" cx="831" cy="598" r="13" fill="#fff"/>
  ${t(455,300,'t',28,'end')}${t(960,730,'I / Is',28,'end')}${t(940,520,'0.30 s at 10 × Is',24,'end')}</g>
`,
 labels:[[240,650,'Pickup Is',473,650,'start'],[680,360,'IDMT curve',600,510,'start'],[330,60,'Current transformer',290,108,'middle'],[600,230,'Feeder',600,150,'middle']],
 steps:[['A <b>CT</b> steps the feeder current down to 1 A or 5 A, and the relay compares it with its <b>pickup</b> Is.',['line','ct']],
        ['Above pickup a <b>timer</b> runs: on the IDMT curve, a heavier fault gives a shorter trip time.',['relay','plot']],
        ['When the timer runs out, the relay energises the <b>trip coil</b> and the <b>circuit breaker</b> opens.',['trip','cb']]],
 fact:['t = TMS × k / ((I/Is)<sup>α</sup> − 1)','A 4000 A fault, Is 400 A, SI curve, TMS 0.1: trips in about 0.30 s.'],
 end:'Pickup setting, instantaneous, definite time and IDMT curves, the IEC equation and time grading.',
 caption:'How does an overcurrent relay protect a feeder? It measures current through a CT and trips the breaker faster for heavier faults.',
 tags:['#OvercurrentRelay','#PowerSystemProtection','#IDMT','#ElectricalEngineering','#ZentaEngineering']};
})();
