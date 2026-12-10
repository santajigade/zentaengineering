// Video spec for /safety-engineering/safety-instrumented-system/. Facts from the article only.
// One SIF: three pressure transmitters on a vessel (2oo3) feed a safety PLC; the PLC output holds the solenoid
// valve energised. At the trip (about 10.6 s) the output is de-energised, the solenoid vents the actuator and the
// spring return shutdown valve closes, so the feed flow into the vessel stops.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const pt=x=>`<path d="M${x} 298 V330" stroke="${LB}" stroke-width="6"/><circle cx="${x}" cy="260" r="38" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(x,269,'PT',26)}`;
BLUE['safety-instrumented-system'] = {
 pill:'SAFETY', title:'How a <em>Safety Instrumented System</em> Works',
 svg:`<style>.sx1{animation:sx1 22s linear both}@keyframes sx1{0%,48%{opacity:1}49%,100%{opacity:0}}
 .sx2{animation:sx2 22s linear both}@keyframes sx2{0%,48%{opacity:0}49%,100%{opacity:1}}</style>
 <g class="part" id="vessel"><rect x="600" y="330" width="340" height="390" rx="60" fill="${NV}" stroke="${LB}" stroke-width="6"/>
   <rect x="610" y="470" width="320" height="240" rx="50" fill="${TL}" opacity=".55"/>${txt(770,420,'VESSEL',26)}
   <g class="pulse">${txt(770,560,'HIGH P',28,'middle','#F5B800')}</g></g>
 <g class="part" id="pts">${pt(680)}${pt(770)}${pt(860)}</g>
 <g class="part" id="logic"><rect x="470" y="40" width="470" height="130" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   ${txt(705,95,'SAFETY PLC',28)}${txt(705,140,'2oo3 voting',24,'middle',LB)}
   <g class="sx2"><rect x="856" y="56" width="70" height="36" rx="6" fill="#F5B800"/>${txt(891,82,'TRIP',20,'middle',NV)}</g></g>
 <g class="part" id="sig">${[680,770,860].map(x=>`<path class="flow" d="M${x} 220 V172" stroke="#fff" stroke-width="4" style="--p:.8s" marker-end="url(#ahw)"/>`).join('')}
   <path d="M470 150 H300 V330" stroke="${LB}" stroke-width="4" fill="none" stroke-dasharray="10 8"/>
   <path class="flow sx1" d="M468 150 H300 V326" stroke="#fff" stroke-width="5" fill="none" style="--p:.8s" marker-end="url(#ahw)"/></g>
 <g class="part" id="sov"><rect x="260" y="330" width="80" height="54" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(300,366,'SOV',24)}
   <path d="M300 384 V420" stroke="${LB}" stroke-width="6"/>
   <rect x="240" y="420" width="120" height="62" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
   <path d="M255 432 l12 38 l12 -38 l12 38 l12 -38 l12 38 l12 -38 l12 38 l12 -38" stroke="#fff" stroke-width="3" fill="none"/></g>
 <g class="part" id="pipe"><path d="M30 560 H600" stroke="${LB}" stroke-width="40" fill="none"/><path d="M30 560 H600" stroke="${NV}" stroke-width="28" fill="none"/>
   <path class="flow sx1" d="M40 560 H592" stroke="#fff" stroke-width="6" fill="none" style="--p:1s" marker-end="url(#ahw)"/></g>
 <g class="part" id="valve"><path d="M260 525 L300 560 L260 595 Z M340 525 L300 560 L340 595 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
   <path d="M300 482 V560" stroke="${LB}" stroke-width="6"/>
   <g class="sx1"><rect x="292" y="488" width="16" height="30" fill="#fff"/></g>
   <g class="sx2"><rect x="292" y="530" width="16" height="60" fill="#fff"/></g></g>`,
 labels:[[30,95,'Logic solver',470,95,'start'],[590,250,'Sensors',642,260,'end'],[230,366,'Solenoid',260,357,'end'],
         [30,505,'Feed in',90,548,'start'],[300,690,'Shutdown valve',300,598,'middle']],
 steps:[['A <b>safety instrumented system</b> watches one hazard with <b>independent sensors</b>, here three pressure transmitters.',['pts','vessel']],
        ['The <b>logic solver</b>, a safety PLC, trips when any <b>two of three</b> transmitters reach the trip point.',['logic','sig']],
        ['It <b>de-energises</b> the solenoid and the spring return <b>shutdown valve</b> closes the feed: a safe state.',['sov','valve']]],
 fact:['PFDavg = λDU × TI ÷ 2','Testing the valve every 6 months: PFDavg ≈ 0.0052, RRF ≈ 191, SIL 2.'],
 end:'Sensors, logic solver, final elements, voting, the IEC 61511 lifecycle, proof testing and a PFDavg example.',
 caption:'What stops a vessel when pressure keeps rising? The safety instrumented system: sensors, a safety PLC with 2oo3 voting and a shutdown valve.',
 tags:['#SafetyInstrumentedSystem','#FunctionalSafety','#IEC61511','#ProcessSafety','#ZentaEngineering']};
})();
