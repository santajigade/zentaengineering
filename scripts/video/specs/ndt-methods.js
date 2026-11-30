// Video spec for /ndt-methods/. Facts from the article only.
// Pulse echo UT on a 24.0 mm steel plate: one pulse reflects from a flaw at 12.4 mm, another from the back wall; the A-scan sweep shows echoes at 4.2 and 8.1 microseconds.
// Timing: 4.5 s loop = 9 us of sweep. Back wall round trip 8.1 us = 90 %; flaw round trip 4.2 us = 46.7 %.
(()=>{
const txt=(x,y,t,s=22,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const T0=260, D=360, yF=T0+Math.round(D*12.4/24.0); // plate top, thickness px, flaw depth
const X0=570, K=40; // A-scan origin and px per microsecond
BLUE['ndt-methods'] = {
 pill:'MATERIALS', title:'How <em>NDT Methods</em> Find Hidden Flaws',
 svg:`<style>
 .pbw{animation:pbw 4.5s linear infinite}@keyframes pbw{0%{transform:translateY(0);opacity:1}45%{transform:translateY(${D}px)}90%{transform:translateY(0);opacity:1}90.1%,100%{opacity:0}}
 .pfl{animation:pfl 4.5s linear infinite}@keyframes pfl{0%{transform:translateY(0);opacity:1}23.33%{transform:translateY(${yF-T0}px)}46.67%{transform:translateY(0);opacity:1}46.8%,100%{opacity:0}}
 .swp{animation:swp 4.5s linear infinite}@keyframes swp{from{transform:translateX(0)}to{transform:translateX(${9*K}px)}}
 </style>
 <g class="part" id="plate"><rect x="60" y="${T0}" width="420" height="${D}" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M60 ${T0+D} H480" stroke="#fff" stroke-width="6"/></g>
 <g class="part" id="flaw"><ellipse cx="290" cy="${yF}" rx="55" ry="9" fill="${NV}" stroke="#F5B800" stroke-width="4"/></g>
 <g class="part" id="probe"><rect x="165" y="185" width="120" height="66" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="165" y="251" width="120" height="9" fill="#fff" opacity=".7"/>
  <path d="M225 185 V170 H530" fill="none" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="beam"><path d="M195 ${T0} V${T0+D} M255 ${T0} V${yF-10}" stroke="#fff" stroke-width="3" stroke-dasharray="6 8" opacity=".6"/>
  <g class="pbw"><rect x="180" y="${T0-4}" width="30" height="8" rx="3" fill="#fff"/></g>
  <g class="pfl"><rect x="240" y="${T0-4}" width="30" height="8" rx="3" fill="#F5B800"/></g></g>
 <g class="part" id="scan"><rect x="530" y="150" width="430" height="440" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M${X0-10} 500 H${X0+9*K+10}" stroke="${LB}" stroke-width="2" opacity=".7"/>
  <path d="M${X0} 500 V240 M${X0+4.2*K-8} 500 L${X0+4.2*K} 330 L${X0+4.2*K+8} 500 M${X0+8.1*K-8} 500 L${X0+8.1*K} 280 L${X0+8.1*K+8} 500" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  ${txt(X0+4.2*K,540,'4.2 µs',22,'#cfe6f5')}${txt(X0+8.1*K,540,'8.1 µs',22,'#cfe6f5')}${txt(X0,540,'0',22,'#cfe6f5')}${txt(555,200,'A-scan',26,'#F5B800','start')}
  <g class="swp"><path d="M${X0} 200 V505" stroke="#F5B800" stroke-width="3" opacity=".8"/></g></g>`,
 labels:[[40,130,'Probe and couplant',170,190,'start'],[60,700,'Steel plate, 24.0 mm',120,620,'start'],[360,410,'Flaw',320,yF-8,'start'],
         [725,322,'Flaw echo',X0+4.2*K-3,334,'end'],[878,272,'Back wall',X0+8.1*K-3,284,'end']],
 steps:[['<b>NDT</b> finds flaws without damage. In <b>ultrasonic testing</b> a probe sends 1 to 15 MHz pulses.',['probe','beam']],
        ['Sound reflects from an internal <b>flaw</b> and from the <b>back wall</b> of the plate.',['flaw','plate']],
        ['The <b>A-scan</b> shows echo times. Reflector depth is <b>d = v × t ÷ 2</b>.',['scan']]],
 fact:['Flaw at 12.4 mm depth','Echo at 4.2 µs in steel at 5920 m/s. Back wall at 8.1 µs gives 24.0 mm.'],
 end:'VT, PT, MT, ET, UT and RT explained, a comparison table, a UT depth example and how to choose a method.',
 caption:'How do inspectors find a crack inside steel without cutting it? Six NDT methods, and how an ultrasonic echo gives depth.',
 tags:['#NDT','#UltrasonicTesting','#Inspection','#MaterialsEngineering','#ZentaEngineering']};
})();
