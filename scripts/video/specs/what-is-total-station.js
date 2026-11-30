// Video spec for /civil-engineering/what-is-total-station/. Facts from the article only.
// Total station on a tripod at A sends the EDM beam to the prism at B (flow TS to prism) and the signal returns
// (flow prism to TS). Zenith angle z is measured down from the vertical; SD resolves into HD (horizontal) and VD (vertical).
(()=>{
const A=[220,360], B=[800,240];
const zr=70, za=Math.atan2(B[0]-A[0],A[1]-B[1]); // angle of line of sight from the vertical
const arcEnd=[A[0]+zr*Math.sin(za), A[1]-zr*Math.cos(za)];
BLUE['what-is-total-station'] = {
 pill:'CIVIL', title:'How a <em>Total Station</em> Works',
 svg:`<path d="M40 640 H360 L600 520 H980" stroke="${LB}" stroke-width="4" fill="none"/>
 <g class="part" id="ts"><path d="M220 430 L160 640 M220 430 L280 640 M220 430 V640" stroke="${LB}" stroke-width="6"/>
  <rect x="195" y="420" width="50" height="14" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="185" y="320" width="70" height="100" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="198" y="342" width="44" height="34" rx="4" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <circle cx="${A[0]}" cy="${A[1]}" r="7" fill="#fff"/></g>
 <g class="part" id="zen"><path d="M${A[0]} ${A[1]} V170" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M${A[0]} ${A[1]-zr} A${zr} ${zr} 0 0 1 ${arcEnd[0].toFixed(1)} ${arcEnd[1].toFixed(1)}" stroke="#F5B800" stroke-width="5" fill="none"/></g>
 <g class="part" id="prism"><path d="M${B[0]} 520 V252" stroke="${LB}" stroke-width="6"/><path d="M776 520 H824" stroke="${LB}" stroke-width="4"/>
  <circle class="pulse" cx="${B[0]}" cy="${B[1]}" r="16" fill="#F5B800" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="beam"><path d="M240 348 L786 234" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M240 348 L786 234" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" style="--p:.8s"/>
  <path d="M788 254 L242 368" stroke="${TL}" stroke-width="6"/>
  <path class="flow" d="M788 254 L242 368" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" style="--p:.8s"/></g>
 <g class="part" id="tri"><path d="M${A[0]} ${A[1]} H${B[0]}" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>
  <path d="M845 ${B[1]} V${A[1]} M833 ${B[1]} H857 M833 ${A[1]} H857" stroke="#fff" stroke-width="4"/></g>`,
 labels:[[300,570,'Total station',255,400,'start'],[880,180,'Prism',812,232,'middle'],
         [270,225,'Zenith angle z',258,301,'start'],[650,205,'Slope distance SD',650,272,'middle'],
         [500,430,'Horizontal distance HD',500,360,'middle'],[880,310,'VD',850,300,'start']],
 steps:[['The <b>EDM</b> beam goes to the prism and back, so the path is halved: <b>2D = nλ + p</b>.',['ts','beam','prism']],
        ['Encoders read the horizontal angle and the <b>zenith angle z</b>, measured down from the vertical.',['ts','zen']],
        ['<b>HD = SD sin z</b> and <b>VD = SD cos z</b> give the horizontal distance and height difference.',['tri','prism']]],
 fact:['HD = SD sin z','SD 152.348 m at z 88°15\'20" gives HD 152.277 m.'],
 end:'Parts, EDM methods, angle encoders, survey steps, coordinate and elevation formulas, errors and a worked example.',
 caption:'How does a total station get coordinates from one pointing? Angles, EDM distance and the trigonometry behind them.',
 tags:['#CivilEngineering','#Surveying','#TotalStation','#EngineeringStudents','#ZentaEngineering']};
})();
