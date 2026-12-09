// Video spec for /petroleum-engineering/artificial-lift-methods/. Facts from the article only.
// Three wells drawn as cutaways: casing (outer), tubing (inner), reservoir at the bottom.
// Rod pump: the walking beam rocks about its pivot; the horsehead end and the rod string rise and fall together
// (left end up when the beam turns clockwise on screen). Fluid moves up the tubing.
// ESP: surface drive, power cable down to the motor below the multistage pump; fluid moves up the tubing.
// Gas lift: gas goes down the annulus, enters the tubing at the gas lift valves, bubbles rise with the oil.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const G=250, R=640; // ground, top of reservoir
const well=(c)=>`<rect x="${c-32}" y="${G}" width="64" height="${R+30-G}" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="${c-11}" y="${G-20}" width="22" height="${R-G+10}" fill="#0a2a44" stroke="${LB}" stroke-width="3"/>
  <rect x="${c-40}" y="${G-40}" width="80" height="26" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;
const up=(c,y0,p='.9s')=>`<path class="flow" d="M${c} ${y0} V${G-30}" stroke="#fff" stroke-width="5" style="--p:${p}"/>`;
const A=150, B=500, C=845; // well centres
BLUE['artificial-lift-methods'] = {
 pill:'PETROLEUM', title:'How <em>Artificial Lift</em> Works',
 svg:`<style>.albeam{transform-box:view-box;transform-origin:250px 110px;animation:albeam 2.4s ease-in-out infinite alternate}
 @keyframes albeam{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
 .alrod{animation:alrod 2.4s ease-in-out infinite alternate}@keyframes alrod{from{transform:translateY(14px)}to{transform:translateY(-14px)}}
 .albub{animation:albub 1.6s linear infinite}@keyframes albub{from{transform:translateY(0);opacity:1}to{transform:translateY(-90px);opacity:0}}</style>
 <g class="part" id="res"><rect x="30" y="${R}" width="940" height="90" fill="#8a6d1c" fill-opacity=".55" stroke="${LB}" stroke-width="3"/>
  ${t(500,R+78,'Reservoir',26)}
  ${[A,B,C].map(c=>`<path d="M${c-90} ${R+45} H${c-14} M${c+90} ${R+45} H${c+14}" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>`).join('')}
  <path d="M30 ${G} H970" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="rod">${well(A)}
  <path d="M250 110 L230 ${G-6} M250 110 L270 ${G-6} M200 ${G-6} H300" stroke="${LB}" stroke-width="6"/>
  <g class="albeam"><rect x="${A}" y="98" width="230" height="24" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
   <path d="M${A} 84 Q${A-24} 110 ${A} 136 L${A+22} 136 V84 Z" fill="#fff" stroke="${LB}" stroke-width="3"/></g>
  <circle cx="250" cy="110" r="9" fill="#fff"/>
  <g class="alrod"><path d="M${A} 136 V${R-70}" stroke="#fff" stroke-width="4"/>
   <rect x="${A-9}" y="${R-70}" width="18" height="40" rx="3" fill="#fff" stroke="${LB}" stroke-width="2"/></g>
  <rect x="${A-13}" y="${R-34}" width="26" height="10" fill="#F5B800"/>
  ${up(A+5,R-80,'1.2s')}
  ${t(A+5,40,'Rod pump',28)}</g>
 <g class="part" id="esp">${well(B)}
  <rect x="320" y="155" width="110" height="64" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(375,196,'Drive',26)}
  <path d="M430 187 H${B-22} V${R-30}" stroke="#F5B800" stroke-width="4" fill="none"/>
  <rect x="${B-14}" y="${R-210}" width="28" height="110" fill="#fff" stroke="${LB}" stroke-width="2"/>
  <path d="${[0,1,2,3,4].map(i=>`M${B-14} ${R-188+i*20} H${B+14}`).join(' ')}" stroke="${NV}" stroke-width="3"/>
  <rect x="${B-14}" y="${R-90}" width="28" height="70" fill="${TL}" stroke="#fff" stroke-width="3"/>
  ${up(B,R-212,'.6s')}
  ${t(B,40,'ESP',28)}</g>
 <g class="part" id="gas">${well(C)}
  <rect x="${C-200}" y="130" width="140" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(C-130,170,'Gas',26)}${t(C-130,198,'supply',22)}
  <path d="M${C-60} 170 H${C-22} V${R-70}" stroke="${LB}" stroke-width="5" fill="none"/>
  <path class="flow" d="M${C-60} 170 H${C-22} V${R-70}" stroke="#fff" stroke-width="3" fill="none" style="--p:.7s"/>
  ${[330,440,550].map(y=>`<rect x="${C-24}" y="${y-12}" width="14" height="24" fill="#F5B800" stroke="#fff" stroke-width="2"/>`).join('')}
  ${up(C,R-10,'1s')}
  ${[330,440,550].map((y,k)=>[0,1].map(j=>`<circle class="albub" cx="${C+(j?4:-4)}" cy="${y-j*40}" r="8" fill="#fff" stroke="${LB}" stroke-width="2" style="animation-delay:-${(k*0.5+j*0.8).toFixed(1)}s"/>`).join('')).join('')}
  ${t(C,40,'Gas lift',28)}</g>`,
 labels:[[340,330,'Rods',A+10,360,'start'],[575,470,'Pump',B+16,R-150,'start'],[575,610,'Motor',B+16,R-55,'start'],[700,300,'Valves',C-26,440,'middle']],
 steps:[['A <b>rod pump</b> rocks a beam at surface, moving sucker rods and a <b>downhole plunger pump</b>.',['rod']],
        ['An <b>ESP</b> is a multistage centrifugal pump driven by a downhole electric motor.',['esp']],
        ['<b>Gas lift</b> injects gas down the annulus into the tubing, lightening the column so oil rises.',['gas','res']]],
 fact:['q = J (P<sub>r</sub> − P<sub>wf</sub>)','Lower bottomhole flowing pressure P<sub>wf</sub> means more inflow from the reservoir.'],
 end:'Rod pumps, ESPs, gas lift, PCPs and jet pumps compared, plus a hand check of whether a well can flow on its own.',
 caption:'How do oil wells keep flowing when reservoir pressure falls? Rod pumps, ESPs and gas lift lower the bottomhole pressure.',
 tags:['#ArtificialLift','#OilAndGas','#PetroleumEngineering','#GasLift','#ZentaEngineering']};
})();
