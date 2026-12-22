// Video spec for /electrical-engineering/what-is-per-unit-system/. Facts from the article only.
// One-line diagram: 11 kV generator, 50 MVA 11/132 kV transformer, 132 kV line j20 ohm, load. Power flows generator to load.
// Zone 1 base 11 kV (Z base 1.21 ohm), zone 2 base 132 kV (Z base 174.24 ohm), common S base 100 MVA.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['what-is-per-unit-system'] = {
 pill:'ELECTRICAL', title:'How the <em>Per Unit System</em> Works',
 svg:`<g class="part" id="z1"><rect x="30" y="140" width="362" height="500" rx="18" fill="${NV}" stroke="${TL}" stroke-width="6"/>${T(211,200,'ZONE 1: 11 kV',34,'middle','#F5B800')}${T(211,600,'Z base = 1.21 Ω',32)}</g>
 <g class="part" id="z2"><rect x="408" y="140" width="562" height="500" rx="18" fill="${NV}" stroke="${LB}" stroke-width="6"/>${T(689,200,'ZONE 2: 132 kV',34,'middle','#F5B800')}${T(689,600,'Z base = 174.24 Ω',32)}</g>
 <g class="part" id="gen"><circle cx="140" cy="390" r="70" fill="${TL}" stroke="#fff" stroke-width="6"/><path d="M100 390 q20 -36 40 0 q20 36 40 0" stroke="#fff" stroke-width="7" fill="none"/>${T(140,500,'Generator',28)}</g>
 <g class="part" id="tx"><path d="M210 390 H330" stroke="${LB}" stroke-width="8"/><circle cx="370" cy="390" r="52" fill="none" stroke="#fff" stroke-width="7"/><circle cx="430" cy="390" r="52" fill="none" stroke="#fff" stroke-width="7"/>${T(400,100,'Transformer 50 MVA, 11/132 kV',30,'middle','#F5B800')}<path d="M400 112 V330" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="line"><path d="M482 390 H860 V470" stroke="${LB}" stroke-width="8" fill="none"/>${T(660,360,'Line j20 Ω',30)}<path d="M830 470 H890 L860 520 Z" fill="#fff"/>${T(815,508,'Load',28,'end')}</g>
 <g class="part" id="flow"><path class="flow" d="M210 390 H330 M482 390 H860 V466" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="sb">${T(500,712,'Common S base = 100 MVA in both zones',34,'middle','#F5B800')}</g>`,
 labels:[],
 steps:[['Choose one <b>S base = 100 MVA</b> for the whole system and the nominal <b>kV</b> of each zone.',['z1','z2','sb']],
        ['Base voltage follows the <b>11/132 kV</b> ratio, so Z base is <b>1.21 Ω</b> and <b>174.24 Ω</b>.',['tx','z1','z2']],
        ['The line becomes <b>20 ÷ 174.24 = 0.1148 pu</b>. No turns ratio is needed after that.',['line','flow']]],
 fact:['Z<sub>base</sub> = V<sub>base</sub>² ÷ S<sub>base</sub>','Per unit impedance is the same on both sides of a transformer.'],
 end:'Base formulas, change of base, a solved 11 kV to 132 kV example and typical per unit values.',
 caption:'Why do transformer nameplates show impedance in percent? The per unit system makes the transformer ratio disappear.',
 tags:['#PerUnitSystem','#PowerSystems','#ElectricalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
