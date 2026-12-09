// Video spec for /fixed-vs-floating-offshore-structures/. Facts from the article only.
// Left, shallow water: monopile and jacket standing on the seabed. Right, deep water: semi-submersible with
// catenary moorings (lines hang in a curve and lie on the seabed) and a spar with taut moorings to anchors.
// Rotors turn clockwise seen from upwind, waves travel left to right on the surface.
(()=>{
const SW=230, SB=680;
const rotor=(x,y,r)=>`<g class="spin-cw" style="--p:4s">${[0,120,240].map(a=>{const[p,q]=P(x,y,r,a-90);return `<path d="M${x} ${y} L${p.toFixed(1)} ${q.toFixed(1)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;}).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="none"/></g><circle cx="${x}" cy="${y}" r="9" fill="#fff"/>`;
const tower=(x,y1,y2)=>`<path d="M${x-6} ${y2} L${x-4} ${y1} H${x+4} L${x+6} ${y2} Z" fill="#fff"/>`;
BLUE['fixed-vs-floating-offshore-structures'] = {
 pill:'MARINE', title:'How <em>Fixed vs Floating Offshore Structures</em> Work',
 svg:`<g class="part" id="sea"><path d="M30 ${SW} H970 V${SB} H470 L380 440 H30 Z" fill="${NV}" fill-opacity=".6"/>
  <path d="M30 440 H380 L470 ${SB} H970 V730 H30 Z" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M30 ${SW} H970" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M40 ${SW-12} H960" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="mono"><rect x="88" y="250" width="24" height="270" fill="${TL}" stroke="${LB}" stroke-width="3"/>${tower(100,100,250)}${rotor(100,100,62)}</g>
 <g class="part" id="jacket"><path d="M300 245 L270 440 M360 245 L390 440 M300 245 H360 M296 290 H364 M289 340 H371 M281 390 H379 M300 245 L371 340 M360 245 L289 340 M289 340 L379 390 L270 440 M371 340 L281 390 L390 440" fill="none" stroke="${LB}" stroke-width="5"/>
  <path d="M270 440 V500 M390 440 V500" stroke="${LB}" stroke-width="5" stroke-dasharray="8 6"/>${tower(330,100,245)}${rotor(330,100,62)}</g>
 <g class="part" id="semi"><rect x="525" y="195" width="160" height="14" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="535" y="209" width="30" height="92" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="645" y="209" width="30" height="92" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="525" y="300" width="160" height="24" fill="${TL}" stroke="${LB}" stroke-width="3"/>${tower(550,100,195)}${rotor(550,100,58)}</g>
 <g class="part" id="spar"><rect x="845" y="185" width="36" height="355" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="845" y="495" width="36" height="45" rx="8" fill="#fff" fill-opacity=".7"/>${tower(863,100,185)}${rotor(863,100,58)}</g>
 <g class="part" id="moor"><path d="M528 322 Q515 600 470 ${SB}" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M682 322 Q690 640 750 ${SB} H790" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M849 535 L815 ${SB} M877 535 L945 ${SB}" stroke="#fff" stroke-width="4"/>
  <circle cx="815" cy="${SB}" r="8" fill="#F5B800"/><circle cx="945" cy="${SB}" r="8" fill="#F5B800"/><circle cx="470" cy="${SB}" r="8" fill="#F5B800"/><circle cx="790" cy="${SB}" r="8" fill="#F5B800"/></g>`,
 labels:[[40,600,'Monopile',100,500,'start'],[330,720,'Jacket',330,470,'middle'],[610,430,'Semi-sub',610,325,'middle'],[970,400,'Spar',883,400,'end'],
         [600,722,'Catenary',715,660,'middle'],[975,518,'Taut',905,610,'end']],
 steps:[['<b>Fixed structures</b> stand on the seabed: <b>monopiles</b> for wind up to about 40 to 60 m, jackets deeper.',['mono','jacket']],
        ['<b>Floating structures</b> are held up by buoyancy and kept on station by <b>moorings</b> or tendons in deep water.',['semi','spar','moor']],
        ['Fixed: <b>wave loads</b> and fatigue govern. Floating: <b>stability</b>, motions and mooring fatigue govern.',['sea']]],
 fact:['Δ = W + T<sub>mooring</sub> + W<sub>ballast</sub>','A 12 000 t semi-sub weighing 4000 t with a 300 t mooring pull needs 7700 t of ballast.'],
 end:'Monopiles, jackets, gravity bases, spars, TLPs, floating wind, Morison wave loads and a ballast example.',
 caption:'Fixed or floating? See monopiles, jackets, semi-submersibles and spars and the water depth each suits.',
 tags:['#OffshoreEngineering','#OffshoreWind','#MarineEngineering','#FloatingWind','#ZentaEngineering']};
})();
