// Video spec for /energy-audit-steps/. Facts from the article only.
// The seven audit steps as boxes round a loop, arrows running clockwise from step 1 to 7 and a feedback arrow
// from verify back to plan (continuous improvement). Centre: an energy meter reading kWh.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const CX=500, CY=392, RX=362, RY=292, W=244, H=90, f=v=>v.toFixed(1);
const names=[['1 Plan and','collect data'],['2 Analyse bills,','set baseline'],['3 Site survey,','measure'],['4 Identify','measures'],['5 Savings and','payback'],['6 Report and','recommend'],['7 Implement','and verify']];
const C=names.map((_,k)=>{const a=(-90+k*360/7)*Math.PI/180;return [CX+RX*Math.cos(a),CY+RY*Math.sin(a)];});
const box=k=>{const [x,y]=C[k];return `<rect x="${f(x-W/2)}" y="${f(y-H/2)}" width="${W}" height="${H}" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(f(x),f(y-6),names[k][0],25)}${txt(f(x),f(y+26),names[k][1],25)}`;};
const edge=(k,j,g)=>{const [x,y]=C[k],[x2,y2]=C[j],dx=x2-x,dy=y2-y,t=Math.min(W/2/Math.abs(dx||1e-9),H/2/Math.abs(dy||1e-9));const L=Math.hypot(dx,dy);return [x+dx*t+dx/L*g,y+dy*t+dy/L*g];};
const arrow=(k,j)=>{const [a,b]=edge(k,j,8),[c,d]=edge(j,k,14);return `<path class="flow" d="M${f(a)} ${f(b)} L${f(c)} ${f(d)}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1s"/>`;};
const grp=(id,ks)=>`<g class="part" id="${id}">${ks.map(k=>box(k)+(k<6?arrow(k,k+1):'')).join('')}</g>`;
BLUE['energy-audit-steps'] = {
 pill:'RENEWABLE ENERGY', title:'How an <em>Energy Audit</em> Works',
 svg:`<g class="part" id="meter"><rect x="${CX-115}" y="${CY-95}" width="230" height="190" rx="22" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <rect x="${CX-85}" y="${CY-65}" width="170" height="62" rx="8" fill="${NV}" stroke="#fff" stroke-width="3"/>${txt(CX,CY-21,'kWh',32,'middle','#F5B800')}
  <path class="pulse" d="M${CX+8} ${CY+12} L${CX-22} ${CY+52} H${CX+2} L${CX-10} ${CY+82} L${CX+28} ${CY+38} H${CX+4} Z" fill="#fff"/></g>
 ${grp('s12',[0,1])}${grp('s345',[2,3,4])}${grp('s67',[5,6])}
 <g class="part" id="loop">${arrow(6,0)}</g>`,
 labels:[[40,80,'Feedback',300,150,'start']],
 steps:[['Collect <b>12 to 36 months</b> of bills, then relate energy to output to set a <b>baseline</b>.',['s12','meter']],
        ['Measure on site with portable instruments, then list saving measures and rank them by <b>payback</b>.',['s345']],
        ['<b>Report</b>, implement, then <b>verify</b> savings against the baseline. Results feed the next audit.',['s67','loop']]],
 fact:['Payback = Investment / Savings','A VSD on a 55 kW pump at 75% speed paid back in about 2.5 months.'],
 end:'Walk-through, detailed and investment grade audits, the seven steps, common mistakes and a payback example.',
 caption:'From bills to verified savings: the seven steps of an energy audit.',
 tags:['#EnergyAudit','#EnergyEfficiency','#EnergyManagement','#ISO50001','#ZentaEngineering']};
})();
