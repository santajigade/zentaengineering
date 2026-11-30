// Video spec for /telecommunication-engineering/what-is-a-vpn/. Facts from the article only.
// Client -> encrypted tunnel across the internet -> gateway -> server on the office LAN (plain).
// Below: ESP tunnel mode packet with AES-GCM: outer IP 20 B, SPI+Seq 8 B, IV 8 B, original packet (encrypted), pad + 2 B trailer, ICV 16 B.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const seg=[[30,110,'Outer IP','20 B',NV],[140,110,'SPI+Seq','8 B',NV],[250,70,'IV','8 B',NV],[320,230,'Original packet','encrypted',TL],[550,100,'Trailer','pad + 2 B',TL],[650,80,'ICV','16 B',NV]];
BLUE['what-is-a-vpn'] = {
 pill:'TELECOM', title:'How a <em>VPN</em> Works',
 svg:`<g class="part" id="net"><rect x="260" y="60" width="480" height="300" rx="24" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/>${t(500,105,'Untrusted internet',26)}</g>
 <g class="part" id="client">${box(30,140,200,150)}${t(130,210,'Client',30)}${t(130,245,'VPN app',22)}</g>
 <g class="part" id="tunnel"><rect x="230" y="185" width="540" height="60" rx="30" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M236 215 H762" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="gw">${box(770,140,200,150,'#F5B800')}${t(870,210,'Gateway',28,'middle','#0b2545')}${t(870,245,'decrypts',22,'middle','#0b2545')}</g>
 <g class="part" id="lan"><path d="M870 290 V412" stroke="${LB}" stroke-width="7" fill="none"/><path class="flow" d="M870 290 V412" stroke="#fff" stroke-width="3.5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  ${box(780,420,180,120)}${t(870,472,'Server',28)}${t(870,505,'office LAN',20)}</g>
 <g class="part" id="pkt">${seg.map(([x,w,a,b,f])=>`<rect x="${x}" y="470" width="${w}" height="90" fill="${f}" stroke="${LB}" stroke-width="4"/>`+t(x+w/2,508,a,21)+t(x+w/2,540,b,18)).join('')}
  <path d="M320 578 V592 H650 V578" stroke="${TL}" stroke-width="5" fill="none"/></g>`,
 labels:[[500,320,'Encrypted tunnel',500,247,'middle'],[485,660,'Encrypted part',485,594,'middle'],[110,430,'ESP tunnel packet',85,468,'start']],
 steps:[['The VPN app <b>encrypts</b> the whole packet and wraps it in a new <b>outer IP header</b> addressed to the gateway.',['client','tunnel','pkt']],
        ['Routers on the internet see only the two <b>public addresses</b>. The private packet stays hidden inside.',['net','tunnel']],
        ['The <b>gateway</b> checks the integrity tag and sequence number, decrypts, then forwards the packet to the LAN.',['gw','lan']]],
 fact:['1446 B max packet','Largest inner packet for IPsec with AES-GCM on a 1500&nbsp;B path. MSS 1406&nbsp;B, 96.4&nbsp;% efficient.'],
 end:'Tunnel and transport modes, remote access vs site-to-site, IPsec, TLS and WireGuard, and a worked MTU example.',
 caption:'What a VPN really does to your packets: encrypt, wrap, tunnel, unwrap.',
 tags:['#VPN','#NetworkSecurity','#IPsec','#WireGuard','#ZentaEngineering']};
})();
