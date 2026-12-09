// Video spec for /safety-engineering/fire-classes-and-extinguishers/. Facts from the article only.
// Fire triangle (heat, oxygen, fuel) around a flame; portable extinguisher on the right with pin, handle and hose,
// discharge aimed at the base of the fire (PASS); bottom row of EN 2 fire classes by fuel.
(()=>{
const HOT='#ff7a45';
const t=(x,y,s,fs=26,a='middle',c='#fff',r=0)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}"${r?` transform="rotate(${r} ${x} ${y})"`:''}>${s}</text>`;
const tile=(x,l,w)=>`<rect x="${x}" y="610" width="176" height="120" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(x+88,664,l,46,'middle','#F5B800')}${t(x+88,712,w,24)}`;
BLUE['fire-classes-and-extinguishers'] = {
 pill:'SAFETY', title:'How <em>Fire Classes</em> Work',
 svg:`<g class="part" id="tri"><path d="M330 60 L590 500 H70 Z" fill="${TL}" fill-opacity=".18" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  ${t(170,270,'HEAT',30,'middle','#fff',-59)}${t(500,270,'OXYGEN',30,'middle','#fff',59)}${t(330,545,'FUEL',30)}</g>
 <g class="part" id="fire"><path class="pulse" d="M330 470 C260 466 250 410 280 370 C286 398 300 404 304 386 C310 352 328 336 334 304 C356 346 398 376 386 420 C380 452 360 470 330 470 Z" fill="${HOT}" stroke="#F5B800" stroke-width="4"/>
  <path d="M250 474 H410" stroke="${LB}" stroke-width="8" stroke-linecap="round"/></g>
 <g class="part" id="ext"><rect x="800" y="250" width="110" height="310" rx="40" fill="#e5484d" stroke="${LB}" stroke-width="4"/>
  <rect x="812" y="350" width="86" height="90" rx="8" fill="#fff" opacity=".9"/>${t(855,405,'ABC',26,'middle',NV)}
  <rect x="835" y="200" width="40" height="52" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M835 205 L770 170 M875 214 L800 196" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <circle cx="900" cy="218" r="16" fill="none" stroke="#F5B800" stroke-width="6"/><path d="M875 218 H884" stroke="#F5B800" stroke-width="6"/>
  <path d="M836 240 C770 250 760 420 700 450" fill="none" stroke="${LB}" stroke-width="12" stroke-linecap="round"/>
  <path d="M700 440 L660 446 L664 466 L704 462 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="spray">${[440,456,472,488].map((y,i)=>`<path class="flow" d="M656 456 L420 ${y}" stroke="#fff" stroke-width="7" stroke-linecap="round" style="--p:${.5+i*.08}s"/>`).join('')}</g>
 <g class="part" id="classes">${tile(30,'A','Solids')}${tile(220,'B','Liquids')}${tile(410,'C','Gases')}${tile(600,'D','Metals')}${tile(790,'F','Cooking oil')}</g>`,
 labels:[[400,50,'Fire triangle',350,92,'start'],[970,120,'Pull the pin',902,202,'end'],[430,592,'Aim at the base',440,468,'start']],
 steps:[['A fire needs <b>fuel, heat and oxygen</b>. Remove any one and the fire goes out.',['tri','fire']],
        ['<b>Fire classes</b> group fires by fuel: A solids, B liquids, C gases, D metals, F cooking oils.',['classes']],
        ['Pick the right agent, then <b>PASS</b>: pull the pin, aim at the base, squeeze, sweep.',['ext','spray']]],
 fact:['Never put water on burning oil','Burning cooking oil needs a wet chemical extinguisher or a fire blanket.'],
 end:'Every fire class, the right agents, extinguisher colour bands, fixed systems and a workshop example.',
 caption:'Which extinguisher for which fire? Fire classes group fires by fuel so you pick the right agent.',
 tags:['#FireSafety','#FireExtinguisher','#SafetyEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
