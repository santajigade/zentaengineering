// Video spec for /environmental-engineering/life-cycle-assessment/. Facts from the article only.
// Cradle to grave stages inside the system boundary feed the inventory, then impact assessment and interpretation.
// Bars: 1000 h of light, incandescent 42.5 kg CO2e vs LED 5.8 kg CO2e, drawn to scale.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const xs=[30,270,510,750];
BLUE['life-cycle-assessment'] = {
 pill:'ENVIRONMENTAL', title:'How <em>Life Cycle Assessment</em> Works',
 svg:`<g class="part" id="bound"><rect x="12" y="62" width="976" height="198" rx="18" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="18 12"/></g>
 <g class="part" id="stages">${box(30,90,200,140,TL)}${t(130,152,'Raw',26)}${t(130,184,'material',26)}
  ${box(270,90,200,140,TL)}${t(370,168,'Making',26)}
  ${box(510,90,200,140,TL)}${t(610,168,'Use',26)}
  ${box(750,90,200,140,TL)}${t(850,152,'End',26)}${t(850,184,'of life',26)}
  ${[230,470,710].map(x=>`<path d="M${x+2} 160 H${x+36}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M${x+2} 160 H${x+32}" stroke="#fff" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="down">${xs.map(x=>`<path d="M${x+100} 232 V300" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M${x+100} 232 V294" stroke="#fff" stroke-width="3" style="--p:.7s"/>`).join('')}</g>
 <g class="part" id="inv">${box(30,306,940,100,NV)}${t(500,350,'Inventory (LCI)',28)}${t(500,386,'materials, energy, water, emissions, waste',24,'middle',LB)}</g>
 <g class="part" id="imp"><path d="M245 406 V448" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M245 406 V442" stroke="#fff" stroke-width="3"/>
  ${box(30,454,430,120,TL)}${t(245,502,'Impact (LCIA)',28)}${t(245,544,'I = Σ m × CF',28)}</g>
 <g class="part" id="interp"><path d="M245 574 V616" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M245 574 V610" stroke="#fff" stroke-width="3"/>
  ${box(30,622,430,108,NV)}${t(245,666,'Interpretation',28)}${t(245,704,'find the hotspots',24,'middle',LB)}</g>
 <g class="part" id="bars">${t(520,478,'kg CO₂e per 1000 h',26,'start',LB)}
  <path d="M520 500 V730" stroke="${LB}" stroke-width="4"/>
  ${t(530,530,'Incandescent 42.5',26,'start')}<rect x="520" y="545" width="440" height="60" rx="6" fill="#fff" opacity=".9"/>
  ${t(530,652,'LED 5.8',26,'start')}<rect x="520" y="667" width="60" height="60" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3" class="pulse"/></g>`,
 labels:[[500,40,'System boundary: cradle to grave',500,62,'middle']],
 steps:[['Goal and scope set the <b>functional unit</b> and the <b>system boundary</b>, here cradle to grave.',['bound','stages']],
        ['The <b>inventory</b> lists every material, energy input and emission per functional unit.',['down','inv']],
        ['<b>Impact assessment</b> sums mass × <b>characterisation factor</b>, then interpretation finds hotspots.',['imp','interp','bars']]],
 fact:['LED cuts CO₂e by about 86%','5.8 vs 42.5 kg CO₂e per 1000 hours of light; the use phase dominates.'],
 end:'The four ISO 14040 phases, impact categories, key formulas and a worked bulb versus LED example.',
 caption:'What is a life cycle assessment? It follows a product from raw material to end of life and turns every flow into impact results.',
 tags:['#LifeCycleAssessment','#LCA','#Sustainability','#CarbonFootprint','#ZentaEngineering']};
})();
