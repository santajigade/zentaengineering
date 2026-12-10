// Video spec for /mining-engineering/rock-bolting-ground-support/. Facts from the article only.
// Cross section of an arched underground opening: a dashed loosened zone around the roof, five radial rock bolts
// with face plates on the shotcrete lining, running through the loosened zone into competent rock where their ends
// are anchored. White dashes run along each bolt from plate to anchor (load transfer to the anchorage); the weight
// arrows in the loosened zone point down.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const B=[[[237,452],[58,390],[110,407],[228,476,246,428]],[[339,356],[230,209],[262,250],[318,371,360,341]],[[500,320],[500,140],[500,190],[474,320,526,320]],
 [[661,356],[770,209],[738,250],[640,341,682,371]],[[763,452],[942,390],[890,407],[754,428,772,476]]];
BLUE['rock-bolting-ground-support'] = {
 pill:'MINING', title:'How <em>Rock Bolting</em> Works',
 svg:`<g class="part" id="rock"><rect x="20" y="30" width="960" height="700" rx="14" fill="${NV}" stroke="${LB}" stroke-width="3"/>${txt(500,82,'COMPETENT ROCK',28,'middle',LB)}</g>
 <g class="part" id="loose"><path d="M120 730 V520 A380 300 0 0 1 880 520 V730 Z" fill="${TL}" opacity=".4"/>
   <path d="M120 730 V520 A380 300 0 0 1 880 520 V730" fill="none" stroke="#F5B800" stroke-width="4" stroke-dasharray="14 10"/></g>
 <g class="part" id="opening"><path d="M220 730 V520 A280 200 0 0 1 780 520 V730 Z" fill="#071a2c" stroke="${LB}" stroke-width="5"/>${txt(500,640,'OPENING',30)}</g>
 <g class="part" id="weight"><g class="pulse">${[420,580].map(x=>`<path d="M${x} 236 V290" stroke="#fff" stroke-width="6" marker-end="url(#ahw)"/>`).join('')}</g></g>
 <g class="part" id="shotcrete"><path d="M232 730 V520 A268 188 0 0 1 768 520 V730" fill="none" stroke="#b9c6d3" stroke-width="12"/></g>
 <g class="part" id="bolts">${B.map(([s,e])=>`<path d="M${s[0]} ${s[1]} L${e[0]} ${e[1]}" stroke="#cfe6f5" stroke-width="9" stroke-linecap="round"/>
   <path class="flow" d="M${s[0]} ${s[1]} L${e[0]} ${e[1]}" stroke="${NV}" stroke-width="4" style="--p:1.2s"/>`).join('')}</g>
 <g class="part" id="anchors">${B.map(([s,e,a])=>`<path d="M${a[0]} ${a[1]} L${e[0]} ${e[1]}" stroke="${TL}" stroke-width="18" stroke-linecap="round"/><circle class="pulse" cx="${e[0]}" cy="${e[1]}" r="9" fill="#fff"/>`).join('')}</g>
 <g class="part" id="plates">${B.map(([,,,p])=>`<path d="M${p[0]} ${p[1]} L${p[2]} ${p[3]}" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`,
 labels:[[30,150,'Anchored end',246,230,'start'],[990,150,'Loosened zone',775,372,'end'],[990,470,'Rock bolt',860,421,'end'],
         [30,570,'Face plate',237,452,'start'],[990,620,'Shotcrete',770,600,'end']],
 steps:[['Excavation <b>loosens</b> the rock around an opening; a <b>rock bolt</b> pattern hangs that layer from competent rock.',['loose','bolts']],
        ['Each bolt carries the <b>weight</b> of rock in its area, W = γ h s1 s2, to its <b>anchored end</b>.',['weight','anchors']],
        ['<b>Mesh or shotcrete</b> holds small pieces between the <b>face plates</b> and transfers their load to the bolts.',['shotcrete','plates']]],
 fact:['W = γ h s1 s2','26 × 1.2 × 1.2 × 1.2 = 44.9 kN; FS = 120 ÷ 44.9 = 2.67.'],
 end:'Suspension, beam and keying action, bolt types, mesh, shotcrete, cable bolts and a worked bolt pattern.',
 caption:'How do steel bolts keep a mine roof up? Rock bolting: suspension of the loosened zone from competent rock, plus mesh and shotcrete.',
 tags:['#RockBolting','#GroundSupport','#RockMechanics','#MiningEngineering','#ZentaEngineering']};
})();
