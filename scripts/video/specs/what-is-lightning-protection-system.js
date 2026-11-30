// Video spec for /electrical-engineering/what-is-lightning-protection-system/. Facts from the article only.
// Building with air terminals, roof conductor, two down conductors with test joints and Type A earth rods.
// Strike hits the right air terminal; current flows roof -> both down conductors -> earth electrodes.
// Rolling sphere (r = 300 px) rests on the ground and touches the tip of the left air terminal (345,340).
BLUE['what-is-lightning-protection-system'] = {
 pill:'ELECTRICAL', title:'How a <em>Lightning Protection System</em> Works',
 svg:`<g class="part" id="soil"><rect x="20" y="620" width="960" height="120" fill="${NV}" opacity=".75"/><path d="M20 620 H980" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="sphere"><path d="M45.7 620 A300 300 0 0 0 345 340 L330 340 L330 620 Z" fill="${TL}" opacity=".25"/>
  <path d="M45.7 620 A300 300 0 0 0 345 340" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/></g>
 <g class="part" id="building"><rect x="330" y="400" width="340" height="220" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[[380,440],[470,440],[560,440],[380,525],[470,525],[560,525]].map(([x,y])=>`<rect x="${x}" y="${y}" width="60" height="50" fill="none" stroke="${LB}" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="air"><path d="M345 400 V340 M655 400 V340 M330 400 H670" stroke="#fff" stroke-width="8"/></g>
 <g class="part" id="down"><path d="M330 400 V620 M670 400 V620" stroke="#fff" stroke-width="8"/>
  <rect x="318" y="570" width="24" height="24" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="658" y="570" width="24" height="24" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="earth"><rect x="322" y="620" width="16" height="100" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="662" y="620" width="16" height="100" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="strike"><polyline class="pulse" points="790,40 735,140 765,140 700,240 728,240 657,338" fill="none" stroke="#F5B800" stroke-width="9" stroke-linejoin="round"/></g>
 <g class="part" id="current"><path class="flow" d="M655 340 V400 H670 V710" fill="none" stroke="#e5654f" stroke-width="4" style="--p:.8s"/>
  <path class="flow" d="M655 340 V400 H330 V710" fill="none" stroke="#e5654f" stroke-width="4" style="--p:.8s"/></g>`,
 labels:[[860,330,'Air terminal',662,350,'middle'],[860,505,'Down conductor',676,505,'middle'],[860,690,'Earth electrode',682,690,'middle'],[150,420,'Rolling sphere',226,560,'middle']],
 steps:[['A <b>rolling sphere</b> shows where a strike can land, and <b>air terminals</b> go at those points.',['sphere','air','strike']],
        ['<b>Down conductors</b> round the walls split the strike current and carry it to ground.',['down','current']],
        ['<b>Earth electrodes</b> spread the current into the soil, ideally below <b>10 Ω</b>.',['earth','current']]],
 fact:['Rolling sphere: 20 to 60 m','Radius for LPS classes I to IV in IEC 62305-3.'],
 end:'Parts, LPS classes I to IV, rolling sphere and mesh methods, separation distance and a worked design example.',
 caption:'Where does a lightning strike go? How air terminals, down conductors and earth electrodes carry it safely to ground.',
 tags:['#LightningProtection','#Earthing','#ElectricalEngineering','#EngineeringStudents','#ZentaEngineering']};
