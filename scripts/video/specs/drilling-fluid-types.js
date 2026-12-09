// Video spec for /petroleum-engineering/drilling-fluid-types/. Facts from the article only.
// Circulation: mud pump -> standpipe -> top drive -> down inside the drill pipe -> out the bit nozzles ->
// up the annulus with cuttings -> flow line -> shale shaker (cuttings off) -> mud pits -> pump suction.
// Mud pressure pushes out on the wall (above pore pressure); filter cake lines the wall.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const BR='#c08a4a';
BLUE['drilling-fluid-types'] = {
 pill:'PETROLEUM', title:'How <em>Drilling Fluid</em> Works',
 svg:`<g class="part" id="earth"><rect x="30" y="250" width="940" height="480" fill="${NV}" opacity=".55"/>
  <path d="M30 250 H970" stroke="${LB}" stroke-width="4"/>
  ${[300,380,460,540,620,700].map(y=>`<path d="M880 ${y} L960 ${y-40} M30 ${y+20} L90 ${y-20}" stroke="${LB}" stroke-width="2" opacity=".5"/>`).join('')}
  <path d="M700 250 V700 Q700 730 730 730 H850 Q880 730 880 700 V250" fill="#0a2238" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="cake"><path d="M707 300 V700 M873 300 V700" stroke="${BR}" stroke-width="8"/></g>
 <g class="part" id="pipe"><rect x="765" y="110" width="50" height="545" fill="${TL}" fill-opacity=".35" stroke="#fff" stroke-width="4"/>
  <path class="flow" d="M790 120 V640" stroke="${TL}" stroke-width="8" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="bit"><path d="M745 655 H835 L820 712 H760 Z" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <path d="M772 712 L752 724 M808 712 L828 724" stroke="${TL}" stroke-width="5" marker-end="url(#ah)"/></g>
 <g class="part" id="ann"><path class="flow" d="M733 700 V275 H645 V192" stroke="${BR}" stroke-width="7" fill="none" marker-end="url(#ah)" style="--p:.9s"/>
  <path class="flow" d="M848 700 V275" stroke="${BR}" stroke-width="7" fill="none" marker-end="url(#ah)" style="--p:.9s"/>
  <path d="M700 270 H640" stroke="${LB}" stroke-width="12" opacity=".5"/></g>
 <g class="part" id="press"><g class="pulse">${[360,450,540].map(y=>`<path d="M718 ${y} H676 M862 ${y} H904" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>`).join('')}</g></g>
 <g class="part" id="shaker"><rect x="480" y="190" width="150" height="55" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M470 172 L640 186" stroke="#fff" stroke-width="8"/>
  <path d="M645 270 V186" stroke="${LB}" stroke-width="8"/>${t(555,228,'Shaker',24)}
  <path d="M472 168 L452 200" stroke="${BR}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M482 228 H426" stroke="${TL}" stroke-width="6" fill="none" marker-end="url(#ah)" style="--p:.9s"/></g>
 <g class="part" id="pits"><rect x="230" y="160" width="190" height="88" rx="6" fill="none" stroke="${LB}" stroke-width="4"/>
  <rect x="233" y="190" width="184" height="55" fill="${TL}" fill-opacity=".7"/>${t(325,226,'Mud pits',24)}
  <path class="flow" d="M235 220 H205" stroke="${TL}" stroke-width="6" marker-end="url(#ah)" style="--p:.9s"/></g>
 <g class="part" id="pump"><rect x="40" y="160" width="160" height="88" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(120,214,'Mud pump',24)}
  <path d="M120 160 V60 H790 V110" stroke="${LB}" stroke-width="6" fill="none"/>
  <path class="flow" d="M120 155 V60 H790 V100" stroke="${TL}" stroke-width="4" fill="none" style="--p:.9s"/></g>
 <g class="part" id="td"><rect x="740" y="95" width="100" height="30" rx="5" fill="#F5B800" stroke="${LB}" stroke-width="3"/></g>`,
 labels:[[660,395,'Drill pipe: mud down',780,395,'end'],[660,500,'Annulus: cuttings up',733,500,'end'],
         [660,605,'Filter cake on wall',707,605,'end'],[660,712,'Bit nozzles',760,712,'end'],[960,40,'Top drive',820,95,'end']],
 steps:[['Mud is pumped <b>down the drill pipe</b>, out through the bit and back up the <b>annulus</b> with the cuttings.',['pipe','bit','ann']],
        ['At surface the <b>shale shaker</b> removes the cuttings, and clean mud returns to the <b>pits</b> and pump.',['shaker','pits','pump','td']],
        ['Mud pressure must exceed <b>pore pressure</b> without fracturing rock, and a <b>filter cake</b> seals the wall.',['press','cake']]],
 fact:['P<sub>h</sub> = 0.052 × MW × TVD','Psi from ppg and ft. 1260 kg/m³ at 3000 m TVD gives about 37.1 MPa.'],
 end:'Functions, water, oil, synthetic and pneumatic muds, additives, field tests and a 3000 m pressure example.',
 caption:'Why is drilling mud called the blood of the well? Circulation, pressure control and filter cake explained.',
 tags:['#DrillingFluid','#DrillingMud','#PetroleumEngineering','#OilAndGas','#ZentaEngineering']};
})();
