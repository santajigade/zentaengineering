// Video spec for /ship-hull-coefficients/. Facts from the article only.
// Plan view of the waterplane in its L x B rectangle, midship section in its B x T rectangle, profile of the
// underwater hull in its L x T box. Water flows past the hull from bow (right) to stern (left).
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#F5B800" stroke-width="3" stroke-dasharray="12 8"/>`;
BLUE['ship-hull-coefficients'] = {
 pill:'MARINE', title:'<em>Ship Hull Coefficients</em> Explained',
 svg:`<g class="part" id="plan"><path d="M88 175 C80 210 80 285 88 320 L220 340 H520 C620 340 680 300 700 255 C680 210 620 170 520 170 H220 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${box(80,170,620,170)}<path d="M80 255 H700" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="20 8 4 8"/>
  ${txt(390,232,'Awp',36)}${txt(390,385,'L',30,'#cfe6f5')}${txt(50,267,'B',30,'#cfe6f5')}</g>
 <g class="part" id="midship"><path d="M760 200 V255 Q760 285 790 285 H910 Q940 285 940 255 V200 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${box(760,200,180,85)}<path d="M740 200 H960" stroke="#cfe6f5" stroke-width="4"/>
  ${txt(850,255,'Am',32)}${txt(850,330,'B',30,'#cfe6f5')}${txt(970,252,'T',30,'#cfe6f5')}</g>
 <g class="part" id="profile"><path d="M50 470 H740" stroke="#cfe6f5" stroke-width="4"/>
  <path d="M80 470 V520 Q95 565 150 565 H640 Q695 562 700 520 V470 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${box(80,470,620,95)}${txt(390,532,'∇',38)}${txt(730,530,'T',30,'#cfe6f5','start')}</g>
 <g class="part" id="water"><path class="flow" d="M760 600 H40" stroke="#cfe6f5" stroke-width="5" style="--p:1.2s"/><path class="flow" d="M760 640 H40" stroke="#cfe6f5" stroke-width="5" style="--p:1.2s"/>
  ${txt(700,455,'Bow',22,'#cfe6f5','end')}${txt(80,455,'Stern',22,'#cfe6f5','start')}</g>`,
 labels:[[60,120,'Waterplane area',250,220,'start'],[960,120,'Midship area',850,230,'end'],[960,720,'Water flow',760,640,'end'],[60,720,'Underwater volume',300,540,'start']],
 steps:[['The <b>block coefficient</b> Cb compares the underwater volume with the box L × B × T.',['profile']],
        ['The <b>midship coefficient</b> Cm compares the midship area Am with B × T.',['midship']],
        ['The <b>waterplane coefficient</b> Cwp compares the waterplane area Awp with L × B.',['plan']]],
 fact:['Cp = Cb ÷ Cm','In the example, 0.750 ÷ 0.990 gives Cp = 0.758.'],
 end:'Block, midship, waterplane, prismatic and vertical prismatic coefficients, typical values and a worked example.',
 caption:'How full is a hull? Block, midship, waterplane and prismatic coefficients in one picture.',
 tags:['#NavalArchitecture','#ShipDesign','#MarineEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
