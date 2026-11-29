// Video spec for /marpol-annexes/. Facts from the article only.
// MARPOL Annex I bilge water treatment: bilge pump draws oily water from the bilge well into the separator,
// separated oil goes up to the sludge tank, treated water passes the 15 ppm monitor to a three-way valve:
// 15 ppm or less goes overboard (ship en route), over 15 ppm is turned back to the bilge.
(()=>{
const OIL='#c98a3a', RED='#ff7a45', W='#4fb3e8';
BLUE['marpol-annexes'] = {
 pill:'MARINE', title:'How an <em>Oily Water Separator</em> Works',
 svg:`<g class="part" id="well"><rect x="60" y="560" width="200" height="120" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="62" y="575" width="196" height="18" fill="${OIL}"/><rect x="62" y="593" width="196" height="85" fill="${W}" opacity=".45"/></g>
 <g class="part" id="suction"><path d="M160 575 V420 H175" stroke="${W}" stroke-width="10" fill="none"/><path class="flow" d="M160 600 V420 H172" stroke="#fff" stroke-width="5" fill="none" style="--p:1s"/></g>
 <g class="part" id="pump"><circle cx="220" cy="420" r="45" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M200 395 L250 420 L200 445 Z" fill="#fff"/></g>
 <g class="part" id="topipe"><path d="M265 420 H340" stroke="${W}" stroke-width="10"/><path class="flow" d="M265 420 H338" stroke="#fff" stroke-width="5" style="--p:1s"/></g>
 <g class="part" id="sep"><rect x="340" y="200" width="180" height="380" rx="24" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${[280,340,400,460,520].map(y=>`<path d="M365 ${y} H495" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('')}
  <rect x="345" y="210" width="170" height="40" rx="18" fill="${OIL}"/>
  ${[0,1,2].map(i=>`<circle class="pulse" cx="${390+i*40}" cy="${500-i*70}" r="9" fill="${OIL}" style="animation-delay:${i*.4}s"/>`).join('')}</g>
 <g class="part" id="oil"><path d="M430 200 V135 H368" stroke="${OIL}" stroke-width="10" fill="none" marker-end="url(#ah)"/><path class="flow" d="M430 205 V135 H372" stroke="#fff" stroke-width="4" fill="none" style="--p:1.6s"/></g>
 <g class="part" id="sludge"><rect x="120" y="90" width="220" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="124" y="130" width="212" height="46" rx="8" fill="${OIL}"/></g>
 <g class="part" id="clean"><path d="M520 410 H600" stroke="${W}" stroke-width="10"/><path class="flow" d="M520 410 H598" stroke="#fff" stroke-width="5" style="--p:1s"/></g>
 <g class="part" id="monitor"><rect x="600" y="360" width="150" height="100" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/><text x="675" y="405" fill="#fff" font-size="30" font-weight="800" text-anchor="middle">15</text><text x="675" y="438" fill="#fff" font-size="22" font-weight="700" text-anchor="middle">ppm</text>
  <circle class="pulse" cx="730" cy="378" r="8" fill="${RED}"/></g>
 <g class="part" id="alarm"><path d="M675 360 V310 H830 V385" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8" fill="none"/></g>
 <g class="part" id="valve"><path d="M750 410 H808" stroke="${W}" stroke-width="10"/><path class="flow" d="M750 410 H806" stroke="#fff" stroke-width="5" style="--p:1s"/><path d="M830 385 L855 410 L830 435 L805 410 Z" fill="#fff" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="overboard"><path d="M855 410 H975" stroke="${W}" stroke-width="10" marker-end="url(#ah)"/><path class="flow" d="M858 410 H960" stroke="#fff" stroke-width="5" style="--p:1s"/></g>
 <g class="part" id="ret"><path d="M830 435 V725 H120 V690" stroke="${RED}" stroke-width="8" fill="none" marker-end="url(#ah)"/><path class="flow" d="M830 440 V725 H120 V700" stroke="#fff" stroke-width="3" fill="none" style="--p:1.4s"/></g>`,
 labels:[[40,60,'Sludge tank',150,95],[30,345,'Bilge pump',195,385],[290,645,'Bilge well',255,620],[555,250,'Oil separator',515,280],
         [985,350,'Overboard',940,410,'end'],[600,525,'15 ppm monitor',660,460],[700,700,'Over 15 ppm: back to bilge',700,725,'end'],[985,290,'Alarm signal',830,310,'end']],
 steps:[['The <b>bilge pump</b> draws oily water from the <b>bilge well</b> into the separator.',['well','suction','pump','topipe']],
        ['The <b>separator</b> lets oil rise and coalesce, and the oil goes to the <b>sludge tank</b>.',['sep','oil','sludge']],
        ['At <b>15 ppm</b> or less, en route, water goes <b>overboard</b>. Above that it returns to the bilge.',['clean','monitor','alarm','valve','overboard','ret']]],
 fact:['15 ppm oil, undiluted','MARPOL Annex I limit for bilge water discharged while the ship is en route.'],
 end:'All six MARPOL annexes: oil, chemicals, packaged goods, sewage, garbage and air, with a worked example.',
 caption:'How does a ship keep oil out of the sea? Bilge water is separated and checked against a 15 ppm limit before discharge.',
 tags:['#MARPOL','#MarineEngineering','#OilyWaterSeparator','#EngineeringStudents','#ZentaEngineering']};
})();
