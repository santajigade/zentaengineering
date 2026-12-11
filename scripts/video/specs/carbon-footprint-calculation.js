// Video spec for /environmental-engineering/carbon-footprint-calculation/. Facts from the article only.
// Three scope rows: activity data box, flow to factor box, flow into the total box. Flow runs left to right.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const row=(id,y,name,unit,fac,val)=>`<g class="part" id="${id}">
 <rect x="30" y="${y}" width="300" height="130" rx="16" fill="none" stroke="${LB}" stroke-width="5"/>${t(180,y+52,name,34)}${t(180,y+98,unit,26,'middle','#cfe9ff')}
 <path d="M332 ${y+65}H398" stroke="${LB}" stroke-width="7"/><path class="flow" style="--p:.9s" d="M332 ${y+65}H398" stroke="#fff" stroke-width="4" stroke-dasharray="8 10"/>
 <rect x="400" y="${y}" width="270" height="130" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(535,y+52,fac,30)}${t(535,y+98,val,26,'middle','#cfe9ff')}</g>`;
BLUE['carbon-footprint-calculation'] = {
 pill:'ENVIRONMENTAL', title:'How a <em>Carbon Footprint</em> Calculation Works',
 svg:`${row('s1',40,'Scope 1','kg HFC-134a leaked','× GWP','1,300 (AR5)')}
 ${row('s2',315,'Scope 2','MWh from grid','× grid factor','0.710 t/MWh')}
 ${row('s3',590,'Scope 3','GJ diesel, upstream','× WTT factor','17.5 kg/GJ')}
 <g class="part" id="sum"><path d="M672 105H720V350H748M672 380H748M672 655H720V410H748" fill="none" stroke="${LB}" stroke-width="7"/>
  <path class="flow" style="--p:.9s" d="M672 105H720V350H748M672 380H748M672 655H720V410H748" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 10"/>
  <rect class="pulse" x="752" y="290" width="218" height="180" rx="18" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(861,365,'Total',36)}${t(861,410,'t CO2e',30)}${t(861,445,'per year',26)}</g>`,
 labels:[[180,250,'Activity data',180,172,'middle'],[535,525,'Emission factor',535,447,'middle'],[878,560,'Add scopes',878,472,'middle']],
 steps:[['List what the site uses: <b>kWh bought</b>, fuel, and <b>kg of refrigerant</b> topped up.',['s1','s2','s3']],
        ['Multiply each line by its factor: <b>0.710 t/MWh</b> for India grid, <b>GWP 1,300</b> for HFC-134a.',['s2','s1']],
        ['Add the lines, keeping <b>Scope 1, 2 and 3</b> separate, to get <b>t CO2e</b> per year.',['sum']]],
 fact:['E = A × EF','120 MWh × 0.710 t/MWh = 85.2 t CO2.'],
 end:'Scopes, the seven gases, GWP sets, CEA grid factors and a full workshop example.',
 caption:'Activity data times a factor, line by line: how a carbon footprint calculation works.',
 tags:['#CarbonFootprint','#GHGInventory','#Sustainability','#EnvironmentalEngineering','#ZentaEngineering']};
})();
