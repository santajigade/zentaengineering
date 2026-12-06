// Video spec for /telecommunication-engineering/router-vs-switch/. Facts from the article only.
// Worked example: PC 1 (192.168.10.15/24) sends to the HMI (192.168.20.30/24). Switch A forwards by MAC to the router (gateway .10.1),
// the router reads the destination IP and sends a new frame out of its 192.168.20.1 interface, switch B delivers it to the HMI port.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const sw=(x,n,tx)=>`<rect x="${x}" y="340" width="380" height="95" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(tx,375,'SWITCH '+n,26)}
 ${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${x+42+i*39}" y="392" width="28" height="24" rx="3" fill="${NV}" stroke="#fff" stroke-width="2"/>`).join('')}`;
const dev=(cx,s)=>`<path d="M${cx} 435 V560" stroke="${LB}" stroke-width="5"/><rect x="${cx-70}" y="560" width="140" height="95" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 <rect x="${cx-25}" y="655" width="50" height="12" fill="${LB}"/>${t(cx,617,s,26)}`;
BLUE['router-vs-switch'] = {
 pill:'TELECOM', title:'How a <em>Router</em> and a <em>Switch</em> Work',
 svg:`<g class="part" id="router"><path d="M420 200 L300 340 M580 200 L700 340" stroke="${LB}" stroke-width="6"/>
  <rect x="370" y="40" width="260" height="160" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(500,95,'ROUTER',30)}${t(500,132,'Layer 3: IP',26,'middle','#7fd3ff')}
  ${t(362,236,'.10.1',24,'end','#7fd3ff')}${t(675,236,'.20.1',24,'start','#7fd3ff')}</g>
 <g class="part" id="swA">${sw(50,'A',220)}</g>
 <g class="part" id="swB">${sw(570,'B',810)}</g>
 <g class="part" id="devA">${dev(140,'PC 1')}${dev(340,'PC 2')}${t(240,715,'192.168.10.0/24',26,'middle','#7fd3ff')}</g>
 <g class="part" id="devB">${dev(660,'HMI')}${dev(860,'PLC')}${t(760,715,'192.168.20.0/24',26,'middle','#7fd3ff')}</g>
 <g class="part" id="pkt1"><path class="flow" d="M160 556 V452 H300 L414 214" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="pkt2"><path class="flow" d="M440 160 H560 V214 L680 360 V552" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/></g>`,
 labels:[[355,120,'Routing table',370,120,'end'],[960,120,'MAC address table',900,338,'end']],
 steps:[['A <b>switch</b> connects devices in one network and forwards each frame by <b>MAC address</b>.',['swA','devA']],
        ['PC 1 sends data for another subnet to its gateway, the <b>router</b>, which reads the <b>destination IP</b>.',['pkt1','router']],
        ['The router sends it on in a <b>new frame</b>, and <b>switch B</b> delivers it to the HMI port by MAC.',['pkt2','swB','devB']]],
 fact:['Switch: layer 2, router: layer 3','IP addresses stay the same end to end; MAC addresses change at the router.'],
 end:'MAC learning, routing tables, VLANs, layer 3 switches, redundancy and where to place each device.',
 caption:'Router vs switch: switches forward by MAC inside a network, routers forward by IP between networks.',
 tags:['#Networking','#Router','#Switch','#Ethernet','#ZentaEngineering']};
})();
