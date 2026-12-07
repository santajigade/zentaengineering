// Video spec for /safety-engineering/safety-integrity-level/. Facts from the article only.
// SIF: PT-101 on the separator signals the safety PLC, which signals the solenoid on inlet shutdown valve XV-101.
// Process gas flows left to right through the open valve into the vessel. Bottom: SIL bands with RRF (low demand).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const sig=(d)=>`<path d="${d}" stroke="${LB}" stroke-width="6" fill="none"/><path class="flow" d="${d}" stroke="#F5B800" stroke-width="4" fill="none" marker-end="url(#ah)" style="--p:.6s"/>`;
const sil=[['SIL 1','10','100'],['SIL 2','100','1000'],['SIL 3','1000','10 000'],['SIL 4','10 000','100 000']];
BLUE['safety-integrity-level'] = {
 pill:'SAFETY', title:'How a <em>Safety Integrity Level</em> Works',
 svg:`<g class="part" id="proc"><path d="M30 380 H640" stroke="${LB}" stroke-width="36" fill="none"/><path d="M30 380 H640" stroke="${NV}" stroke-width="26" fill="none"/>
  <path class="flow" d="M40 380 H636" stroke="#fff" stroke-width="5" fill="none" style="--p:.9s"/>
  <rect x="640" y="250" width="260" height="290" rx="70" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(770,410,'Separator',28)}
  <path d="M900 300 H970" stroke="${LB}" stroke-width="30"/><path d="M900 300 H970" stroke="${NV}" stroke-width="20"/></g>
 <g class="part" id="valve"><path d="M160 340 L240 420 V340 L160 420 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/><path d="M200 380 V310" stroke="${LB}" stroke-width="6"/>
  ${box(140,250,120,60,TL)}${t(200,290,'SOV',26)}</g>
 <g class="part" id="pt"><path d="M770 250 V208" stroke="${LB}" stroke-width="8"/><circle cx="770" cy="170" r="40" fill="${TL}" stroke="${LB}" stroke-width="5"/>${t(770,180,'PT',28)}</g>
 <g class="part" id="plc">${box(330,60,260,120)}${t(460,112,'Safety PLC',30)}${t(460,150,'trips on high-high',24,'middle','#7fd3ff')}</g>
 <g class="part" id="sig">${sig('M728 150 H598')}${sig('M330 120 H200 V244')}</g>
 <g class="part" id="table">${sil.map(([s,a,b],i)=>{const x=30+i*240;return box(x,566,220,166,i==1?TL:NV)+t(x+110,612,s,32)+t(x+110,656,'RRF '+a,24)+t(x+110,696,'to '+b,24);}).join('')}</g>`,
 labels:[[970,110,'Sensor',805,150,'end'],[460,268,'Logic solver',460,182,'middle'],[40,480,'Final element',190,415,'start']],
 steps:[['A <b>safety instrumented function</b> has a sensor, a logic solver and a final element such as a shutdown valve.',['pt','plc','valve']],
        ['On high-high pressure, <b>PT-101</b> trips the safety PLC, which closes inlet valve <b>XV-101</b> within 5 s.',['pt','sig','plc','valve']],
        ['The <b>SIL</b> says how dependable the function must be: SIL 2 needs a risk reduction of 100 to 1000.',['table']]],
 fact:['RRF = 1 ÷ PFDavg','Four levels, SIL 1 to 4, each a PFDavg band, defined in IEC 61508 and IEC 61511.'],
 end:'SIL bands, SIL determination with LOPA, SIL verification and a worked check of a 1oo1 design against SIL 2.',
 caption:'Safety integrity level explained: how reliable a safety instrumented function must be, from SIL 1 to SIL 4.',
 tags:['#FunctionalSafety','#SIL','#ProcessSafety','#IEC61511','#ZentaEngineering']};
})();
