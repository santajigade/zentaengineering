// Video spec for /manufacturing-engineering/metal-3d-printing/. Facts from the article only.
// Side section of a laser powder bed fusion (L-PBF) machine: fibre laser, galvo mirror steering the beam down through
// the chamber window onto the melt pool, argon flowing across the bed from inlet (right) to outlet (left).
// Below the bed: feed piston (rises), build piston with part and build plate (lowers), overflow bin.
// Cycle (6 s): the recoater sweeps powder left to right from the feed over the build area to the overflow and returns
// while the beam is off; then the beam scans and the melt pool glows.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const PW='#c9b48a';
BLUE['metal-3d-printing'] = {
 pill:'MANUFACTURING', title:'How <em>Metal 3D Printing</em> Works',
 svg:`<style>.m3rc{animation:m3rc 6s ease-in-out infinite}@keyframes m3rc{0%{transform:translateX(0)}25%{transform:translateX(560px)}35%,100%{transform:translateX(0)}}
 .m3bm{animation:m3bm 6s linear infinite}@keyframes m3bm{0%,35%{opacity:0}38%,97%{opacity:1}100%{opacity:0}}</style>
 <g class="part" id="laser"><rect x="30" y="40" width="250" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${txt(155,96,'Fibre laser',28)}
  <rect x="470" y="50" width="110" height="70" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M500 105 L550 65" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>
 <g class="part" id="chamber"><path d="M120 470 V446 M120 414 V190 H490 M560 190 H900 V414 M900 446 V470" fill="none" stroke="${LB}" stroke-width="6"/>
  <rect x="490" y="182" width="70" height="16" fill="${LB}" fill-opacity=".5" stroke="${LB}" stroke-width="3"/>
  <path d="M120 470 H160 M380 470 H420 M740 470 H770 M890 470 H900" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="gas"><path d="M970 430 H900" stroke="${LB}" stroke-width="12"/><path d="M120 430 H40" stroke="${LB}" stroke-width="12"/>
  <path class="flow" d="M960 430 H50" stroke="#7fffd4" stroke-width="5" fill="none" style="--p:1.1s" marker-end="url(#ah)"/>
  ${txt(760,398,'Argon flow',24,'middle','#7fffd4')}</g>
 <g class="part" id="feed"><path d="M160 470 V730 M380 730 V470" stroke="${LB}" stroke-width="6" fill="none"/>
  <rect x="163" y="472" width="214" height="150" fill="${PW}" fill-opacity=".8"/><rect x="163" y="622" width="214" height="18" fill="#9fb3c8"/>
  <path d="M270 640 V730" stroke="#9fb3c8" stroke-width="18"/><path class="flow" d="M230 715 V655" stroke="#fff" stroke-width="6" style="--p:1s" marker-end="url(#ahw)"/></g>
 <g class="part" id="build"><path d="M420 470 V730 M740 730 V470" stroke="${LB}" stroke-width="6" fill="none"/>
  <rect x="423" y="472" width="314" height="190" fill="${PW}" fill-opacity=".8"/>
  <path d="M525 472 H635 L665 650 H495 Z" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(580,620,'Part',26)}
  <rect x="423" y="650" width="314" height="16" fill="#9fb3c8"/><rect x="423" y="666" width="314" height="16" fill="#6f8399"/>
  <path d="M580 682 V730" stroke="#9fb3c8" stroke-width="18"/><path class="flow" d="M690 690 V725" stroke="#fff" stroke-width="6" style="--p:1s" marker-end="url(#ahw)"/></g>
 <g class="part" id="overflow"><path d="M770 470 V730 H890 V470" stroke="${LB}" stroke-width="6" fill="none"/>
  <rect x="773" y="680" width="114" height="47" fill="${PW}" fill-opacity=".8"/></g>
 <g class="part" id="recoater"><g class="m3rc"><rect x="168" y="420" width="22" height="48" rx="4" fill="#fff"/>
  <rect x="140" y="410" width="60" height="14" rx="4" fill="#fff"/></g></g>
 <g class="part" id="beam"><g class="m3bm"><path class="flow" d="M280 85 H515" stroke="#ff5a4f" stroke-width="7" style="--p:.6s"/>
  <path class="flow" d="M525 85 L590 466" stroke="#ff5a4f" stroke-width="7" style="--p:.6s"/>
  <circle class="pulse" cx="590" cy="472" r="14" fill="#F5B800" stroke="#ff5a4f" stroke-width="4"/></g></g>`,
 labels:[[690,50,'Galvo mirror',575,78,'start'],[60,300,'Recoater',172,418,'start'],[640,330,'Melt pool',592,462,'start'],
         [40,560,'Feed powder',190,560,'start'],[960,600,'Build piston',732,674,'end']],
 steps:[['A <b>recoater</b> spreads a thin powder layer, 20 to 100 µm, from the feed supply over the build area.',['recoater','feed']],
        ['Galvo mirrors steer the <b>laser</b> along each cross section, melting powder and fusing it to the layer below.',['laser','beam']],
        ['<b>Argon</b> sweeps away spatter, the <b>build piston</b> drops one layer and the cycle repeats.',['gas','build']]],
 fact:['E = P / (v h t)','200 W, 1000 mm/s, 0.1 mm hatch and 0.03 mm layers give 66.7 J/mm³.'],
 end:'L-PBF and EBM, supports, post-processing, materials, defects and an energy density and build time example.',
 caption:'Recoater, laser and build piston: how laser powder bed fusion builds metal parts layer by layer.',
 tags:['#Metal3DPrinting','#AdditiveManufacturing','#PowderBedFusion','#ManufacturingEngineering','#ZentaEngineering']};
})();
