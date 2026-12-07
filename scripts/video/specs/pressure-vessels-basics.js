// Video spec for /chemical-engineering/pressure-vessels-basics/. Facts from the article only.
// Side view of a horizontal vessel as in the article figure: cylindrical shell, 2:1 semi-ellipsoidal heads
// (head depth D/4), inlet nozzle and manway on top, outlet and drain at the bottom, two saddles.
// Internal pressure P pushes outward on the walls (pulsing arrows); fluid enters at the inlet and leaves at the outlet.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const ar=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>`;
const sad=(cx)=>`<path d="M${cx-70} 430 L${cx-80} 640 H${cx+80} L${cx+70} 430 A400 400 0 0 1 ${cx-70} 430 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="${cx-105}" y="640" width="210" height="22" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;
BLUE['pressure-vessels-basics'] = {
 pill:'CHEMICAL', title:'How a <em>Pressure Vessel</em> Works',
 svg:`<g class="part" id="saddles">${sad(270)}${sad(730)}<path d="M40 662 H960" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="shell"><path d="M150 200 H850 A90 120 0 0 1 850 440 H150 A90 120 0 0 1 150 200 Z" fill="${NV}" stroke="${LB}" stroke-width="7"/>
  <path d="M150 200 V440 M850 200 V440" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  ${t(500,340,'Shell',28,'middle',LB)}</g>
 <g class="part" id="heads"><path d="M150 200 A90 120 0 0 0 150 440" stroke="${TL}" stroke-width="12" fill="none"/><path d="M850 200 A90 120 0 0 1 850 440" stroke="${TL}" stroke-width="12" fill="none"/></g>
 <g class="part" id="press"><g class="pulse">${ar(330,295,330,215)}${ar(330,345,330,425)}${ar(670,295,670,215)}${ar(670,345,670,425)}
  ${ar(200,320,100,320)}${ar(800,320,900,320)}${t(240,295,'P',30)}${t(760,295,'P',30)}</g></g>
 <g class="part" id="nozzles">
  <rect x="255" y="110" width="50" height="90" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="235" y="96" width="90" height="16" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path d="M280 30 V180" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M280 30 V175" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  <rect x="550" y="125" width="110" height="75" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="530" y="108" width="150" height="20" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="580" y="440" width="44" height="80" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="562" y="518" width="80" height="14" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path d="M602 460 V610" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M602 460 V604" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  <rect x="430" y="440" width="24" height="50" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="420" y="488" width="44" height="10" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
`,
 labels:[[110,80,'Inlet',255,130,'start'],[880,80,'Manway',660,118,'end'],[960,560,'Outlet',612,540,'end'],[330,560,'Drain',440,495,'end'],
  [60,720,'Saddle',200,640,'start'],[960,170,'Head',900,260,'end']],
 steps:[['A <b>cylindrical shell</b> closed by curved <b>heads</b> holds gas or liquid under pressure, carried on <b>saddles</b>.',['shell','heads','saddles']],
        ['Internal pressure P makes a <b>hoop stress PD/2t</b>, twice the longitudinal stress, so long seams are critical.',['press','shell']],
        ['<b>Nozzles</b> connect piping and a <b>manway</b> allows entry; openings need thicker necks or reinforcing pads.',['nozzles']]],
 fact:['t = P R / (S E - 0.6 P)','1000 mm shell at 1.5 MPa: 6.44 mm plus 3 mm corrosion allowance.'],
 end:'Vessel types, main parts, hoop stress, the ASME thickness formula, pressure tests and safe operation.',
 caption:'Why is hoop stress the one that sets a pressure vessel wall thickness? The parts of a vessel and the ASME formula explained.',
 tags:['#PressureVessel','#ChemicalEngineering','#ASME','#ProcessSafety','#ZentaEngineering']};
})();
