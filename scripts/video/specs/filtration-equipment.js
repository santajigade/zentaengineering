// Video spec for /filtration-equipment/. Facts from the article only.
// End view of a rotary drum vacuum filter turning clockwise: the drum dips into the slurry trough, cake forms
// under vacuum, the rising section is washed by sprays and dried by air drawn through, and a scraper on the
// right removes the cake before the section re-enters the slurry. Filtrate is drawn to the hub and out to vacuum.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const CX=470, CY=350, R=225;
const f=v=>v.toFixed(1);
const pt=(r,a)=>P(CX,CY,r,a).map(f).join(' ');
// cake: from 29 deg (enters slurry) clockwise to 372 deg (scraper), thickness grows in the slurry then stays
const th=a=>a<151?4+18*(a-29)/122:22;
let outer=[],inner=[];
for(let a=29;a<=372;a+=3){outer.push(pt(R+th(a),a));inner.push(pt(R,a));}
const cake=`M${outer.join(' L')} L${inner.reverse().join(' L')} Z`;
let spokes='';
for(let k=0;k<12;k++){spokes+=`<path d="M${pt(50,k*30)} L${pt(R-4,k*30)}" stroke="${LB}" stroke-width="3"/>`;}
const inward=a=>`<path class="flow" d="M${pt(R-14,a)} L${pt(75,a)}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:1s"/>`;
const noz=a=>{const [x,y]=P(CX,CY,R+95,a);const [x2,y2]=P(CX,CY,R+30,a);return `<circle cx="${f(x)}" cy="${f(y)}" r="12" fill="#fff" stroke="${LB}" stroke-width="3"/><path class="flow" d="M${f(x)} ${f(y)} L${f(x2)} ${f(y2)}" stroke="#7fd3ff" stroke-width="5" style="--p:.6s"/>`;};
BLUE['filtration-equipment'] = {
 pill:'CHEMICAL', title:'How a <em>Rotary Drum Filter</em> Works',
 svg:`<g class="part" id="trough"><path d="M190 455 V640 Q190 700 250 700 H690 Q750 700 750 640 V455" fill="none" stroke="${LB}" stroke-width="5"/>
  <path d="M194 470 H746 V640 Q746 696 690 696 H250 Q194 696 194 640 Z" fill="#6b5a3e" opacity=".9"/>
  ${txt(250,670,'Slurry',26,'start')}</g>
 <g class="part" id="feed"><path d="M40 600 H190" stroke="${LB}" stroke-width="18"/><path class="flow" d="M40 600 H186" stroke="#c9a46a" stroke-width="7" marker-end="url(#ah)" style="--p:1s"/>${txt(40,575,'Feed',26,'start')}</g>
 <g class="part" id="drum"><g class="spin-cw" style="--p:9s"><circle cx="${CX}" cy="${CY}" r="${R}" fill="${TL}" stroke="${LB}" stroke-width="5"/>${spokes}</g>
  <circle cx="${CX}" cy="${CY}" r="55" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <path d="M${pt(R+110,195)} A${R+110} ${R+110} 0 0 1 ${pt(R+110,240)}" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" opacity="0"/>
 <g class="part" id="cake"><path d="${cake}" fill="#c9a46a" stroke="#F5B800" stroke-width="2"/></g>
 <path d="M196 470 H744 V640 Q744 694 690 694 H250 Q196 694 196 640 Z" fill="#6b5a3e" opacity=".45" pointer-events="none"/>
 <g class="part" id="vac">${[60,90,120,240,272].map(inward).join('')}
  <path d="M${CX+40} ${CY-38} L640 175 H960" fill="none" stroke="${LB}" stroke-width="14"/><path class="flow" d="M${CX+40} ${CY-38} L640 175 H955" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="wash"><path d="M${pt(R+95,195)} A${R+95} ${R+95} 0 0 1 ${pt(R+95,235)}" stroke="${LB}" stroke-width="8" fill="none"/>${[195,215,235].map(noz).join('')}</g>
 <g class="part" id="scraper"><path d="M${pt(R+2,8)} L900 395 L912 420 L${pt(R+2,14)} Z" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <path d="M760 455 L930 640" stroke="${LB}" stroke-width="6"/>
  <g class="flow" style="--p:1s"></g>
  <path class="flow" d="M735 418 L905 600" stroke="#c9a46a" stroke-width="16" stroke-dasharray="26 22" style="--p:1.2s"/>
  <path class="flow" d="M905 600 L925 700" stroke="#c9a46a" stroke-width="16" stroke-dasharray="26 22" style="--p:1.2s"/>
  <rect x="860" y="700" width="120" height="30" rx="6" fill="#c9a46a" stroke="#F5B800" stroke-width="2"/></g>
 <path d="M${pt(R+45,-118)} A${R+45} ${R+45} 0 0 1 ${pt(R+45,-80)}" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)"/>
 ${txt(CX,CY+9,'Vacuum',24)}`,
 labels:[[30,95,'Wash sprays',P(CX,CY,R+95,205)[0],P(CX,CY,R+95,205)[1],'start'],[30,370,'Drum',300,380,'start'],
         [965,300,'Cake',P(CX,CY,R+20,345)[0],P(CX,CY,R+20,345)[1],'end'],[965,500,'Scraper',880,412,'end'],
         [965,120,'Filtrate to vacuum',900,168,'end']],
 steps:[['The drum turns through a <b>slurry trough</b>. <b>Vacuum</b> inside pulls filtrate through the cloth and a <b>cake</b> forms.',['trough','drum','cake']],
        ['As each section rises out, the cake is <b>washed</b> by sprays and <b>dried</b> by air drawn through it.',['wash','vac']],
        ['At the discharge point a <b>scraper</b> removes the cake, then the section turns back into the slurry.',['scraper']]],
 fact:['t/V = (K<sub>c</sub>/2) V + 1/q<sub>0</sub>','At constant pressure t/V against V is a straight line: the slope gives α.'],
 end:'Cake and depth filtration, the filtration equation, filter presses, Nutsche, drum, belt and cartridge filters and how to choose.',
 caption:'How a rotary drum vacuum filter forms, washes, dries and discharges a filter cake, nonstop.',
 tags:['#Filtration','#ChemicalEngineering','#UnitOperations','#ProcessEngineering','#ZentaEngineering']};
})();
