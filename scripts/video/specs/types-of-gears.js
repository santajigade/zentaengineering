// Video spec for /types-of-gears/. Facts from the article only.
// Left: 20 tooth pinion driving a 60 tooth spur gear (pitch radii 1:3, d1 = 60 mm, d2 = 180 mm), pinion clockwise,
// gear anticlockwise at one third the speed; teeth phased to mesh at the pitch point. Right top: helical gear side view
// with inclined teeth and axial thrust along the shaft. Right bottom: single start worm under its worm wheel.
(()=>{
const txt=(x,y,t,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
// gear outline: z teeth on pitch radius r, tooth centres at phase + k*360/z
const gear=(cx,cy,r,z,ph,fill)=>{const ad=7,de=8,ro=r+ad,ri=r-de,p=360/z;let d='';
 for(let k=0;k<z;k++){const a=ph+k*p, A=(x)=>x*Math.PI/180;
  const pts=[[ri,a-p*.36],[ro,a-p*.16],[ro,a+p*.16],[ri,a+p*.36]];
  pts.forEach(([rr,aa],i)=>{const x=cx+rr*Math.cos(A(aa)),y=cy+rr*Math.sin(A(aa));d+=(k==0&&i==0?'M':'L')+x.toFixed(1)+' '+y.toFixed(1)+' ';});
  const n=a+p*.64;d+=`A${ri} ${ri} 0 0 1 ${(cx+ri*Math.cos(A(n))).toFixed(1)} ${(cy+ri*Math.sin(A(n))).toFixed(1)} `;}
 return `<path d="${d}Z" fill="${fill}" stroke="${LB}" stroke-width="3"/>`;};
const GX=250,GY=420,GR=200,PX=GX+GR+GR/3,PR=GR/3;
BLUE['types-of-gears'] = {
 pill:'MECHANICAL', title:'How <em>Types of Gears</em> Work',
 svg:`<g class="part" id="gear"><g class="spin-ccw" style="--p:9s">${gear(GX,GY,GR,60,0,TL)}
   <circle cx="${GX}" cy="${GY}" r="150" fill="none" stroke="${LB}" stroke-width="3"/>
   ${[0,60,120,180,240,300].map(a=>{const [x,y]=P(GX,GY,105,a);return `<circle cx="${x}" cy="${y}" r="24" fill="${NV}" stroke="${LB}" stroke-width="3"/>`}).join('')}
   <circle cx="${GX}" cy="${GY}" r="40" fill="${NV}" stroke="#fff" stroke-width="4"/></g>
   ${txt(GX,GY+10,'60',28)}</g>
 <g class="part" id="pinion"><g class="spin-cw" style="--p:3s">${gear(PX,GY,PR,20,9,'#fff')}<circle cx="${PX}" cy="${GY}" r="20" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
   ${txt(PX,GY+68+52,'20',28)}</g>
 <g class="part" id="pitch"><circle cx="${GX}" cy="${GY}" r="${GR}" fill="none" stroke="#F5B800" stroke-width="3" stroke-dasharray="10 8"/>
   <circle cx="${PX}" cy="${GY}" r="${PR}" fill="none" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 6"/>
   <path d="M${GX} ${GY+250} H${PX}" stroke="${LB}" stroke-width="3"/><path d="M${GX} ${GY+235} V${GY+265} M${PX} ${GY+235} V${GY+265}" stroke="${LB}" stroke-width="3"/>
   ${txt((GX+PX)/2,GY+292,'a = 120 mm',26)}
   <path d="M${PX+60} ${GY-110} A112 112 0 0 1 ${PX+112} ${GY-10}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
   <path d="M${GX-120} ${GY-212} A240 240 0 0 0 ${GX-235} ${GY-50}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="helical"><path d="M690 145 H960" stroke="${LB}" stroke-width="10"/>
   <rect x="720" y="70" width="190" height="150" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
   ${[0,1,2,3,4,5,6].map(i=>`<path d="M${726+i*26} 220 L${750+i*26} 70" stroke="#fff" stroke-width="4" opacity=".85"/>`).join('')}
   <rect x="720" y="70" width="190" height="150" rx="6" fill="none" stroke="${LB}" stroke-width="4"/>
   <path class="flow" d="M915 145 H975" stroke="#F5B800" stroke-width="8" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="wheel"><g class="spin-ccw" style="--p:14s">${gear(820,480,110,40,0,TL)}<circle cx="820" cy="480" r="26" fill="${NV}" stroke="#fff" stroke-width="3"/></g></g>
 <g class="part" id="worm"><path d="M640 640 H990" stroke="${LB}" stroke-width="10"/>
   <rect x="690" y="604" width="260" height="72" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
   <g>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${704+i*32} 676 L${724+i*32} 604" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>
   <path d="M675 700 A26 26 0 1 1 675 580" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>`,
 labels:[[30,60,'Spur gear, 60 teeth',120,260],[560,60,'Pinion',PX,GY-PR-12,'start'],[30,735,'Pitch circles',75,505],
         [985,40,'Axial thrust',955,132,'end'],[640,275,'Helical gear',720,200,'start'],[985,735,'Worm',940,670,'end'],[985,350,'Worm wheel',880,390,'end']],
 steps:[['A 20 tooth <b>spur pinion</b> drives a 60 tooth gear the opposite way: <b>i = 60 / 20 = 3</b>, 1440 to 480 rpm.',['pinion','gear','pitch']],
        ['<b>Helical gears</b> have inclined teeth that engage gradually, so they run quieter but create <b>axial thrust</b>.',['helical']],
        ['A single start <b>worm</b> moves its wheel one tooth per revolution, so very high ratios come in one stage.',['worm','wheel']]],
 fact:['i = z<sub>2</sub> / z<sub>1</sub> = n<sub>1</sub> / n<sub>2</sub>','Worked example: d1 = 60 mm, d2 = 180 mm, centre distance 120 mm, Ft about 1105 N.'],
 end:'Spur, helical, herringbone, bevel, hypoid, worm and rack gears, with a worked spur gear example.',
 caption:'Spur, helical or worm? How the main types of gears transmit motion and torque between shafts.',
 tags:['#Gears','#MachineDesign','#MechanicalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
