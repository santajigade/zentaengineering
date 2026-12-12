// Video spec for /materials-engineering/ultrasonic-testing/. Facts from the article only.
// Left: 40 mm 1020 steel plate, probe on couplant, flaw at 27.1 mm. Pulses travel down, echoes travel up.
// Right: A-scan, time axis 0 to 15 us: initial pulse at 0, flaw echo at 9.2 us, back wall echo at 13.58 us.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const tx=us=>600+us/15*360;
BLUE['ultrasonic-testing'] = {
 pill:'MATERIALS', title:'How <em>Ultrasonic Testing</em> Works',
 svg:`<g class="part" id="plate"><rect x="40" y="200" width="480" height="440" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(500,618,'Steel, 40 mm',28,'end')}</g>
 <g class="part" id="couplant"><rect x="190" y="185" width="160" height="15" fill="${LB}"/></g>
 <g class="part" id="probe"><rect x="190" y="100" width="160" height="85" rx="10" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(270,155,'5 MHz',28)}</g>
 <g class="part" id="flaw"><ellipse cx="330" cy="498" rx="60" ry="12" fill="#fff"/></g>
 <g class="part" id="beams">
  <path d="M215 205V636" stroke="${LB}" stroke-width="5" opacity=".5"/><path class="flow" style="--p:.9s" d="M215 205V630" stroke="#fff" stroke-width="5" stroke-dasharray="10 14" marker-end="url(#ahw)"/>
  <path d="M245 636V205" stroke="${LB}" stroke-width="5" opacity=".5"/><path class="flow" style="--p:.9s" d="M245 636V212" stroke="#F5B800" stroke-width="5" stroke-dasharray="10 14" marker-end="url(#ah)"/>
  <path d="M300 205V484" stroke="${LB}" stroke-width="5" opacity=".5"/><path class="flow" style="--p:.9s" d="M300 205V478" stroke="#fff" stroke-width="5" stroke-dasharray="10 14" marker-end="url(#ahw)"/>
  <path d="M330 484V205" stroke="${LB}" stroke-width="5" opacity=".5"/><path class="flow" style="--p:.9s" d="M330 484V212" stroke="#F5B800" stroke-width="5" stroke-dasharray="10 14" marker-end="url(#ah)"/></g>
 <g class="part" id="ascan"><path d="M590 640H970M600 640V230" stroke="${LB}" stroke-width="5"/>
  <path d="M600 640L607 250L614 640H${tx(9.2)-8}L${tx(9.2)} 470L${tx(9.2)+8} 640H${tx(13.58)-8}L${tx(13.58)} 320L${tx(13.58)+8} 640H965" fill="none" stroke="${TL}" stroke-width="7" stroke-linejoin="round"/>
  <circle class="pulse" cx="${tx(9.2)}" cy="470" r="10" fill="#F5B800"/><circle class="pulse" cx="${tx(13.58)}" cy="320" r="10" fill="#fff"/>
  ${t(600,684,'0',26)}${t(tx(9.2),684,'9.2',26)}${t(968,684,'13.58 µs',26,'end')}${t(780,730,'Time of flight',26)}</g>`,
 labels:[[420,90,'Probe',350,140,'start'],[40,160,'Couplant',200,192,'start'],[440,440,'Flaw',385,494,'middle'],[280,712,'Back wall',280,642,'middle'],[640,200,'Initial pulse',610,260,'start'],[740,400,'Flaw echo',820,462,'middle'],[930,280,'Back wall',926,318,'end']],
 steps:[['The probe sends a <b>0.5 to 15 MHz</b> pulse through <b>couplant</b> into the steel.',['probe','couplant','plate']],
        ['Part of the pulse reflects off a <b>flaw</b>, and the rest returns from the <b>back wall</b>.',['flaw','beams']],
        ['The <b>A-scan</b> times each echo, and depth = <b>v × t ÷ 2</b>.',['ascan']]],
 fact:['Depth = v × t ÷ 2','9.2 µs at 5890 m/s puts the flaw at 27.1 mm.'],
 end:'Couplant and impedance, reading an A-scan, flaw depth, wavelength, near field and angle beam probes.',
 caption:'Follow one ultrasonic pulse through a 40 mm steel plate and read its echoes.',
 tags:['#UltrasonicTesting','#NDT','#MaterialsEngineering','#Inspection','#ZentaEngineering']};
})();
