// Video spec for /reservoir-drive-mechanisms/. Facts from the article only.
BLUE['reservoir-drive-mechanisms'] = {
 pill:'PETROLEUM', title:'How <em>Reservoir Drive Mechanisms</em> Work',
 svg:`<defs><clipPath id="rdmc"><path d="M30 570 Q500 90 970 570 L970 740 Q500 330 30 740 Z"/></clipPath></defs>
 <g class="part" id="ground"><path d="M30 60 H970" stroke="${LB}" stroke-width="4"/>
  ${[80,200,320,440,760,880].map(x=>`<path d="M${x} 60 l-22 24" stroke="${LB}" stroke-width="2" opacity=".6"/>`).join('')}</g>
 <g class="part" id="cap"><path d="M30 520 Q500 40 970 520 L970 570 Q500 90 30 570 Z" fill="#24506e" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="gas"><rect x="0" y="0" width="1000" height="390" clip-path="url(#rdmc)" fill="#3b5f80"/>
  <g clip-path="url(#rdmc)">${[[440,342],[560,342]].map(([x,y])=>`<path class="flow" d="M${x} ${y-10} V${y+40}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1.1s"/>`).join('')}</g>
  <path d="M265 390 H735" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="oil"><rect x="0" y="390" width="1000" height="100" clip-path="url(#rdmc)" fill="${TL}"/>
  ${[[300,440],[400,465],[480,430],[560,470],[720,440],[790,465],[230,470]].map(([x,y],i)=>`<circle class="pulse" cx="${x}" cy="${y}" r="7" fill="#fff" style="animation-delay:${i*0.17}s"/>`).join('')}
  <path d="M116 490 H884" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="water"><rect x="0" y="490" width="1000" height="270" clip-path="url(#rdmc)" fill="#1f6fa8"/>
  <path class="flow" d="M70 690 L190 530" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:1.2s"/>
  <path class="flow" d="M930 690 L810 530" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:1.2s"/>
  <path d="M30 740 Q500 330 970 740" fill="none" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="well"><rect x="618" y="22" width="44" height="38" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path d="M632 60 V480 M648 60 V480" stroke="${LB}" stroke-width="4"/>
  ${[440,458,476].map(y=>`<path d="M614 ${y} H632 M648 ${y} H666" stroke="#fff" stroke-width="4"/>`).join('')}
  <path class="flow" d="M640 478 V70" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>`,
 labels:[[700,140,'Producing well',652,170],[90,250,'Cap rock',200,400],[320,180,'Gas cap',440,360,'middle'],[500,630,'Oil zone',480,470,'middle'],[760,722,'Aquifer',880,620,'middle'],[240,722,'Water influx',125,620,'middle']],
 steps:[['Oil flows to the well because <b>reservoir pressure</b> is higher than wellbore pressure. Something must refill the space.',['well','oil']],
        ['Below the bubble point <b>gas comes out of solution</b>, and a <b>gas cap</b> expands down to push oil to the wells.',['gas','oil']],
        ['A strong <b>aquifer</b> flows in from the flanks and keeps pressure high. <b>Water drive</b> recovers 35 to 75%.',['water']]],
 fact:['DDI + SDI + WDI + EDI = 1','Drive indices from the material balance give the share of each mechanism.'],
 end:'Expansion, solution gas, gas cap, water drive, gravity drainage, drive indices and a worked recovery example.',
 caption:'What pushes oil out of a reservoir? Solution gas, gas cap and water drive in 22 seconds.',
 tags:['#PetroleumEngineering','#ReservoirEngineering','#OilAndGas','#EngineeringStudents','#ZentaEngineering']};
