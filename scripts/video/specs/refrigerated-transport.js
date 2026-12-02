// Video spec for /agricultural-engineering/refrigerated-transport/. Facts from the article only.
// Side cutaway of a reefer container with bottom air delivery: the evaporator fan pushes cold supply air down and
// along the T-floor (left to right), it rises through the gaps between cargo stacks, and warmer return air flows back
// along the ceiling (right to left) above the load line into the evaporator coil. Compressor and condenser outside.
(()=>{
const HOT='#ff9d3d', BR='#c98a3a', CO='#9fe3ff';
const fan=(cx,cy,r,p)=>`<circle cx="${cx}" cy="${cy}" r="${r+4}" fill="${NV}" stroke="${LB}" stroke-width="3"/><g class="spin-cw" style="--p:${p}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none"/>
  ${[0,90,180,270].map(a=>`<ellipse cx="${cx}" cy="${cy-r*.52}" rx="${r*.2}" ry="${r*.44}" fill="#fff" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r*.16}" fill="${LB}"/>`;
const stacks=[[250,140],[420,140],[590,140],[760,140]];
const gaps=[400,570,740,915];
BLUE['refrigerated-transport'] = {
 pill:'AGRICULTURAL', title:'How <em>Refrigerated Transport</em> Works',
 svg:`<g class="part" id="box"><rect x="220" y="180" width="720" height="440" fill="${LB}" opacity=".08"/>
  <rect x="220" y="160" width="720" height="20" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="920" y="160" width="20" height="460" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="220" y="620" width="720" height="20" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="unit"><rect x="40" y="160" width="180" height="480" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M120 160V640" stroke="${LB}" stroke-width="3"/>
  <rect x="140" y="196" width="64" height="120" rx="4" fill="${NV}" stroke="${LB}" stroke-width="3"/>${[214,236,258,280,302].map(y=>`<path d="M146 ${y}H198" stroke="${LB}" stroke-width="3"/>`).join('')}
  ${fan(172,400,26,'.5s')}${fan(80,300,28,'.6s')}
  <rect x="52" y="500" width="56" height="70" rx="12" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="floor"><rect x="222" y="588" width="696" height="30" fill="${NV}" stroke="${LB}" stroke-width="2"/>
  ${Array.from({length:12},(_,i)=>240+i*58).map(x=>`<path d="M${x} 618V594M${x-12} 594H${x+12}" stroke="${LB}" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="cargo">${stacks.map(([x,w])=>`<rect x="${x}" y="320" width="${w}" height="266" fill="${BR}" stroke="${LB}" stroke-width="3"/>${[386,452,518].map(y=>`<path d="M${x} ${y}H${x+w}" stroke="${LB}" stroke-width="2"/>`).join('')}`).join('')}</g>
 <g class="part" id="line"><path d="M222 300H918" stroke="#e5654f" stroke-width="4" stroke-dasharray="16 10"/></g>
 <g class="part" id="supply"><path d="M172 430V603H905" stroke="${CO}" stroke-width="8" fill="none"/>
  <path class="flow" d="M172 430V603H905" stroke="#fff" stroke-width="4" fill="none" style="--p:.8s"/></g>
 <g class="part" id="rise">${gaps.map(x=>`<path d="M${x} 590V336" stroke="${CO}" stroke-width="7" marker-end="url(#ah)"/><path class="flow" d="M${x} 590V340" stroke="#fff" stroke-width="3" style="--p:.9s"/>`).join('')}</g>
 <g class="part" id="ret"><path d="M905 300V230H214" stroke="${HOT}" stroke-width="8" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M905 300V230H214" stroke="#fff" stroke-width="3" fill="none" style="--p:.8s"/>
  <path d="M172 320V368" stroke="${HOT}" stroke-width="7" marker-end="url(#ah)"/><path class="flow" d="M172 320V368" stroke="#fff" stroke-width="3" style="--p:.6s"/></g>`,
 labels:[[130,100,'Evaporator',172,196,'middle'],[700,272,'Return air, warmer',700,234,'middle'],[330,276,'Load line',330,300,'middle'],
  [560,700,'Supply air along the T-floor',560,618,'middle'],[60,700,'Compressor',80,570,'start'],[940,700,'Cargo',850,560,'end']],
 steps:[['The reefer unit blows cold <b>supply air</b> under the load through the <b>T-floor</b>.',['unit','supply','floor']],
        ['The air <b>rises through the gaps</b> in the load and picks up heat on its way.',['cargo','rise']],
        ['<b>Return air</b> flows back along the ceiling, above the <b>load line</b>, to the evaporator.',['ret','line','unit']]],
 fact:['W = K × S × ΔT','ATP asks for useful capacity of at least 1.75 × W.'],
 end:'Air flow, ATP classes, loading rules and a worked truck capacity example.',
 caption:'How does a reefer keep food cold? Bottom air delivery, ATP classes and loading rules explained.',
 tags:['#ColdChain','#Refrigeration','#ReeferContainer','#AgriculturalEngineering','#ZentaEngineering']};
})();
