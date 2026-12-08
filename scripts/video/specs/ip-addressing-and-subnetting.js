// Video spec for /ip-addressing-and-subnetting/. Facts from the article only.
(()=>{
const tx=(x,y,s,z=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${z}">${s}</text>`;
const bits='11000000101010000000101001001101', w=940/32;
const cells=[...bits].map((b,i)=>{const x=30+i*w;return `<rect x="${x.toFixed(1)}" y="140" width="${w.toFixed(1)}" height="60" fill="${i<26?TL:NV}" stroke="${LB}" stroke-width="${i%8==0?4:1.5}"/>${tx((x+w/2).toFixed(1),180,b,24)}`;}).join('');
const oct=[192,168,10,77].map((v,i)=>`<rect x="${30+i*235}" y="40" width="235" height="86" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${tx(147.5+i*235,100,v,48)}`).join('');
const nb=30+26*w;
const box=(i,a,b,hi)=>{const x=30+i*240;return `<rect x="${x}" y="520" width="220" height="170" rx="12" fill="${hi?TL:NV}" stroke="${hi?'#F5B800':LB}" stroke-width="${hi?6:4}"/>${tx(x+110,590,a,40)}${tx(x+110,645,b,28)}`;};
BLUE['ip-addressing-and-subnetting'] = {
 pill:'TELECOM', title:'How <em>IP Addressing and Subnetting</em> Work',
 svg:`<g class="part" id="addr">${oct}</g>
 <g class="part" id="bits">${cells}<rect x="30" y="140" width="940" height="60" fill="none" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="brk"><path d="M32 212V226H${nb-3}V212" fill="none" stroke="${TL}" stroke-width="5"/><path d="M${nb+3} 212V226H968V212" fill="none" stroke="#F5B800" stroke-width="5"/>
  ${tx(800,330,'/26 = 255.255.255.192',30)}</g>
 <g class="part" id="router"><rect x="420" y="360" width="160" height="70" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${tx(500,405,'Router',28)}</g>
 <g class="part" id="subnets"><path d="M500 430V470M140 520V470H860V520M380 470V520M620 470V520" fill="none" stroke="${LB}" stroke-width="5"/>
  ${box(0,'.0','/26')}${box(1,'.64/26','PC .77',1)}${box(2,'.128','/26')}${box(3,'.192','/26')}
  <path d="M500 430V470H380V520" fill="none" stroke="#F5B800" stroke-width="10" opacity=".6"/><path class="flow" d="M500 430V470H380V515" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>`,
 labels:[[410,268,'Network: 26 bits',400,226,'start'],[960,268,'Host: 6 bits',966,226,'end'],[40,340,'Octet',147,200,'start'],[390,748,'PC subnet',382,692,'start']],
 steps:[['An IPv4 address is <b>32 bits</b>, written as four octets: 192.168.10.77.',['addr','bits']],
        ['Prefix <b>/26</b> (mask 255.255.255.192) keeps 26 <b>network bits</b> and leaves 6 <b>host bits</b>.',['bits','brk']],
        ['Borrowing 2 bits splits 192.168.10.0/24 into four /26 subnets; the PC is on <b>.64/26</b>.',['router','subnets']]],
 fact:['2<sup>6</sup> − 2 = 62 usable hosts','Network and broadcast addresses are not given to devices.'],
 end:'IPv4 format, CIDR prefixes, masks, private ranges, host counts, IPv6 basics and a worked /26 example.',
 caption:'How do subnets work? IPv4 bits, /26 masks and host counts in 22 seconds.',
 tags:['#Subnetting','#IPAddress','#Networking','#CCNA','#ZentaEngineering']};
})();
