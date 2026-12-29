// Video spec for /civil-engineering/what-is-darcys-law/. Facts from the article only.
// Constant head permeameter: tank level fixed, water flows down through the soil sample (length L, area A)
// from high head to low head, leaves through the outlet into a jar that collects Q in time t. h = tank level minus outlet level.
BLUE['what-is-darcys-law'] = {
 pill:'CIVIL', title:'How <em>Darcy\'s Law</em> Works',
 svg:`<g class="part" id="tank"><rect x="40" y="60" width="300" height="150" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <rect x="46" y="100" width="288" height="104" fill="${TL}"/>
  <path d="M290 20 V96" stroke="${LB}" stroke-width="14"/><path class="flow" d="M290 20 V96" stroke="#fff" stroke-width="4" style="--p:1s"/></g>
 <g class="part" id="pipe"><path d="M200 210 V250 H510 V284" stroke="${LB}" stroke-width="14" fill="none"/>
  <path class="flow" d="M200 210 V250 H510 V284" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="cyl"><rect x="420" y="280" width="180" height="330" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <rect x="426" y="286" width="168" height="54" fill="${TL}"/>
  <rect x="426" y="340" width="168" height="20" fill="#9aa5b1"/>
  <rect x="426" y="360" width="168" height="170" fill="#b8894f"/>
  <rect x="426" y="530" width="168" height="20" fill="#9aa5b1"/>
  <rect x="426" y="550" width="168" height="54" fill="${TL}"/>
  <path class="flow" d="M462 366 V524 M510 366 V524 M558 366 V524" stroke="#fff" stroke-width="5" fill="none" style="--p:1.6s"/>
  <path d="M640 360 V530 M628 360 H652 M628 530 H652" stroke="#fff" stroke-width="4" fill="none"/>
  <text x="662" y="458" fill="#fff" font-family="Open Sans" font-weight="800" font-size="36">L</text></g>
 <g class="part" id="outlet"><path d="M510 610 V650 H820 V684" stroke="${LB}" stroke-width="14" fill="none"/>
  <path class="flow" d="M510 610 V650 H820 V684" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="jar"><path d="M760 684 V740 H890 V684" stroke="${LB}" stroke-width="6" fill="none"/>
  <rect x="766" y="706" width="118" height="30" fill="${TL}"/></g>
 <g class="part" id="head"><path d="M340 100 H970 M830 650 H970" stroke="#e5654f" stroke-width="4" stroke-dasharray="14 10" fill="none"/>
  <path d="M940 112 V638" stroke="#fff" stroke-width="5" fill="none"/><path d="M940 104 l-12 20 h24z M940 646 l-12 -20 h24z" fill="#fff"/>
  <text x="900" y="388" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="40">h</text></g>`,
 labels:[[40,290,'Constant head tank',150,206,'start'],[100,460,'Soil sample',426,445,'start'],[700,725,'Jar: Q in time t',760,712,'end']],
 steps:[['A <b>constant head</b> tank pushes water down through a <b>soil sample</b> of length <b>L</b>.',['tank','pipe','cyl']],
        ['Flow obeys <b>Darcy\'s law</b>, q = k i A, with gradient <b>i&nbsp;=&nbsp;h&nbsp;/&nbsp;L</b>.',['cyl','head']],
        ['Collect volume <b>Q</b> in time <b>t</b>, then <b>k = QL / (A h t)</b>.',['outlet','jar']]],
 fact:['q = k i A','Water in the voids moves at v / n, faster than the Darcy flux.'],
 end:'Dijon origins, seepage velocity, constant and falling head tests, and which test to choose.',
 caption:'Why does water vanish into sand but sit on clay far longer? Darcy\'s law puts a number on it.',
 tags:['#DarcysLaw','#SoilMechanics','#Permeability','#CivilEngineering','#ZentaEngineering']};
