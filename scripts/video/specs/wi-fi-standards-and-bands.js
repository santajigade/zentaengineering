// Video spec for /telecommunication-engineering/wi-fi-standards-and-bands/. Facts from the article only.
// Top: 2.4 GHz band 2400 to 2483.5 MHz, channels 1 to 13 at 2412 + 5(n-1) MHz, each about 20 MHz wide;
// 1, 6 and 11 are the only non-overlapping channels. Bottom: same access point, free space range at 5.5 GHz
// is 2.4 / 5.5 = 0.44 of the range at 2.4 GHz (about 7.2 dB extra loss). Waves move outwards from the AP.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X=f=>60+(f-2400)*880/84, S=880/84*10, B=330;
const arc=(n,pk)=>{const c=X(2412+5*(n-1));return `M${(c-S).toFixed(1)} ${B}Q${c.toFixed(1)} ${2*pk-B} ${(c+S).toFixed(1)} ${B}`;};
const clean=[1,6,11], R0=190, R24=930, R55=R0+0.44*(R24-R0);
const fl=(y,x2,p)=>`<path d="M${R0} ${y}H${x2}" stroke="${TL}" stroke-width="14" opacity=".7"/><path class="flow" d="M${R0} ${y}H${x2}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['wi-fi-standards-and-bands'] = {
 pill:'TELECOM', title:'How <em>Wi-Fi Standards and Bands</em> Work',
 svg:`<g class="part" id="chan">${[...Array(13)].map((_,k)=>k+1).filter(n=>!clean.includes(n)).map(n=>`<path d="${arc(n,190)}" stroke="${LB}" stroke-width="3" fill="none" opacity=".75"/>`).join('')}
  ${clean.map(n=>`<path d="${arc(n,90)}" stroke="#F5B800" stroke-width="6" fill="${TL}" fill-opacity=".55"/>`).join('')}
  ${clean.map(n=>t(X(2412+5*(n-1)),290,n,34)).join('')}
  <path d="M40 ${B}H960" stroke="${LB}" stroke-width="5"/>
  ${[2400,2483.5].map(f=>`<path d="M${X(f)} ${B}V${B+14}" stroke="${LB}" stroke-width="5"/>`).join('')}
  ${t(X(2400),372,'2400 MHz',24,'start')}${t(X(2483.5),372,'2483.5 MHz',24,'end')}</g>
 <g class="part" id="ap"><rect x="40" y="520" width="120" height="90" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(100,578,'AP',34)}
  <path d="M70 520V470M130 520V470" stroke="${LB}" stroke-width="7"/><circle cx="70" cy="466" r="8" fill="#fff"/><circle cx="130" cy="466" r="8" fill="#fff"/>
  <g class="pulse"><circle cx="100" cy="495" r="9" fill="#F5B800"/></g></g>
 <g class="part" id="range">${t(R0,478,'2.4 GHz: 100% range',28,'start')}${fl(500,R24-8,'.9s')}
  ${t(R0,640,'5.5 GHz: about 44%',28,'start')}${fl(662,R55.toFixed(0),'.9s')}
  <path d="M${R55.toFixed(0)} 690V720M${R24} 528V720" stroke="${LB}" stroke-width="4" stroke-dasharray="8 8"/>
  ${t((R55+R24)/2,700,'+7.2 dB loss',30,'middle','#ff8a50')}</g>`,
 labels:[[180,70,'Channels 1, 6, 11',X(2412),95,'middle'],[760,70,'Overlapping channels',X(2472),192,'middle'],[100,420,'Access point',100,482,'middle']],
 steps:[['Wi-Fi standards are <b>IEEE 802.11</b> generations: Wi-Fi 4, 5, 6/6E and 7, in 2.4, 5 and 6 GHz.',['ap','chan']],
        ['In 2.4 GHz, 20 MHz channels sit 5 MHz apart, so only <b>1, 6 and 11</b> do not overlap.',['chan']],
        ['Higher frequency loses more: from 2.4 to 5.5 GHz, free space range drops to about <b>44%</b>.',['ap','range']]],
 fact:['ΔL = 20 log₁₀(f₂ ÷ f₁)','2.4 to 5.5 GHz adds about 7.2 dB of free space loss.'],
 end:'Every generation from 802.11b to Wi-Fi 7, OFDMA, MIMO, the three bands, security and network planning.',
 caption:'Wi-Fi standards and bands: Wi-Fi 4 to 7, why only channels 1, 6 and 11, and why 5 GHz reaches less far.',
 tags:['#WiFi','#WiFi7','#Wireless','#Networking','#ZentaEngineering']};
})();
