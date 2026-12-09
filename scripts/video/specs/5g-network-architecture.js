// Video spec for /telecommunication-engineering/5g-network-architecture/. Facts from the article only.
// UE (phone) > radio > gNB (RU on the mast, DU, CU) > 5G core: control plane functions on a service bus
// (AMF, SMF, PCF, UDM, AUSF, NSSF) and the UPF in the user plane, which forwards data to edge computing and the internet.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,s,f=TL,fs=26)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f}" stroke="${LB}" stroke-width="4"/>${t(x+w/2,y+h/2+9,s,fs)}`;
const nf=['AMF','SMF','PCF','UDM','AUSF','NSSF'];
BLUE['5g-network-architecture'] = {
 pill:'TELECOM', title:'How a <em>5G Network</em> Works',
 svg:`<g class="part" id="ue"><rect x="40" y="420" width="90" height="160" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="54" y="440" width="62" height="105" rx="4" fill="${TL}"/><circle cx="85" cy="562" r="7" fill="${LB}"/>${t(85,625,'UE',28)}</g>
 <g class="part" id="radio">${[40,70,100].map(r=>{const [x1,y1]=P(110,420,r,-80),[x2,y2]=P(110,420,r,-10);return `<path class="pulse" d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" stroke="#F5B800" stroke-width="5" fill="none"/>`;}).join('')}
  <path class="flow" d="M150 380 L236 250" stroke="#F5B800" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:.6s"/></g>
 <g class="part" id="gnb"><path d="M260 640 L290 250 L320 640 Z" fill="none" stroke="${LB}" stroke-width="5"/>
  <path d="M272 470 H308 M278 380 H302" stroke="${LB}" stroke-width="4"/>
  <rect x="240" y="180" width="100" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(290,224,'RU',26)}
  <path d="M320 600 H350" stroke="${LB}" stroke-width="5"/>${box(350,560,100,60,'DU',NV)}${box(350,650,100,60,'CU',NV)}
  <path d="M400 620 V650" stroke="${LB}" stroke-width="5"/>${t(290,140,'gNB',30,'middle','#7fd3ff')}</g>
 <g class="part" id="core"><rect x="480" y="40" width="490" height="420" rx="18" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/>
  ${t(725,85,'5G CORE',28,'middle','#7fd3ff')}
  ${nf.map((n,i)=>box(505+(i%3)*155,110+Math.floor(i/3)*90,135,62,n,i==0||i==1?TL:NV,24)).join('')}
  <path d="M500 300 H950" stroke="#fff" stroke-width="7"/>
  ${nf.map((n,i)=>`<path d="M${572+(i%3)*155} ${172+Math.floor(i/3)*90} V${i<3?200:300}" stroke="#fff" stroke-width="3"/>`).join('')}
  ${t(950,335,'Service bus',24,'end')}</g>
 <g class="part" id="cp"><path class="flow" d="M450 680 H465 V141 H500" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="upf">${box(560,370,170,70,'UPF',TL,28)}<path d="M640 232 V370" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/></g>
 <g class="part" id="dn">${box(510,610,200,80,'EDGE',NV,26)}${box(760,610,200,80,'INTERNET',NV,26)}</g>
 <g class="part" id="up"><path class="flow" d="M450 590 H520 V420 H555" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/>
  <path class="flow" d="M610 445 V605" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/>
  <path class="flow" d="M735 405 H860 V605" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.6s"/></g>`,
 labels:[[40,705,'Phone or sensor',40,520,'start'],[735,580,'User plane',740,405,'middle']],
 steps:[['A <b>UE</b> connects by radio to a <b>gNB</b> base station, split into RU at the mast, DU and CU.',['ue','radio','gnb']],
        ['Control functions such as <b>AMF</b> and <b>SMF</b> share a service bus in the cloud native <b>5G core</b>.',['core','cp']],
        ['The <b>UPF</b> forwards user data to edge computing and the internet, and can sit close to users.',['upf','up','dn']]],
 fact:['mmWave: about 18 dB more loss','At 500 m, 28 000 MHz gives 115.4 dB free space loss and 3500 MHz gives 97.3 dB.'],
 end:'Service types, gNB split, spectrum, path loss, the 5G core functions, slicing, edge computing, NSA and SA.',
 caption:'5G network architecture: from the phone to the gNB to the service based 5G core and the UPF.',
 tags:['#5G','#Telecom','#5GCore','#NetworkSlicing','#ZentaEngineering']};
})();
