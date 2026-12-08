// Video spec for /poissons-ratio/. Facts from the article only.
// A round bar (side view) of length L and diameter d, original shape dashed. Axial forces F pull both ends:
// the bar stretches and gets thinner. Motion keeps the real ratio nu = 0.3: axial strain 0.3 (exaggerated)
// with lateral strain -0.09, so L 500 to 650 and d 200 to 182. Force arrows move with the bar ends.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const X0=250,X1=750,Y0=180,Y1=440,CY=310,EA=0.3,NU=0.3,EL=-NU*EA;
const dx=(X1-X0)*EA/2, dy=(Y1-Y0)*EL/2;   // 75, -9
const chip=(x,w,t)=>`<rect x="${x}" y="625" width="${w}" height="80" rx="14" fill="${NV}" stroke="${LB}" stroke-width="3"/>${txt(x+w/2,676,t,30)}`;
BLUE['poissons-ratio'] = {
 pill:'MECHANICAL', title:'How <em>Poisson\'s Ratio</em> Works',
 svg:`<style>
 .pbar{transform-box:fill-box;transform-origin:center;animation:pbar 3s ease-in-out infinite}
 @keyframes pbar{0%,10%,100%{transform:scale(1,1)}45%,65%{transform:scale(${1+EA},${1+EL})}}
 .pfl{animation:pfl 3s ease-in-out infinite}@keyframes pfl{0%,10%,100%{transform:translateX(0)}45%,65%{transform:translateX(${-dx}px)}}
 .pfr{animation:pfr 3s ease-in-out infinite}@keyframes pfr{0%,10%,100%{transform:translateX(0)}45%,65%{transform:translateX(${dx}px)}}
 </style>
 <g class="part" id="bar"><g class="pbar"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" rx="6" fill="${TL}" stroke="#fff" stroke-width="4" vector-effect="non-scaling-stroke"/>
  ${[1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${X0+i*50} ${Y0} V${Y1}" stroke="#fff" stroke-width="2" opacity=".35" vector-effect="non-scaling-stroke"/>`).join('')}
  <path d="M${X0} ${CY} H${X1}" stroke="#fff" stroke-width="2" opacity=".35" stroke-dasharray="14 10" vector-effect="non-scaling-stroke"/></g></g>
 <g class="part" id="orig"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" rx="6" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/></g>
 <g class="part" id="forces"><g class="pfl"><path d="M${X0-8} ${CY} H${X0-138}" stroke="#ff7a45" stroke-width="10" marker-end="url(#ah)"/>${txt(X0-80,CY-24,'F',34,'#ff7a45')}</g>
  <g class="pfr"><path d="M${X1+8} ${CY} H${X1+138}" stroke="#ff7a45" stroke-width="10" marker-end="url(#ah)"/>${txt(X1+80,CY-24,'F',34,'#ff7a45')}</g></g>
 <g class="part" id="dimL"><path d="M${X0} 520 H${X1} M${X0} 500 V540 M${X1} 500 V540" stroke="${LB}" stroke-width="3"/>${txt(500,565,'L',30,'#cfe6f5')}
  <path d="M${X1} 520 H${X1+dx} M${X1+dx} 502 V538" stroke="#F5B800" stroke-width="4"/>${txt(X1+dx/2,492,'ΔL',28,'#F5B800')}</g>
 <g class="part" id="dimd"><path d="M${X0+30} ${Y0} V${Y1}" stroke="${LB}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>${txt(X0+50,CY+10,'d',30,'#cfe6f5','start')}
  <path d="M620 ${Y0-55} V${Y0-dy}" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/><path d="M620 ${Y1+55} V${Y1+dy}" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)"/>
  ${txt(640,Y0-24,'Δd',28,'#F5B800','start')}</g>
 <g class="part" id="chips">${chip(40,280,'Steel ≈ 0.3')}${chip(360,280,'Rubber ≈ 0.5')}${chip(680,280,'Cork ≈ 0')}</g>`,
 labels:[[40,60,'Original shape',300,180,'start'],[540,60,'Bar gets thinner',560,192,'middle'],[960,60,'Axial force',905,316,'end']],
 steps:[['Axial forces <b>F</b> stretch the bar. Its <b>axial strain</b> is ε<sub>axial</sub> = ΔL / L.',['bar','forces','dimL']],
        ['At the same time it gets thinner. The <b>lateral strain</b> is ε<sub>lateral</sub> = Δd / d, negative in tension.',['bar','dimd','orig']],
        ['<b>Poisson\'s ratio</b> compares them. Most metals are about 0.3, rubber is close to 0.5.',['chips']]],
 fact:['ν = − ε<sub>lateral</sub> / ε<sub>axial</sub>','A 20 mm steel rod under 50 kN gets about 0.40 mm longer and 0.0048 mm thinner.'],
 end:'Definition, typical values, links to E, G and K, how it is measured and a solved steel rod example.',
 caption:'Why does a stretched bar get thinner? Poisson\'s ratio explained in 22 seconds.',
 tags:['#PoissonsRatio','#StrengthOfMaterials','#MechanicalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
