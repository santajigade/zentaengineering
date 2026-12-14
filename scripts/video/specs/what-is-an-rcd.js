// Video spec for /electrical-engineering/what-is-an-rcd/. Facts from the article only.
// Schematic: line (out, left to right) and neutral (back, right to left) pass through a toroidal core;
// a leak from the load to earth leaves a residual flux; the sense winding drives the trip relay,
// which opens the main contacts on both poles.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['what-is-an-rcd'] = {
 pill:'ELECTRICAL', title:'How an <em>RCD</em> Works',
 svg:`<g class="part" id="lines"><path d="M40 200 H135 M205 200 H760 M40 420 H135 M205 420 H760" stroke="${LB}" stroke-width="8" fill="none"/>
  <path class="flow" d="M40 200 H760" stroke="#fff" stroke-width="3" fill="none" marker-end="url(#ahw)" style="--p:.7s"/>
  <path class="flow" d="M760 420 H40" stroke="#fff" stroke-width="3" fill="none" marker-end="url(#ahw)" style="--p:.7s"/>
  ${t(60,180,'L',28)}${t(60,400,'N',28)}${t(640,180,'LINE OUT',24)}${t(640,465,'NEUTRAL BACK',24)}</g>
 <g class="part" id="contacts"><path d="M135 200 L205 182 M135 420 L205 402" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  <circle cx="135" cy="200" r="11" fill="${LB}"/><circle cx="205" cy="200" r="11" fill="${LB}"/>
  <circle cx="135" cy="420" r="11" fill="${LB}"/><circle cx="205" cy="420" r="11" fill="${LB}"/></g>
 <g class="part" id="core"><ellipse cx="430" cy="310" rx="70" ry="170" fill="none" stroke="${TL}" stroke-width="30"/></g>
 <g class="part" id="coil"><path d="M395 482 q10 30 20 0 q10 30 20 0 q10 30 20 0" stroke="#F5B800" stroke-width="7" fill="none"/>
  <path d="M400 495 V580 M460 495 V580" stroke="#F5B800" stroke-width="5"/></g>
 <g class="part" id="relay"><rect x="340" y="580" width="180" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(430,630,'TRIP RELAY',26)}
  <path d="M340 620 H170 V215" stroke="#ef4444" stroke-width="5" stroke-dasharray="14 10" fill="none"/></g>
 <g class="part" id="load"><rect x="760" y="150" width="200" height="320" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(860,320,'LOAD',30)}</g>
 <g class="part" id="leak"><path d="M860 470 V650" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M860 472 V645" stroke="#ef4444" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:.6s"/>
  <path d="M815 655 H905 M830 672 H890 M845 689 H875" stroke="${LB}" stroke-width="6"/></g>`,
 labels:[[430,90,'Toroidal core',430,140,'middle'],[165,105,'Main contacts',170,180,'middle'],[560,550,'Sense winding',468,500,'start'],[800,700,'Leak to earth',852,620,'end']],
 steps:[['Line current goes out and neutral current comes back through the same <b>toroidal core</b>, so their flux cancels.',['lines','core']],
        ['A leak to <b>earth</b> makes the line current bigger than the neutral current: the <b>residual current</b>.',['leak','core']],
        ['The <b>sense winding</b> feeds the trip relay, which opens the <b>main contacts</b> on both poles.',['coil','relay','contacts']]],
 fact:['30 mA, 40 ms','For shock protection the RCD is rated 30 mA or less and opens within 40 ms at 5 times that current.'],
 end:'Trip times, RCD types AC, A, F and B, a kettle shock check and where an RCD cannot help.',
 caption:'How an RCD compares line and neutral current and trips on leakage to earth.',
 tags:['#RCD','#ElectricalSafety','#ElectricalEngineering','#Wiring','#ZentaEngineering']};
})();
