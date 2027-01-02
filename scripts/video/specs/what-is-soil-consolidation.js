// Video spec for /civil-engineering/what-is-soil-consolidation/. Facts from the article only.
// Footing loads a saturated clay layer between two sand layers. Pore water in the top half drains up,
// water in the bottom half drains down; no flow across the mid plane, so Hdr = H/2.
BLUE['what-is-soil-consolidation'] = {
 pill:'CIVIL', title:'How <em>Soil Consolidation</em> Works',
 svg:`<g class="part" id="load"><path d="M520 30 V100 M600 30 V100 M680 30 V100" stroke="#e5654f" stroke-width="10" fill="none"/>
  <path d="M520 118 l-16 -26 h32z M600 118 l-16 -26 h32z M680 118 l-16 -26 h32z" fill="#e5654f"/>
  <rect x="450" y="122" width="300" height="52" fill="#9aa5b1" stroke="${LB}" stroke-width="6"/>
  <text x="600" y="158" text-anchor="middle" fill="${NV}" font-family="Open Sans" font-weight="800" font-size="28">FOOTING</text></g>
 <g class="part" id="sandtop"><rect x="300" y="178" width="670" height="112" fill="#c9a96a" stroke="${LB}" stroke-width="4"/>
  <text x="320" y="246" fill="${NV}" font-family="Open Sans" font-weight="800" font-size="28">SAND</text></g>
 <g class="part" id="clay"><rect x="300" y="290" width="670" height="270" fill="#7a6248" stroke="${LB}" stroke-width="4"/>
  <path d="M300 425 H970" stroke="#fff" stroke-width="3" stroke-dasharray="14 10" fill="none"/>
  <text x="320" y="370" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">CLAY</text></g>
 <g class="part" id="sandbot"><rect x="300" y="560" width="670" height="112" fill="#c9a96a" stroke="${LB}" stroke-width="4"/>
  <text x="320" y="628" fill="${NV}" font-family="Open Sans" font-weight="800" font-size="28">SAND</text></g>
 <g class="part" id="drain"><path d="M530 410 V312 M600 410 V312 M670 410 V312" stroke="${LB}" stroke-width="12" fill="none"/>
  <path class="flow" d="M530 410 V312 M600 410 V312 M670 410 V312" stroke="#fff" stroke-width="4" fill="none" style="--p:1.4s"/>
  <path d="M530 296 l-14 22 h28z M600 296 l-14 22 h28z M670 296 l-14 22 h28z" fill="${LB}"/>
  <path d="M530 440 V538 M600 440 V538 M670 440 V538" stroke="${LB}" stroke-width="12" fill="none"/>
  <path class="flow" d="M530 440 V538 M600 440 V538 M670 440 V538" stroke="#fff" stroke-width="4" fill="none" style="--p:1.4s"/>
  <path d="M530 554 l-14 -22 h28z M600 554 l-14 -22 h28z M670 554 l-14 -22 h28z" fill="${LB}"/></g>
 <g class="part" id="dims"><path d="M790 296 V419 M776 290 H804 M776 425 H804" stroke="#fff" stroke-width="5" fill="none"/>
  <text x="806" y="372" fill="#fff" font-family="Open Sans" font-weight="800" font-size="32">Hdr</text>
  <path d="M920 296 V554 M906 290 H934 M906 560 H934" stroke="#fff" stroke-width="5" fill="none"/>
  <text x="905" y="500" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="32">H</text></g>`,
 labels:[[40,140,'Footing load',450,148,'start'],[40,240,'Sand drains',300,234,'start'],[40,430,'Clay layer',300,430,'start'],[40,620,'Sand drains',300,616,'start']],
 steps:[['A new load first raises the <b>pore water pressure</b> in the saturated <b>clay</b>.',['load','clay']],
        ['Water drains to the <b>sand</b> above and below, so <b>Hdr&nbsp;=&nbsp;H/2</b>.',['drain','sandtop','sandbot','dims']],
        ['As water leaves, <b>effective stress</b> rises and the clay <b>settles</b> over months or years.',['clay','load']]],
 fact:['Tv = cv t / Hdr²','Half the settlement arrives at Tv = 0.197.'],
 end:'Drainage paths, NC and OC settlement, a 4 m clay layer over five years and lab to field scaling.',
 caption:'Why does a building on soft clay keep sinking for years? Soil consolidation is the answer.',
 tags:['#SoilMechanics','#Consolidation','#Geotechnical','#CivilEngineering','#ZentaEngineering']};
