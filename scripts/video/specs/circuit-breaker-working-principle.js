// Video spec for /electrical-engineering/circuit-breaker-working-principle/. Facts from the article only.
// Cutaway of a low voltage breaker: line terminal, magnetic coil, bimetal, spring and latch, moving contact arm
// (shown tripped, contacts apart with an arc), arc runners into a stack of splitter plates, load terminal.
// Bottom: AC current, arc current after the contacts part, arc out at the next current zero.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const zig=(x1,x2,y,n,h)=>{let d=`M${x1} ${y}`;const w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+w*(i+.5)} ${y+(i%2?h:-h)}`;return d+` L${x2} ${y}`;};
// waveform: baseline 650, amplitude 70, period 300 px starting x 60
const X0=60,Y0=650,A=70,PER=300,xp=410,xz=510;
const pts=(a,b)=>Array.from({length:Math.round((b-a)/4)+1},(_,i)=>{const x=a+i*4;return `${x} ${(Y0-A*Math.sin(2*Math.PI*(x-X0)/PER)).toFixed(1)}`;}).join(' L');
BLUE['circuit-breaker-working-principle'] = {
 pill:'ELECTRICAL', title:'How a <em>Circuit Breaker</em> Works',
 svg:`<g class="part" id="body"><rect x="30" y="30" width="940" height="470" rx="22" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="45" y="100" width="80" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(85,207,'LINE',24)}
  <rect x="875" y="380" width="80" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(915,365,'LOAD',24)}
  <path d="M125 135 H160 M330 135 H380 V250 M380 250 Q330 300 300 330 M520 445 V482 H915 V450" stroke="${LB}" stroke-width="7" fill="none"/>
  <path class="flow" d="M90 135 H160 M330 135 H380 V250 Q330 300 300 330" stroke="#fff" stroke-width="3" fill="none" style="--p:.6s"/>
  <path class="flow" d="M520 445 V482 H915 V455" stroke="#fff" stroke-width="3" fill="none" style="--p:.6s"/></g>
 <g class="part" id="coil"><rect x="160" y="85" width="170" height="100" rx="10" fill="none" stroke="${LB}" stroke-width="4"/>
  ${[0,1,2,3,4,5].map(i=>`<ellipse cx="${185+i*24}" cy="135" rx="11" ry="42" fill="none" stroke="#F5B800" stroke-width="5"/>`).join('')}
  <rect x="205" y="122" width="115" height="26" rx="5" fill="#fff"/>${t(245,225,'COIL',24)}</g>
 <g class="part" id="bimetal"><path d="M410 60 V255" stroke="${TL}" stroke-width="12"/><path d="M422 60 V255" stroke="${LB}" stroke-width="12"/>${t(440,110,'BIMETAL',24,'start')}</g>
 <g class="part" id="mech"><path d="${zig(560,760,150,10,22)}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <circle cx="560" cy="150" r="12" fill="${LB}"/><rect x="760" y="120" width="70" height="60" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${t(660,220,'SPRING',24)}${t(795,105,'LATCH',24)}<path d="M560 162 L320 320" stroke="${LB}" stroke-width="5" stroke-dasharray="10 8"/></g>
 <g class="part" id="contacts"><circle cx="300" cy="330" r="16" fill="${LB}"/>
  <path d="M300 330 L470 360" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
  <rect x="455" y="352" width="34" height="26" rx="4" fill="#F5B800"/>
  <rect x="470" y="430" width="50" height="30" rx="4" fill="#F5B800"/><path d="M470 445 H520" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="arc"><path class="pulse" d="M475 380 L488 395 L470 405 L490 418 L480 430" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path d="M489 360 L605 290 M520 445 L605 455" stroke="${LB}" stroke-width="6" fill="none"/>
  <path class="flow" d="M500 400 H590" stroke="#F5B800" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:.5s"/></g>
 <g class="part" id="chute">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="610" y="${290+i*22}" width="170" height="9" fill="${LB}"/>`).join('')}
  ${[0,1,2,3,4,5,6].map(i=>`<path class="pulse" d="M${680+(i%2)*25} ${299+i*22} l7 6 l-7 7" stroke="#fff" stroke-width="4" fill="none"/>`).join('')}</g>
 <g class="part" id="wave"><path d="M40 ${Y0} H960" stroke="${LB}" stroke-width="3"/>
  <path d="M${X0} ${Y0} L${pts(X0,xp)}" stroke="${LB}" stroke-width="6" fill="none"/>
  <path class="pulse" d="M${xp} ${(Y0-A*Math.sin(2*Math.PI*(xp-X0)/PER)).toFixed(1)} L${pts(xp+4,xz)}" stroke="#ef4444" stroke-width="7" fill="none"/>
  <path d="M${xz} ${Y0} H950" stroke="${TL}" stroke-width="7"/>
  <path d="M${xp} 560 V730" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/><circle cx="${xz}" cy="${Y0}" r="12" fill="#F5B800"/>
  ${t(xp-12,580,'contacts part',24,'end')}${t(40,590,'i',28,'middle')}${t(470,735,'arc',24,'middle','#ef4444')}</g>`,
 labels:[[150,310,'Trip unit',215,187,'middle'],[955,260,'Arc chute',780,292,'end'],[200,430,'Contacts',460,365,'middle'],[940,600,'Arc out at current zero',xz+8,Y0-8,'end']],
 steps:[['A <b>thermal</b> bimetal bends on overload, and a <b>magnetic</b> coil trips almost instantly on a short circuit.',['coil','bimetal']],
        ['Springs drive the <b>contacts</b> apart, but current flows on as an <b>arc</b> of very hot plasma.',['mech','contacts','arc']],
        ['Splitter plates stretch and cool the arc, and it goes out at a <b>current zero</b> of the AC wave.',['chute','wave']]],
 fact:['I<sub>cu</sub> ≥ I<sub>sc</sub>','Breaking capacity must be at least the prospective short circuit current at the point of installation.'],
 end:'MCB, MCCB, ACB, VCB and SF6 types, trip curves, ratings, a fault current example and selectivity.',
 caption:'How a circuit breaker trips, why an arc forms and how it goes out at a current zero.',
 tags:['#CircuitBreaker','#Switchgear','#ElectricalEngineering','#PowerSystems','#ZentaEngineering']};
})();
