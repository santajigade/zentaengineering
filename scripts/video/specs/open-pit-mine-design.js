// Video spec for /open-pit-mine-design/. Facts from the article only.
BLUE['open-pit-mine-design'] = {
 pill:'MINING', title:'How <em>Open Pit Mine Design</em> Works',
 svg:`<g class="part" id="rock"><path d="M30 710 H200 L244 590 H304 L348 470 H518 L562 350 H622 L666 230 H726 L770 110 H970 V740 H30 Z" fill="${NV}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  ${[[850,420],[900,560],[720,620],[560,650],[440,690],[840,680],[640,500],[880,250]].map(([x,y])=>`<path d="M${x} ${y} l22 -14 l18 18 l-20 12 Z" fill="none" stroke="${LB}" stroke-width="2" opacity=".5"/>`).join('')}</g>
 <g class="part" id="bench"><path d="M200 710 L244 590" stroke="#fff" stroke-width="7"/>
  <path d="M300 596 V704" stroke="#F5B800" stroke-width="4" marker-start="url(#ah)" marker-end="url(#ah)"/>
  <text x="314" y="664" fill="#fff" font-family="Open Sans" font-weight="800" font-size="32">H</text>
  <path d="M250 710 A50 50 0 0 0 217 663" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="252" y="700" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">α</text></g>
 <g class="part" id="berm"><path d="M244 590 H304" stroke="${TL}" stroke-width="12"/>
  <path class="flow" d="M342 488 Q318 536 290 576" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.7s"/>
  <circle class="pulse" cx="272" cy="576" r="9" fill="#fff"/></g>
 <g class="part" id="ramp"><path d="M348 470 H518" stroke="${TL}" stroke-width="12"/>
  <rect x="390" y="430" width="72" height="30" rx="4" fill="#fff"/><rect x="462" y="438" width="26" height="22" rx="3" fill="#fff"/>
  <circle cx="410" cy="462" r="9" fill="${NV}" stroke="#fff" stroke-width="3"/><circle cx="474" cy="462" r="9" fill="${NV}" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="ir"><path d="M496 495 L782 165" stroke="#F5B800" stroke-width="5" stroke-dasharray="14 8"/></g>
 <g class="part" id="ov"><path d="M186 725 L784 95" stroke="#fff" stroke-width="4" stroke-dasharray="4 10"/></g>`,
 labels:[[150,650,'Pit floor',100,708,'end'],[240,470,'Catch berm B',268,588,'end'],[250,340,'Overall slope',400,499,'end'],[430,250,'Haul ramp',440,428,'middle'],[990,70,'Surface crest',770,112,'end'],[990,300,'Inter-ramp angle',665,300,'end']],
 steps:[['The pit wall is a staircase of <b>benches</b>. Bench height <b>H</b> is matched to the shovel reach and the drill.',['bench']],
        ['Each <b>catch berm</b> stops falling rock. The modified Ritchie criterion gives <b>B = 4.5 + 0.2 H</b>.',['berm']],
        ['Face run plus berm sets the <b>inter-ramp angle</b>. A <b>haul ramp</b> adds width, so the overall slope is flatter.',['ir','ramp','ov']]],
 fact:['tan θ<sub>IR</sub> = H ÷ (H ÷ tan α + B)','A 15 m bench at 70° with a 7.5 m berm gives about 49°.'],
 end:'Benches, berms, slope angles, haul ramps, pit limits and a worked 150 m wall example.',
 caption:'How is an open pit wall designed? Benches, berms, ramps and slope angles in 22 seconds.',
 tags:['#MiningEngineering','#OpenPitMining','#SlopeDesign','#EngineeringStudents','#ZentaEngineering']};
