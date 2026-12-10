// Video spec for /transmission-line-losses/. Facts from the article only.
// Side elevation: generator > step-up transformer > high voltage overhead line between two lattice towers
// (conductor hangs from suspension insulators, sags in mid span) > step-down transformer > load.
// Power flows left to right. I squared R heat rises from the conductor along the span; corona glow at the
// conductor surface near the right tower; leakage current runs over the left insulator string and down the tower to earth.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=`stroke="${LB}" stroke-width="5" fill="none"`;
const tower=x=>{let b='';const ys=[700,600,500,400,300,230];for(let i=0;i<ys.length-1;i++){const w0=40-24*(700-ys[i])/470,w1=40-24*(700-ys[i+1])/470;b+=`M${x-w0} ${ys[i]} L${x+w1} ${ys[i+1]} M${x+w0} ${ys[i]} L${x-w1} ${ys[i+1]} `;}
 return `<path d="M${x-40} 700 L${x-16} 230 L${x} 160 L${x+16} 230 L${x+40} 700" ${W}/><path d="${b}" stroke="${LB}" stroke-width="2.5" fill="none" opacity=".8"/>
 <path d="M${x-70} 230 H${x+70}" stroke="${LB}" stroke-width="7"/>`;};
const ins=x=>{let d='';for(let y=244;y<=292;y+=12)d+=`<ellipse cx="${x}" cy="${y}" rx="13" ry="5" fill="${TL}" stroke="#fff" stroke-width="2"/>`;return `<path d="M${x} 232V300" stroke="#fff" stroke-width="3"/>${d}`;};
const xf=(x,y)=>`<circle cx="${x-20}" cy="${y}" r="36" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${x+20}" cy="${y}" r="36" fill="none" stroke="#fff" stroke-width="5"/>`;
const span='M340 300 Q510 500 680 300';
BLUE['transmission-line-losses'] = {
 pill:'ELECTRICAL', title:'How <em>Transmission Line Losses</em> Work',
 svg:`<path d="M30 700H970" stroke="${LB}" stroke-width="4"/>
 <g class="part" id="gen"><circle cx="80" cy="600" r="48" fill="${NV}" stroke="${LB}" stroke-width="5"/>${txt(80,610,'G',32)}<path d="M128 600H144" ${W}/></g>
 <g class="part" id="up">${xf(200,600)}<path d="M200 636V700" ${W}/></g>
 <g class="part" id="towers">${tower(340)}${tower(680)}</g>
 <g class="part" id="ins">${ins(340)}${ins(680)}<path class="flow" d="M340 298V236H350V700" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="cond"><path d="M256 600 Q300 360 340 300 M680 300 Q720 360 764 600 ${span}" fill="none" stroke="#fff" stroke-width="6"/>
  <path class="flow" d="M256 600 Q300 360 340 300 Q510 500 680 300 Q720 360 764 600" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="heat">${[440,510,580].map((x,i)=>`<path class="pulse" d="M${x} ${i==1?380:362} q-12 -16 0 -32 q12 -16 0 -32" fill="none" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>
 <g class="part" id="corona"><circle class="pulse" cx="680" cy="300" r="26" fill="#b98cff" opacity=".35"/><circle cx="680" cy="300" r="26" fill="none" stroke="#d9c2ff" stroke-width="3" stroke-dasharray="6 6"/></g>
 <g class="part" id="down">${xf(820,600)}<path d="M820 636V700" ${W}/><path d="M876 600H900" ${W}/></g>
 <g class="part" id="load"><rect x="900" y="560" width="80" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(940,610,'Load',24)}</g>`,
 labels:[[200,500,'Step-up',200,562,'middle'],[820,500,'Step-down',820,562,'middle'],[510,150,'I²R heat',510,300,'middle'],[880,320,'Corona',706,302,'middle'],[170,250,'Leakage',326,268,'middle']],
 steps:[['The load current heats the conductor. This <b>I²R loss</b> is the largest and rises with current squared.',['cond','heat']],
        ['For the same power, loss falls with the <b>square of the voltage</b>, so bulk power moves at high voltage.',['up','down']],
        ['<b>Corona</b> ionises the air and current <b>leaks</b> over insulators whenever the line is energised.',['corona','ins']]],
 fact:['P<sub>loss</sub> = P²R / (V<sub>L</sub>² cos²φ)','Example: 60 MW at 132 kV and 0.9 power factor loses 2.04 MW, 3.40 percent.'],
 end:'I²R, skin effect, corona, leakage and dielectric loss, a 132 kV example and how utilities cut losses.',
 caption:'Why power lines run at high voltage: where transmission line losses come from and how they are cut.',
 tags:['#PowerSystems','#TransmissionLine','#ElectricalEngineering','#Corona','#ZentaEngineering']};
})();
