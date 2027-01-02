// Video spec for /mechanical-engineering/what-is-nusselt-number/. Facts from the article only.
// Fluid flows left to right over a heated flat plate; heat enters the thin thermal boundary layer by
// conduction at the wall and is carried downstream. Temperature falls from Tw at the wall to T free stream.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
const line=y=>`<path d="M40 ${y} H930" stroke="${LB}" stroke-width="10" fill="none"/><path class="flow" d="M40 ${y} H930" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/><path d="M928 ${y-22} L972 ${y} L928 ${y+22} Z" fill="${LB}"/>`;
const up=x=>`<path d="M${x} 548 V488" stroke="#e5654f" stroke-width="10" fill="none"/><path d="M${x-20} 500 L${x} 470 L${x+20} 500 Z" fill="#e5654f"/>`;
BLUE['what-is-nusselt-number'] = {
 pill:'MECHANICAL', title:'How the <em>Nusselt Number</em> Works',
 svg:`<g class="part" id="flow">${line(80)}${line(180)}${line(280)}
  <text x="40" y="50" ${F} font-size="30" fill="#fff">COOL FLUID</text></g>
 <g class="part" id="bl"><path d="M200 560 Q560 500 960 430" stroke="#ffd34d" stroke-width="6" stroke-dasharray="18 12" fill="none"/></g>
 <g class="part" id="plate"><rect x="200" y="560" width="760" height="70" fill="#e5654f" stroke="${LB}" stroke-width="5"/>
  <rect x="200" y="630" width="760" height="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="580" y="608" text-anchor="middle" ${F} font-size="30" fill="#fff">HOT WALL</text></g>
 <g class="part" id="heat"><g class="pulse">${up(320)}${up(500)}${up(680)}</g></g>
 <g class="part" id="prof"><path d="M840 560 V360" stroke="#fff" stroke-width="5" fill="none"/>
  <path d="M955 556 C900 548 860 510 846 470 C843 458 841 450 840 440" stroke="#fff" stroke-width="7" fill="none"/>
  <text x="860" y="390" ${F} font-size="30" fill="#fff">T(y)</text></g>`,
 labels:[[40,420,'Boundary layer',300,543,'start'],[40,720,'Heated plate',200,640,'start']],
 steps:[['Fluid slides over a hot wall, and heat enters a thin <b>boundary layer</b> by conduction.',['plate','heat','bl']],
        ['The moving fluid carries it away. <b>Nu = hL/k</b> compares that with still fluid, where Nu = 1.',['flow','heat']],
        ['Water in a 25 mm tube: turbulent <b>Nu = 251.5</b>, laminar only <b>3.66</b>, about 69 times less.',['prof','flow']]],
 fact:['Nu = hL / k','Turbulent water at Re 50,000 gives h = 6035 W/m²K.'],
 end:'Correlations for plates, tubes and free convection, with two worked examples.',
 caption:'How do you get the heat transfer coefficient nobody hands you? From the Nusselt number.',
 tags:['#NusseltNumber','#HeatTransfer','#Convection','#MechanicalEngineering','#ZentaEngineering']};
})();
