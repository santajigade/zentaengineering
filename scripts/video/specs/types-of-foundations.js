// Video spec for /types-of-foundations/. Facts from the article only.
// Three cross sections as in the article figure: isolated pad under one column on firm soil, raft slab under
// several columns on weak soil, pile cap on two piles through soft soil into a hard stratum.
// Column loads flow down; soil pressure acts up under the pad and raft; piles carry load down to the stratum.
(()=>{
const txt=(x,y,t,s=26,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const col=(x,y1,y2)=>`<rect x="${x-13}" y="${y1}" width="26" height="${y2-y1}" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>`;
const load=x=>`<path class="flow" d="M${x} 64 V104" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/>`;
const up=(x,y1,y2)=>`<path class="flow" d="M${x} ${y1} V${y2}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.9s"/>`;
const soil=(x,w,y,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${LB}" stroke-width="3"/>`;
BLUE['types-of-foundations'] = {
 pill:'CIVIL', title:'How <em>Types of Foundations</em> Work',
 svg:`<g class="part" id="ground">${soil(30,290,300,430,'#123f5e')}${soil(340,320,300,430,'#0e3350')}${soil(680,290,300,300,'#0e3350')}${soil(680,290,600,130,'#2a6b88')}
  ${txt(175,50,'ISOLATED',28)}${txt(500,50,'RAFT',28)}${txt(825,50,'PILES',28)}${txt(175,712,'Firm soil',26)}${txt(500,712,'Weak soil',26)}${txt(825,724,'Hard stratum',24)}${txt(825,452,'Soft',24)}${txt(825,480,'soil',24)}</g>
 <g class="part" id="iso">${col(175,110,402)}<rect x="80" y="400" width="190" height="45" fill="${TL}" stroke="${LB}" stroke-width="4"/>${load(175)}</g>
 <g class="part" id="isoq">${[95,135,215,255].map(x=>up(x,515,458)).join('')}${up(175,515,458)}</g>
 <g class="part" id="raft">${[405,500,595].map(x=>col(x,110,397)).join('')}<rect x="355" y="395" width="290" height="55" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,432,'Raft slab',24)}${[405,500,595].map(load).join('')}</g>
 <g class="part" id="raftq">${[375,425,475,525,575,625].map(x=>up(x,520,463)).join('')}</g>
 <g class="part" id="pile">${col(825,110,332)}${load(825)}<rect x="725" y="330" width="200" height="55" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(825,367,'Pile cap',24)}
  <rect x="750" y="385" width="30" height="265" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/><rect x="870" y="385" width="30" height="265" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M765 392 V640 M885 392 V640" stroke="#0b2545" stroke-width="5" style="--p:.9s"/></g>
 <g class="part" id="pileq">${up(735,575,520)}${up(795,575,520)}${up(855,575,520)}${up(915,575,520)}${up(765,695,660)}${up(885,695,660)}</g>`,
 labels:[[200,215,'Column',188,240,'start'],[48,380,'Pad',90,402,'start'],[104,600,'Soil pressure',95,515,'start']],
 steps:[['An <b>isolated footing</b> is a pad under one column. It spreads the load into firm soil near the surface.',['iso','isoq']],
        ['A <b>raft</b> is one thick slab under all columns, used on weak soil or to limit differential settlement.',['raft','raftq']],
        ['<b>Piles</b> carry the load through soft soil to a firm stratum by <b>end bearing</b> and <b>skin friction</b>.',['pile','pileq']]],
 fact:['A = P<sub>total</sub> ÷ q<sub>safe</sub>','900 kN column on 200 kN/m² soil: 4.95 m² needed, so adopt a 2.25 m × 2.25 m footing.'],
 end:'Isolated, combined, strap, strip and raft footings, piles and caissons, how to choose one and a footing size example.',
 caption:'Footing, raft or piles? See how each type of foundation carries a building load into the ground.',
 tags:['#Foundations','#CivilEngineering','#Geotechnical','#PileFoundation','#ZentaEngineering']};
})();
