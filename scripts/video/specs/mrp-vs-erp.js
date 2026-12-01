// Video spec for /mrp-vs-erp/. Facts from the article only.
// Outer dashed ring: ERP modules on one database (sales, finance, HR at top; warehouse, production, purchasing at bottom).
// Inside: MRP takes master schedule, bill of materials and inventory records, nets and offsets, and sends planned orders
// to production and purchasing, planned costs to finance; production receipts update the warehouse.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const fl=(d,p='.9s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".5"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const gear=(cx,cy,r)=>{let d='';const n=8;for(let i=0;i<n*2;i++){const a0=(i/(n*2))*2*Math.PI, a1=((i+1)/(n*2))*2*Math.PI, rr=i%2?r:r+12;
  d+=`${i?'L':'M'}${(cx+rr*Math.cos(a0)).toFixed(1)} ${(cy+rr*Math.sin(a0)).toFixed(1)} L${(cx+rr*Math.cos(a1)).toFixed(1)} ${(cy+rr*Math.sin(a1)).toFixed(1)} `;}
  return `<g class="spin-cw" style="--p:4s"><path d="${d}Z" fill="#fff" stroke="${LB}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r*0.4}" fill="${NV}"/></g>`;};
BLUE['mrp-vs-erp'] = {
 pill:'MANUFACTURING', title:'How <em>MRP</em> Works Inside <em>ERP</em>',
 svg:`<g class="part" id="erp"><rect x="20" y="20" width="960" height="720" rx="26" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="16 10"/>
  ${box(60,50,240,90)}${txt(180,105,'Sales')}${box(380,50,240,90)}${txt(500,105,'Finance')}${box(700,50,240,90)}${txt(820,105,'HR')}
  ${box(60,600,240,90)}${txt(180,655,'Warehouse')}${box(380,600,240,90)}${txt(500,655,'Production')}${box(700,600,240,90)}${txt(820,655,'Purchasing')}</g>
 <g class="part" id="mrp"><rect x="60" y="190" width="880" height="340" rx="18" fill="${NV}" fill-opacity=".55" stroke="${TL}" stroke-width="4"/></g>
 <g class="part" id="inputs">${box(100,215,200,70,TL)}${txt(200,260,'MPS')}${box(100,325,200,70,TL)}${txt(200,370,'BOM')}${box(100,435,200,70,TL)}${txt(200,480,'Stock')}
  ${fl('M180 140V207','.8s')}${fl('M180 600V513','.8s')}</g>
 <g class="part" id="engine">${fl('M300 250H350V320H392','.8s')}${fl('M300 360H392','.8s')}${fl('M300 470H350V400H392','.8s')}
  ${box(400,280,220,160)}${txt(510,318,'MRP',28)}${gear(510,382,30)}</g>
 <g class="part" id="orders">${fl('M620 360H712','.8s')}${box(720,320,180,80,TL)}${txt(810,370,'Orders')}</g>
 <g class="part" id="links">${fl('M770 400V560H500V592','1.1s')}${fl('M850 400V592','.9s')}${fl('M500 280V148','.9s')}${fl('M380 645H308','1.1s')}</g>`,
 labels:[[510,505,'Net and offset',510,442,'middle'],[810,290,'Planned orders',810,320,'middle'],
         [580,230,'Costs',504,230,'start'],[330,585,'Receipts',344,640,'middle']],
 steps:[['MRP takes the <b>master schedule</b>, <b>bill of materials</b> and <b>inventory records</b>.',['mrp','inputs']],
        ['It nets requirements and offsets by lead time to give <b>planned order releases</b>.',['engine','orders']],
        ['<b>ERP</b> links MRP with sales, purchasing, finance, HR and inventory on <b>one database</b>.',['erp','links']]],
 fact:['Release 50 wheels in week 2','Gross 160 minus 110 available, offset by a 2 week lead time.'],
 end:'A comparison table, MRP II history, ISA-95 levels and a worked MRP netting example.',
 caption:'MRP or ERP? MRP plans materials; ERP runs the whole business on one database with MRP inside it.',
 tags:['#MRP','#ERP','#ProductionPlanning','#ManufacturingEngineering','#ZentaEngineering']};
})();
