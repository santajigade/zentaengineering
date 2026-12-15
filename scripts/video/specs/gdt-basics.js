// Video spec for /mechanical-engineering/gdt-basics/. Facts from the article only.
// Drawing: plate with a hole located from datum edges B and C (datum A = face under the plate),
// a position feature control frame (position, dia 0.2 at MMC, A, B, C), and the enlarged
// cylindrical tolerance zone: dia 0.2 at MMC (dashed) and dia 0.3 with the hole at dia 10.1,
// with the measured axis 0.08 and 0.10 mm off true position (inside the bigger zone).
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['gdt-basics'] = {
 pill:'MECHANICAL', title:'How <em>GD&amp;T</em> Position Works',
 svg:`<g class="part" id="fcf"><rect x="380" y="40" width="580" height="80" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M470 40 V120 M680 40 V120 M773 40 V120 M866 40 V120" stroke="${LB}" stroke-width="5"/>
  <circle cx="425" cy="80" r="20" fill="none" stroke="#fff" stroke-width="5"/><path d="M395 80 H455 M425 50 V110" stroke="#fff" stroke-width="5"/>
  ${t(545,93,'Ø0.2',38)}<circle cx="640" cy="80" r="22" fill="none" stroke="#fff" stroke-width="4"/>${t(640,89,'M',24)}
  ${t(726,95,'A',40)}${t(819,95,'B',40)}${t(913,95,'C',40)}</g>
 <g class="part" id="plate"><rect x="90" y="230" width="440" height="390" rx="8" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <circle cx="280" cy="430" r="55" fill="#0a2236" stroke="#fff" stroke-width="6"/>
  <path d="M90 430 H225 M280 620 V485" stroke="${TL}" stroke-width="4" stroke-dasharray="14 10"/>
  <path d="M265 430 H295 M280 415 V445" stroke="#fff" stroke-width="4"/>
  <path d="M90 270 V310 L68 290 Z" fill="${LB}"/><rect x="22" y="268" width="44" height="44" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(44,302,'C',30)}
  <path d="M420 620 H460 L440 642 Z" fill="${LB}"/><rect x="418" y="644" width="44" height="44" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(440,678,'B',30)}
  ${t(90,722,'DATUM A: FACE UNDER THE PLATE',24,'start',LB)}
  <path d="M380 112 L322 392" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/></g>
 <g class="part" id="zone"><circle cx="770" cy="450" r="150" fill="${TL}" fill-opacity="0.35" stroke="${TL}" stroke-width="7"/>
  <circle cx="770" cy="450" r="100" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>
  <path d="M748 450 H792 M770 428 V472" stroke="#fff" stroke-width="5"/>
  <path d="M770 450 L850 350" stroke="#F5B800" stroke-width="5"/>
  <circle class="pulse" cx="850" cy="350" r="12" fill="#ef4444"/>
  ${t(770,530,'Ø0.2',26)}${t(770,588,'Ø0.3',26)}</g>`,
 labels:[[195,190,'Hole Ø10.0 to 10.4',245,388,'middle'],[650,255,'True position',764,444,'middle'],[955,200,'Measured axis',852,338,'end']],
 steps:[['Read the frame left to right: <b>position</b>, a <b>Ø0.2</b> zone at MMC, then datums <b>A, B, C</b>.',['fcf']],
        ['The hole axis must sit inside a <b>cylindrical zone</b> centred on true position from the datums.',['plate','zone']],
        ['Measured at Ø10.1, the hole gains <b>0.1 bonus</b>, so the zone grows to <b>Ø0.3</b> and the axis passes.',['zone']]],
 fact:['PV = 2√(ΔB² + ΔC²)','Here 2 × √(0.08² + 0.10²) = 0.256 mm, inside the 0.3 mm total.'],
 end:'The 14 symbols in 5 groups, MMC and bonus tolerance, and a checked hole and pin fit.',
 caption:'How to read a GD&T position callout and use bonus tolerance at MMC.',
 tags:['#GDT','#EngineeringDrawing','#MechanicalEngineering','#Tolerancing','#ZentaEngineering']};
})();
