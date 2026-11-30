// Video spec for /mineral-exploration-methods/. Facts from the article only.
// Cross-section: airborne survey flies a line and records an anomaly over a buried ore body; soil samples on the surface; an inclined drill hole tests the target.
(()=>{
const fl=(d,p='1s',w=4)=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="${w}" marker-end="url(#ahw)" style="--p:${p}"/>`;
const plane=`<g class="plane"><path d="M-40 0 L30 -6 Q46 0 30 6 Z" fill="#fff"/><path d="M-6 -4 L-18 -30 L2 -30 L12 -4 Z M-6 4 L-18 30 L2 30 L12 4 Z M-40 0 L-50 -16 L-38 -16 L-30 -2 Z" fill="#fff"/><path d="M-40 0 H-75" stroke="#fff" stroke-width="3"/><circle cx="-82" cy="0" r="7" fill="#F5B800"/></g>`;
const prof=[];for(let x=60;x<=940;x+=10){const y=270-85*Math.exp(-Math.pow((x-620)/70,2));prof.push(`${x} ${y.toFixed(1)}`);}
BLUE['mineral-exploration-methods'] = {
 pill:'MINING', title:'How <em>Mineral Exploration</em> Works',
 svg:`<style>.plane{animation:fly 7s linear infinite}@keyframes fly{from{transform:translate(90px,110px)}to{transform:translate(940px,110px)}}</style>
 <g class="part" id="ground"><rect x="40" y="420" width="920" height="320" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="40" y="420" width="920" height="60" fill="${TL}" opacity=".45"/><path d="M40 480 H960" stroke="${LB}" stroke-width="3" stroke-dasharray="12 8"/></g>
 <g class="part" id="ore"><path d="M540 540 L600 520 L720 690 L660 710 Z" fill="#F5B800" opacity=".85" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>
 <g class="part" id="soil">${Array.from({length:17},(_,i)=>60+i*55).map(x=>{const hot=x>=550&&x<=720;return `<circle cx="${x}" cy="420" r="${hot?11:8}" fill="${hot?'#F5B800':'#fff'}" ${hot?'class="pulse"':''}/>`;}).join('')}</g>
 <g class="part" id="air"><path d="M60 110 H940" stroke="${LB}" stroke-width="3" stroke-dasharray="6 10"/>${plane}</g>
 <g class="part" id="profile"><path d="M60 270 H940" stroke="${LB}" stroke-width="2" opacity=".6"/><path d="M${prof.join(' L')}" fill="none" stroke="#fff" stroke-width="5"/>
  <path d="M620 190 V400" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="rig"><path d="M350 420 L390 310 L430 420 M362 385 H418 M372 355 H408" fill="none" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/><rect x="330" y="404" width="120" height="16" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="hole"><path d="M390 424 L640 630" stroke="${LB}" stroke-width="12" opacity=".45"/>${fl('M390 424 L636 627','1.4s')}</g>`,
 labels:[[90,70,'Airborne survey line',170,110,'start'],[690,215,'Anomaly',650,215,'start'],[60,385,'Soil samples',170,412,'start'],
         [465,345,'Drill rig',428,372,'start'],[780,520,'Cover',800,452,'start'],[780,650,'Ore body',705,660,'start'],[300,610,'Drill hole',500,515,'start']],
 steps:[['Mapping and <b>geochemistry</b> sample soils, rocks and streams to find <b>anomalies</b> over a target.',['soil','ground']],
        ['<b>Geophysical surveys</b>, often airborne, detect buried bodies by contrasts such as <b>magnetism or density</b>.',['air','profile']],
        ['<b>Drilling</b> (RC and diamond core) tests the target. Assays feed a <b>block model</b> and resource estimate.',['rig','hole','ore']]],
 fact:['T = V × ρ','A 400 × 250 × 5 m zone at 2.8 t/m³ holds about 1.4 Mt.'],
 end:'Every stage of the exploration funnel, geophysical methods, drilling, QA/QC, resource codes and a worked tonnage example.',
 caption:'Ore deposits are rare. Exploration narrows thousands of square kilometres down to one drill target.',
 tags:['#MineralExploration','#Geophysics','#Mining','#Geology','#ZentaEngineering']};
})();
