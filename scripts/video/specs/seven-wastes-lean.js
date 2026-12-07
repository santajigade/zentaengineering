// Video spec for /manufacturing-engineering/seven-wastes-lean/. Facts from the article only.
// TIMWOOD wastes on top; a three step process line where parts are transported left to right with WIP
// inventory piling between steps; a lead time bar where value added time (6 of 1680 min) is a sliver.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const W=[['T','Transport'],['I','Inventory'],['M','Motion'],['W','Waiting'],['O','Overproduction'],['O','Overprocessing'],['D','Defects']];
const xs=W.map((_,i)=>90+i*136.7);
const move=(d)=>`<path d="${d}" stroke="${LB}" stroke-width="8" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:1.1s"/>`;
const tri=(cx)=>`<path d="M${cx} 352 L${cx+48} 436 H${cx-48} Z" fill="#F5B800" stroke="${LB}" stroke-width="4"/>${t(cx,425,'I',36,'middle','#0b2545')}`;
BLUE['seven-wastes-lean'] = {
 pill:'MANUFACTURING', title:'How the <em>Seven Wastes</em> Work in Lean',
 svg:`<g class="part" id="wastes">${W.map(([l,n],i)=>`<circle cx="${xs[i]}" cy="78" r="44" fill="${i==4?TL:NV}" stroke="${LB}" stroke-width="5"/>${t(xs[i],92,l,40)}${t(xs[i],i%2?196:162,n,24)}`).join('')}</g>
 <g class="part" id="line">${box(30,262,230,84,TL)}${t(145,314,'Cut',30)}${box(385,262,230,84,TL)}${t(500,314,'Machine',30)}${box(740,262,230,84,TL)}${t(855,314,'Assemble',30)}
  ${move('M262 286 H378')}${move('M617 286 H733')}</g>
 <g class="part" id="wip">${tri(322)}<g class="pulse">${tri(678)}</g></g>
 <g class="part" id="time"><rect x="30" y="520" width="940" height="84" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(427,574,'Lead time 1680 min',30)}
  ${[250,605,958].map(x=>`<rect class="pulse" x="${x-4}" y="514" width="8" height="96" fill="#F5B800"/>`).join('')}
  ${t(500,660,'PCE = 6 ÷ 1680 = 0.36%',30,'middle','#7fd3ff')}</g>`,
 labels:[[160,480,'WIP inventory',300,412,'middle'],[970,720,'Value added 6 min',958,612,'end']],
 steps:[['Lean calls anything the customer will not pay for <b>waste</b> (muda). Remember the seven as <b>TIMWOOD</b>.',['wastes']],
        ['Parts carried between steps and piles of <b>WIP inventory</b> between them add cost but no value.',['line','wip']],
        ['Value adding time is a sliver of lead time: <b>6 min</b> out of <b>1680 min</b>, a PCE of only 0.36%.',['time']]],
 fact:['Takt time = 60 s per part','Available working time over demand: 25 200 s ÷ 420 parts per day.'],
 end:'Each of the seven wastes with its remedies, the eighth waste, takt time and process cycle efficiency for a machining cell.',
 caption:'The seven wastes of lean manufacturing (TIMWOOD): transport, inventory, motion, waiting, overproduction, overprocessing and defects.',
 tags:['#LeanManufacturing','#SevenWastes','#Muda','#ContinuousImprovement','#ZentaEngineering']};
})();
