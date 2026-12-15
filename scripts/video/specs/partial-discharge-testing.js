// Video spec for /electrical-engineering/partial-discharge-testing/. Facts from the article only.
// Schematic (IEC 60270 loop): HV supply through a filter to the test object Ct; coupling capacitor Ck in parallel,
// detection impedance Zdet in the earth leg of Ck feeding the meter. When the void discharges, Ck resupplies Ct:
// current runs from Ck along the HV lead into Ct, out through earth and back up through Zdet.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['partial-discharge-testing'] = {
 pill:'ELECTRICAL', title:'How <em>Partial Discharge</em> Testing Works',
 svg:`<g class="part" id="supply"><circle cx="110" cy="400" r="72" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M70 400 q20 -40 40 0 t40 0" stroke="#fff" stroke-width="6" fill="none"/>
  <path d="M110 328 V130 H200 M110 472 V690 H700" stroke="${LB}" stroke-width="7" fill="none"/>
  <path d="M655 690 H745 M670 707 H730 M685 724 H715" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="filter"><rect x="200" y="95" width="150" height="70" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(275,140,'FILTER',26)}
  <path d="M350 130 H700" stroke="${LB}" stroke-width="7" fill="none"/></g>
 <g class="part" id="ct"><path d="M440 130 V240 M440 540 V690" stroke="${LB}" stroke-width="7"/>
  <rect x="330" y="240" width="220" height="300" rx="16" fill="${NV}" stroke="${LB}" stroke-width="6"/>${t(440,290,'TEST',26)}${t(440,322,'OBJECT Ct',26)}</g>
 <g class="part" id="void"><ellipse class="pulse" cx="440" cy="420" rx="40" ry="22" fill="#F5B800"/></g>
 <g class="part" id="ck"><path d="M700 130 V285 M700 315 V420" stroke="${LB}" stroke-width="7"/>
  <path d="M640 285 H760 M640 315 H760" stroke="${TL}" stroke-width="12"/></g>
 <g class="part" id="zdet"><rect x="625" y="420" width="150" height="100" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(700,482,'Zdet',28)}
  <path d="M700 520 V690" stroke="${LB}" stroke-width="7"/></g>
 <g class="part" id="meter"><path d="M775 470 H820" stroke="${LB}" stroke-width="6"/>
  <rect x="820" y="420" width="150" height="100" rx="10" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(895,465,'METER',26)}${t(895,498,'pC',26)}</g>
 <g class="part" id="loop"><path class="flow" d="M700 280 V130 H440 V240" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.6s"/>
  <path class="flow" d="M440 540 V690 H700 V525" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.6s"/></g>`,
 labels:[[140,600,'HV supply',110,472,'start'],[255,500,'Void',400,420,'middle'],[865,230,'Ck coupling',765,285,'middle']],
 steps:[['The <b>HV supply</b> stresses the <b>test object Ct</b> through a filter, with a <b>coupling capacitor Ck</b> beside it.',['supply','filter','ct','ck']],
        ['A <b>void</b> discharges. Ck resupplies the charge, and the pulse loop closes through earth and <b>Zdet</b>.',['void','loop','zdet']],
        ['The <b>meter</b> integrates the pulse and reads it as <b>apparent charge</b> in picocoulombs.',['zdet','meter']]],
 fact:['5 pC at 1.73 U0','Cable type tests need 5 pC sensitivity, measured at 1.73 U0 after holding 2 U0 for 10 s.'],
 end:'The IEC 60270 loop, apparent charge, sensor bandwidths and real pass limits for cables.',
 caption:'How partial discharge testing finds silent defects in high voltage insulation.',
 tags:['#PartialDischarge','#HighVoltage','#ElectricalEngineering','#CableTesting','#ZentaEngineering']};
})();
