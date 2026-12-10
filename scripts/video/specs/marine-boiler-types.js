// Video spec for /marine-boiler-types/. Facts from the article only.
// Left: horizontal fire tube (Scotch) boiler. Burner at the front fires into the furnace tube, gas turns up in the
// combustion chamber at the back, returns through the small tubes to the smoke box at the front and leaves up the funnel.
// Steam leaves the steam space above the water. Right: two drum water tube boiler with natural circulation:
// risers nearest the flame carry the steam and water mix up to the steam drum, downcomers further along the gas path
// carry denser water down to the water drum. Gas rises in the furnace, crosses the tube bank and leaves by the uptake.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const GAS='#F5B800';
const flame=(x,y)=>`<path class="pulse" d="M${x} ${y}c-14 -10 -10 -26 0 -40c10 14 14 30 0 40z" fill="#ff8a3c" stroke="${GAS}" stroke-width="3"/>`;
const risers=[672,702,732], downs=[792,818,844];
BLUE['marine-boiler-types'] = {
 pill:'MARINE', title:'How <em>Marine Boilers</em> Work',
 svg:`${txt(255,60,'FIRE TUBE',30)}${txt(750,60,'WATER TUBE',30)}
 <g class="part" id="fire">
  <rect x="90" y="200" width="380" height="380" rx="70" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M96 290H464V510Q464 574 400 574H160Q96 574 96 510Z" fill="${TL}" fill-opacity="0.85"/>
  <path d="M96 290H464" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <rect x="410" y="318" width="44" height="210" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[322,350,378].map(y=>`<rect x="92" y="${y}" width="322" height="20" rx="8" fill="${NV}" stroke="${LB}" stroke-width="3"/>`).join('')}
  <rect x="92" y="450" width="322" height="70" rx="30" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="36" y="312" width="56" height="96" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="44" y="120" width="40" height="192" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="34" y="458" width="58" height="54" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${flame(120,505)}
  <path class="flow" d="M95 485H432V360H64V112" fill="none" stroke="${GAS}" stroke-width="6" stroke-linejoin="round" marker-end="url(#ah)" style="--p:.9s"/>
  <path class="flow" d="M300 230V112" fill="none" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:.8s"/>${txt(318,130,'Steam',26,'start')}</g>
 <g class="part" id="water">
  <rect x="545" y="150" width="415" height="500" rx="16" fill="${NV}" fill-opacity="0.55" stroke="${LB}" stroke-width="6"/>
  <rect x="905" y="96" width="50" height="58" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="640" y="556" width="224" height="66" rx="33" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${risers.map(x=>`<path d="M${x} 556V250" stroke="${LB}" stroke-width="14"/><path class="flow" d="M${x} 556V256" stroke="#fff" stroke-width="5" style="--p:.6s"/>`).join('')}
  ${downs.map(x=>`<path d="M${x} 250V556" stroke="${LB}" stroke-width="14"/><path class="flow" d="M${x} 256V556" stroke="${NV}" stroke-width="5" style="--p:1.2s"/>`).join('')}
  <rect x="560" y="612" width="60" height="34" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>${flame(590,610)}
  <path class="flow" d="M590 560V420H930V92" fill="none" stroke="${GAS}" stroke-width="6" stroke-linejoin="round" marker-end="url(#ah)" style="--p:.9s"/></g>
 <g class="part" id="drum">
  <rect x="600" y="170" width="280" height="84" rx="42" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M606 214H874Q872 248 838 248H642Q608 248 606 214Z" fill="${TL}"/>
  <path class="flow" d="M640 178V100" fill="none" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:.8s"/>${txt(626,112,'Steam',26,'end')}</g>`,
 labels:[[200,712,'Furnace',200,520,'middle'],[420,650,'Fire tubes',330,398,'middle'],[780,124,'Steam drum',780,172,'middle'],
         [640,712,'Risers',702,540,'middle'],[880,712,'Downcomers',818,540,'middle']],
 steps:[['In a <b>fire tube</b> boiler hot gas from the furnace returns through tubes surrounded by water in a large shell.',['fire']],
        ['In a <b>water tube</b> boiler water is inside the tubes: heated <b>risers</b> lift steam, cooler <b>downcomers</b> return water.',['water']],
        ['Steam collects in the <b>steam drum</b> and leaves to heat fuel, cargo and accommodation.',['drum','fire']]],
 fact:['η = ṁ<sub>s</sub>(h<sub>s</sub> − h<sub>fw</sub>) / (ṁ<sub>f</sub> × GCV)','Useful heat given to the steam divided by the heat released by the fuel.'],
 end:'Fire tube, water tube, exhaust gas and composite boilers, mountings, water treatment and an efficiency example.',
 caption:'Fire tube or water tube: how a marine boiler turns feed water into steam on a ship.',
 tags:['#MarineBoiler','#MarineEngineering','#Steam','#EngineRoom','#ZentaEngineering']};
})();
