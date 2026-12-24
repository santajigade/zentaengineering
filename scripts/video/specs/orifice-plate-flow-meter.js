// Video spec for /instrumentation-control/orifice-plate-flow-meter/. Facts from the article only.
// Flow left to right. Plate at x 450, vena contracta just downstream at x 545 (lowest pressure),
// D tapping one inner diameter (160) upstream, D/2 tapping 80 downstream. Pressure profile below.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const up='M40 290 C250 290 400 305 456 312 C500 318 520 320 545 320 C650 320 760 290 960 290';
const lo='M40 390 C250 390 400 375 456 368 C500 362 520 360 545 360 C650 360 760 390 960 390';
BLUE['orifice-plate-flow-meter'] = {
 pill:'INSTRUMENTATION', title:'How an <em>Orifice Plate</em> Flow Meter Works',
 svg:`<g class="part" id="pipe"><rect x="30" y="220" width="940" height="40" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="30" y="420" width="940" height="40" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="plate"><rect x="444" y="205" width="12" height="100" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="444" y="375" width="12" height="100" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="jet"><path d="${up}" fill="none" stroke="${LB}" stroke-width="4"/><path d="${lo}" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M40 340 H960" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="${up}" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path class="flow" d="${lo}" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path class="flow" d="M40 340 H960" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <circle class="pulse" cx="545" cy="340" r="13" fill="#e5654f"/></g>
 <g class="part" id="dp"><path d="M290 220 V100 H360 M530 220 V100 H480" fill="none" stroke="#fff" stroke-width="5"/>
  <rect x="360" y="62" width="120" height="76" rx="10" fill="#F5B800" stroke="${LB}" stroke-width="3"/>${t(420,112,'DP',34,'middle','#0e3a5c')}
  ${t(290,88,'D',26)}${t(545,108,'D/2',26,'start')}</g>
 <g class="part" id="profile">${t(40,530,'Static pressure',26,'start')}
  <path d="M40 570 H440 C480 570 510 690 545 694 C640 700 760 628 960 624" fill="none" stroke="#fff" stroke-width="6"/>
  <path d="M545 560 V694" stroke="#F5B800" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M880 570 H965" stroke="#e5654f" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M930 570 V624" stroke="#e5654f" stroke-width="5"/>
  ${t(960,744,'Permanent loss',26,'end','#ff8a80')}</g>`,
 labels:[[130,170,'Flow',130,340,'middle'],[760,200,'Vena contracta',548,330,'start'],[740,110,'Orifice plate',452,214,'middle']],
 steps:[['The plate narrows the flow. The jet is narrowest at the <b>vena contracta</b>, where pressure is lowest.',['plate','jet']],
        ['A <b>DP transmitter</b> reads both sides. Flow rises with the <b>square root of DP</b>.',['dp','jet']],
        ['Pressure only partly recovers. The permanent loss is <b>40 to 95%</b> of the DP.',['profile']]],
 fact:['Q = k √h','The discharge coefficient C is about 0.6 to 0.65.'],
 end:'The ISO 5167 equation, plate types, tappings, limits and a worked water flow example.',
 caption:'Why does the lowest pressure sit just downstream of an orifice plate? The vena contracta explained.',
 tags:['#Instrumentation','#FlowMeasurement','#OrificePlate','#EngineeringStudents','#ZentaEngineering']};
})();
