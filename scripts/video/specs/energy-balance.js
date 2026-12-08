// Video spec for /energy-balance/. Facts from the article only.
BLUE['energy-balance'] = {
 pill:'CHEMICAL', title:'How an <em>Energy Balance</em> Works',
 svg:`<g class="part" id="shell"><rect x="250" y="230" width="500" height="300" rx="40" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="150" y="300" width="100" height="160" rx="20" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="750" y="300" width="100" height="160" rx="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M250 290 V470 M750 290 V470" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="steam"><rect x="400" y="40" width="40" height="192" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M420 50 V262" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="cond"><rect x="580" y="528" width="40" height="200" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M600 480 V715" stroke="${LB}" stroke-width="6" marker-end="url(#ah)" style="--p:1.4s"/></g>
 <g class="part" id="water"><rect x="30" y="365" width="120" height="30" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="850" y="365" width="120" height="30" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  ${[320,360,400,440].map(y=>`<rect x="250" y="${y-8}" width="500" height="16" fill="${TL}" stroke="${LB}" stroke-width="2"/><path class="flow" d="M255 ${y} H745" stroke="#fff" stroke-width="4" style="--p:1s"/>`).join('')}
  <path class="flow" d="M30 380 H148" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1s"/><path class="flow" d="M852 380 H965" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1s"/>
  <text x="40" y="345" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">25 °C</text>
  <text x="960" y="345" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">80 °C</text></g>
 <g class="part" id="heat">${[330,560,690].map(x=>`<path class="flow" d="M${x} 250 V302" stroke="#ff6b5a" stroke-width="6" marker-end="url(#ah)" style="--p:.7s"/><path class="flow" d="M${x} 515 V458" stroke="#ff6b5a" stroke-width="6" marker-end="url(#ah)" style="--p:.7s"/>`).join('')}</g>
 <g class="part" id="bnd"><rect x="130" y="290" width="740" height="180" fill="none" stroke="#F5B800" stroke-width="4" stroke-dasharray="14 10"/></g>`,
 labels:[[20,560,'Water in',70,397],[980,560,'Water out',930,397,'end'],[470,70,'Steam 150 °C',442,110],[650,700,'Condensate',622,680],[40,660,'System boundary',190,472],[985,190,'Heat Q',692,262,'end']],
 steps:[['At steady state, <b>energy in equals energy out</b>. Each stream carries its <b>enthalpy</b> across the boundary.',['water','bnd']],
        ['<b>Heat Q</b> crosses the boundary without material. With no shaft work, the balance is <b>Q = ΔH</b>.',['heat','bnd']],
        ['Condensing <b>steam at 150 °C</b> supplies it: 459.8 ÷ 2113.8 gives about <b>783 kg/h</b> of steam.',['steam','cond','shell']]],
 fact:['Q = ṁ c<sub>p</sub> ΔT ≈ 460 kW','2.0 kg/s of water heated from 25 to 80 °C, with c<sub>p</sub> = 4.18 kJ/(kg·K).'],
 end:'Forms of energy, closed and open system balances, enthalpy, reference states and a solved steam heater.',
 caption:'How do chemical engineers size a heater? The energy balance, heat duty and steam use in 22 seconds.',
 tags:['#EnergyBalance','#ChemicalEngineering','#Thermodynamics','#EngineeringStudents','#ZentaEngineering']};
