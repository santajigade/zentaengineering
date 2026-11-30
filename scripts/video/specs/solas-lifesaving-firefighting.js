// Video spec for /marine-engineering/solas-lifesaving-firefighting/. Facts from the article only.
// Cargo ship side profile (stern left, bow right): accommodation and EPIRB aft, free-fall lifeboat on a stern ramp,
// 25 person liferaft on deck (one each side), 6 person liferaft forward, two main fire pumps in the engine room,
// emergency fire pump outside the machinery space, fire main along the deck to hydrants. Water flows pump to main to hydrants.
(()=>{
const t=(x,y,s,fs=22,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const raft=(x,y)=>`<rect x="${x}" y="${y}" width="44" height="26" rx="13" fill="#fff" stroke="${LB}" stroke-width="3"/>`;
BLUE['solas-lifesaving-firefighting'] = {
 pill:'MARINE', title:'How <em>SOLAS</em> Lifesaving Gear Works',
 svg:`<g class="part" id="hull"><path d="M70 430 H930 L975 395 L945 590 H125 Q75 575 62 500 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M75 520 H962" stroke="${LB}" stroke-width="3" stroke-dasharray="14 10" opacity=".7"/>
  <rect x="120" y="250" width="150" height="180" fill="${TL}" stroke="${LB}" stroke-width="4"/>${[290,340,390].map(y=>`<path d="M140 ${y} H250" stroke="#fff" stroke-width="3" opacity=".5"/>`).join('')}
  <rect x="285" y="300" width="40" height="130" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M120 450 H330 V585 M330 450" stroke="${LB}" stroke-width="3" fill="none" opacity=".8"/>${[480,620,760].map(x=>`<path d="M${x} 435 V585" stroke="${LB}" stroke-width="2" opacity=".5"/>`).join('')}</g>
 <g class="part" id="boat"><path d="M120 418 L48 460" stroke="${LB}" stroke-width="6"/><g transform="rotate(30 86 418)"><path d="M46 404 H126 Q132 418 122 432 H50 Q40 418 46 404 Z" fill="#F5B800" stroke="${LB}" stroke-width="3"/><rect x="66" y="396" width="40" height="12" rx="4" fill="#F5B800" stroke="${LB}" stroke-width="2"/></g></g>
 <g class="part" id="rafts">${raft(340,398)}${raft(866,368)}<path d="M866 394 H930" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="epirb"><rect x="186" y="222" width="16" height="28" rx="4" fill="#fff"/>
  <g class="pulse"><path d="M174 212 a20 20 0 0 1 40 0 M162 204 a32 32 0 0 1 64 0" stroke="#F5B800" stroke-width="4" fill="none"/></g></g>
 <g class="part" id="pumps"><circle cx="170" cy="545" r="20" fill="${TL}" stroke="#fff" stroke-width="4"/><circle cx="235" cy="545" r="20" fill="${TL}" stroke="#fff" stroke-width="4"/>
  <circle cx="420" cy="555" r="20" fill="#F5B800" stroke="#fff" stroke-width="4"/></g>
 <g class="part" id="main"><path d="M170 525 V470 H300 M235 525 V470 M300 470 V422 H860" stroke="#cf3f3a" stroke-width="8" fill="none"/>
  <path d="M420 535 V422" stroke="#cf3f3a" stroke-width="8" fill="none"/>${[480,620,760].map(x=>`<path d="M${x} 422 V404" stroke="#cf3f3a" stroke-width="6"/><circle cx="${x}" cy="400" r="7" fill="#fff"/>`).join('')}
  <path class="flow" d="M170 525 V470 H300 V422 H860" stroke="#fff" stroke-width="3" fill="none" style="--p:.9s"/>
  <path class="flow" d="M420 535 V422" stroke="#fff" stroke-width="3" fill="none" style="--p:.9s"/></g>`,
 labels:[[20,650,'Free-fall lifeboat',62,452,'start'],[290,170,'EPIRB',202,224,'start'],[390,330,'Liferaft',362,398,'start'],[680,330,'Fire main and hydrants',620,400,'middle'],
         [960,250,'6 person liferaft',888,368,'end'],[300,650,'Main fire pumps',235,565,'start'],[560,650,'Emergency fire pump',420,575,'start']],
 steps:[['SOLAS Chapter III and the <b>LSA Code</b> cover lifeboats, liferafts, lifejackets and <b>EPIRBs</b>.',['boat','rafts','epirb']],
        ['Two main <b>fire pumps</b> and an emergency pump outside the engine room feed the <b>fire main</b>.',['pumps','main']],
        ['Hydrants are placed so every part of the ship can be reached by <b>at least two jets</b>.',['main']]],
 fact:['25 crew, 25 + 25 + 6 seats','Free-fall lifeboat for 25, a 25 person liferaft on each side and a 6 person raft forward.'],
 end:'Lifeboats, liferafts, EPIRB and SART, fire detection, fire mains, fixed systems, drills and a capacity example.',
 caption:'What keeps a cargo ship crew alive when things go wrong? SOLAS lifesaving and firefighting equipment, mapped on one ship.',
 tags:['#SOLAS','#MarineSafety','#Lifeboat','#MarineEngineering','#ZentaEngineering']};
})();
