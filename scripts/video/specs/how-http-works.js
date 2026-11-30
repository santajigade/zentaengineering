// Video spec for /how-http-works/. Facts from the article only.
// Browser asks DNS for the IP, then sends the request over TCP and TLS to the server; the response comes back.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="12" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['how-http-works'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>HTTP</em> Works',
 svg:`<g class="part" id="browser"><rect x="50" y="250" width="290" height="240" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M50 295 H340" stroke="${LB}" stroke-width="3"/>${[75,100,125].map(x=>`<circle cx="${x}" cy="273" r="7" fill="${LB}"/>`).join('')}
  <rect x="80" y="320" width="230" height="22" rx="4" fill="${TL}"/><rect x="80" y="360" width="160" height="16" rx="4" fill="#fff" opacity=".6"/><rect x="80" y="390" width="200" height="16" rx="4" fill="#fff" opacity=".6"/><rect x="80" y="420" width="120" height="16" rx="4" fill="#fff" opacity=".6"/></g>
 <g class="part" id="dns"><rect x="400" y="60" width="200" height="100" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,122,'DNS',34)}</g>
 <g class="part" id="dnsq">${fl('M250 245 V110 H392','.9s')}${fl('M500 168 V200 H300 V242','.9s')}</g>
 <g class="part" id="tls"><rect x="472" y="248" width="56" height="42" rx="8" fill="#F5B800"/><path d="M485 248 V236 A15 15 0 0 1 515 236 V248" fill="none" stroke="#F5B800" stroke-width="7"/></g>
 <g class="part" id="req">${fl('M345 340 H672')}${txt(510,330,'GET /index.html',22,'#fff')}</g>
 <g class="part" id="resp">${fl('M672 430 H348')}${txt(510,420,'200 OK',24,'#fff')}</g>
 <g class="part" id="server">${[220,330,440].map(y=>`<rect x="680" y="${y}" width="240" height="96" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/><circle cx="710" cy="${y+48}" r="9" fill="${TL}"/><path d="M740 ${y+48} H890" stroke="${LB}" stroke-width="5"/>`).join('')}</g>`,
 labels:[[90,620,'Browser (client)',195,492,'middle'],[760,100,'DNS resolver',602,110],[548,214,'TLS',528,238],[800,640,'Web server',800,538,'middle']],
 steps:[['The browser asks a <b>DNS</b> resolver for the server\'s <b>IP address</b>, unless it is cached.',['browser','dns','dnsq']],
        ['It opens a <b>TCP connection</b>, secured by <b>TLS</b> for HTTPS, and sends a <b>request</b>: method, path, headers.',['tls','req']],
        ['The server returns a <b>response</b>: a status code such as <b>200 OK</b>, headers and usually a body.',['server','resp']]],
 fact:['HTTPS: port 443','HTTP is stateless. Cookies or tokens keep a user logged in.'],
 end:'Request and response structure, methods, status codes, cookies, caching and HTTP versions.',
 caption:'What happens when you open a URL? DNS, TLS, the HTTP request and the response in one picture.',
 tags:['#HTTP','#WebDevelopment','#ComputerScience','#Networking','#ZentaEngineering']};
})();
