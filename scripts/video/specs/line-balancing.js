// Video spec for /manufacturing-engineering/line-balancing/. Facts from the article only.
// Three stations as time bars against the 45 s takt line, with the conveyor flowing left to right below.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const base=560, k=380/45;
const st=(id,x,name,tasks,sec)=>{const h=sec*k;return `<g class="part" id="${id}">
 <rect x="${x}" y="${base-h}" width="200" height="${h}" rx="10" fill="${TL}" stroke="${LB}" stroke-width="5"/>
 ${t(x+100,base-h+60,sec+' s',44)}${t(x+100,base-h+110,tasks,28,'middle','#e8fbff')}
 <rect x="${x+15}" y="${base-80}" width="170" height="60" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${t(x+100,base-39,name,30)}</g>`;};
BLUE['line-balancing'] = {
 pill:'MANUFACTURING', title:'How <em>Line Balancing</em> Works',
 svg:`<g class="part" id="takt"><path d="M40 ${base-380}H960" stroke="#f5b800" stroke-width="6" stroke-dasharray="18 12"/>${t(960,base-398,'Takt 45 s',30,'end','#f5b800')}</g>
 ${st('s1',90,'Station 1','A B C E',42)}${st('s2',400,'Station 2','D G',40)}${st('s3',710,'Station 3','F H I',41)}
 <g class="part" id="conv"><path d="M30 ${base+60}H970" stroke="${LB}" stroke-width="10"/>
  <path class="flow" style="--p:1.2s" d="M30 ${base+60}H960" stroke="#fff" stroke-width="5" stroke-dasharray="14 18" marker-end="url(#ahw)"/></g>`,
 labels:[[230,110,'Cycle time limit',330,180,'middle'],[500,715,'Conveyor',500,620,'middle']],
 steps:[['Takt time sets the pace: <b>27,000 s</b> of shift ÷ <b>600 units</b> = <b>45 s</b> per station.',['takt']],
        ['Ranked positional weight packs <b>123 s</b> of work in 9 tasks into <b>3 stations</b>.',['s1','s2','s3']],
        ['Every station stays under takt: <b>42, 40 and 41 s</b>, so line efficiency is <b>91.1 %</b>.',['s1','s2','s3','conv']]],
 fact:['Stations = 123 ÷ 45, rounded up = 3','Work content over cycle time sets the minimum.'],
 end:'Takt time, largest candidate vs ranked positional weight, efficiency, balance delay and smoothness index.',
 caption:'Share the work so every station beats takt: how line balancing works.',
 tags:['#LineBalancing','#TaktTime','#LeanManufacturing','#IndustrialEngineering','#ZentaEngineering']};
})();
