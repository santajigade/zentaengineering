// Video spec for /e-waste-recycling/. Facts from the article only.
// Depollution removes hazardous parts first, a twin rotor shredder (rotors turn inward at the top)
// breaks the rest, the belt carries it right under an overhead magnet that lifts steel,
// and the eddy current rotor in the head pulley throws Al and Cu far while plastics drop near.
(()=>{
const fl=(d,p='.9s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".5"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const bin=(x,y,w)=>`<path d="M${x} ${y}L${x+12} ${y+120}H${x+w-12}L${x+w} ${y}" fill="${NV}" stroke="${LB}" stroke-width="4"/>`;
const bits=(x,y,c='#fff')=>`<g fill="${c}"><rect x="${x}" y="${y}" width="16" height="12"/><rect x="${x+24}" y="${y-6}" width="14" height="14"/><rect x="${x+46}" y="${y+2}" width="18" height="10"/></g>`;
const rotor=(cx,cy,r,cls,p)=>{let d='';const n=6;for(let i=0;i<n*2;i++){const a0=(i/(n*2))*2*Math.PI,a1=((i+1)/(n*2))*2*Math.PI,rr=i%2?r:r+8;
  d+=`${i?'L':'M'}${(cx+rr*Math.cos(a0)).toFixed(1)} ${(cy+rr*Math.sin(a0)).toFixed(1)} L${(cx+rr*Math.cos(a1)).toFixed(1)} ${(cy+rr*Math.sin(a1)).toFixed(1)} `;}
  return `<g class="${cls}" style="--p:${p}"><path d="${d}Z" fill="#fff" stroke="${LB}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="7" fill="${NV}"/></g>`;};
const magRotor=(cx,cy,r)=>{let s='';for(let i=0;i<8;i++){const a0=i*45,a1=a0+45;const [x0,y0]=P(cx,cy,r,a0),[x1,y1]=P(cx,cy,r,a1);
  s+=`<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${i%2?TL:'#fff'}"/>`;}
  return `<g class="spin-cw" style="--p:.6s">${s}</g>`;};
BLUE['e-waste-recycling'] = {
 pill:'ENVIRONMENTAL', title:'How <em>E-Waste Recycling</em> Works',
 svg:`<g class="part" id="dep">${box(40,110,190,130)}
  <rect x="70" y="150" width="50" height="70" rx="6" fill="#fff"/><rect x="85" y="140" width="20" height="10" fill="#fff"/><path d="M95 165V205M85 185H105" stroke="${NV}" stroke-width="5"/>
  <circle cx="175" cy="170" r="24" fill="none" stroke="#fff" stroke-width="5"/><rect x="163" y="194" width="24" height="22" fill="#fff"/></g>
 <g class="part" id="haz">${fl('M135 242V550')}${bin(65,560,140)}${bits(95,630,'#ffb4a8')}</g>
 <g class="part" id="shred">${fl('M232 175H300')}
  <path d="M310 110H530L490 190H350Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>${box(350,190,140,100)}
  ${rotor(393,240,22,'spin-cw','1.6s')}${rotor(447,240,22,'spin-ccw','1.6s')}</g>
 <g class="part" id="belt"><circle cx="330" cy="430" r="30" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:2s"><path d="M330 404V456M304 430H356" stroke="${LB}" stroke-width="4"/></g>
  <path d="M330 400H720M330 460H720" stroke="${LB}" stroke-width="5"/>
  ${fl('M420 293V392')}${fl('M360 388H700','1.2s')}</g>
 <g class="part" id="mag">${box(520,270,140,60,TL)}<text x="560" y="309" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="24">N</text><text x="620" y="309" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="24">S</text>
  ${fl('M590 392V340','.7s')}</g>
 <g class="part" id="fe">${fl('M662 300H752')}${box(760,250,190,100)}${bits(800,300)}</g>
 <g class="part" id="ecs"><circle cx="720" cy="430" r="30" fill="${NV}" stroke="${LB}" stroke-width="4"/>${magRotor(720,430,22)}</g>
 <g class="part" id="pl">${fl('M752 446Q770 480 772 550','1s')}${bin(705,560,125)}${bits(730,630,'#7fd3ff')}</g>
 <g class="part" id="nf"><path d="M840 470V560" stroke="${LB}" stroke-width="5"/>${fl('M752 404Q870 360 905 550','.8s')}${bin(850,560,125)}${bits(875,630,'#F5B800')}</g>`,
 labels:[[135,85,'Depollution',135,108,'middle'],[420,80,'Shredder',420,108,'middle'],[590,245,'Magnet',590,268,'middle'],
         [855,225,'Steel',855,248,'middle'],[700,522,'Eddy current rotor',714,462,'end'],
         [150,728,'Hazardous parts',140,684,'start'],[818,728,'Plastics',810,684,'end'],[880,728,'Al, Cu',872,684,'start']],
 steps:[['Batteries, lamps, refrigerants and <b>circuit boards</b> come out first, in <b>depollution</b>.',['dep','haz']],
        ['A <b>shredder</b> breaks the rest apart, then a <b>magnet</b> lifts out the steel.',['shred','belt','mag','fe']],
        ['An <b>eddy current rotor</b> throws aluminium and copper off; plastics drop off the end.',['ecs','nf','pl']]],
 fact:['94% of the metal recovered','In the worked example, 470 of 500 kg/h of metal reached a product.'],
 end:'Every stage, how the separators work, circuit board metal recovery and a mass balance example.',
 caption:'Where does an old phone go? Depollution, shredding, a magnet for steel and an eddy current rotor for aluminium and copper.',
 tags:['#EWaste','#Recycling','#WEEE','#CircularEconomy','#ZentaEngineering']};
})();
