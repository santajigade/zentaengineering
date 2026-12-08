// Video spec for /water-cement-ratio/. Facts from the article only.
// Left: cement and water masses from the worked example combine into w/c = 0.45; low w/c dense paste vs high w/c paste with capillary pores.
// Right: schematic Abrams curve, strength falling as w/c rises, with the 0.40 to 0.55 structural range marked.
(()=>{
const txt=(x,y,t,s=28,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const X=w=>600+(w-0.3)*700;
const curve='M'+Array.from({length:26},(_,i)=>{const w=0.3+i*0.02;return `${X(w).toFixed(1)} ${(640-520*Math.pow(6,-(w-0.3)*2)).toFixed(1)}`}).join(' L');
const dots=(x0,y0,n,seed)=>Array.from({length:n},(_,i)=>{const h=k=>{const v=Math.sin((i+1)*12.9898+seed*78.233+k)*43758.5453;return v-Math.floor(v)};return [x0+20+h(1)*160, y0+20+h(2)*160]});
BLUE['water-cement-ratio'] = {
 pill:'CIVIL', title:'How <em>Water Cement Ratio</em> Sets Strength',
 svg:`<g class="part" id="mix"><rect x="40" y="40" width="200" height="140" rx="10" fill="#8fa9bf" stroke="${LB}" stroke-width="4"/>${txt(140,100,'Cement',30,'#0b2545')}${txt(140,145,'380 kg',30,'#0b2545')}
  <rect x="270" y="40" width="200" height="140" rx="10" fill="#2f7fc1" stroke="${LB}" stroke-width="4"/>${txt(370,100,'Water',30)}${txt(370,145,'171 kg',30)}
  <path class="flow" d="M140 182V235" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/><path class="flow" d="M370 182V235" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <rect x="40" y="250" width="430" height="80" rx="10" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${txt(255,303,'w/c = 171 / 380 = 0.45',32,'#F5B800')}</g>
 <g class="part" id="dense"><rect x="40" y="400" width="200" height="200" rx="8" fill="#5d7387" stroke="${LB}" stroke-width="4"/>
  ${dots(40,400,22,11).map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#2b3e50"/>`).join('')}
  ${[[90,450],[190,560]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}${txt(140,385,'Low w/c',28)}</g>
 <g class="part" id="porous"><rect x="270" y="400" width="200" height="200" rx="8" fill="#5d7387" stroke="${LB}" stroke-width="4"/>
  ${dots(270,400,14,40).map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#2b3e50"/>`).join('')}
  <g class="pulse">${[[300,430],[340,470],[420,440],[300,540],[380,520],[445,575],[350,580],[430,500],[395,425],[315,490]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#fff"/>`).join('')}</g>${txt(370,385,'High w/c',28)}</g>
 <g class="part" id="graph"><path d="M600 60V640H965" fill="none" stroke="${LB}" stroke-width="4"/><path d="M600 60l-10 18h20Z M965 640l-18 -10v20Z" fill="${LB}"/>
  <rect x="${X(0.40)}" y="70" width="${X(0.55)-X(0.40)}" height="570" fill="#F5B800" opacity=".14"/>
  ${[0.4,0.55].map(w=>`<path d="M${X(w)} 640V655" stroke="${LB}" stroke-width="3"/>${txt(X(w),685,w.toFixed(2),26,'#cfe8ff')}`).join('')}
  ${txt(940,720,'w/c',30,'#cfe8ff','end')}<text x="570" y="350" transform="rotate(-90 570 350)" text-anchor="middle" fill="#cfe8ff" font-family="Open Sans" font-weight="800" font-size="30">Strength</text></g>
 <g class="part" id="curve"><path d="${curve}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  <g class="pulse"><circle cx="${X(0.45)}" cy="${(640-520*Math.pow(6,-0.3)).toFixed(1)}" r="14" fill="#F5B800"/></g></g>`,
 labels:[[975,240,"Abrams' law",822,470,'end'],[370,700,'Capillary pores',350,594,'middle']],
 steps:[['<b>w/c</b> is the mass of free water over the mass of cement: 171 / 380 = <b>0.45</b>.',['mix']],
        ['Water beyond about 0.4 leaves <b>capillary pores</b> that make the paste weak and permeable.',['dense','porous']],
        ['<b>Abrams\' law:</b> for fully compacted concrete, a lower w/c gives a <b>higher strength</b>.',['graph','curve']]],
 fact:['f<sub>c</sub> = A / B<sup>w/c</sup>','IS 456 limits w/c for RCC from 0.55 (mild) to 0.40 (extreme exposure).'],
 end:"Abrams' law, IS 456 durability limits, workability, admixtures and what 20 litres of site water does to a mix.",
 caption:'Why does extra water weaken concrete? The water cement ratio, capillary pores and Abrams law in 20 seconds.',
 tags:['#Concrete','#WaterCementRatio','#CivilEngineering','#ConcreteTechnology','#ZentaEngineering']};
})();
