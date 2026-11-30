// Video spec for /quantity-estimation-methods/. Facts from the article only.
// Plan of the worked example: two rooms 8 m x 4 m centre to centre with one partition, trench 0.9 m wide. Scale 90 px per m.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
BLUE['quantity-estimation-methods'] = {
 pill:'CIVIL', title:'How <em>Quantity Estimation</em> Works',
 svg:`<g class="part" id="walls"><path d="M99.5 159.5 H900.5 V600.5 H99.5 Z M180.5 240.5 H459.5 V519.5 H180.5 Z M540.5 240.5 H819.5 V519.5 H540.5 Z" fill="${TL}" fill-rule="evenodd" stroke="${LB}" stroke-width="3"/>
  ${txt(320,392,'Room 1',28)}${txt(680,392,'Room 2',28)}</g>
 <g class="part" id="cl"><path d="M140 200 H860 V560 H140 Z M500 200 V560" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>
  <path class="flow" d="M140 200 H860 V560 H140 Z" fill="none" stroke="#fff" stroke-width="4" style="--p:1s"/><path class="flow" d="M500 200 V560" fill="none" stroke="#fff" stroke-width="4" style="--p:1s"/>
  <path d="M140 120 H860 M140 108 V132 M860 108 V132" stroke="${LB}" stroke-width="3"/>${txt(500,108,'8 m',28)}
  <path d="M945 200 V560 M933 200 H957 M933 560 H957" stroke="${LB}" stroke-width="3"/>${txt(975,390,'4 m',26)}</g>
 <g class="part" id="tj"><circle class="pulse" cx="500" cy="200" r="22" fill="none" stroke="#F5B800" stroke-width="6"/><circle class="pulse" cx="500" cy="560" r="22" fill="none" stroke="#F5B800" stroke-width="6"/></g>`,
 labels:[[100,680,'Trench 0.9 m wide',140,590],[450,680,'Centre line',330,562],[900,680,'T junction',515,574,'end']],
 steps:[['Take off each item from the drawings: <b>length, breadth and depth</b> in a measurement sheet.',['walls']],
        ['<b>Centre line method</b>: total centre line = 2 × (8 + 4) + 4 = <b>28 m</b>.',['cl']],
        ['At each of the <b>2 T junctions</b> deduct half the trench width: 28 − 0.9 = <b>27.1 m</b>.',['tj']]],
 fact:['27.1 × 0.9 × 1.0 = 24.39 m³','Earthwork in excavation. The long wall short wall method gives the same.'],
 end:'Types of estimates, the three wall methods, IS 1200 units, rate analysis and a worked example.',
 caption:'How do engineers measure excavation for walls? The centre line method on a two room plan.',
 tags:['#QuantitySurveying','#CivilEngineering','#Estimation','#EngineeringStudents','#ZentaEngineering']};
})();
