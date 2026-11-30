// Video spec for /data-warehouse-vs-data-lake/. Facts from the article only.
// Sources on the left. Raw files flow into the data lake (top), used by data science and ML.
// Cleaned data passes an ETL or ELT step into the data warehouse (bottom), used by BI dashboards.
// A curated load runs from the lake down to the warehouse.
(()=>{
const txt=(x,y,t,s=22,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='.9s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".5"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const gear=(cx,cy,r)=>{let d='';const n=8;for(let i=0;i<n*2;i++){const a0=(i/(n*2))*2*Math.PI, a1=((i+1)/(n*2))*2*Math.PI, rr=i%2?r:r+10;
  d+=`${i?'L':'M'}${(cx+rr*Math.cos(a0)).toFixed(1)} ${(cy+rr*Math.sin(a0)).toFixed(1)} L${(cx+rr*Math.cos(a1)).toFixed(1)} ${(cy+rr*Math.sin(a1)).toFixed(1)} `;}
  return `<g class="spin-cw" style="--p:4s"><path d="${d}Z" fill="#fff" stroke="${LB}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r*0.4}" fill="${NV}"/></g>`;};
// source icons
const grid=(x,y)=>`<g stroke="${LB}" stroke-width="3" fill="none"><rect x="${x}" y="${y}" width="80" height="54"/><path d="M${x} ${y+18}H${x+80}M${x} ${y+36}H${x+80}M${x+27} ${y}V${y+54}M${x+54} ${y}V${y+54}"/></g>`;
const doc=(x,y)=>`<g stroke="${LB}" stroke-width="3" fill="none"><path d="M${x} ${y}H${x+56}L${x+76} ${y+20}V${y+70}H${x}Z"/><path d="M${x+12} ${y+30}H${x+62}M${x+12} ${y+44}H${x+62}M${x+12} ${y+58}H${x+48}"/></g>`;
const pic=(x,y)=>`<g stroke="${LB}" stroke-width="3" fill="none"><rect x="${x}" y="${y}" width="80" height="60"/><path d="M${x+6} ${y+52}L${x+30} ${y+24}L${x+48} ${y+42}L${x+60} ${y+32}L${x+74} ${y+52}"/><circle cx="${x+62}" cy="${y+16}" r="7"/></g>`;
const file=(x,y)=>`<path d="M${x} ${y}H${x+30}L${x+42} ${y+12}V${y+50}H${x}Z" fill="#fff" stroke="${LB}" stroke-width="3"/>`;
BLUE['data-warehouse-vs-data-lake'] = {
 pill:'AI AND DATA', title:'How <em>Data Warehouses vs Data Lakes</em> Work',
 svg:`<g class="part" id="src">${box(50,140,150,110)}${grid(85,168)}${box(50,325,150,110)}${doc(87,345)}${box(50,510,150,110)}${pic(85,535)}
  <path d="M200 195H235M200 380H235M200 565H235M235 195V565" stroke="${LB}" stroke-width="6" fill="none"/></g>
 <g class="part" id="toLake">${fl('M235 195H332')}</g>
 <g class="part" id="lake">${box(340,110,280,170,TL)}
  <path d="M360 250q20 -14 40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="4" fill="none"/>
  ${file(380,150)}${file(450,150)}${file(520,150)}</g>
 <g class="part" id="ml">${fl('M620 195H742')}${box(750,130,190,130)}
  <g stroke="${LB}" stroke-width="3" fill="none"><path d="M795 165L845 195L795 225M795 165L845 165L895 195L845 225L795 225M845 165L895 195M795 195L845 165M795 195L845 225"/></g>
  <g fill="#fff"><circle cx="795" cy="165" r="9"/><circle cx="795" cy="195" r="9"/><circle cx="795" cy="225" r="9"/><circle cx="845" cy="165" r="9"/><circle cx="845" cy="225" r="9"/><circle cx="895" cy="195" r="9"/></g></g>
 <g class="part" id="etl">${fl('M235 565H252','.6s')}${gear(282,565,22)}${fl('M312 565H332','.6s')}</g>
 <g class="part" id="wh">${box(340,470,280,190,TL)}<path d="M340 470L480 420L620 470" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <g stroke="#fff" stroke-width="3" fill="none"><rect x="380" y="505" width="200" height="120"/><path d="M380 535H580M380 565H580M380 595H580M447 505V625M514 505V625"/></g></g>
 <g class="part" id="bi">${fl('M620 565H742')}${box(750,500,190,130)}
  <g fill="#fff"><rect x="790" y="580" width="26" height="30"/><rect x="830" y="555" width="26" height="55"/><rect x="870" y="530" width="26" height="80"/></g></g>
 <g class="part" id="cur">${fl('M480 282V412','1.2s')}</g>`,
 labels:[[125,95,'Sources',125,138,'middle'],[480,75,'Data lake',480,108,'middle'],[845,95,'Data science, ML',845,128,'middle'],
         [480,715,'Data warehouse',480,662,'middle'],[845,690,'BI dashboards',845,632,'middle'],
         [255,665,'ETL or ELT',280,592,'middle'],[680,350,'Curated load',490,350,'start']],
 steps:[['A <b>data lake</b> keeps raw data of any type as files, with the <b>schema applied on read</b>.',['src','toLake','lake','ml']],
        ['A <b>data warehouse</b> holds cleaned, modelled tables, with the <b>schema applied on write</b>.',['etl','wh','bi']],
        ['Curated data can load from lake to warehouse; a <b>lakehouse</b> serves both from one copy.',['cur']]],
 fact:['40 times less data scanned','A query on Parquet scanned 0.05 TB instead of 2 TB of raw CSV.'],
 end:'A full comparison table, schema on write vs read, a query cost example and the lakehouse.',
 caption:'Data warehouse or data lake? One cleans data before storing it, the other keeps it raw until you read it.',
 tags:['#DataWarehouse','#DataLake','#DataEngineering','#Lakehouse','#ZentaEngineering']};
})();
