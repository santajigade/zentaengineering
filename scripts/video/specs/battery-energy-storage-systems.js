// Video spec for /renewable-energy/battery-energy-storage-systems/. Facts from the article only.
// Utility BESS single line: container with three battery racks (modules stacked) and a BMS, DC bus to the bidirectional
// PCS (DC to AC), transformer and grid. EMS above sends schedule signals to the PCS and BMS. Power flow shown discharging to the grid.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const rack=x=>`<rect x="${x}" y="290" width="96" height="350" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${x+10}" y="${304+i*55}" width="76" height="44" rx="4" fill="${TL}" stroke="${LB}" stroke-width="2"/>`).join('');
BLUE['battery-energy-storage-systems'] = {
 pill:'RENEWABLE', title:'How a <em>Battery Energy Storage System</em> Works',
 svg:`<g class="part" id="cont"><rect x="30" y="250" width="400" height="420" rx="14" fill="none" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="racks">${rack(56)}${rack(182)}${rack(308)}</g>
 <g class="part" id="bms"><rect x="130" y="150" width="200" height="70" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(230,196,'BMS',30)}
  <path d="M230 220 V250" stroke="#F5B800" stroke-width="5" stroke-dasharray="8 6"/></g>
 <g class="part" id="pcs"><rect x="500" y="390" width="170" height="160" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(585,440,'PCS',30)}
  ${t(540,520,'DC',24)}<path d="M600 515 c10 -22 20 -22 30 0 s20 22 30 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M520 540 L650 400" stroke="${LB}" stroke-width="2"/></g>
 <g class="part" id="tx"><circle cx="765" cy="470" r="40" fill="none" stroke="${LB}" stroke-width="5"/><circle cx="815" cy="470" r="40" fill="none" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="grid"><path d="M925 380 L895 700 M925 380 L955 700 M885 420 H965 M890 470 H960 M905 580 L945 520 M945 580 L905 520" stroke="${LB}" stroke-width="5" fill="none"/>${t(925,350,'GRID',26)}</g>
 <g class="part" id="bus"><path d="M430 470 H500 M670 470 H725 M855 470 H905" stroke="${LB}" stroke-width="10"/>
  <path class="flow" d="M400 470 H500 M670 470 H725 M855 470 H905" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="ems"><rect x="470" y="40" width="170" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(555,91,'EMS',30)}
  <path class="flow" d="M555 120 V390 M470 80 H230 V150" fill="none" stroke="#F5B800" stroke-width="4" style="--p:1.2s"/></g>`,
 labels:[[700,300,'DC to AC',650,390,'start'],[740,620,'Transformer',790,512,'middle'],[30,740,'Racks of modules',90,640,'start'],[670,90,'Schedules charging',640,80,'start']],
 steps:[['Cells form <b>modules</b>, and modules form <b>racks</b> at about <b>1000 to 1500 V DC</b>.',['racks','cont']],
        ['The <b>BMS</b> watches cell voltage, current and temperature, and opens contactors to protect the cells.',['bms']],
        ['The bidirectional <b>PCS</b> turns DC into AC for the grid. The <b>EMS</b> schedules charge and discharge.',['pcs','bus','tx','grid','ems']]],
 fact:['E = P × t / (DoD × η)','500 kW for 3 h needs about 1.8 MWh nominal.'],
 end:'Parts, chemistries, MW and MWh ratings, applications, safety and a worked sizing example.',
 caption:'How does a grid battery work? Racks, BMS, PCS and EMS store solar power for the evening peak.',
 tags:['#BatteryStorage','#BESS','#RenewableEnergy','#EngineeringStudents','#ZentaEngineering']};
})();
