// Video spec for /sql-vs-nosql/. Facts from the article only.
// An application sends queries along two paths. Top: relational table (id, name, city) on one bigger server (scale up).
// Bottom: the four NoSQL families, data spread over a cluster of nodes (scale out).
// Quorum: N = 3 replicas, a write is acknowledged by W = 2 (nodes 1 and 2), a read waits for R = 2 (nodes 2 and 3); they overlap in node 2.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fam=(x,y,name,icon)=>`<rect x="${x}" y="${y}" width="160" height="130" rx="14" fill="${TL}" stroke="${LB}" stroke-width="4"/>${icon}${txt(x+80,y+112,name,24)}`;
const srv=(x,y,w,h,n)=>{let l='';for(let i=1;i<=n;i++)l+=`<path d="M${x+14} ${y+i*h/(n+1)}H${x+w-30}" stroke="${LB}" stroke-width="4"/><circle cx="${x+w-18}" cy="${y+i*h/(n+1)}" r="5" fill="#F5B800"/>`;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${l}`;};
const badge=(x,y,t)=>`<rect x="${x-24}" y="${y-22}" width="48" height="44" rx="10" fill="#F5B800"/>${txt(x,y+10,t,28,NV)}`;
const N=[752,842,932];
BLUE['sql-vs-nosql'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>SQL and NoSQL</em> Databases Compare',
 svg:`<g class="part" id="app"><rect x="30" y="300" width="160" height="150" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>${txt(110,385,'App',32)}
  <path d="M190 340H240V170H292 M190 410H240V580H292" fill="none" stroke="${LB}" stroke-width="10" opacity=".35"/>
  <path class="flow" d="M190 340H240V170H292" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>
  <path class="flow" d="M190 410H240V580H292" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/></g>
 <g class="part" id="sql"><rect x="300" y="50" width="340" height="250" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="300" y="50" width="340" height="56" rx="12" fill="${TL}"/><path d="M390 50V300 M530 50V300 M300 106H640 M300 171H640 M300 236H640" stroke="${LB}" stroke-width="3"/>
  ${txt(345,88,'id',24)}${txt(460,88,'name',24)}${txt(585,88,'city',24)}
  ${[138,203,268].map(y=>`<path d="M325 ${y}H365 M415 ${y}H505 M555 ${y}H615" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/>`).join('')}</g>
 <g class="part" id="big">${srv(750,60,180,240,5)}<path class="pulse" d="M955 280V80" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="nosql">
  ${fam(300,420,'Key-value',`${txt(380,482,'k : v',30,'#fff')}`)}
  ${fam(480,420,'Document',`${txt(560,484,'{ }',36,'#fff')}`)}
  ${fam(300,580,'Column',`<path d="M340 600h80v50h-80z M367 600v50 M393 600v50 M340 625h80" fill="none" stroke="#fff" stroke-width="3"/>`)}
  ${fam(480,580,'Graph',`<path d="M520 640L560 608L600 640L560 650" fill="none" stroke="#fff" stroke-width="3"/><circle cx="520" cy="640" r="8" fill="#fff"/><circle cx="560" cy="608" r="8" fill="#fff"/><circle cx="600" cy="640" r="8" fill="#fff"/><circle cx="560" cy="650" r="6" fill="#fff"/>`)}
  <path class="flow" d="M646 575H700" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/></g>
 <g class="part" id="nodes">${N.map(x=>srv(x-40,480,80,200,2)).join('')}</g>
 <g class="part" id="quorum">${badge(N[0],448,'W')}${badge(N[1],448,'W')}<rect x="${N[1]-44}" y="476" width="88" height="208" rx="12" fill="none" stroke="#F5B800" stroke-width="5"/>
  ${badge(N[1],652,'R')}${badge(N[2],652,'R')}</g>`,
 labels:[[470,372,'Fixed schema',470,302,'middle'],[840,372,'Scale up',840,302,'middle'],[842,740,'Scale out',842,686,'middle']],
 steps:[['<b>SQL</b> keeps data in <b>tables</b> with a fixed schema, joins and <b>ACID</b> transactions, scaling up.',['sql','big']],
        ['<b>NoSQL</b> uses key-value, document, column-family or graph models and <b>scales out</b> across servers.',['nosql','nodes']],
        ['With N = 3 copies, a write needs <b>W = 2</b> replicas and a read <b>R = 2</b>, so they always overlap.',['quorum']]],
 fact:['R + W > N','Every read quorum then shares at least 1 replica with the latest write.'],
 end:'Data models, schema, ACID vs BASE, CAP, a quorum example, one order modelled both ways and when to use each.',
 caption:'Tables and joins, or flexible models that scale out: how SQL and NoSQL databases compare.',
 tags:['#SQL','#NoSQL','#Database','#ComputerScience','#ZentaEngineering']};
})();
