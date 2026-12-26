// Video spec for /mechanical-engineering/what-is-lmtd/. Facts from the article only.
// Counter flow double pipe cooler: hot oil left to right in the inner tube, water right to left in the annulus. Below: the temperature profiles, gap 75 at the left end and 50 at the right end.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const OIL='#ff7a59', WAT='#7fd3ff';
BLUE['what-is-lmtd'] = {
 pill:'MECHANICAL', title:'How <em>LMTD</em> Works',
 svg:`<g class="part" id="exch"><rect x="130" y="100" width="740" height="190" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="180" y="62" width="44" height="40" fill="${NV}" stroke="${LB}" stroke-width="5"/><rect x="776" y="288" width="44" height="40" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="40" y="168" width="920" height="54" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M60 195H930" stroke="${OIL}" stroke-width="10" marker-end="url(#ah)"/><path class="flow" style="--p:0.9s" d="M60 195H930" stroke="#fff" stroke-width="4" fill="none"/>
  <path d="M850 136H160M850 256H160" stroke="${WAT}" stroke-width="8" marker-end="url(#ah)"/><path class="flow" style="--p:1.1s" d="M850 136H160M850 256H160" stroke="#fff" stroke-width="3" fill="none"/>
  ${T(70,155,'120',28,'start',OIL)}${T(930,155,'70',28,'end',OIL)}${T(860,370,'20 in',28,'middle',WAT)}${T(140,50,'45 out',28,'middle',WAT)}</g>
 <g class="part" id="plot"><path d="M120 400V720H880" stroke="${LB}" stroke-width="4" fill="none"/>
  <path d="M120 416L158 424L196 431L234 439L272 446L310 454L348 461L386 468L424 474L462 481L500 488L538 494L576 500L614 506L652 512L690 518L728 524L766 530L804 535L842 541L880 546" stroke="${OIL}" stroke-width="7" fill="none"/><path class="flow" style="--p:1s" d="M120 416L158 424L196 431L234 439L272 446L310 454L348 461L386 468L424 474L462 481L500 488L538 494L576 500L614 506L652 512L690 518L728 524L766 530L804 535L842 541L880 546" stroke="#fff" stroke-width="3" fill="none"/>
  <path d="M880 676L842 673L804 671L766 668L728 665L690 662L652 659L614 656L576 653L538 650L500 647L462 644L424 640L386 637L348 633L310 630L272 626L234 623L196 619L158 615L120 611" stroke="${WAT}" stroke-width="7" fill="none"/><path class="flow" style="--p:1.2s" d="M880 676L842 673L804 671L766 668L728 665L690 662L652 659L614 656L576 653L538 650L500 647L462 644L424 640L386 637L348 633L310 630L272 626L234 623L196 619L158 615L120 611" stroke="#fff" stroke-width="3" fill="none"/>
  ${T(500,752,'length along exchanger',24,'middle',LB)}</g>
 <g class="part" id="gaps"><path d="M150 424V603M850 554V668" stroke="#f5b800" stroke-width="5" stroke-dasharray="10 8"/>
  <circle class="pulse" cx="150" cy="424" r="10" fill="#f5b800"/><circle class="pulse" cx="150" cy="611" r="10" fill="#f5b800"/>
  <circle class="pulse" cx="850" cy="546" r="10" fill="#f5b800"/><circle class="pulse" cx="850" cy="676" r="10" fill="#f5b800"/>
  ${T(170,525,'ΔT1 = 75',30,'start','#f5b800')}${T(830,620,'ΔT2 = 50',30,'end','#f5b800')}</g>`,
 labels:[[420,40,'Hot oil',420,195,'middle'],[600,370,'Cooling water',600,256,'middle']],
 steps:[['Hot oil and cooling water flow in <b>opposite directions</b>: this is counter flow.',['exch']],
        ['The <b>gap</b> between the streams changes along the length: 75 °C at one end, 50 °C at the other.',['plot','gaps']],
        ['The <b>log mean</b> of the two end gaps, 61.7 °C, sets the duty: <b>Q = U A ΔT<sub>lm</sub></b>.',['gaps','exch']]],
 fact:['(ΔT1 - ΔT2) / ln(ΔT1/ΔT2)','200 kW oil cooler: UA = 3.24 kW/K in counter flow.'],
 end:'Parallel and counter flow compared, UA sizing, the F factor and when to use NTU instead.',
 caption:'Why is the mean temperature difference of a heat exchanger a log mean? LMTD explained.',
 tags:['#HeatTransfer','#LMTD','#HeatExchanger','#MechanicalEngineering','#ZentaEngineering']};
})();
