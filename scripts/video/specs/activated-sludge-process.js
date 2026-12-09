// Video spec for /environmental-engineering/activated-sludge-process/. Facts from the article only.
// Side section: settled sewage enters the aeration tank (left), blower air goes down to floor diffusers and
// bubbles rise. Mixed liquor overflows to the secondary clarifier, enters the centre feed well, flocs settle
// to the sludge blanket in the cone, clear effluent overflows the weir. Settled sludge is pumped back (RAS)
// along the bottom to the tank inlet; a branch takes the excess away as WAS.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const DX=[150,210,270,330,390,450];
BLUE['activated-sludge-process'] = {
 pill:'ENVIRONMENTAL', title:'How the <em>Activated Sludge Process</em> Works',
 svg:`<style>.asbub{animation:asbub 1.8s linear infinite}@keyframes asbub{from{transform:translateY(0);opacity:1}90%{opacity:1}to{transform:translateY(-250px);opacity:0}}</style>
 <g class="part" id="tank"><path d="M100 200 V540 H520 V200" fill="none" stroke="${LB}" stroke-width="6"/>
  <rect x="103" y="236" width="414" height="301" fill="#6b5a2a" fill-opacity=".55"/>
  <path d="M30 252 H100" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M30 252 H118" stroke="#fff" stroke-width="3" style="--p:.9s"/></g>
 <g class="part" id="air"><rect x="160" y="40" width="190" height="80" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(255,90,'Blower',28)}
  <path d="M255 120 V170 H470 V510 H130" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M255 120 V170 H470 V510 H130" fill="none" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  ${DX.map(x=>`<rect x="${x-18}" y="512" width="36" height="12" rx="4" fill="#fff"/>`).join('')}
  ${DX.map((x,i)=>[0,1,2].map(j=>`<circle class="asbub" cx="${x+(j-1)*9}" cy="${500-j*6}" r="${5+j%2*2}" fill="none" stroke="#fff" stroke-width="3" style="animation-delay:-${((i*0.37+j*0.6)%1.8).toFixed(2)}s"/>`).join('')).join('')}
  <rect x="195" y="266" width="230" height="82" rx="12" fill="${NV}" fill-opacity=".9"/>
  ${t(310,300,'Aeration tank',30)}${t(310,334,'mixed liquor',24,'middle','#cfe9ff')}</g>
 <g class="part" id="clar"><path d="M520 252 H760 V300" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M520 252 H760 V330" fill="none" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  <path d="M590 200 V470 L740 590 H780 L930 470 V200" fill="none" stroke="${LB}" stroke-width="6"/>
  <path d="M600 236 H920" stroke="${LB}" stroke-width="2" stroke-dasharray="8 8"/>
  <path d="M620 470 L742 570 H778 L900 470 Q760 440 620 470 Z" fill="#6b5a2a" stroke="${LB}" stroke-width="2"/>
  <rect x="735" y="210" width="50" height="160" fill="none" stroke="#fff" stroke-width="4"/>
  ${[660,860].map(x=>`<path class="flow" d="M${x} 330 V445" stroke="#d9b66a" stroke-width="5" style="--p:1.4s"/>`).join('')}
  <path d="M930 236 H985" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M900 236 H984" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  ${t(760,520,'Sludge',24)}</g>
 <g class="part" id="ras"><path d="M760 590 V680 H60 V275 H96" fill="none" stroke="#d9b66a" stroke-width="7" marker-end="url(#ah)"/>
  <path class="flow" d="M760 590 V680 H60 V275 H92" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <g class="spin-ccw" style="--p:1.2s"><circle cx="420" cy="680" r="26" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M402 680 H438 M420 662 V698" stroke="#fff" stroke-width="4"/></g>
  ${t(250,666,'RAS',26)}
  <path d="M600 680 V728 H680" fill="none" stroke="#d9b66a" stroke-width="7" marker-end="url(#ah)"/>
  <path class="flow" d="M600 680 V728 H676" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  ${t(740,736,'WAS',26)}</g>`,
 labels:[[970,140,'Effluent',960,228,'end'],[60,620,'Diffusers',130,515,'start'],[590,140,'Clarifier',640,300,'start']],
 steps:[['Settled sewage mixes with returned sludge in the <b>aeration tank</b>. Air from <b>diffusers</b> feeds the bacteria.',['tank','air']],
        ['Bacteria eat the <b>BOD</b> and form <b>flocs</b> that settle in the clarifier. Clear effluent overflows the weirs.',['clar']],
        ['Settled sludge is <b>returned (RAS)</b> to keep biomass high. The excess is <b>wasted (WAS)</b>.',['ras']]],
 fact:['F/M = (Q × S<sub>0</sub>) ÷ (V × X)','10 000 m³/day into a 2500 m³ tank: HRT 6 h, F/M 0.27 per day.'],
 end:'Aeration, clarifier, RAS and WAS, HRT, SRT and F/M with a worked example, BNR variants and operating problems.',
 caption:'How does a sewage works clean water with bacteria? Aeration tank, clarifier and returned sludge explained.',
 tags:['#ActivatedSludge','#WastewaterTreatment','#EnvironmentalEngineering','#SewageTreatment','#ZentaEngineering']};
})();
