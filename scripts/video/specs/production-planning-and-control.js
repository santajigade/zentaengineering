// Video spec for /manufacturing-engineering/production-planning-and-control/. Facts from the article only.
// The PPC hierarchy top to bottom: forecast, aggregate plan, MPS, MRP, capacity and scheduling, dispatch; BOM and inventory records feed MRP.
// Feedback runs from the shop floor back up to the plan. Right top: the article's shaft MRP example; right bottom: a Gantt chart of the schedule.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const names=['Forecast, orders','Aggregate plan','Master schedule (MPS)','MRP','Capacity, scheduling','Dispatch, shop floor'];
const Y=i=>40+i*118;
let chain='';
names.forEach((n,i)=>{chain+=`<g class="part" id="b${i}"><rect x="90" y="${Y(i)}" width="380" height="86" rx="12" fill="${i<3?TL:(i==3?'#F5B800':NV)}" stroke="${LB}" stroke-width="4"/>${t(280,Y(i)+53,n,28,'middle',i==3?NV:'#fff')}`+
 (i<5?`<path d="M280 ${Y(i)+86} V${Y(i+1)-4}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M280 ${Y(i)+86} V${Y(i+1)-10}" stroke="#fff" stroke-width="3"/>`:'')+`</g>`;});
const box=(id,x,y,w,h,a,b)=>`<g class="part" id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(x+w/2,y+h/2+9,a,26)}${b||''}</g>`;
BLUE['production-planning-and-control'] = {
 pill:'MANUFACTURING', title:'How <em>Production Planning and Control</em> Works',
 svg:`${chain}
 <g class="part" id="fb"><path d="M90 ${Y(5)+43} H40 V${Y(0)+43} H84" fill="none" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M90 ${Y(5)+43} H40 V${Y(0)+43} H78" fill="none" stroke="#fff" stroke-width="3" style="--p:1.2s"/></g>
 ${box('bom',560,300,410,76,'Bill of materials (BOM)',`<path d="M560 338 L476 ${Y(3)+28}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M560 338 L482 ${Y(3)+29}" stroke="#fff" stroke-width="3"/>`)}
 ${box('inv',560,430,410,76,'Inventory records',`<path d="M560 468 L476 ${Y(3)+58}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M560 468 L482 ${Y(3)+57}" stroke="#fff" stroke-width="3"/>`)}
 <g class="part" id="calc"><rect x="530" y="40" width="440" height="214" rx="12" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${t(750,84,'Shaft order (MRP)',28,'middle','#F5B800')}
  ${t(555,134,'Gross: 300 × 2 = 600',26,'start')}${t(555,180,'Net: 600 − 150 − 100 + 50 = 400',24,'start')}${t(555,226,'Release: week 6 − 2 = week 4',24,'start')}</g>
 <g class="part" id="gantt"><rect x="560" y="556" width="410" height="174" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(765,596,'Gantt chart',26)}${t(585,650,'M1',26,'start',LB)}${t(585,706,'M2',26,'start',LB)}
  <rect x="640" y="622" width="130" height="36" rx="6" fill="${TL}"/><rect x="780" y="622" width="165" height="36" rx="6" fill="#fff" opacity=".85"/><rect x="660" y="678" width="200" height="36" rx="6" fill="#fff" opacity=".85"/><rect x="870" y="678" width="75" height="36" rx="6" fill="${TL}"/>
  <path d="M470 ${Y(4)+43} H556" stroke="${LB}" stroke-width="4" stroke-dasharray="8 8"/></g>`,
 labels:[[40,748,'Feedback',40,500,'start']],
 steps:[['<b>Planning</b> turns the forecast into an aggregate plan, then a <b>master production schedule</b>.',['b0','b1','b2']],
        ['<b>MRP</b> explodes the MPS through the <b>bill of materials</b> and nets off inventory.',['b3','bom','inv','calc']],
        ['<b>Control</b> schedules and dispatches the work, and <b>feedback</b> corrects the plan.',['b4','b5','fb','gantt']]],
 fact:['Release 400 shafts in week 4','Net = 600 − 150 − 100 + 50; a 2 week lead time before week 6.'],
 end:'All ten planning and control functions, the MRP formulas, scheduling rules and a worked gearbox shaft example.',
 caption:'How does a factory decide what to make and when? Production planning and control runs from the forecast to the shop floor and back.',
 tags:['#ProductionPlanning','#MRP','#Manufacturing','#OperationsManagement','#ZentaEngineering']};
})();
