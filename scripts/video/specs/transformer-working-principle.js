// Video spec for /transformer-working-principle/. Facts from the article only.
// Core type single phase transformer: primary N1 on the left limb from the AC supply, secondary N2 (fewer turns, step down) on the right limb to a lamp.
// The flux is alternating, so it is shown pulsing round the core with a snapshot direction, not as a steady flow.
(()=>{
const txt=(x,y,t,s=28,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const coil=(cx,ys)=>ys.map(y=>`<rect x="${cx-62}" y="${y-11}" width="124" height="22" rx="11" fill="#c98a3a" stroke="#fff" stroke-width="2.5"/>`).join('');
const prim=Array.from({length:10},(_,i)=>232+i*33), sec=Array.from({length:5},(_,i)=>262+i*58);
BLUE['transformer-working-principle'] = {
 pill:'ELECTRICAL', title:'How a <em>Transformer</em> Works',
 svg:`<g class="part" id="core"><path d="M250 110H750V650H250Z M330 190V570H670V190Z" fill="${TL}" fill-rule="evenodd" stroke="${LB}" stroke-width="4"/>
  ${[270,290,310].map(x=>`<path d="M${x} 112V648" stroke="${LB}" stroke-width="1.5" opacity=".45"/>`).join('')}${[690,710,730].map(x=>`<path d="M${x} 112V648" stroke="${LB}" stroke-width="1.5" opacity=".45"/>`).join('')}</g>
 <g class="part" id="supply"><path d="M228 232H100V325 M228 529H100V435" fill="none" stroke="${LB}" stroke-width="6"/>
  <circle cx="100" cy="380" r="55" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M68 380C80 350 92 350 100 380S120 410 132 380" fill="none" stroke="#fff" stroke-width="5"/>
  ${txt(192,392,'V1',30)}</g>
 <g class="part" id="prim">${coil(290,prim)}</g>
 <g class="part" id="flux"><g class="pulse"><path d="M290 150H710V610H290Z" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="18 12"/>
  <path d="M480 150H520" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/><path d="M710 360V400" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <path d="M520 610H480" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/><path d="M290 400V360" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
  ${txt(500,400,'Φ',80,'#fff')}</g>
 <g class="part" id="sec">${coil(710,sec)}</g>
 <g class="part" id="load"><path d="M772 262H900V335 M772 494H900V425" fill="none" stroke="${LB}" stroke-width="6"/>
  <circle cx="900" cy="380" r="45" fill="${NV}" stroke="#F5B800" stroke-width="4"/><path d="M880 400L890 362L900 398L910 362L920 400" fill="none" stroke="#F5B800" stroke-width="4"/>
  ${txt(814,392,'V2',30)}</g>`,
 labels:[[500,50,'Laminated core',500,108,'middle'],[40,175,'AC supply',85,326,'start'],[975,175,'Load',900,334,'end'],
         [500,500,'Flux',500,606,'middle'],[300,730,'Primary N1',290,563,'middle'],[700,730,'Secondary N2',710,505,'middle']],
 steps:[['An <b>alternating voltage V1</b> on the primary drives a small magnetising current.',['supply','prim']],
        ['This current sets up an <b>alternating flux</b> in the laminated core, and almost all of it stays in the core.',['core','flux']],
        ['The same flux links the secondary and <b>induces E2</b>. This is <b>mutual induction</b>.',['sec','load']]],
 fact:['E = 4.44 f N Φ<sub>m</sub>','V1 / V2 = N1 / N2 = I2 / I1. Frequency stays the same; no operation on steady DC.'],
 end:'Construction, the EMF equation, turns ratio, losses and a 230 V to 24 V worked example.',
 caption:'How does a transformer change voltage with no moving parts? Mutual induction and E = 4.44 f N Φm in 20 seconds.',
 tags:['#Transformer','#ElectricalEngineering','#MutualInduction','#EngineeringStudents','#ZentaEngineering']};
})();
