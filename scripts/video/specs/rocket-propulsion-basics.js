// Video spec for /rocket-propulsion-basics/. Facts from the article only.
// Liquid bipropellant engine, nose up, exhaust leaving downward. Fuel and oxidizer flow from their tanks to the chamber,
// burn into hot high pressure gas, which accelerates through the convergent section, reaches Mach 1 at the throat and
// keeps accelerating in the divergent bell (flow dashes speed up). Thrust acts upward, opposite the exhaust (Newton's third law).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['rocket-propulsion-basics'] = {
 pill:'AEROSPACE', title:'How <em>Rocket Propulsion</em> Works',
 svg:`<g class="part" id="tanks"><rect x="200" y="40" width="200" height="160" rx="24" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(300,130,'Fuel',30)}
  <rect x="460" y="40" width="200" height="160" rx="24" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(560,130,'Oxidizer',30)}
  <path d="M300 200V235H400V268M560 200V235H460V268" fill="none" stroke="${LB}" stroke-width="12"/>
  <path class="flow" d="M300 200V235H400V266M560 200V235H460V266" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s"/></g>
 <g class="part" id="chamber"><path d="M300 270H560V420L470 490H390L300 420Z" fill="${NV}" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  <ellipse class="pulse" cx="430" cy="345" rx="85" ry="58" fill="#ff8a50" fill-opacity=".75"/>${t(430,354,'Hot gas',26)}</g>
 <g class="part" id="nozzle"><path d="M390 490Q400 600 230 700H630Q460 600 470 490Z" fill="${NV}" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M390 490H470" stroke="#F5B800" stroke-width="5" stroke-dasharray="8 6"/></g>
 <g class="part" id="gas"><path class="flow" d="M395 415L415 490Q405 600 320 700L290 745" fill="none" stroke="#fff" stroke-width="4" style="--p:.6s"/>
  <path class="flow" d="M430 415V745" fill="none" stroke="#fff" stroke-width="4" style="--p:.45s" marker-end="url(#ahw)"/>
  <path class="flow" d="M465 415L445 490Q455 600 540 700L570 745" fill="none" stroke="#fff" stroke-width="4" style="--p:.6s"/></g>
 <g class="part" id="thrust"><path class="flow" d="M100 700V110" stroke="#F5B800" stroke-width="12" style="--p:.8s" marker-end="url(#ah)"/>
  ${t(100,72,'Thrust F',30,'middle','#F5B800')}</g>`,
 labels:[[960,330,'Combustion chamber',562,330,'end'],[960,480,'Throat, Mach 1',472,490,'end'],
         [960,610,'Divergent nozzle',525,620,'end'],[960,740,'Supersonic exhaust',559,728,'end']],
 steps:[['Fuel and oxidizer burn in the <b>combustion chamber</b>, releasing hot, high pressure gas.',['tanks','chamber']],
        ['The <b>convergent divergent nozzle</b> speeds the gas up to Mach 1 at the throat, then to supersonic.',['nozzle','gas']],
        ["The gas pushes back on the engine with an equal, opposite force (<b>Newton's third law</b>): thrust.",['thrust','gas']]],
 fact:['F = ṁv<sub>e</sub> + (p<sub>e</sub> − p<sub>a</sub>)A<sub>e</sub>','Momentum thrust plus pressure thrust at the nozzle exit.'],
 end:'The nozzle, thrust equation, specific impulse, the rocket equation, engine types and a worked thrust and Δv example.',
 caption:'Rocket propulsion: hot gas accelerates to Mach 1 at the throat, then supersonic, and pushes the rocket the other way.',
 tags:['#RocketPropulsion','#Aerospace','#RocketScience','#Thrust','#ZentaEngineering']};
})();
