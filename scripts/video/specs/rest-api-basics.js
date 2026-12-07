// Video spec for /computer-science/rest-api-basics/. Facts from the article only.
// Client (left) sends HTTP requests (methods + URLs) to the REST API server; the server reads and writes the database
// (right) and returns JSON with a status code back to the client. Requests flow left to right, responses right to left.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const req=(d)=>`<path d="${d}" stroke="${LB}" stroke-width="8" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>`;
const res=(d)=>`<path d="${d}" stroke="#F5B800" stroke-width="8" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>`;
const M=[['GET','reads'],['POST','creates'],['PATCH','updates'],['DELETE','removes']];
const U=['/orders','/orders/1001','/orders/1001/items'];
BLUE['rest-api-basics'] = {
 pill:'COMPUTER SCIENCE', title:'How a <em>REST API</em> Works',
 svg:`<g class="part" id="client">${box(30,260,190,240)}
  <rect x="62" y="290" width="126" height="150" rx="10" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(125,375,'App',26)}${t(125,480,'Client',28)}</g>
 <g class="part" id="methods">${M.map(([m,w],i)=>box(250,30+i*70,280,58,TL)+t(272,68+i*70,m,24,'start')+t(510,68+i*70,w,24,'end','#cfe6f5')).join('')}</g>
 <g class="part" id="req">${req('M220 340 H542')}${t(385,385,'request',22,'middle','#cfe6f5')}</g>
 <g class="part" id="api">${box(550,150,250,420)}${t(675,200,'REST API',28)}
  ${U.map((u,i)=>box(565,230+i*80,220,60,TL)+t(675,269+i*80,u,u.length>12?20:24)).join('')}
  ${t(675,520,'stateless',24,'middle','#cfe6f5')}</g>
 <g class="part" id="res">${res('M542 440 H228')}${t(385,485,'JSON + status',22,'middle','#F5B800')}
  ${['200 OK','201 Created','204 No Content','404 Not Found'].map((s,i)=>box(i<2?30+i*230:30+(i-2)*230,i<2?560:640,210,62,NV)+t((i<2?30+i*230:30+(i-2)*230)+105,(i<2?560:640)+40,s,22)).join('')}</g>
 <g class="part" id="db"><path d="M840 290 V470 A60 20 0 0 0 960 470 V290" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <ellipse cx="900" cy="290" rx="60" ry="20" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(900,400,'DB',28)}
  ${req('M800 330 H832')}${res('M840 430 H808')}</g>`,
 labels:[[900,600,'Database',900,492,'middle'],[675,640,'Resources',675,572,'middle']],
 steps:[['A <b>REST API</b> exposes data as <b>resources</b> identified by URLs, such as /orders/1001.',['api']],
        ['The client works on them with <b>HTTP methods</b>: GET reads, POST creates, PATCH updates, DELETE removes.',['client','methods','req']],
        ['The server replies with a <b>status code</b> plus JSON, and keeps <b>no session</b> between requests.',['res','db']]],
 fact:['GET, PUT and DELETE are idempotent','POST is not: a retry could create a second order.'],
 end:'REST constraints, resource URLs, methods, status codes, JSON, retries, versioning, paging and security.',
 caption:'GET reads, POST creates, PATCH updates, DELETE removes. REST API basics in one picture.',
 tags:['#RESTAPI','#WebDevelopment','#Backend','#ComputerScience','#ZentaEngineering']};
})();
