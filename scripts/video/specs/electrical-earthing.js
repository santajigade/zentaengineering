// Video spec for /electrical-earthing/. Facts from the article only.
// TN-S earth fault: source winding with its star point earthed through an electrode. Line (L) runs through a fuse
// into an appliance with an earthed metal case; neutral (N) returns from the load; a separate protective conductor
// (PE) joins the case to the earthed star point. At 3 s the L conductor touches the case (fault). The fault current
// loops star point > winding > L > fuse > fault > case > PE > star point. At 12 s the fuse opens and current stops.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=`stroke="${LB}" stroke-width="5" fill="none"`;
let coil='M130 210';for(let i=0;i<4;i++){coil+=` a14 14 0 0 1 0 28`;}
BLUE['electrical-earthing'] = {
 pill:'ELECTRICAL', title:'How <em>Electrical Earthing</em> Works',
 svg:`<style>.ef1{animation:ef1 22s linear both}@keyframes ef1{0%,13.2%{opacity:0}14%,54.2%{opacity:1}55%,100%{opacity:0}}
 .ef2{animation:ef2 22s linear both}@keyframes ef2{0%,54.2%{opacity:1}55%,100%{opacity:0}}
 .ef3{animation:ef3 22s linear both}@keyframes ef3{0%,54.2%{opacity:0}55%,100%{opacity:1}}</style>
 <g class="part" id="ground"><path d="M30 600 H970" stroke="#c98a3a" stroke-width="6"/>
  ${[60,140,220,300,380,460,540,620,700,780,860,940].map(x=>`<path d="M${x} 606 l-22 22" stroke="#c98a3a" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="source"><rect x="40" y="150" width="180" height="230" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="${coil}" stroke="#fff" stroke-width="6" fill="none"/><path d="M130 322 V330" stroke="#fff" stroke-width="6"/>
  <circle cx="130" cy="340" r="10" fill="#fff"/></g>
 <g class="part" id="earth"><path d="M130 340 V600" ${W}/><rect x="120" y="600" width="20" height="125" fill="#fff" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="case"><rect x="580" y="110" width="370" height="410" rx="18" fill="${TL}" stroke="${LB}" stroke-width="6"/>
  <path d="M780 230 l18 9 l-36 18 l36 18 l-36 18 l36 18 l-18 9" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>
  ${txt(870,300,'Load',26,'#fff')}</g>
 <g class="part" id="wires"><path d="M130 210 V180 H300 M400 180 H780 V230 M780 330 V340 H130" ${W}/>
  ${txt(470,168,'L',28)}${txt(470,328,'N',28)}</g>
 <g class="part" id="fuse"><rect x="300" y="160" width="100" height="40" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="ef2" d="M304 180 H396" stroke="#fff" stroke-width="5"/>
  <path class="ef3" d="M304 180 H335 M365 180 H396" stroke="#fff" stroke-width="5"/></g>
 <g class="part" id="pe"><path d="M130 450 H584" stroke="#4fd06b" stroke-width="7" fill="none"/>${txt(470,436,'PE',28,'#4fd06b')}
  <circle cx="130" cy="450" r="9" fill="#4fd06b"/><circle cx="584" cy="450" r="9" fill="#4fd06b"/></g>
 <g class="part" id="fault"><g class="ef1"><path d="M680 180 L696 160 L668 140 L686 113" stroke="#F5B800" stroke-width="6" fill="none" stroke-linejoin="round"/>
  <path class="flow" d="M130 340 V180 H680 L696 160 L668 140 L686 113 H584 V450 H132 V340" fill="none" stroke="#fff" stroke-width="4" style="--p:.7s"/></g></g>`,
 labels:[[40,90,'Source',100,150,'start'],[350,90,'Fuse',350,158,'middle'],[700,60,'Fault',684,112,'start'],
         [960,570,'Metal case',900,522,'end'],[220,530,'Protective earth',300,454,'start'],[230,690,'Earth electrode',142,680,'start']],
 steps:[['A live conductor touches the <b>metal case</b>. Unearthed, the case would rise to a <b>dangerous voltage</b>.',['fault','case']],
        ['The <b>protective conductor</b> carries the fault current back to the <b>earthed star point</b> of the source.',['pe','earth','source']],
        ['The large fault current blows the <b>fuse</b> or trips the breaker, within <b>0.4 s</b> in a TN system.',['fuse']]],
 fact:['TN 0.4 s, TT 0.2 s','Maximum disconnection times for final circuits up to 32 A at 230 V.'],
 end:'Why we earth, TN, TT and IT systems, disconnection times, earth electrodes, step and touch voltage and testing.',
 caption:'The green and yellow wire has one job: how electrical earthing keeps a fault from becoming a shock.',
 tags:['#ElectricalEarthing','#Grounding','#ElectricalSafety','#ElectricalEngineering','#ZentaEngineering']};
})();
