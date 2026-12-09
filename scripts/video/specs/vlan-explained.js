// Video spec for /telecommunication-engineering/vlan-explained/. Facts from the article only.
// Top: PC1 and PC3 in VLAN 10, PC2 and PC4 in VLAN 20, on access ports of Switch A and Switch B, joined by an 802.1Q trunk.
// A VLAN 10 frame goes PC1 -> Switch A (tag added) -> trunk -> Switch B (tag removed) -> PC3 only.
// Bottom: tagged Ethernet frame with the 4 byte tag after the source MAC, expanded into TPID, PCP, DEI and VID.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const V10=TL, V20='#c77dff';
const pc=(x,c,n,v)=>`<rect x="${x-70}" y="40" width="140" height="92" rx="8" fill="${c}" fill-opacity=".55" stroke="${LB}" stroke-width="4"/>
 <path d="M${x-25} 150 H${x+25} M${x} 132 V150" stroke="${LB}" stroke-width="5"/>${t(x,78,n,26)}${t(x,112,v,24)}`;
const sw=(x1,n)=>`<rect x="${x1}" y="300" width="340" height="90" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${[0,1,2,3,4,5].map(i=>`<rect x="${x1+22+i*50}" y="360" width="34" height="18" rx="3" fill="${LB}" opacity=".5"/>`).join('')}${t(x1+170,345,n,28)}`;
// frame row y 470..550, tag expansion y 640..720
const seg=(x,w,a,b,fill)=>`<rect x="${x}" y="470" width="${w}" height="80" fill="${fill}" stroke="${LB}" stroke-width="3"/>${t(x+w/2,503,a,24)}${t(x+w/2,535,b,24)}`;
const bit=(x,w,a,b)=>`<rect x="${x}" y="640" width="${w}" height="88" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(x+w/2,675,a,24)}${t(x+w/2,709,b,24)}`;
BLUE['vlan-explained'] = {
 pill:'TELECOM', title:'How a <em>VLAN</em> Works',
 svg:`<g class="part" id="pcs"><g>${pc(130,V10,'PC1','VLAN 10')}</g><g>${pc(320,V20,'PC2','VLAN 20')}</g><g>${pc(680,V10,'PC3','VLAN 10')}</g><g>${pc(870,V20,'PC4','VLAN 20')}</g></g>
 <g class="part" id="swA">${sw(40,'Switch A')}</g>
 <g class="part" id="swB">${sw(620,'Switch B')}</g>
 <g class="part" id="acc"><path d="M130 150 V300 M680 150 V300" stroke="${V10}" stroke-width="7"/><path d="M320 150 V300 M870 150 V300" stroke="${V20}" stroke-width="7"/></g>
 <g class="part" id="trunk"><path d="M380 330 H620" stroke="${V10}" stroke-width="8"/><path d="M380 350 H620" stroke="${V20}" stroke-width="8"/></g>
 <g class="part" id="pkt"><path class="flow" d="M150 160 V292" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M384 330 H612" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M700 296 V160" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="frame">${seg(30,140,'Dest','MAC 6 B',NV)}${seg(170,140,'Src','MAC 6 B',NV)}${seg(310,150,'802.1Q','tag 4 B','#F5B800')}${seg(460,120,'Type','2 B',NV)}${seg(580,240,'Payload','up to 1500 B',NV)}${seg(820,150,'FCS','4 B',NV)}</g>
 <g class="part" id="tag"><path d="M310 550 L130 640 M460 550 L870 640" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 6"/>
  ${bit(130,250,'TPID 0x8100','16 bits')}${bit(380,130,'PCP','3 bits')}${bit(510,110,'DEI','1 bit')}${bit(620,250,'VLAN ID','12 bits')}
  <rect x="620" y="640" width="250" height="88" fill="none" stroke="#F5B800" stroke-width="5"/></g>`,
 labels:[[500,230,'Access ports',335,230,'middle'],[500,445,'802.1Q trunk',500,360,'middle']],
 steps:[['A <b>VLAN</b> splits one switched network into separate <b>broadcast domains</b>, so VLAN 10 frames reach only VLAN 10.',['pcs','pkt']],
        ['An <b>access port</b> carries one untagged VLAN. A <b>trunk</b> carries many VLANs, each frame tagged.',['acc','trunk','swA','swB']],
        ['<b>802.1Q</b> adds a 4 byte tag after the source MAC. Its 12 bit <b>VLAN ID</b> allows 1 to 4094.',['frame','tag']]],
 fact:['N = 2<sup>12</sup> - 2 = 4094','The tag raises the maximum Ethernet frame from 1518 to 1522 bytes.'],
 end:'802.1Q tagging, access and trunk ports, VLAN types, inter-VLAN routing and a basic switch configuration.',
 caption:'How does one switch act like many? VLANs, access and trunk ports, and the 4 byte 802.1Q tag explained.',
 tags:['#VLAN','#Networking','#Ethernet','#TelecomEngineering','#ZentaEngineering']};
})();
