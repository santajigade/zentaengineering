// Video spec for /what-is-ttt-diagram/. Facts from the article only.
// Schematic TTT diagram of eutectoid steel: log time on x (no values), temperature on y.
// The cooling path drops fast past the nose, then holds at constant temperature (moves right in time only).
(()=>{
const T=(x,y,t,a='middle',s=26,f='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${f}" font-family="Open Sans" font-weight="700" font-size="${s}">${t}</text>`;
BLUE['what-is-ttt-diagram'] = {
 pill:'MATERIALS', title:'How a <em>TTT Diagram</em> Works',
 svg:`<g class="part" id="axes"><path d="M120 40 V690 H970" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M120 90 H970" stroke="${LB}" stroke-width="2" stroke-dasharray="10 8"/>
  ${T(108,98,'A1','end',24)}${T(108,262,'550','end',24)}${T(108,540,'230','end',24)}
  ${T(545,730,'Time, log scale','middle',26)}</g>
 <g class="part" id="curves">
  <path d="M860 100 C380 110 230 190 245 254 C258 340 420 470 860 492" fill="none" stroke="${TL}" stroke-width="6"/>
  <path d="M970 120 C520 130 400 190 415 254 C428 340 590 460 970 486" fill="none" stroke="#fff" stroke-width="5"/>
  ${T(700,215,'Pearlite','middle',28)}${T(700,410,'Bainite','middle',28)}</g>
 <g class="part" id="nose"><circle class="pulse" cx="245" cy="254" r="13" fill="#F5B800"/></g>
 <g class="part" id="ms"><path d="M120 532 H970" stroke="#ff7a45" stroke-width="4" stroke-dasharray="14 8"/>
  ${T(545,630,'Martensite below Ms','middle',28)}</g>
 <g class="part" id="path"><path d="M150 60 V440 H900" fill="none" stroke="#ff7a45" stroke-width="6"/>
  <path class="flow" d="M150 60 V440 H894" fill="none" stroke="#fff" stroke-width="3" marker-end="url(#ahw)" style="--p:1.6s"/></g>`,
 labels:[[430,175,'Start, 1%',300,200,'middle'],[520,318,'Finish, 99%',438,300,'start'],[170,505,'Nose, about 550 °C',240,268,'start'],[760,590,'Ms 230 °C',860,536,'middle']],
 steps:[['Austenite is held at <b>one fixed temperature</b>, and time runs left to right on a <b>log scale</b>.',['axes','path']],
        ['The <b>start</b> and <b>finish</b> C curves mark 1% and 99% transformed. The <b>nose</b> is near 550 °C.',['curves','nose']],
        ['Above the nose you get <b>pearlite</b>, below it <b>bainite</b>, and below <b>Ms</b> martensite.',['ms']]],
 fact:['Ms = 230&nbsp;°C, nose ≈ 550&nbsp;°C','Plain carbon eutectoid steel, salt bath test.'],
 end:'The salt bath test, reading the C curves, Ms and Bs for a Cr-Mo steel, and austempering.',
 caption:'Why does a salt bath quench give a different steel from a water quench? The TTT diagram shows it.',
 tags:['#TTTDiagram','#Metallurgy','#HeatTreatment','#MaterialsEngineering','#ZentaEngineering']};
})();
