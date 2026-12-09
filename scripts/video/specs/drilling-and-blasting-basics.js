// Video spec for /drilling-and-blasting-basics/. Facts from the article only.
// Bench cross section to scale with the worked example: H 10 m, B 5 m, J 1.5 m, T 4 m (43 px per m).
// Free face on the right. The front hole (nearest the face) fires first: shock rings crack the rock,
// then gas pressure pushes the broken rock out towards the free face.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const top=170, floor=600, sub=665, stemEnd=342;
const stem=x=>`<rect x="${x-13}" y="${top}" width="26" height="${stemEnd-top}" fill="#9fb3c8" stroke="${LB}" stroke-width="3"/>${[200,240,280,320].map(y=>`<circle cx="${x-4+(y%3)*4}" cy="${y}" r="4" fill="${NV}"/>`).join('')}`;
const chg=x=>`<rect x="${x-13}" y="${stemEnd}" width="26" height="${sub-stemEnd}" fill="#ff8a3d" stroke="${LB}" stroke-width="3"/>`;
const dim=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>`;
BLUE['drilling-and-blasting-basics'] = {
 pill:'MINING', title:'How <em>Drilling and Blasting</em> Works',
 svg:`<g class="part" id="rock"><path d="M30 ${top}H760L830 ${floor}H970V730H30Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M30 ${floor}H830" stroke="${LB}" stroke-width="3" stroke-dasharray="12 10"/>
  ${dim(50,top+6,50,floor-6)}${txt(66,330,'H',30,'#fff','start')}</g>
 <g class="part" id="face"><path d="M760 ${top}L830 ${floor}" stroke="#fff" stroke-width="7"/></g>
 <g class="part" id="holes"><rect x="317" y="${top}" width="26" height="${sub-top}" fill="#06243a" stroke="${LB}" stroke-width="3"/>
  <rect x="532" y="${top}" width="26" height="${sub-top}" fill="#06243a" stroke="${LB}" stroke-width="3"/>
  <path d="M558 120H760" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/><path d="M545 105V${top}M760 105V${top}" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>${txt(660,108,'B',30)}</g>
 <g class="part" id="stem">${stem(330)}${stem(545)}</g>
 <g class="part" id="charge">${chg(330)}${chg(545)}</g>
 <g class="part" id="sub"><path d="M510 ${floor+4}V${sub-4}" stroke="#fff" stroke-width="3" marker-start="url(#ahw)" marker-end="url(#ahw)"/>${txt(494,648,'J',28,'#fff','end')}</g>
 <g class="part" id="blast"><g class="pulse"><circle cx="545" cy="500" r="85" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><circle cx="545" cy="500" r="150" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".7"/></g>
  <path d="M530 560L470 610M535 420L480 370M530 490L450 490" stroke="#fff" stroke-width="3" fill="none"/></g>
 <g class="part" id="gas"><path class="flow" d="M565 380L788 395" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/>
  <path class="flow" d="M565 470L803 485" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/>
  <path class="flow" d="M565 560L818 575" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/></g>`,
 labels:[[180,90,'Stemming',320,250,'middle'],[300,560,'Explosive',318,560,'end'],[680,712,'Subdrill',558,645,'start'],[960,250,'Free face',782,310,'end']],
 steps:[['Holes are drilled behind a <b>free face</b>. Burden <b>B</b> is about <b>25 to 40</b> hole diameters.',['holes','face']],
        ['<b>Stemming</b> confines the gas above the <b>explosive</b>; <b>subdrill</b> of about 0.3 B breaks the toe.',['stem','charge','sub']],
        ['The front hole fires first. The <b>shock wave</b> cracks rock, then <b>gas pressure</b> pushes it out.',['blast','gas','charge']]],
 fact:['PF = Q ÷ (B × S × H)','184 kg in an 11.5 m hole breaks 300 m³: PF = 0.61 kg/m³.'],
 end:'Bench geometry, explosives, delay timing, a worked bench blast, underground cuts and safety.',
 caption:'How does a bench blast break rock? Burden, stemming, subdrill, delays and powder factor in 18 seconds.',
 tags:['#Mining','#Blasting','#MiningEngineering','#RockBreakage','#ZentaEngineering']};
})();
