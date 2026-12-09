// Video spec for /materials-engineering/types-of-steel/. Facts from the article only.
// Top: carbon content scale 0 to 2.14 wt% (steel limit) with the low (below 0.25), medium (0.25 to 0.60) and
// high (0.60 to 1.4) carbon ranges, and SAE 1045 marked at 0.45 wt%.
// Bottom: four family cards: plain carbon (beam section), alloy and HSLA (gear for shafts and gears),
// stainless (chromium oxide film on a plate), tool steel (punch pressing into a die).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X=c=>60+c*400; // 1 wt% C = 400 px
const seg=(a,b,f,name,tc='#fff')=>`<rect x="${X(a)}" y="120" width="${X(b)-X(a)}" height="70" fill="${f}" stroke="${LB}" stroke-width="3"/>`+t((X(a)+X(b))/2,165,name,26,'middle',tc);
const W=222,H=420,Y=300;
const card=(id,x,name,l1,l2,icon)=>`<g class="part" id="${id}"><rect x="${x}" y="${Y}" width="${W}" height="${H}" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${t(x+W/2,Y+48,name,26,'middle','#fff')}<g transform="translate(${x+W/2} ${Y+180})">${icon}</g>${t(x+W/2,Y+340,l1,26,'middle',LB)}${t(x+W/2,Y+384,l2,24,'middle','#cfe6f5')}</g>`;
const beam=`<path d="M-80 -90 H80 V-62 H14 V62 H80 V90 H-80 V62 H-14 V-62 H-80 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>`;
const gearP=(r,n)=>{let d='';for(let i=0;i<n*2;i++){const a0=i/(n*2)*2*Math.PI,a1=(i+1)/(n*2)*2*Math.PI,rr=i%2?r:r+14;d+=`${i?'L':'M'}${(rr*Math.cos(a0)).toFixed(1)} ${(rr*Math.sin(a0)).toFixed(1)} L${(rr*Math.cos(a1)).toFixed(1)} ${(rr*Math.sin(a1)).toFixed(1)} `;}return d+'Z';};
const gear=`<g class="spin-cw" style="--p:3s"><path d="${gearP(70,12)}" fill="${TL}" stroke="${LB}" stroke-width="4"/><circle r="22" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>`;
const film=`<rect x="-85" y="-20" width="170" height="90" fill="#cfe6f5" stroke="${LB}" stroke-width="4"/>
 <rect class="pulse" x="-85" y="-36" width="170" height="14" rx="4" fill="#F5B800"/>
 ${t(0,-58,'Cr oxide film',24,'middle','#F5B800')}`;
const press=`<rect x="-85" y="40" width="170" height="56" fill="${TL}" stroke="${LB}" stroke-width="4"/><rect x="-30" y="40" width="60" height="24" fill="${NV}"/>
 <rect x="-70" y="28" width="140" height="12" fill="#cfe6f5"/>
 <g class="finger"><rect x="-26" y="-96" width="52" height="110" fill="#fff" stroke="${LB}" stroke-width="4"/><rect x="-60" y="-110" width="120" height="24" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>`;
BLUE['types-of-steel'] = {
 pill:'MATERIALS', title:'How <em>Types of Steel</em> Are Classified',
 svg:`<g class="part" id="scale">${t(940,92,'Carbon content, wt% C',28,'end',LB)}
  ${seg(0,0.25,TL,'Low')}${seg(0.25,0.60,'#0f8a82','Medium')}${seg(0.60,1.4,'#0b6b66','High')}
  <rect x="${X(1.4)}" y="120" width="${X(2.14)-X(1.4)}" height="70" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  ${[[0,'0'],[0.25,'0.25'],[0.60,'0.60'],[1.4,'1.4'],[2.14,'2.14']].map(([c,s])=>`<path d="M${X(c)} 190 V206" stroke="${LB}" stroke-width="3"/>`+t(X(c),234,s,24)).join('')}
  ${t((X(1.4)+X(2.14))/2,165,'Steel up to 2.14',24,'middle',LB)}</g>
 <g class="part" id="mark"><path d="M${X(0.45)} 112 V92" stroke="#F5B800" stroke-width="5"/><circle class="pulse" cx="${X(0.45)}" cy="112" r="9" fill="#F5B800"/>${t(X(0.45)+16,92,'1045',28,'start','#F5B800')}</g>
 ${card('carbon',30,'Plain carbon','10xx','Beams, gears',beam)}
 ${card('alloy',270,'Alloy, HSLA','41xx, 43xx','Shafts, axles',gear)}
 ${card('stain',510,'Stainless','≥ 11% Cr','304, 316',film)}
 ${card('tool',750,'Tool steel','W, O, A, D, H','Dies, punches',press)}`,
 labels:[],
 steps:[['<b>Steel</b> is iron with under about 2.14 wt% C. <b>Plain carbon</b> steels are low, medium or high carbon.',['scale','carbon']],
        ['<b>Alloy</b> and <b>HSLA</b> steels add Cr, Ni, Mo or V. <b>Stainless</b> needs at least 11 wt% Cr for its oxide film.',['alloy','stain']],
        ['<b>Tool steels</b> form hard carbides. In <b>1045</b>, 10 means plain carbon and 45 means about 0.45 wt% C.',['tool','mark']]],
 fact:['4140: CE ≈ 0.78','Above 0.40 it needs preheat, while 1020 at CE ≈ 0.28 is readily weldable.'],
 end:'Carbon, alloy, HSLA, stainless and tool steels, AISI and SAE numbers, typical uses and a weldability example.',
 caption:'Carbon, alloy, stainless or tool steel? How steels are grouped and how to read an AISI number like 1045.',
 tags:['#Steel','#Metallurgy','#MaterialsEngineering','#StainlessSteel','#ZentaEngineering']};
})();
