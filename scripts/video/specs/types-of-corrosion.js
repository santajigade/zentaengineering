// Video spec for /materials-engineering/types-of-corrosion/. Facts from the article only.
// Left: galvanic cell, steel (anode) and copper (cathode) joined by a wire in seawater. Electrons flow steel -> copper in the wire,
// Fe2+ ions leave the steel into the electrolyte. Right: three localised types: pitting, crevice (under a gasket), SCC (tensile stress + crack).
(()=>{
const txt=(x,y,t,s=28,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const RU='#c8643c';
BLUE['types-of-corrosion'] = {
 pill:'MATERIALS', title:'How the <em>Types of Corrosion</em> Work',
 svg:`<g class="part" id="water"><rect x="30" y="250" width="530" height="480" rx="10" fill="${NV}" opacity=".85" stroke="${LB}" stroke-width="4"/>
  ${txt(295,712,'Seawater (electrolyte)',26)}</g>
 <g class="part" id="wire"><path d="M140 180 V70 H450 V180" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M140 180 V70 H450 V180" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path d="M260 40 H330" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>${txt(225,52,'e⁻',30,'#F5B800')}</g>
 <g class="part" id="steel"><rect x="110" y="180" width="60" height="380" fill="#8f9aa6" stroke="${LB}" stroke-width="4"/>
  <path d="M170 330 q-10 15 0 30 M170 450 q-12 18 0 36 M170 520 q-10 14 0 28" fill="${RU}" stroke="${RU}" stroke-width="4"/></g>
 <g class="part" id="copper"><rect x="420" y="180" width="60" height="380" fill="#d08a4b" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="ions"><path d="M185 420 H400" stroke="${TL}" stroke-width="7" marker-end="url(#ah)"/>
  <path class="flow" d="M185 420 H395" stroke="#fff" stroke-width="3" style="--p:1.3s"/>
  ${[[205,370],[250,385],[215,470],[265,455]].map(([x,y])=>`<g class="pulse"><circle cx="${x}" cy="${y}" r="9" fill="${RU}" stroke="#fff" stroke-width="2"/></g>`).join('')}
  ${txt(300,500,'Fe²⁺',28)}</g>
 <g class="part" id="pit">${txt(785,62,'Pitting',28)}
  <path d="M600 120 H690 q12 0 14 30 q2 30 14 30 q12 0 14 -30 q2 -30 14 -30 H820 q8 0 10 18 q2 18 10 18 q8 0 10 -18 q2 -18 10 -18 H970 V210 H600 Z" fill="#8f9aa6" stroke="${LB}" stroke-width="4"/>
  <path d="M704 150 q2 30 14 30 q12 0 14 -30" fill="none" stroke="${RU}" stroke-width="6"/>
  <path d="M830 138 q2 18 10 18 q8 0 10 -18" fill="none" stroke="${RU}" stroke-width="6"/></g>
 <g class="part" id="crev">${txt(785,282,'Crevice',28)}
  <rect x="600" y="390" width="370" height="60" fill="#8f9aa6" stroke="${LB}" stroke-width="4"/>
  <rect x="700" y="356" width="170" height="30" fill="#2c3e50" stroke="${LB}" stroke-width="3"/>
  <rect x="745" y="310" width="80" height="46" rx="6" fill="#c9ccd1" stroke="${LB}" stroke-width="3"/>
  <g class="pulse"><path d="M712 390 h28 v10 h-28 z M830 390 h28 v10 h-28 z" fill="${RU}"/></g></g>
 <g class="part" id="scc">${txt(785,520,'Stress corrosion cracking',26)}
  <rect x="670" y="580" width="230" height="80" fill="#8f9aa6" stroke="${LB}" stroke-width="4"/>
  <path d="M785 580 L775 605 L790 622 L780 645 M775 605 L758 618 M790 622 L806 634" fill="none" stroke="${RU}" stroke-width="5"/>
  <path d="M662 620 H612" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/><path d="M908 620 H958" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>
  ${txt(785,710,'Tensile stress',24)}</g>`,
 labels:[[60,605,'Steel anode',140,560,'start'],[545,660,'Copper cathode',450,560,'end']],
 steps:[['Corrosion is a cell: the <b>anode</b> dissolves (Fe → Fe²⁺ + 2e⁻) and electrons flow to the <b>cathode</b>.',['steel','wire','ions']],
        ['In <b>galvanic corrosion</b>, steel coupled to nobler copper in seawater becomes the anode and corrodes.',['steel','copper','water']],
        ['Localised types: <b>pitting</b>, <b>crevice</b> attack under gaskets, and <b>SCC</b> from tensile stress.',['pit','crev','scc']]],
 fact:['PREN = %Cr + 3.3 %Mo + 16 %N','Ranks how well stainless steels resist pitting in chlorides.'],
 end:'Ten types of corrosion, how to prevent each, and a worked remaining life example for a corroding pipe.',
 caption:'Galvanic, pitting, crevice, SCC and more: how the types of corrosion attack metal and how engineers prevent them.',
 tags:['#Corrosion','#MaterialsEngineering','#StainlessSteel','#EngineeringStudents','#ZentaEngineering']};
})();
