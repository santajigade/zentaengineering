// Video spec for /ship-auxiliary-machinery/. Facts from the article only.
// Three panels. Left: disc stack purifier cross section; dirty oil down the central inlet, clean oil out near the
// centre (top left), water out at the outer edge (top right), sludge at the bowl wall, bowl driven by the spindle.
// Middle: vacuum freshwater generator; jacket water heats the evaporator plates, vapour rises through the demister to
// the seawater cooled condenser, distillate leaves as fresh water, ejector keeps the vacuum.
// Right: two stage reciprocating compressor (large LP, small HP cylinder, pistons 180 degrees apart) charging a
// starting air receiver to 25 to 30 bar.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=`stroke="${LB}" stroke-width="4" fill="none"`;
const fl=(d,c='#fff',p='.9s',w=5)=>`<path class="flow" d="${d}" stroke="${c}" stroke-width="${w}" fill="none" style="--p:${p}"/>`;
let discs='';for(const y of [250,295,340,385]){const k=(y-200)/260*25;discs+=`<path d="M${108-k} ${y} L170 ${y+45} M190 ${y+45} L${252+k} ${y}" stroke="${LB}" stroke-width="4" fill="none"/>`;}
let plates='';for(let x=445;x<570;x+=18)plates+=`<path d="M${x} 500 V600" stroke="${LB}" stroke-width="3"/>`;
let tubes='';for(const y of [175,200,225])tubes+=`<path d="M425 ${y} H575" stroke="#fff" stroke-width="4"/>`;
let mist='';mist=`<rect x="412" y="298" width="176" height="30" fill="#0b2545" stroke="${LB}" stroke-width="3"/>`;for(let x=418;x<584;x+=12)mist+=`<path d="M${x} 300 V326" stroke="${LB}" stroke-width="2"/>`;
BLUE['ship-auxiliary-machinery'] = {
 pill:'MARINE', title:'How Ship <em>Auxiliary Machinery</em> Works',
 svg:`<style>.pa{animation:pa 1.2s ease-in-out infinite alternate}@keyframes pa{from{transform:translateY(0)}to{transform:translateY(60px)}}
 .pb{animation:pa 1.2s ease-in-out infinite alternate;animation-delay:-1.2s}</style>
 <g class="part" id="purifier"><path d="M95 200 L70 460 Q180 535 290 460 L265 200 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>${discs}
  <path d="M170 70 V480 M190 70 V480" ${W}/>
  <g fill="#c98a3a"><circle cx="84" cy="440" r="8"/><circle cx="94" cy="462" r="6"/><circle cx="276" cy="440" r="8"/><circle cx="266" cy="462" r="6"/></g>
  <path d="M172 510 V625" stroke="${LB}" stroke-width="16"/><rect x="115" y="625" width="130" height="70" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(180,670,'Motor')}
  <ellipse class="flow" cx="180" cy="570" rx="52" ry="14" stroke="#fff" stroke-width="4" fill="none" style="--p:.5s"/></g>
 <g class="part" id="poil">${fl('M180 60 V470','#ff9a62')}${fl('M192 135 H315','#4fd06b')}<path d="M315 135 H330" stroke="#4fd06b" stroke-width="5" marker-end="url(#ah)"/>
  ${fl('M262 210 H330',LB)}<path d="M315 210 H330" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  ${txt(200,66,'Oil in',24,'#ff9a62','start')}${txt(330,120,'Clean oil',24,'#4fd06b','end')}${txt(330,194,'Water',24,LB,'end')}</g>
 <g class="part" id="fwg"><rect x="400" y="110" width="200" height="530" rx="30" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="404" y="470" width="192" height="166" rx="24" fill="#1f6fa8" opacity=".55"/>
  <rect x="420" y="160" width="160" height="80" rx="8" fill="none" stroke="${LB}" stroke-width="4"/>${tubes}${mist}
  <rect x="430" y="500" width="140" height="100" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>${plates}
  <path d="M575 110 V90 H645" stroke="${LB}" stroke-width="5" marker-end="url(#ah)" fill="none"/>${txt(645,78,'Vacuum',24,'#fff','end')}
  ${txt(500,690,'Jacket water',24,'#ff9a62')}</g>
 <g class="part" id="fwgflow">${[435,565].map(x=>fl(`M${x} 470 V340`,'#fff','.8s',4)).join('')}
  ${fl('M360 585 H440 V515 H360','#ff9a62','.8s',5)}<path d="M380 515 H350" stroke="#ff9a62" stroke-width="5" marker-end="url(#ah)"/>
  <path d="M420 262 H580" stroke="#fff" stroke-width="5"/>${fl('M580 262 H650','#4fd06b','.8s',5)}<path d="M640 262 H655" stroke="#4fd06b" stroke-width="5" marker-end="url(#ah)"/>
  ${txt(500,420,'Vapour')}</g>
 <g class="part" id="comp"><rect x="690" y="320" width="100" height="160" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="815" y="360" width="60" height="120" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="680" y="480" width="205" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="pa"><rect x="696" y="330" width="88" height="40" rx="4" fill="#fff"/></g><g class="pb"><rect x="821" y="370" width="48" height="36" rx="4" fill="#fff"/></g>
  <g class="spin-cw" style="--p:2.4s"><circle cx="782" cy="525" r="30" fill="none" stroke="#fff" stroke-width="5"/><circle cx="782" cy="503" r="7" fill="#fff"/></g>
  ${txt(740,460,'LP',24)}${txt(845,460,'HP',24)}</g>
 <g class="part" id="receiver"><rect x="895" y="130" width="70" height="500" rx="35" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <text transform="translate(938 380) rotate(-90)" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">25 to 30 bar</text></g>
 <g class="part" id="air">${fl('M690 290 H725 V320',LB,'.8s',4)}${fl('M760 320 V280 H845 V360',LB,'.8s',4)}${fl('M845 360 V230 H895',LB,'.8s',4)}
  ${fl('M930 630 V690 H700','#fff','.8s',5)}<path d="M720 690 H690" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${txt(700,676,'To engines',24,'#fff','start')}</g>
 ${txt(180,745,'PURIFIER',26,LB)}${txt(500,745,'FWG',26,LB)}${txt(830,745,'STARTING AIR',26,LB)}`,
 labels:[[30,40,'Disc stack',120,290,'start'],[470,40,'Condenser',470,160,'middle'],[970,40,'Air receiver',930,130,'end']],
 steps:[['The <b>purifier</b> bowl spins at <b>6000 to 10 000 rpm</b>: water and solids move out, <b>clean oil</b> moves in.',['purifier','poil']],
        ['The <b>freshwater generator</b> runs under <b>vacuum</b>, so engine jacket water boils seawater at <b>40 to 60 °C</b>.',['fwg','fwgflow']],
        ['Two stage <b>air compressors</b> charge the receivers to <b>25 to 30 bar</b> for starting the engines.',['comp','receiver','air']]],
 fact:['Bilge discharge: 15 ppm oil max','Oily water separators treat bilge water under MARPOL Annex I.'],
 end:'Purifiers, freshwater generators, air compressors, pumps, boilers and a purifier sizing example.',
 caption:'Clean fuel, fresh water and starting air: how ship auxiliary machinery keeps the engine room running.',
 tags:['#MarineEngineering','#ShipEngineRoom','#Purifier','#MarineEngineer','#ZentaEngineering']};
})();
