// Video spec for /civil-engineering/types-of-bridges/. Facts from the article only.
// Beam: bending (top compression, bottom tension), load down the piers.
// Arch: compression along the arch to the abutments, horizontal thrust outwards.
// Suspension: load up the hangers into the main cables (tension), over the towers (compression) to the anchorages.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const fl=(d,w=4,p='1s',m='url(#ahw)')=>`<path class="flow" d="${d}" stroke="#fff" stroke-width="${w}" fill="none" marker-end="${m}" style="--p:${p}"/>`;
const ay=x=>{const u=(x-170)/660;return 470-520*u*(1-u);};
const cy=x=>{const u=(x-300)/400;return 535+400*u*(1-u);};
const cols=[300,400,600,700], hang=[340,380,420,460,500,540,580,620,660];
BLUE['types-of-bridges'] = {
 pill:'CIVIL', title:'How <em>Types of Bridges</em> Carry Loads',
 svg:`<g class="part" id="beam">${t(40,62,'Beam bridge',28,'start')}
  ${[350,500,650].map(x=>fl(`M${x} 30V92`,5,'.8s')).join('')}
  <rect x="60" y="100" width="880" height="60" rx="6" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <path d="M220 116H462" stroke="#ff8a50" stroke-width="7" marker-end="url(#ah)"/><path d="M780 116H538" stroke="#ff8a50" stroke-width="7" marker-end="url(#ah)"/>
  <path d="M462 145H220" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/><path d="M538 145H780" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>
  <rect x="175" y="160" width="50" height="78" fill="${NV}" stroke="${LB}" stroke-width="5"/><rect x="775" y="160" width="50" height="78" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${fl('M200 165V232',4,'1s')}${fl('M800 165V232',4,'1s')}
  <path d="M30 240H970" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="arch"><rect x="60" y="282" width="880" height="24" rx="4" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${cols.map(x=>`<path d="M${x} 306V${ay(x).toFixed(0)}" stroke="${LB}" stroke-width="8"/>`).join('')}
  <path d="M170 470Q500 210 830 470" stroke="${LB}" stroke-width="20" fill="none"/>
  ${fl('M500 340Q335 340 178 464',5,'1.1s')}${fl('M500 340Q665 340 822 464',5,'1.1s')}
  <path d="M40 390H170L190 490H40Z" fill="${NV}" stroke="${LB}" stroke-width="5"/><path d="M960 390H830L810 490H960Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M160 440H72" stroke="#ff8a50" stroke-width="9" marker-end="url(#ah)"/><path d="M840 440H928" stroke="#ff8a50" stroke-width="9" marker-end="url(#ah)"/>
  ${t(500,420,'Arch bridge',28)}</g>
 <g class="part" id="susp">${t(500,572,'Suspension bridge',28)}
  <rect x="285" y="525" width="30" height="205" fill="${NV}" stroke="${LB}" stroke-width="5"/><rect x="685" y="525" width="30" height="205" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${hang.map(x=>`<path d="M${x} 662V${cy(x).toFixed(0)}" stroke="${LB}" stroke-width="3"/>`).join('')}
  ${hang.map(x=>`<path class="flow" d="M${x} 662V${(cy(x)+4).toFixed(0)}" stroke="#fff" stroke-width="3" style="--p:.9s"/>`).join('')}
  <path d="M65 684Q200 640 300 535Q500 735 700 535Q800 640 935 684" stroke="${LB}" stroke-width="8" fill="none"/>
  ${fl('M500 635Q400 635 304 539',3,'1.1s')}${fl('M500 635Q600 635 696 539',3,'1.1s')}
  ${fl('M300 535Q200 640 70 682',3,'1.1s')}${fl('M700 535Q800 640 930 682',3,'1.1s')}
  ${fl('M300 545V722',4,'1s')}${fl('M700 545V722',4,'1s')}
  <rect x="150" y="662" width="700" height="20" rx="4" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="30" y="684" width="75" height="46" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="895" y="684" width="75" height="46" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>`,
 labels:[[800,62,'Compression',700,112,'middle'],[500,215,'Tension',500,150,'middle'],
         [500,470,'Thrust',178,440,'middle'],[140,590,'Main cable',190,640,'middle'],[860,555,'Tower',718,560,'middle']],
 steps:[['A <b>beam bridge</b> carries load by bending: the top is in <b>compression</b>, the bottom in <b>tension</b>.',['beam']],
        ['An <b>arch</b> carries load mainly in compression and pushes outwards on strong <b>abutments</b>.',['arch']],
        ['A <b>suspension</b> deck hangs from cables in <b>tension</b>, carried over towers to anchorages.',['susp']]],
 fact:['δ = 5wL⁴ / (384EI)','A 12 m girder at 10 kN/m deflects 27 mm, over its 20 mm limit.'],
 end:'Beam, truss, arch, cantilever, suspension and cable-stayed bridges, a deflection check and interview questions.',
 caption:'Types of bridges: how beam, arch and suspension bridges carry load to the ground.',
 tags:['#Bridges','#BridgeEngineering','#CivilEngineering','#Structures','#ZentaEngineering']};
})();
