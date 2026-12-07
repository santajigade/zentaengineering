// Video spec for /mechanical-engineering/vapour-compression-refrigeration-cycle/. Facts from the article only.
// Closed loop, refrigerant flows: evaporator (bottom, left to right) -> 1 -> compressor (right, upward) -> 2 ->
// condenser (top, right to left) -> 3 -> expansion valve (left, downward) -> 4 -> evaporator. Heat out above the
// condenser, heat in below the evaporator.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const zig=(x1,x2,y,h,n)=>{let d=`M${x1} ${y}`;const s=(x2-x1)/n;for(let i=0;i<n;i++)d+=` L${x1+s*(i+.5)} ${y+(i%2?h:-h)}`;return d+` L${x2} ${y}`;};
const sp=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="22" fill="#F5B800" stroke="${NV}" stroke-width="3"/>${t(x,y+10,n,28,'middle',NV)}`;
const HOT='#ff8a5c';
BLUE['vapour-compression-refrigeration-cycle'] = {
 pill:'MECHANICAL', title:'How the <em>Vapour Compression Cycle</em> Works',
 svg:`<g class="part" id="heatout">${[350,500,650].map(x=>`<path d="M${x} 112 q-14 -18 0 -36 q14 -18 0 -36" stroke="${HOT}" stroke-width="6" fill="none" marker-end="url(#ah)"/>`).join('')}</g>
 <g class="part" id="cond"><rect x="220" y="120" width="560" height="110" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="${zig(780,220,175,30,12)}" stroke="${HOT}" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path class="flow" d="${zig(780,220,175,30,12)}" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/></g>
 <g class="part" id="evap"><rect x="220" y="470" width="560" height="110" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="${zig(220,780,525,30,12)}" stroke="${LB}" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path class="flow" d="${zig(220,780,525,30,12)}" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/></g>
 <g class="part" id="heatin">${[350,500,650].map(x=>`<path d="M${x} 720 q-14 -20 0 -40 q14 -20 0 -40" stroke="${LB}" stroke-width="6" fill="none" marker-end="url(#ah)"/>`).join('')}</g>
 <g class="part" id="pipes"><path d="M780 525 H850 V425 M850 275 V175 H780" stroke="${LB}" stroke-width="7" fill="none"/>
  <path d="M220 175 H140 V318 M140 382 V525 H220" stroke="${LB}" stroke-width="7" fill="none"/>
  <path class="flow" d="M780 525 H850 V425 M850 275 V175 H780 M220 175 H140 V318 M140 382 V525 H220" stroke="#fff" stroke-width="3" fill="none" style="--p:.8s"/></g>
 <g class="part" id="comp"><circle cx="850" cy="350" r="75" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-cw" style="--p:1.2s"><circle cx="850" cy="350" r="50" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 9"/><path d="M850 310 V390 M810 350 H890" stroke="#fff" stroke-width="7"/></g></g>
 <g class="part" id="valve"><path d="M105 318 H175 L105 382 H175 Z" fill="${TL}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>
 <g class="part" id="pts">${sp(815,525,'1')}${sp(850,225,'2')}${sp(185,175,'3')}${sp(140,460,'4')}</g>
 ${t(480,290,'HIGH PRESSURE SIDE',28,'middle',HOT)}${t(480,440,'LOW PRESSURE SIDE',28,'middle',LB)}`,
 labels:[[40,80,'Condenser',230,135,'start'],[960,70,'Heat out',665,60,'end'],[40,660,'Evaporator',230,570,'start'],[960,680,'Heat in',665,660,'end'],
  [762,365,'Compressor',776,352,'end'],[200,365,'Expansion valve',178,350,'start']],
 steps:[['The <b>compressor</b> raises the pressure and temperature of low pressure vapour (1&nbsp;to&nbsp;2).',['comp','pipes','pts']],
        ['In the <b>condenser</b> the hot vapour rejects heat to the surroundings and condenses to liquid (2&nbsp;to&nbsp;3).',['cond','heatout']],
        ['The <b>expansion valve</b> drops the pressure, then the <b>evaporator</b> absorbs heat as it boils (3&nbsp;to&nbsp;4&nbsp;to&nbsp;1).',['valve','evap','heatin']]],
 fact:['COP = (h₁ − h₄) / (h₂ − h₁)','Example: 14 kW of cooling for 3 kW of work, COP&nbsp;4.67.'],
 end:'The four processes, the p-h diagram, COP, a worked example, real cycle losses and common faults.',
 caption:'How does a refrigerator move heat? Compress, condense, expand and evaporate: the vapour compression cycle.',
 tags:['#Refrigeration','#HVAC','#Thermodynamics','#COP','#ZentaEngineering']};
})();
