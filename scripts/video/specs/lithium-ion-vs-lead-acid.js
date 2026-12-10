// Video spec for /lithium-ion-vs-lead-acid/. Facts from the article only.
// Both cells shown on discharge. Left: lithium-ion, Li+ moves from the graphite anode (-) through the separator to the
// metal oxide cathode (+). Right: lead acid, H+ moves to the PbO2 plate, HSO4- moves to both plates (both form PbSO4).
// In both, electrons flow through the external load from the negative to the positive electrode.
// Bottom: usable depth of discharge, 80 to 90% for lithium-ion against about 50% for lead acid.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wire=(xa,xb,cx)=>`<path d="M${xa} 245V120H${cx-60}M${cx+60} 120H${xb}V245" fill="none" stroke="${LB}" stroke-width="5"/>
  <rect x="${cx-60}" y="92" width="120" height="56" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(cx,129,'Load',26)}
  <path class="flow" d="M${xa} 238V120H${cx-60}M${cx+60} 120H${xb}V236" fill="none" stroke="#fff" stroke-width="4" style="--p:.9s" marker-end="url(#ahw)"/>
  ${t(xa+40,104,'e⁻',26)}${t(xb-40,104,'e⁻',26)}`;
const el=(x,f)=>`<rect x="${x}" y="245" width="90" height="340" rx="6" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
BLUE['lithium-ion-vs-lead-acid'] = {
 pill:'RENEWABLE', title:'How <em>Lithium-Ion vs Lead Acid</em> Batteries Compare',
 svg:`<g class="part" id="li"><rect x="40" y="230" width="420" height="370" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${el(55,'#55606e')}${el(355,TL)}<path d="M250 240V590" stroke="${LB}" stroke-width="4" stroke-dasharray="12 8"/>
  <path class="flow" d="M150 330H345" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/><path class="flow" d="M150 480H345" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/>
  ${t(200,312,'Li⁺',26)}${t(300,462,'Li⁺',26)}
  ${t(100,634,'Graphite (−)',24)}${t(400,634,'Oxide (+)',24)}${t(250,205,'3.2 to 3.7 V',28,'middle','#F5B800')}</g>
 <g class="part" id="lie">${wire(100,400,250)}</g>
 <g class="part" id="pb"><rect x="540" y="230" width="420" height="370" rx="12" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="5"/>
  ${el(555,'#55606e')}${el(855,'#8a4b3c')}
  <path class="flow" d="M650 330H845" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/>
  <path class="flow" d="M735 480H655" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/><path class="flow" d="M765 480H845" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/>
  ${t(750,312,'H⁺',26)}${t(750,462,'HSO₄⁻',26)}${t(750,560,'H₂SO₄',24,'middle','#7fd3ff')}
  ${t(600,634,'Pb (−)',24)}${t(900,634,'PbO₂ (+)',24)}${t(750,205,'2.0 V',28,'middle','#F5B800')}</g>
 <g class="part" id="pbe">${wire(600,900,750)}</g>
 <g class="part" id="dod"><rect x="40" y="660" width="420" height="60" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="44" y="664" width="374" height="52" rx="6" fill="${TL}"/>${t(250,700,'Usable 80 to 90%',26)}
  <rect x="540" y="660" width="420" height="60" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="544" y="664" width="206" height="52" rx="6" fill="#8a4b3c"/>${t(750,700,'Usable about 50%',26)}</g>`,
 labels:[[30,40,'Lithium-ion',100,118,'start'],[970,40,'Lead acid',900,118,'end']],
 steps:[['On discharge, <b>lithium ions</b> cross from the graphite anode to the cathode as electrons flow through the load.',['li','lie']],
        ['In <b>lead acid</b>, both plates turn into <b>lead sulfate</b> on discharge and the acid is consumed.',['pb','pbe']],
        ['Lithium-ion runs at <b>80 to 90% DoD</b>, lead acid at about <b>50%</b>, so lead acid needs about twice the capacity.',['dod']]],
 fact:['5.9 vs 11.8 kWh','A 5 kWh per day home at 48 V: 122 Ah lithium-ion, 245 Ah lead acid.'],
 end:'Chemistry, energy density, cycle life, DoD, efficiency, cost, safety and a battery bank sizing example.',
 caption:'Lithium-ion vs lead acid: how each cell discharges, and why usable depth of discharge halves the bank size.',
 tags:['#LithiumIon','#LeadAcid','#EnergyStorage','#SolarPower','#ZentaEngineering']};
})();
