// Video spec for /chemical-engineering/haber-bosch-ammonia-process/. Facts from the article only.
// Synthesis loop: make-up N2 + 3H2 joins the recycle gas, the compressor feeds the top of the converter (iron catalyst beds),
// gas leaves the bottom, is cooled so ammonia condenses, the separator drops liquid NH3 and sends unreacted gas back; small purge.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const line=(d,p='.9s',c=LB)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" style="--p:${p}"/>`;
let beds='';for(const y of [200,350,500]){beds+=`<rect x="345" y="${y}" width="130" height="90" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;
 for(let x=355;x<470;x+=22)beds+=`<path d="M${x} ${y+88} L${x+14} ${y+2}" stroke="#0e3a5c" stroke-width="3"/>`;beds+=t(410,y+57,'Fe',28,'middle','#fff');}
BLUE['haber-bosch-ammonia-process'] = {
 pill:'CHEMICAL', title:'How the <em>Haber-Bosch Process</em> Works',
 svg:`<g class="part" id="recycle">${line('M855 300 V60 H50 V625 H80','1.1s')}</g>
 <g class="part" id="makeup"><rect x="80" y="330" width="190" height="110" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(175,375,'Make-up',26)}${t(175,415,'N₂ + 3H₂',26)}
  ${line('M175 440 V500 H50')}</g>
 <g class="part" id="comp"><path d="M80 565 L240 600 V650 L80 685 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(150,635,'C',28)}
  ${line('M240 625 H290 V110 H410 V145','.7s')}</g>
 <g class="part" id="conv"><rect x="330" y="145" width="160" height="495" rx="40" fill="${NV}" stroke="${LB}" stroke-width="6"/>${beds}
  <path class="flow" d="M410 160 V198 M410 292 V348 M410 442 V498 M410 592 V625" stroke="#fff" stroke-width="3" style="--p:.9s"/></g>
 <g class="part" id="cooler">${line('M410 640 V705 H640 V615')}<circle cx="640" cy="560" r="55" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M588 560 L602 530 L622 590 L642 530 L662 590 L682 530 L692 560" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${line('M640 505 V460 H780')}</g>
 <g class="part" id="sep"><rect x="780" y="300" width="150" height="320" rx="36" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M782 520 H928 V584 Q928 618 894 618 H816 Q782 618 782 584 Z" fill="${TL}"/><path class="pulse" d="M800 520 H910" stroke="#fff" stroke-width="4"/>
  ${line('M855 620 V715','.9s','#F5B800')}${t(875,705,'NH₃',28,'start','#F5B800')}</g>
 <g class="part" id="purge"><path d="M855 175 H955" stroke="#fff" stroke-width="6" marker-end="url(#ahw)"/>${t(962,215,'Purge',24,'end')}</g>`,
 labels:[[520,140,'Recycle gas',600,64,'start'],[515,260,'Converter',492,260,'start'],[555,392,'Separator',778,380,'start'],[60,735,'Compressor',120,680,'start'],[700,690,'Cooler',680,590,'start']],
 steps:[['Make-up <b>N₂ + 3H₂</b> joins the recycle gas and is compressed to about <b>150 to 300 bar</b>.',['makeup','comp','recycle']],
        ['In the <b>converter</b>, a promoted <b>iron catalyst</b> at 400 to 500 °C turns 15 to 25 percent into ammonia per pass.',['conv']],
        ['The gas is cooled so <b>ammonia condenses</b> and is separated. Unreacted gas is <b>recycled</b>, with a small purge.',['cooler','sep','purge']]],
 fact:['N₂ + 3H₂ ⇌ 2NH₃','Exothermic, ΔH ≈ −92 kJ per mole of N₂, and four gas moles become two.'],
 end:'The chemistry, the iron catalyst, every step of a natural gas plant and the feed for a 1000 t/day plant.',
 caption:'Nitrogen plus hydrogen over an iron catalyst at high pressure: how the Haber-Bosch synthesis loop makes ammonia.',
 tags:['#ChemicalEngineering','#HaberBosch','#Ammonia','#ProcessEngineering','#ZentaEngineering']};
})();
