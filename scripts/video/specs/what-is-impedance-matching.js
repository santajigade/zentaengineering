// Video spec for /electronics-engineering/what-is-impedance-matching/. Facts from the article only.
// Schematic: 50 ohm source (generator plus Rs), shunt capacitor across the source side, series inductor,
// 10 ohm load. Current loop drawn clockwise: out of the generator top, along the top wire, through the load, back.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const coil='c0 -50 50 -50 50 0 c0 -50 50 -50 50 0 c0 -50 50 -50 50 0 c0 -50 50 -50 50 0';
BLUE['what-is-impedance-matching'] = {
 pill:'ELECTRONICS', title:'How <em>Impedance Matching</em> Works',
 svg:`<g class="part" id="wires"><path d="M90 335 V180 H170 M290 180 H520 M720 180 H850 V320 M850 480 V610 H90 V435" stroke="${LB}" stroke-width="8" fill="none"/>
  <circle cx="400" cy="180" r="12" fill="${LB}"/><circle cx="400" cy="610" r="12" fill="${LB}"/></g>
 <g class="part" id="source"><circle cx="90" cy="385" r="50" fill="${NV}" stroke="${LB}" stroke-width="7"/>
  <path d="M62 385 c9 -24 19 -24 28 0 s19 24 28 0" stroke="#fff" stroke-width="6" fill="none"/>
  <rect x="170" y="155" width="120" height="50" rx="6" fill="${NV}" stroke="${LB}" stroke-width="6"/>${t(230,190,'50 Ω',28)}</g>
 <g class="part" id="cap"><path d="M400 180 V375 M400 415 V610" stroke="${LB}" stroke-width="8"/>
  <path d="M340 375 H460 M340 415 H460" stroke="#fff" stroke-width="10"/>${t(480,405,'C',30,'start')}</g>
 <g class="part" id="ind"><path d="M520 180 ${coil}" stroke="#fff" stroke-width="9" fill="none"/>${t(620,240,'L',30)}</g>
 <g class="part" id="load"><rect x="820" y="320" width="60" height="160" rx="6" fill="${TL}" stroke="${LB}" stroke-width="6"/>${t(800,410,'10 Ω',30,'end')}</g>
 <g class="part" id="flow"><path class="flow" d="M90 335 V180 H170 M290 180 H520 ${coil} H850 V320 M850 480 V610 H90 V435" stroke="#F5B800" stroke-width="4" fill="none" style="--p:.8s"/></g>`,
 labels:[[40,80,'Source, 50 Ω',200,155,'start'],[960,80,'Series L, 31.8 nH',660,140,'end'],[300,720,'Shunt C, 63.7 pF',370,420,'start'],[960,720,'Load, 10 Ω',860,485,'end']],
 steps:[['A <b>10 Ω load</b> on a <b>50 Ω source</b> reflects part of every wave: VSWR 5, only <b>55.6 %</b> delivered.',['source','load']],
        ['The <b>series inductor</b> steps the 10 Ω up to <b>50 Ω</b>, with +j25 Ω of reactance left in parallel.',['ind','load']],
        ['The <b>shunt capacitor</b> cancels that reactance, so at <b>100 MHz</b> the source sees 50 Ω.',['cap','flow']]],
 fact:['Q = √(50 / 10 − 1) = 2','Series reactance 20 Ω and shunt reactance 25 Ω at 100 MHz.'],
 end:'Γ, VSWR and return loss, the L-network design rule, a 60 to 140 MHz sweep and low-pass vs high-pass.',
 caption:'Why does a 10 ohm load waste power on a 50 ohm source? See how a two part L-network fixes it.',
 tags:['#ImpedanceMatching','#RFEngineering','#ElectronicsEngineering','#VSWR','#ZentaEngineering']};
})();
