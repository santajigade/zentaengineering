// Video spec for /civil-engineering/highway-geometric-design/. Facts from the article only.
// Plan: vehicle travels clockwise round a horizontal curve about centre O, centrifugal force P always radially outwards.
// Section: inner edge (towards O) low, outer edge raised; W down, P outwards, side friction F along the surface towards the inner edge.
(()=>{
const F='font-family="Open Sans"';
BLUE['highway-geometric-design'] = {
 pill:'CIVIL', title:'How <em>Highway Geometric Design</em> Works',
 svg:`<style>.hgdcar{transform-origin:90px 700px;animation:hgdrun 4s linear infinite}@keyframes hgdrun{from{transform:rotate(10deg)}to{transform:rotate(60deg)}}</style>
 <g class="part" id="road"><path d="M90 260A440 440 0 0 1 530 700" stroke="${NV}" stroke-width="90" fill="none"/>
  <path d="M90 215A485 485 0 0 1 575 700" stroke="${LB}" stroke-width="4" fill="none"/>
  <path d="M90 305A395 395 0 0 1 485 700" stroke="${LB}" stroke-width="4" fill="none"/>
  <path class="flow" d="M90 260A440 440 0 0 1 530 700" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/>
  <circle cx="90" cy="700" r="9" fill="${LB}"/></g>
 <g class="part" id="car"><g class="hgdcar">
  <path d="M90 700V282" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  <rect x="62" y="244" width="56" height="34" rx="6" fill="#fff"/>
  <path d="M90 238V176" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <text x="104" y="200" fill="#fff" ${F} font-weight="800" font-size="26">P</text></g></g>
 <g class="part" id="section"><path d="M580 380L980 312L980 342L580 410Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M580 380H710" stroke="${LB}" stroke-width="2.5" stroke-dasharray="8 6"/>
  <g transform="rotate(-9.65 780 346)"><rect x="715" y="280" width="130" height="52" rx="10" fill="#fff"/>
  <circle cx="742" cy="334" r="13" fill="${NV}" stroke="#fff" stroke-width="3"/><circle cx="818" cy="334" r="13" fill="${NV}" stroke="#fff" stroke-width="3"/></g></g>
 <g class="part" id="forces"><path d="M780 300V405" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <g class="pulse"><path d="M782 300H905" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
  <path d="M720 400L630 415" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <circle cx="780" cy="300" r="7" fill="${NV}" stroke="#fff" stroke-width="3"/></g>`,
 labels:[[110,745,'Centre O',90,700,'start'],[270,160,'Direction of travel',310,322,'start'],
  [985,250,'Centrifugal P',885,300,'end'],[990,450,'Superelevation',962,338,'end'],
  [792,505,'Weight W',780,402,'start'],[575,470,'Side friction',640,414,'start']],
 steps:[['On a curve, a vehicle feels a <b>centrifugal force</b> P = W v²/(gR) that pushes it outwards.',['road','car']],
        ['<b>Superelevation</b> raises the outer edge and <b>side friction</b> takes the rest: e + f = V²/(127 R).',['section','forces']],
        ['IRC caps e at <b>7%</b> in plain terrain and checks f against <b>0.15</b>, which fixes the minimum radius.',['section']]],
 fact:['80 km/h, R 300 m: e = 7%','Friction needed is 0.098, below 0.15. The ruling minimum radius is 229 m.'],
 end:'Cross-section, sight distance, superelevation, curve radius, widening, gradients and a worked example.',
 caption:'How are highway curves designed? Centrifugal force, superelevation and side friction in 22 seconds.',
 tags:['#HighwayEngineering','#CivilEngineering','#TransportationEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
