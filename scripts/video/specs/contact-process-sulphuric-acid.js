// Video spec for /chemical-engineering/contact-process-sulphuric-acid/. Facts from the article only.
// Double contact double absorption (3 + 1) plant: sulfur burner, boiler, converter with four V2O5 beds and
// interpass cooling, gas leaves after bed 3 to the intermediate absorber, returns below the partition to bed 4,
// then goes to the final absorber and the stack. Gas flows down through the beds; acid trickles down the towers.
(()=>{
const bed=(y,id)=>`<rect x="440" y="${y}" width="120" height="62" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <text x="500" y="${y+41}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">${id}</text>`;
const zig=y=>`<path d="M446 ${y} l12 -12 l16 24 l16 -24 l16 24 l16 -24 l16 24 l16 -24 l12 12" stroke="#fff" stroke-width="5" fill="none"/>`;
const tower=(x,y,h)=>`<rect x="${x}" y="${y}" width="100" height="${h}" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${[0,1,2].map(k=>`<path d="M${x+12} ${y+70+k*((h-140)/2)} h76" stroke="${LB}" stroke-width="3" stroke-dasharray="8 6"/>`).join('')}
  ${[30,50,70].map((d,k)=>`<path class="flow" d="M${x+d} ${y+28} V${y+h-20}" stroke="#F5B800" stroke-width="4" stroke-linecap="round" style="stroke-dasharray:3 22;--p:${1.2+k*.15}s"/>`).join('')}`;
const pipe=(d,sp)=>`<path d="${d}" stroke="${LB}" stroke-width="12" fill="none" stroke-linejoin="round"/><path class="flow" d="${d}" stroke="#fff" stroke-width="5" fill="none" style="--p:${sp}s"/>`;
BLUE['contact-process-sulphuric-acid'] = {
 pill:'CHEMICAL', title:'How the <em>Contact Process</em> Works',
 svg:`<g class="part" id="burner"><rect x="40" y="330" width="190" height="80" rx="40" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   <path class="pulse" d="M80 370 q30 -26 60 0 q30 26 60 0" stroke="#F5B800" stroke-width="8" fill="none" stroke-linecap="round"/>
   ${pipe('M135 240 V326',1.2)}${pipe('M0 370 H36',1)}</g>
 <g class="part" id="boiler"><rect x="262" y="330" width="70" height="80" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/>
   <path d="M276 350 h42 M276 370 h42 M276 390 h42" stroke="${LB}" stroke-width="4"/>${pipe('M230 370 H258',1)}</g>
 <g class="part" id="converter"><rect x="420" y="90" width="160" height="630" rx="16" fill="${NV}" opacity=".9" stroke="${LB}" stroke-width="5"/>
   ${bed(120,'BED 1')}${bed(245,'BED 2')}${bed(370,'BED 3')}${bed(560,'BED 4')}
   <path d="M420 490 H580" stroke="${LB}" stroke-width="8"/>
   <path class="flow" d="M500 92 V118 M500 434 V470" stroke="#fff" stroke-width="5" style="--p:1s"/>
   ${pipe('M332 370 H370 V56 H500 V86',1.4)}</g>
 <g class="part" id="coolers">${zig(215)}${zig(340)}</g>
 <g class="part" id="iat">${tower(680,150,280)}${pipe('M580 460 H640 V400 H676',1)}${pipe('M730 146 V100 H810 V525 H584',1.6)}</g>
 <g class="part" id="fat">${tower(840,560,140)}${pipe('M500 720 V742 H890 V704',1.4)}${pipe('M890 556 V470',1)}</g>`,
 labels:[[160,290,'Molten sulfur',138,282,'start'],[135,482,'Sulfur burner',135,412,'middle'],[297,482,'Boiler',297,412,'middle'],
         [340,205,'Interpass cooling',450,215,'end'],[400,720,'V₂O₅ catalyst beds',440,600,'end'],
         [990,60,'Intermediate absorber',778,250,'end'],[890,440,'To stack',890,474,'middle'],[820,650,'Final absorber',842,640,'end']],
 steps:[['Molten sulfur burns in dry air, giving gas with about <b>10 to 12% SO₂</b>; a boiler recovers the heat.',['burner','boiler']],
        ['SO₂ and O₂ react on <b>V₂O₅ catalyst beds</b>, with <b>cooling between beds</b> because the reaction is exothermic.',['converter','coolers']],
        ['<b>98.5% acid</b> absorbs the SO₃ after bed 3 and again after bed 4, so about <b>99.7%</b> of the SO₂ is converted.',['iat','fat']]],
 fact:['SO₂ + ½O₂ ⇌ SO₃','Exothermic, about −99 kJ/mol, over a vanadium catalyst.'],
 end:'Chemistry, operating conditions, double absorption, oleum and a 1000 t/day sulfur balance.',
 caption:'How is sulphuric acid made? Sulfur burning, vanadium catalyst beds and double absorption in the contact process.',
 tags:['#SulphuricAcid','#ContactProcess','#ChemicalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
