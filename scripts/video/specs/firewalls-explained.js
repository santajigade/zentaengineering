// Video spec for /telecommunication-engineering/firewalls-explained/. Facts from the article only.
// Worked example: firewall between business network 192.168.1.0/24 and control network (PLC 10.10.0.20), historian
// in the DMZ at 172.16.0.10. Rule 1 allow TCP 502 historian to PLC, rule 2 allow TCP 443 office to historian,
// rule 3 deny all. Office to PLC direct is blocked at the firewall.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const pc=(x,y)=>`<rect x="${x}" y="${y}" width="60" height="42" rx="5" fill="${TL}" stroke="${LB}" stroke-width="3"/><path d="M${x+20} ${y+50}h20" stroke="${LB}" stroke-width="6"/>`;
BLUE['firewalls-explained'] = {
 pill:'TELECOM', title:'How a <em>Firewall</em> Works',
 svg:`<g class="part" id="biz">${box(30,200,250,220)}${pc(55,225)}${pc(125,225)}${pc(195,225)}${t(155,330,'Office PCs',28)}${t(155,380,'192.168.1.0/24',24)}</g>
 <g class="part" id="ctl">${box(720,200,250,220)}<rect x="790" y="225" width="110" height="70" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(845,270,'PLC',28)}${t(845,340,'Control',26)}${t(845,385,'10.10.0.20',24)}</g>
 <g class="part" id="dmz">${box(380,570,240,165,'#123f63')}${t(500,612,'DMZ',28,'middle','#F5B800')}${t(500,660,'Historian',28)}${t(500,705,'172.16.0.10',24)}</g>
 <g class="part" id="fw">${box(340,110,320,370,'#3a2230')}
  ${t(500,155,'FIREWALL',30,'middle','#ff8a50')}
  <rect x="360" y="175" width="280" height="160" rx="8" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  ${t(375,215,'1 ALLOW TCP 502',24,'start')}${t(375,262,'2 ALLOW TCP 443',24,'start')}${t(375,309,'3 DENY ALL',24,'start','#ff5a5a')}
  <path d="M360 230H640M360 277H640" stroke="${LB}" stroke-width="2" opacity=".6"/></g>
 <g class="part" id="flows">
  <path d="M280 395H460V570" stroke="${TL}" stroke-width="14" fill="none" opacity=".6"/><path class="flow" d="M280 395H460V562" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.9s"/>
  <path d="M540 570V440H720" stroke="${TL}" stroke-width="14" fill="none" opacity=".6"/><path class="flow" d="M540 570V440H712" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.9s"/>
  ${t(395,383,'443',24,'middle','#F5B800')}${t(600,428,'502',24,'middle','#F5B800')}</g>
 <g class="part" id="deny"><path class="flow" d="M200 200V100H500" stroke="#ff5a5a" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:.9s"/>
  <g class="pulse"><path d="M505 85l30 30M535 85l-30 30" stroke="#ff5a5a" stroke-width="9"/></g></g>`,
 labels:[[30,60,'Business network',120,200,'start'],[970,60,'Control network',880,200,'end'],[30,640,'Industrial DMZ',380,650,'start']],
 steps:[['A firewall checks each connection against an ordered <b>rule set</b>, and the <b>first match</b> decides.',['fw']],
        ['The DMZ historian polls the PLC on <b>TCP 502</b>; office users reach only the historian on <b>TCP 443</b>.',['flows','dmz']],
        ['The last rule is <b>deny all</b>, so nothing passes directly from the business to the control network.',['deny','fw']]],
 fact:['Default deny','Allow only needed traffic; anything not allowed is blocked.'],
 end:'Packet filters, stateful, proxy and next generation firewalls, rule sets, the DMZ and IEC 62443 zones and conduits.',
 caption:'How a firewall works: an ordered rule set, first match wins, and a default deny between office and plant networks.',
 tags:['#Firewall','#NetworkSecurity','#Cybersecurity','#IEC62443','#ZentaEngineering']};
})();
