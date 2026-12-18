// Video spec for /tpm-pillars/. Facts from the article only.
// The TPM house: 5S foundation at the bottom, eight pillars, roof with the zero loss goals. Dashed lines run up each pillar
// from the foundation to the roof to show the load path; the OEE line pulses.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff',tr='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}"${tr}>${s}</text>`;
const names=[['Autonomous','maintenance'],['Planned','maintenance'],['Focused','improvement'],['Quality','maintenance'],['Early equipment','management'],['Training and','education'],['Office','TPM'],['Safety, health','and environment']];
const X0=40, PW=98, PITCH=117, Y1=232, Y2=568;
const pillar=(i)=>{const x=X0+i*PITCH, cx=x+PW/2, cy=(Y1+Y2)/2, n=names[i];
 const r=(xx)=>` transform="rotate(-90 ${xx} ${cy})"`;
 return `<g class="part" id="p${i+1}"><rect x="${x}" y="${Y1}" width="${PW}" height="${Y2-Y1}" rx="6" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M${x+14} ${Y2-8} V${Y1+8}" stroke="${TL}" stroke-width="7" fill="none" style="--p:1.4s"/>
  ${t(cx+2,cy+9-4,n[0],25,'middle','#fff',r(cx+2))}${t(cx+32,cy+9-4,n[1],25,'middle','#fff',r(cx+32))}</g>`;};
BLUE['tpm-pillars'] = {
 pill:'MANUFACTURING', title:'How the <em>TPM Pillars</em> Work',
 svg:`<g class="part" id="roof"><polygon points="30,206 500,30 970,206" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="30" y="206" width="940" height="20" fill="${TL}"/>
  ${t(500,120,'TPM',44)}<g class="pulse">${t(500,180,'Measured with OEE',30,'middle','#F5B800')}</g></g>
 ${[0,1,2,3,4,5,6,7].map(pillar).join('')}
 <g class="part" id="base"><rect x="20" y="578" width="960" height="76" rx="6" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${t(500,626,'Sort, Set in order, Shine, Standardize, Sustain',28)}</g>`,
 labels:[[500,722,'5S foundation',500,654,'middle']],
 steps:[['TPM stands on <b>5S</b>: a clean, ordered workplace lets people see leaks, loose bolts and wear.',['base']],
        ['<b>Eight pillars</b> share the work. In <b>autonomous maintenance</b> operators clean, inspect, lubricate and tighten daily.',['p1','p2','p3','p4','p5','p6','p7','p8']],
        ['Progress is measured as <b>OEE</b>: availability × performance × quality, with six big losses to remove.',['roof']]],
 fact:['OEE = A × P × Q','85% is world class for discrete plants; the example shift scores 74.7%.'],
 end:'The eight pillars, an OEE example for one shift, each big loss matched to its pillar, and the seven autonomous maintenance steps.',
 caption:'Eight pillars on a 5S foundation: how total productive maintenance removes the six big losses.',
 tags:['#TPM','#TotalProductiveMaintenance','#OEE','#ManufacturingEngineering','#ZentaEngineering']};
})();
