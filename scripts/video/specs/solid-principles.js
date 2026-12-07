// Video spec for /computer-science/solid-principles/. Facts from the article only.
// Left: single responsibility, one invoice class split into Calculator, Renderer and Sender.
// Right: dependency inversion, OrderService calls save() on the OrderRepository abstraction;
// SqlOrderRepository or an in-memory fake is injected (implementation arrows point up to the abstraction).
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV,dash='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5" ${dash?'stroke-dasharray="14 10"':''}/>`;
const fl=(d,p='.9s')=>`<path d="${d}" stroke="${LB}" stroke-width="8" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:${p}"/>`;
const tiles=[['S','Single'],['O','Open'],['L','Liskov'],['I','Interface'],['D','Dependency']];
const parts=[[300,'Calculator'],[460,'Renderer'],[620,'Sender']];
BLUE['solid-principles'] = {
 pill:'COMPUTER SCIENCE', title:'How the <em>SOLID Principles</em> Work',
 svg:`<g class="part" id="tiles">${tiles.map(([l,n],k)=>{const x=30+k*192;return box(x,30,172,170,k%2?TL:NV)+t(x+86,120,l,80,'middle',k%2?'#fff':'#F5B800')+t(x+86,172,n,24);}).join('')}</g>
 <g class="part" id="srp">${box(30,410,150,140)}${t(105,470,'Invoice',28)}${t(105,508,'class',26)}
  ${parts.map(([y,n],k)=>fl(`M180 ${440+40*k}L232 ${y+50}`)+box(240,y,230,100,TL)+t(355,y+42,'Invoice',24)+t(355,y+78,n,28)).join('')}</g>
 <g class="part" id="dip">${box(560,300,370,100)}${t(745,362,'OrderService',30)}
  ${fl('M745 400V474','.8s')}
  ${box(560,480,370,110,NV,1)}${t(745,528,'OrderRepository',30)}${t(745,568,'abstraction',24,'middle','#7fd3ff')}
  <path d="M650 640V598M840 640V598" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  ${box(540,640,215,90,TL)}${t(647,678,'SqlOrder',26)}${t(647,712,'Repository',26)}
  ${box(765,640,205,90,TL)}${t(867,678,'In-memory',26)}${t(867,712,'fake',26)}</g>`,
 labels:[[105,640,'One class',105,552,'middle'],[355,260,'One reason to change each',355,298,'middle'],
         [760,252,'High level policy',745,298,'middle']],
 steps:[['<b>SOLID</b> is five guidelines, popularised by Robert C. Martin, for code that is easy to change.',['tiles']],
        ['<b>Single responsibility:</b> split an invoice class so each part has one reason to change.',['srp']],
        ['<b>Dependency inversion:</b> OrderService depends on an abstraction; the database class is injected.',['dip']]],
 fact:['5 principles: S, O, L, I, D','Single responsibility, open closed, Liskov, interface segregation, dependency inversion.'],
 end:'All five principles with Python examples, a ReportService refactoring, cautions and interview questions.',
 caption:'SOLID principles explained: five guidelines for code that stays easy to change.',
 tags:['#SOLID','#SoftwareDesign','#CleanCode','#Programming','#ZentaEngineering']};
})();
