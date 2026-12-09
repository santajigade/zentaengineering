// Video spec for /bearing-capacity-of-soil/. Facts from the article only.
// Strip footing of width B at depth Df below ground, load Q down the column. General shear failure (Terzaghi):
// wedge I under the footing moves down, radial shear zones II, passive zones III push soil up beside the footing (heave).
(()=>{
const txt=(x,y,t,s=28,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const GY=250, FB=380; // ground level, footing base
BLUE['bearing-capacity-of-soil'] = {
 pill:'CIVIL', title:'How <em>Bearing Capacity of Soil</em> Works',
 svg:`<g class="part" id="soil"><rect x="30" y="${GY}" width="940" height="480" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path d="M30 ${GY} H970" stroke="${LB}" stroke-width="6"/>
  <path d="M400 ${FB} L200 480 M600 ${FB} L800 480" stroke="${LB}" stroke-width="3" fill="none"/>
  ${txt(195,420,'III')}${txt(805,420,'III')}${txt(330,520,'II')}${txt(670,520,'II')}</g>
 <g class="part" id="footing"><rect x="470" y="110" width="60" height="220" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="400" y="330" width="200" height="${FB-330}" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M372 ${GY} V${FB}" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>${txt(358,330,'D<tspan font-size="20" dy="6">f</tspan>',28,'end')}</g>
 <g class="part" id="load"><path d="M500 30 V96" stroke="#F5B800" stroke-width="4"/><path class="flow" d="M500 30 V100" stroke="#F5B800" stroke-width="8" fill="none" marker-end="url(#ah)" style="--p:.8s"/>${txt(540,70,'Q',34,'start')}</g>
 <g class="part" id="wedge"><path d="M400 ${FB} L500 480 L600 ${FB} Z" fill="${TL}" fill-opacity=".55" stroke="#fff" stroke-width="4"/>${txt(500,428,'I')}</g>
 <g class="part" id="slip"><path d="M500 480 C400 590 260 580 200 480 L80 ${GY}" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="10 8"/>
  <path d="M500 480 C600 590 740 580 800 480 L920 ${GY}" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="10 8"/>
  <path class="flow" d="M500 480 C400 590 260 580 200 480 L80 ${GY}" fill="none" stroke="#F5B800" stroke-width="5" style="--p:1.2s"/>
  <path class="flow" d="M500 480 C600 590 740 580 800 480 L920 ${GY}" fill="none" stroke="#F5B800" stroke-width="5" style="--p:1.2s"/></g>
 <g class="part" id="heave"><g class="pulse"><path d="M100 ${GY} Q160 ${GY-45} 230 ${GY}" fill="${TL}" stroke="#fff" stroke-width="4"/></g>
  <g class="pulse"><path d="M770 ${GY} Q840 ${GY-45} 900 ${GY}" fill="${TL}" stroke="#fff" stroke-width="4"/></g></g>`,
 labels:[[560,195,'Footing, width B',590,355,'start'],[970,135,'Heave',870,210,'end'],[60,705,'Slip surface',300,560,'start'],[620,690,'Wedge moves down',510,450,'middle']],
 steps:[['A footing spreads load <b>Q</b> into the soil. <b>Bearing capacity</b> is the pressure it carries without shear failure.',['footing','load']],
        ['In <b>general shear failure</b> a wedge under the footing moves down and soil slips out and <b>heaves</b> beside it.',['wedge','slip','heave']],
        ['Terzaghi: <b>q<sub>u</sub> = c N<sub>c</sub> + q N<sub>q</sub> + 0.5 γ B N<sub>γ</sub></b>, with overburden q = γ D<sub>f</sub>.',['soil','footing']]],
 fact:['q<sub>u</sub> = 663 kPa, q<sub>s</sub> ≈ 233 kPa','Strip footing 1.5 m wide, 1.0 m deep in sand with φ = 30° and a factor of safety of 3.'],
 end:'Key terms, failure modes, Terzaghi factors, a worked strip footing example and field tests.',
 caption:'How much load can the ground carry? See Terzaghi bearing capacity and general shear failure under a footing.',
 tags:['#BearingCapacity','#Geotechnical','#Foundation','#CivilEngineering','#ZentaEngineering']};
})();
