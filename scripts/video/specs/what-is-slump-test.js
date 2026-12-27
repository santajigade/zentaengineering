// Video spec for /civil-engineering/what-is-slump-test/. Facts from the article only.
// Left: slump cone (300 mm high, 200 mm base, 100 mm top) filled in 3 layers of equal volume (marks at about 65 and 152 mm), rodded 25 times each.
// Middle: mould lifted straight up. Right: true slump measured down from the original top level to the displaced centre.
BLUE['what-is-slump-test'] = {
 pill:'CIVIL', title:'How the <em>Slump Test</em> Works',
 svg:`<g class="part" id="base"><rect x="40" y="700" width="930" height="20" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="cone"><path d="M80 700 L155 250 H305 L380 700 Z" fill="${TL}" stroke="${LB}" stroke-width="6"/>
  <path d="M96 602 H364 M118 472 H342" stroke="#fff" stroke-width="4" stroke-dasharray="12 8"/>
  <path d="M40 700 H80 M380 700 H420" stroke="${LB}" stroke-width="10"/>
  <g font-family="Open Sans" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">
  <text x="200" y="662">Layer 1</text><text x="200" y="545">Layer 2</text><text x="200" y="372">Layer 3</text></g></g>
 <g class="part" id="rod"><g class="finger"><rect x="262" y="70" width="16" height="420" rx="8" fill="#fff" stroke="${LB}" stroke-width="3"/></g></g>
 <g class="part" id="lift"><path d="M470 560 V300" stroke="#e5654f" stroke-width="8" marker-end="url(#ah)"/><path class="flow" d="M470 560 V300" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  <text x="470" y="610" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">3 to 7 s</text></g>
 <g class="part" id="heap"><path d="M590 700 C598 610 636 430 690 395 C735 372 805 372 850 395 C904 430 942 610 950 700 Z" fill="${TL}" stroke="${LB}" stroke-width="6"/>
  <text x="770" y="600" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">True slump</text></g>
 <g class="part" id="measure"><path d="M600 250 H960" stroke="#e5654f" stroke-width="4" stroke-dasharray="14 10"/>
  <path d="M770 258 V370" stroke="#fff" stroke-width="5"/><path d="M770 252 l-12 20 h24z M770 378 l-12 -20 h24z" fill="#fff"/>
  <circle class="pulse" cx="770" cy="381" r="10" fill="#e5654f"/>
  <text x="790" y="325" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">Slump</text></g>`,
 labels:[[30,160,'Mould',150,280,'start'],[360,110,'Tamping rod',280,140,'start'],[930,200,'Original top',900,246,'end']],
 steps:[['Fill the <b>cone</b> in <b>3 layers</b> of equal volume, rodding each one <b>25 times</b>.',['cone','rod']],
        ['Lift the mould <b>300 mm</b> straight up in <b>3 to 7 s</b>, with no twist.',['lift','heap']],
        ['Measure the drop to the <b>displaced centre</b>, to the nearest <b>5 mm</b>.',['measure','heap']]],
 fact:['Cone 300 mm high','200 mm base, 100 mm top, test done within 2.5 minutes.'],
 end:'Kit, the 2.5 minute procedure, layer depths worked out, true, shear and collapse slumps.',
 caption:'How do you check fresh concrete on site in under three minutes? The slump test.',
 tags:['#SlumpTest','#Concrete','#ConcreteTesting','#CivilEngineering','#ZentaEngineering']};
