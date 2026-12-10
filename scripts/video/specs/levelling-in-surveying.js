// Video spec for /levelling-in-surveying/. Facts from the article only (worked example: BM RL 100.000, BS 1.525, FS on A 2.150).
// Side view: benchmark staff on the left (higher ground), auto level on a tripod, staff on point A (lower ground).
// Horizontal line of sight at HI. Scale 160 px per metre for the staff readings.
(()=>{
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const LS=200, S=160, XB=170, XA=830, GB=LS+1.525*S, GA=LS+2.150*S; // GB 444, GA 544
const staff=(x,g)=>{let t='';for(let y=g;y>110;y-=20){const h=Math.min(20,y-110);t+=`<rect x="${x-14}" y="${y-h}" width="28" height="${h}" fill="${(Math.round((g-y)/20)%2)?NV:'#fff'}"/>`;}
 return `<rect x="${x-16}" y="108" width="32" height="${g-108}" fill="none" stroke="#F5B800" stroke-width="4"/>`+t;};
const dim=(x,y2,t,a)=>`<path d="M${x} ${LS+4} V${y2-4}" stroke="#fff" stroke-width="4" marker-start="url(#ah)" marker-end="url(#ah)"/>`+txt(a=='start'?x+14:x-14,(LS+y2)/2+10,t,26,'#fff',a);
BLUE['levelling-in-surveying'] = {
 pill:'CIVIL', title:'How <em>Levelling in Surveying</em> Works',
 svg:`<g class="part" id="ground"><path d="M30 ${GB-8} L${XB} ${GB} L500 494 L${XA} ${GA} L970 ${GA+8} V730 H30 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M30 712 H970" stroke="${LB}" stroke-width="3" stroke-dasharray="14 10"/>${txt(40,700,'Datum: mean sea level',24,'#cfe6f5','start')}</g>
 <g class="part" id="bm">${staff(XB,GB)}<path d="M${XB-40} ${GB} H${XB+40} L${XB+28} ${GB+22} H${XB-28} Z" fill="${TL}" stroke="${LB}" stroke-width="3"/>${txt(XB,GB+64,'RL 100.000',26)}</g>
 <g class="part" id="pa">${staff(XA,GA)}<circle cx="${XA}" cy="${GA}" r="9" fill="${TL}" stroke="${LB}" stroke-width="3"/>${txt(XA-24,GA+48,'RL 99.375',26,'#fff','end')}</g>
 <g class="part" id="level"><path d="M500 ${LS+28} L452 490 M500 ${LS+28} L548 498 M500 ${LS+28} V494" stroke="${LB}" stroke-width="6" fill="none"/>
  <rect x="470" y="${LS+16}" width="60" height="14" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="452" y="${LS-16}" width="96" height="32" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M440 ${LS-10} V${LS+10} M560 ${LS-12} V${LS+12}" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="sight"><path d="M${XB+16} ${LS} H${XA-16}" stroke="#F5B800" stroke-width="3" stroke-dasharray="12 8"/>
  <path class="flow" d="M440 ${LS} H${XB+18}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:1s"/>
  <path class="flow" d="M560 ${LS} H${XA-18}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:1s"/></g>
 <g class="part" id="bs">${dim(XB+60,GB,'BS 1.525','start')}</g>
 <g class="part" id="fs">${dim(XA-60,GA,'FS 2.150','end')}</g>
 <g class="part" id="fall"><path d="M${XB+40} ${GB} H930" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 8"/><path class="pulse" d="M920 ${GB+2} V${GA-6}" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>${txt(955,GA+104,'Fall 0.625',26,'#F5B800','end')}</g>`,
 labels:[[290,160,'Line of sight (HI)',300,LS,'start'],[40,62,'Benchmark',XB,110,'start'],[960,62,'Point A',XA,110,'end'],[580,470,'Auto level',522,380,'start']],
 steps:[['Sight the staff on the <b>benchmark</b>: HI = RL + BS = 100.000 + 1.525 = <b>101.525 m</b>.',['bm','level','sight','bs']],
        ['Sight the staff on <b>point A</b>: RL = HI − FS = 101.525 − 2.150 = <b>99.375 m</b>.',['pa','sight','fs']],
        ['<b>Rise and fall</b>: 2.150 is larger than 1.525, so A is a <b>fall</b> of 0.625 m.',['fall','bs','fs']]],
 fact:['ΣBS − ΣFS = last − first RL','The arithmetic check confirms the calculation, not the field readings.'],
 end:'Terms, instruments, the height of instrument and rise and fall methods, checks, errors and a worked example.',
 caption:'Backsight, foresight and the height of instrument: how levelling in surveying finds reduced levels.',
 tags:['#Surveying','#Levelling','#CivilEngineering','#ReducedLevel','#ZentaEngineering']};
})();
