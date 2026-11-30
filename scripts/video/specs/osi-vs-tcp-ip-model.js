// Video spec for /osi-vs-tcp-ip-model/. Facts from the article only.
// Left: OSI seven layers. Right: TCP/IP four layers with the mapping. Send arrow runs down (encapsulation), receive arrow runs up.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1.1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="12" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const Y=n=>90+(7-n)*85; // top of OSI layer n (7 at top)
const osi=[[7,'Application'],[6,'Presentation'],[5,'Session'],[4,'Transport'],[3,'Network'],[2,'Data link'],[1,'Physical']];
const box=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const tcp=[['Application',7,5],['Transport',4,4],['Internet',3,3],['Link',2,1]];
BLUE['osi-vs-tcp-ip-model'] = {
 pill:'TELECOM', title:'How the <em>OSI and TCP/IP</em> Models Compare',
 svg:`<g class="part" id="osi">${osi.map(([n,t])=>box(110,Y(n),310,72,NV)+txt(135,Y(n)+46,n+'  '+t,26,'#fff','start')).join('')}</g>
 <g class="part" id="pdu">${[[4,'Segment'],[3,'Packet'],[2,'Frame']].map(([n,t])=>`<rect x="300" y="${Y(n)+16}" width="108" height="40" rx="8" fill="${TL}"/>`+txt(354,Y(n)+44,t,20,'#fff')).join('')}</g>
 <g class="part" id="tcp">${tcp.map(([t,a,b])=>{const y=Y(a),h=Y(b)+72-Y(a);return box(600,y,300,h,TL)+txt(750,y+h/2+10,t,28,'#fff');}).join('')}</g>
 <g class="part" id="map">${tcp.map(([t,a,b])=>{const y1=Y(a)+36,y2=Y(b)+36,ym=(Y(a)+Y(b)+72)/2;return `<path d="M430 ${y1} H470 V${y2} H430 M470 ${ym} H590" fill="none" stroke="${LB}" stroke-width="3"/>`;}).join('')}</g>
 ${txt(265,70,'OSI: 7 layers',28,'#F5B800')}${txt(750,70,'TCP/IP: 4 layers',28,'#F5B800')}
 <g class="part" id="send">${fl('M65 95 V680')}</g>
 <g class="part" id="recv">${fl('M945 680 V95')}</g>`,
 labels:[[40,730,'Send',65,684,'start'],[960,730,'Receive',945,684,'end']],
 steps:[['The <b>OSI model</b> has <b>seven layers</b>, from physical up to application. It is a reference model.',['osi']],
        ['<b>TCP/IP</b> has <b>four layers</b>: link, internet, transport and application. Real networks run it.',['tcp','map']],
        ['Sending, each layer adds a header: <b>segment</b>, <b>packet</b>, <b>frame</b>, then bits. The receiver reverses it.',['pdu','send','recv']]],
 fact:['7 layers vs 4 layers','OSI is for teaching and troubleshooting; TCP/IP is what the internet runs on.'],
 end:'Every layer, the mapping, encapsulation, a comparison table and a Modbus TCP troubleshooting example.',
 caption:'OSI has seven layers, TCP/IP has four. Here is how they map and how data is wrapped on the way down.',
 tags:['#OSIModel','#TCPIP','#Networking','#Telecom','#ZentaEngineering']};
})();
