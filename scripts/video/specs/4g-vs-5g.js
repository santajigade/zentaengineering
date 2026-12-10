// Video spec for /telecommunication-engineering/4g-vs-5g/. Facts from the article only.
// Top: downlink path in each generation, internet or data network to core to base station to phone
// (4G: EPC with MME, S-GW, P-GW and eNB; 5G: 5GC with AMF, SMF, UPF and gNB). Radio waves leave the mast.
// Bottom: maximum carrier bandwidths drawn to scale: LTE 20 MHz, NR FR1 100 MHz, NR FR2 400 MHz.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const phone=(y)=>`<rect x="40" y="${y-50}" width="56" height="100" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="50" y="${y-36}" width="36" height="66" rx="3" fill="${TL}"/>`;
const mast=(x,y,n)=>`<path d="M${x-30} ${y+60}L${x} ${y-50}L${x+30} ${y+60}M${x-20} ${y+20}H${x+20}" fill="none" stroke="${LB}" stroke-width="5"/>
  <path class="pulse" d="M${x-28} ${y-60}a40 40 0 0 0 0 40M${x-44} ${y-72}a58 58 0 0 0 0 64" fill="none" stroke="#fff" stroke-width="4"/>${t(x+48,y+60,n,26,'start')}`;
const row=(y,id,bs,core,fns,net)=>`<g class="part" id="${id}">${phone(y)}${mast(250,y,bs)}
  <rect x="420" y="${y-62}" width="250" height="124" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(545,y-14,core,30)}${t(545,y+30,fns,24,'middle',LB)}
  <rect x="770" y="${y-45}" width="200" height="90" rx="45" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(870,y+9,net,24)}
  <path class="flow" d="M770 ${y}H674M420 ${y}H290M215 ${y}H104" fill="none" stroke="#fff" stroke-width="6" style="--p:.8s" marker-end="url(#ahw)"/></g>`;
const bar=(id,y,w,name,val,inside)=>`<g class="part" id="${id}">${t(30,y+31,name,26,'start')}
  <rect x="170" y="${y}" width="${w}" height="44" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  ${inside?t(170+w/2,y+31,val,26):t(185+w,y+31,val,26,'start','#F5B800')}</g>`;
BLUE['4g-vs-5g'] = {
 pill:'TELECOM', title:'How <em>4G and 5G</em> Compare',
 svg:`${row(130,'lte','eNB','EPC','MME S-GW P-GW','Internet')}${row(360,'nr','gNB','5GC','AMF SMF UPF','Data network')}
 <path d="M30 495H970" stroke="${LB}" stroke-width="2" stroke-dasharray="8 8" opacity=".6"/>
 ${bar('bar1',525,40,'LTE','20 MHz',0)}${bar('bar2',600,200,'NR FR1','100 MHz',0)}${bar('bar3',675,800,'NR FR2','400 MHz',1)}`,
 labels:[[30,40,'4G LTE',60,80,'start'],[30,270,'5G NR',60,310,'start'],[970,555,'Carrier width to scale',900,675,'end']],
 steps:[['4G LTE sends data on fixed <b>15 kHz</b> OFDM subcarriers in carriers up to <b>20 MHz</b>, via the EPC core.',['lte','bar1']],
        ['5G NR scales spacing as <b>15 kHz × 2<sup>μ</sup></b>, with carriers up to 100 MHz in FR1 and 400 MHz in FR2.',['nr','bar2','bar3']],
        ['The <b>5G core</b> separates control from user plane, enabling <b>network slices</b> and edge computing.',['nr']]],
 fact:['20 Gbit/s and 1 ms','IMT-2020 targets: 20 Gbit/s peak downlink, 1 ms URLLC latency.'],
 end:'Waveforms, numerology, bandwidth, coding, core network, NSA and SA, and a worked occupied bandwidth example.',
 caption:'4G vs 5G: same OFDM roots, but NR adds flexible numerology, carriers up to 400 MHz and a cloud based core.',
 tags:['#5G','#4G','#LTE','#Telecom','#ZentaEngineering']};
})();
