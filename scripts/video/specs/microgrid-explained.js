// Video spec for /renewable-energy/microgrid-explained/. Facts from the article only.
// Single line: utility grid feeds the microgrid AC bus through the PCC switch; solar PV and the grid forming battery feed the bus,
// the bus feeds critical and other loads; the generator is the last resort (no flow). Dashed line: controller to PCC.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f,l1,l2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>${t(x+w/2,y+(l2?h/2-6:h/2+10),l1,26)}${l2?t(x+w/2,y+h/2+30,l2,24):''}`;
const fl=(d,p='.8s')=>`<path class="flow" d="${d}" stroke="#fff" stroke-width="5" fill="none" style="--p:${p}"/>`;
const xs=[115,305,495,685,875];
BLUE['microgrid-explained'] = {
 pill:'RENEWABLE', title:'How a <em>Microgrid</em> Works',
 svg:`<g class="part" id="grid">${box(40,40,260,110,NV,'Utility grid')}<path d="M170 150 V200" stroke="${LB}" stroke-width="6"/>${fl('M170 150 V198')}</g>
 <g class="part" id="pcc"><rect x="135" y="200" width="70" height="80" rx="8" fill="${NV}" stroke="#F5B800" stroke-width="5"/><path d="M155 260 L185 220" stroke="#fff" stroke-width="6"/>
  <path d="M170 280 V340" stroke="${LB}" stroke-width="6"/>${fl('M170 282 V336')}${t(220,302,'PCC switch',26,'start')}</g>
 <g class="part" id="controller">${box(560,40,400,120,NV,'Microgrid','controller')}<path class="flow" d="M760 160 V245 H210" stroke="${LB}" stroke-width="4" stroke-dasharray="12 10" fill="none" style="--p:1.4s"/></g>
 <g class="part" id="bus"><path d="M50 340 H960" stroke="${LB}" stroke-width="14"/>${fl('M180 340 H875','.9s')}
  ${xs.map(x=>`<path d="M${x} 340 V470" stroke="${LB}" stroke-width="6"/>`).join('')}</g>
 <g class="part" id="pv">${box(30,470,170,160,TL,'Solar PV','+ inverter')}${fl('M115 468 V348')}</g>
 <g class="part" id="battery">${box(220,470,170,160,TL,'Battery','grid forming')}${fl('M305 468 V348')}</g>
 <g class="part" id="gen">${box(410,470,170,160,NV,'Generator','last resort')}</g>
 <g class="part" id="loads">${box(600,470,170,160,NV,'Critical','loads')}${box(790,470,170,160,NV,'Other','loads')}${fl('M685 348 V466')}${fl('M875 348 V466')}</g>`,
 labels:[[620,318,'Microgrid AC bus',620,340,'middle'],[40,720,'Grid forming inverter',305,632,'start'],[960,720,'Can be shed',875,632,'end']],
 steps:[['A <b>microgrid</b> is local generation, storage and loads on one bus, run by its own <b>controller</b>.',['pv','battery','gen','loads','controller']],
        ['In an outage the <b>PCC switch</b> opens and the microgrid runs <b>islanded</b> from the utility.',['pcc','grid','controller']],
        ['A <b>grid forming</b> battery inverter then sets voltage and frequency and carries the <b>critical loads</b>.',['battery','bus','loads']]],
 fact:['1.9 MWh, 300 kW inverter','Hospital wing: 200 kW critical load for 8 h at 90% DoD, 94% efficiency.'],
 end:'Microgrid components, grid connected and islanded modes, control layers, protection and a battery sizing example.',
 caption:'What is a microgrid? Local generation, storage and loads that run as one system and can island from the grid in an outage.',
 tags:['#Microgrid','#RenewableEnergy','#EnergyStorage','#PowerSystems','#ZentaEngineering']};
})();
