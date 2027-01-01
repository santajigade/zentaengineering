// Video spec for /mechanical-engineering/what-is-torsion-equation/. Facts from the article only.
// Left: shaft fixed to a wall, torque T at the free end; a straight surface line twists into a helix and the end turns through theta.
// Right: cross-section with shear stress arrows growing linearly from zero at the centre to the maximum at the surface.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
BLUE['what-is-torsion-equation'] = {
 pill:'MECHANICAL', title:'How the <em>Torsion Equation</em> Works',
 svg:`<g class="part" id="shaft">
  <rect x="30" y="170" width="40" height="320" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M30 210 L70 180 M30 260 L70 230 M30 310 L70 280 M30 360 L70 330 M30 410 L70 380 M30 460 L70 430" stroke="${LB}" stroke-width="3"/>
  <rect x="70" y="260" width="550" height="140" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <ellipse cx="620" cy="330" rx="28" ry="70" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M70 285 H620" stroke="#cfe6f5" stroke-width="4" stroke-dasharray="14 12" fill="none"/>
  <path d="M70 285 L620 372" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"><animate attributeName="d" values="M70 285 L620 285;M70 285 L620 372;M70 285 L620 372;M70 285 L620 285" keyTimes="0;0.45;0.8;1" dur="3.2s" repeatCount="indefinite"/></path>
  <path d="M70 215 H620 M70 200 V230 M620 200 V230" stroke="${LB}" stroke-width="4" fill="none"/>
  <text x="345" y="200" fill="#fff" ${F} font-size="34" text-anchor="middle">L</text></g>
 <g class="part" id="torque"><path d="M650 220 A45 110 0 0 1 650 440" stroke="#ffd54a" stroke-width="10" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M650 220 A45 110 0 0 1 650 440" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="section">
  <circle cx="850" cy="340" r="112" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <circle cx="850" cy="340" r="7" fill="#fff"/>
  <path d="M850 340 V228" stroke="${LB}" stroke-width="3" fill="none"/>
  <path d="M850 303 H883" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/><path d="M850 265 H917" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/><path d="M850 228 H950" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/>
  <path d="M850 340 L950 228" stroke="${TL}" stroke-width="6" fill="none"/>
  <circle class="pulse" cx="850" cy="228" r="12" fill="#ffd54a"/></g>`,
 labels:[[40,620,'Fixed end',55,490,'start'],[600,120,'Torque T',665,228,'end'],[990,130,'τ max at surface',880,222,'end'],[850,620,'τ = 0 at centre',850,350,'middle'],[440,560,'Twist θ',615,375,'middle']],
 steps:[['Torque T twists a shaft. A straight surface line becomes a <b>helix</b> and the end turns through <b>θ</b>.',['shaft','torque']],
        ['Shear stress grows <b>linearly with radius</b>: zero at the centre, peak <b>τ = Tr/J</b> at the surface.',['section']],
        ['A <b>20 kW</b> drive at <b>200 rpm</b> carries <b>955 N·m</b>. A 50 mm steel shaft works at 38.9 MPa.',['shaft','section']]],
 fact:['T/J = τ/r = Gθ/L','Double the diameter and J, and the stiffness, rise 16 times.'],
 end:'Each term explained, a 20 kW shaft sized solid and hollow, and where the formula stops working.',
 caption:'Twist a shaft and the stress is zero at the centre and largest at the surface. The torsion equation tells you how much.',
 tags:['#TorsionEquation','#Shafts','#StrengthOfMaterials','#MechanicalEngineering','#ZentaEngineering']};
})();
