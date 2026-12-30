// Video spec for /mechanical-engineering/what-is-rankine-cycle/. Facts from the article only.
// Closed loop: feed pump -> boiler (heat in) -> turbine (drives generator) -> condenser (cooling water) -> pump.
// Flow paths are drawn from source to destination so the dashes move the right way.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="24" fill="#fff"/><text x="${x}" y="${y+10}" text-anchor="middle" ${F} font-size="28" fill="${NV}">${n}</text>`;
BLUE['what-is-rankine-cycle'] = {
 pill:'MECHANICAL', title:'How the <em>Rankine Cycle</em> Works',
 svg:`<g class="part" id="boiler"><rect x="70" y="200" width="200" height="360" rx="14" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <rect x="82" y="330" width="176" height="218" fill="${TL}"/>
  <g class="pulse">${[300,400,500].map(y=>`<path d="M8 ${y} H54" stroke="#e5654f" stroke-width="8" marker-end="url(#ah)"/>`).join('')}</g></g>
 <g class="part" id="pipe1"><path d="M170 200 V90 H560" stroke="#e5654f" stroke-width="14" fill="none"/>
  <path class="flow" d="M170 200 V90 H560" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="turbine"><path d="M560 50 L780 10 L780 250 L560 210 Z" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <g class="spin-cw" style="--p:1.2s"><circle cx="670" cy="130" r="62" fill="${NV}" stroke="#fff" stroke-width="4"/>
  ${[0,45,90,135].map(a=>`<path d="M${670+56*Math.cos(a*Math.PI/180)} ${130+56*Math.sin(a*Math.PI/180)} L${670-56*Math.cos(a*Math.PI/180)} ${130-56*Math.sin(a*Math.PI/180)}" stroke="#fff" stroke-width="6"/>`).join('')}</g></g>
 <g class="part" id="gen"><path d="M780 130 H830" stroke="#fff" stroke-width="10"/>
  <rect x="830" y="90" width="150" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="6"/>
  <text x="905" y="141" text-anchor="middle" ${F} font-size="30" fill="#fff">GEN</text></g>
 <g class="part" id="pipe3"><path d="M720 238 V430" stroke="#c9d3de" stroke-width="14" fill="none"/>
  <path class="flow" d="M720 238 V430" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="condenser"><rect x="600" y="430" width="280" height="170" rx="14" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M990 480 H640 V550 H990" stroke="${LB}" stroke-width="10" fill="none"/>
  <path class="flow" d="M990 480 H640 V550 H990" stroke="#fff" stroke-width="3" fill="none" style="--p:1.6s"/></g>
 <g class="part" id="pipe4"><path d="M700 600 V660 H412" stroke="${LB}" stroke-width="14" fill="none"/>
  <path class="flow" d="M700 600 V660 H412" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="pump"><circle cx="380" cy="660" r="32" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <g class="spin-cw" style="--p:1s"><path d="M380 636 V684 M356 660 H404" stroke="#fff" stroke-width="6"/></g></g>
 <g class="part" id="pipe2"><path d="M348 660 H170 V560" stroke="${LB}" stroke-width="14" fill="none"/>
  <path class="flow" d="M348 660 H170 V560" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g id="states">${num(560,612,1)}${num(120,610,2)}${num(470,50,3)}${num(770,330,4)}</g>`,
 labels:[[310,330,'Boiler',270,380,'start'],[530,180,'Turbine',560,170,'end'],[580,500,'Condenser',600,500,'end'],[420,740,'Feed pump',392,690,'start']],
 steps:[['The <b>feed pump</b> raises liquid water to boiler pressure, and the <b>boiler</b> makes superheated steam.',['pump','pipe2','boiler']],
        ['Steam expands through the <b>turbine</b> and turns the generator: <b>1150 kJ/kg</b> in the 3&nbsp;MPa example.',['pipe1','turbine','gen']],
        ['The <b>condenser</b> turns the exhaust back to liquid. The pump needs only <b>3.016 kJ/kg</b>.',['pipe3','condenser','pipe4']]],
 fact:['η = (w<sub>t</sub> − w<sub>p</sub>) ÷ q<sub>in</sub>','A 3 MPa, 460 °C ideal cycle reaches 35.9 %.'],
 end:'A full state by state example, seven published cycles compared, and the levers that raise efficiency.',
 caption:'Same water, four machines, round and round. How a steam power plant turns heat into work.',
 tags:['#RankineCycle','#Thermodynamics','#SteamPower','#MechanicalEngineering','#ZentaEngineering']};
})();
