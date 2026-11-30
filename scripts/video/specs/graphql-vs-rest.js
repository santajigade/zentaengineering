// Video spec for /computer-science/graphql-vs-rest/. Facts from the article only.
// REST: the client sends 3 separate GET requests (right) to 3 resource URLs; fixed responses come back (left).
// GraphQL: the client sends one query (right) to POST /graphql; resolvers fetch users, posts and comments; one JSON response returns (left).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const req=(d)=>`<path d="${d}" stroke="${LB}" stroke-width="7" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="3.5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>`;
const res=(d)=>`<path d="${d}" stroke="#F5B800" stroke-width="7" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="3.5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>`;
BLUE['graphql-vs-rest'] = {
 pill:'COMPUTER SCIENCE', title:'<em>GraphQL vs REST</em>: How Each API Works',
 svg:`${t(30,70,'REST',34,'start')}${t(30,420,'GraphQL',34,'start')}
 <g class="part" id="restc">${box(30,110,200,220)}${t(130,215,'Client',28)}${t(130,250,'app screen',20)}</g>
 <g class="part" id="rest">${[110,190,270].map((y,i)=>box(560,y,400,60,TL)+t(760,y+39,['GET /users/42','GET /users/42/posts','GET /posts/7/comments'][i],24)).join('')}</g>
 <g class="part" id="restreq">${[110,190,270].map(y=>req(`M230 ${y+18} H552`)+res(`M560 ${y+44} H238`)).join('')}</g>
 <g class="part" id="gqc">${box(30,460,200,220)}${t(130,565,'Client',28)}${t(130,600,'app screen',20)}</g>
 <g class="part" id="gql">${box(400,515,210,110,'#F5B800')}${t(505,562,'POST',26,'middle','#0b2545')}${t(505,598,'/graphql',26,'middle','#0b2545')}</g>
 <g class="part" id="gqreq">${req('M230 545 H392')}${res('M400 595 H238')}${t(315,525,'query',20)}${t(315,640,'JSON',20)}</g>
 <g class="part" id="resolvers">${[440,530,620].map((y,i)=>box(760,y,200,64,TL)+t(860,y+41,['users','posts','comments'][i],24)).join('')}
  ${req('M610 545 L752 474')}${req('M610 570 H752')}${req('M610 595 L752 650')}</g>`,
 labels:[[760,385,'One URL per resource',760,332,'middle'],[505,725,'One endpoint',505,627,'middle'],[860,730,'Resolvers',860,686,'middle']],
 steps:[['A <b>REST</b> API gives each resource its own URL, and the server fixes the shape of each response.',['restc','rest','restreq']],
        ['A <b>GraphQL</b> client sends one query to a <b>single endpoint</b>, naming exactly the fields it wants.',['gqc','gql','gqreq']],
        ['The server runs a <b>resolver</b> for each field and returns JSON in the <b>same shape</b> as the query.',['gql','resolvers']]],
 fact:['7 requests vs 1','One profile screen at 80&nbsp;ms round trip: about 240&nbsp;ms over REST, 80&nbsp;ms with GraphQL.'],
 end:'Endpoints, over-fetching, caching, versioning, errors, a worked request count example and when to use each.',
 caption:'GraphQL or REST? Many resource URLs or one typed endpoint, and what that means for your app.',
 tags:['#GraphQL','#RESTAPI','#WebDevelopment','#ComputerScience','#ZentaEngineering']};
})();
