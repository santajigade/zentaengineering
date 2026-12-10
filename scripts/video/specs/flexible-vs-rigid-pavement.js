// Video spec for /civil-engineering/flexible-vs-rigid-pavement/. Facts from the article only.
// Left: flexible pavement (bituminous surface, granular base, sub-base, subgrade), load spreads grain to grain in a
// narrow cone, so subgrade pressure is high and concentrated. Right: rigid pavement (PQC slab with joint and dowel,
// DLC base, sub-base, subgrade), slab bends like a plate and spreads the load wide, so subgrade pressure is low.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wheel=cx=>`<circle cx="${cx}" cy="192" r="56" fill="${NV}" stroke="${LB}" stroke-width="6"/><circle cx="${cx}" cy="192" r="22" fill="${TL}" stroke="${LB}" stroke-width="4"/><path class="flow" d="M${cx} 40V126" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:.8s"/>`;
const L=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" fill-opacity="${o}" stroke="${LB}" stroke-width="3"/>`;
BLUE['flexible-vs-rigid-pavement'] = {
 pill:'CIVIL', title:'How <em>Flexible and Rigid Pavements</em> Work',
 svg:`<g class="part" id="flex">${L(30,250,440,40,'#2a2f38')}${L(30,290,440,80,TL,.55)}${L(30,370,440,70,TL,.3)}${L(30,440,440,290,NV)}
  ${t(45,279,'Bituminous surface',24,'start')}${t(45,340,'Granular base',24,'start')}${t(45,415,'Granular sub-base',24,'start')}${t(45,715,'Subgrade soil',26,'start')}</g>
 <g class="part" id="rigid">${L(530,250,440,100,'#8fa3b8',.55)}${L(530,350,440,50,TL,.45)}${L(530,400,440,40,TL,.25)}${L(530,440,440,290,NV)}
  <path d="M900 250V350" stroke="#fff" stroke-width="4" stroke-dasharray="10 6"/><rect x="860" y="293" width="80" height="14" rx="7" fill="#fff"/>
  ${t(660,300,'Concrete slab',28)}${t(750,385,'Dry lean concrete',24)}${t(750,428,'Sub-base',24)}${t(955,715,'Subgrade soil',26,'end')}</g>
 <g class="part" id="loadF">${wheel(380)}
  <path d="M360 250L290 440H470L400 250Z" fill="#F5B800" fill-opacity=".22" stroke="#F5B800" stroke-width="3"/>
  <path class="flow" d="M365 255L305 435M380 255V435M395 255L455 435" stroke="#fff" stroke-width="4" style="--p:1s"/>
  <path d="M290 445Q380 640 470 445" fill="#ff8a50" fill-opacity=".45" stroke="#ff8a50" stroke-width="4"/>
  ${t(190,590,'High pressure',26,'middle','#ff8a50')}</g>
 <g class="part" id="loadR">${wheel(660)}
  <path class="flow" d="M660 338Q600 342 545 344M660 338Q800 342 955 344" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/>
  <path d="M545 445Q750 520 955 445" fill="#F5B800" fill-opacity=".4" stroke="#F5B800" stroke-width="4"/>
  ${t(750,580,'Low, wide pressure',26,'middle','#F5B800')}</g>`,
 labels:[[30,60,'Flexible',120,250,'start'],[970,60,'Rigid',955,250,'end']],
 steps:[['A <b>flexible pavement</b> passes wheel load down grain to grain, spreading it slowly layer by layer.',['flex','loadF']],
        ['A <b>rigid</b> concrete slab bends like a plate and spreads load wide, so subgrade pressure stays low.',['rigid','loadR']],
        ['Flexible thickness is set by <b>subgrade strength</b> and traffic; rigid by concrete <b>flexural strength</b>.',['flex','rigid']]],
 fact:['About 20 vs 30 years','Typical IRC design periods: flexible about 20, rigid about 30.'],
 end:'Layers, load transfer, design to IRC:37 and IRC:58, cost, joints, failures and a worked concrete quantity example.',
 caption:'Flexible vs rigid pavement: grain to grain load spreading against a stiff concrete slab that spreads load wide.',
 tags:['#Pavement','#HighwayEngineering','#CivilEngineering','#Concrete','#ZentaEngineering']};
})();
