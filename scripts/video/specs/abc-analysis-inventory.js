// Video spec for /abc-analysis-inventory/. Facts from the article only (ten item worked example).
// Pareto chart: bars = each item's share of annual consumption value, sorted high to low; line = cumulative share; bands = classes A, B, C.
(()=>{
const T=(x,y,t,a='middle',s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="700" font-size="${s}">${t}</text>`;
const v=[48.4,26.6,6.5,5.6,5.4,3.3,1.2,1.2,1.0,0.8];
const Y=p=>640-p*5.6, XC=i=>130+i*84+35;
let c=0; const cum=v.map(x=>(c+=x, Math.min(c,100)));
const line='M120 640 '+cum.map((p,i)=>`L${XC(i)} ${Y(p).toFixed(1)}`).join(' ');
const band=(id,a,b,col,lab)=>`<g class="part" id="${id}"><rect x="${126+a*84}" y="70" width="${(b-a)*84}" height="570" fill="${col}" opacity="0.22"/>${T(126+(a+b)*42,700,lab,'middle',30,'#F5B800')}</g>`;
BLUE['abc-analysis-inventory'] = {
 pill:'MANUFACTURING', title:'How <em>ABC Analysis</em> Works',
 svg:`${band('za',0,2,'#ff7a45','A 75.1%')}${band('zb',2,5,'#F5B800','B 17.5%')}${band('zc',5,10,'#13a89e','C 7.5%')}
 <g class="part" id="ax"><path d="M120 60 V640 H975" fill="none" stroke="${LB}" stroke-width="4"/>${T(108,Y(100)+9,'100%','end',24)}${T(108,Y(50)+9,'50%','end',24)}${T(108,649,'0','end',24)}
  <path d="M120 ${Y(80)} H970" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/></g>
 <g class="part" id="bars">${v.map((p,i)=>`<rect x="${130+i*84+7}" y="${Y(p).toFixed(1)}" width="56" height="${(p*5.6).toFixed(1)}" fill="${TL}" stroke="${LB}" stroke-width="2"/>`).join('')}</g>
 <g class="part" id="cum"><path d="${line}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path class="flow" d="${line}" fill="none" stroke="${NV}" stroke-width="3" style="--p:1.4s"/>
  ${cum.map((p,i)=>`<circle cx="${XC(i)}" cy="${Y(p).toFixed(1)}" r="8" fill="#fff"/>`).join('')}<circle class="pulse" cx="${XC(1)}" cy="${Y(75.1).toFixed(1)}" r="13" fill="#F5B800"/></g>`,
 labels:[[330,430,'Servo motor 48.4%',XC(0)+28,Y(48.4)+20,'start'],[790,250,'Cumulative share',XC(6),Y(97)+8,'middle'],[690,540,'Hex bolts: most units',XC(7),Y(1.2)-4,'middle'],[960,Y(80)-14,'80%',930,Y(80),'end']],
 steps:[['Multiply <b>unit cost × annual units</b> for each item, then sort from highest to lowest value.',['ax','bars']],
        ['Add the shares as you go. Here <b>2 of 10 items</b> already give <b>75.1%</b> of the value.',['cum','za']],
        ['Draw the lines: tight control for <b>A</b>, medium for <b>B</b>, basic for <b>C</b>. Rank by value, not volume.',['zb','zc']]],
 fact:['Value = unit cost × annual units','In the example, 2 of 10 items give 75.1% of annual value.'],
 end:'A ten item worked example, typical class splits, weak spots and a six step plan.',
 caption:'Which stores items deserve your counting time? ABC analysis ranks them by annual consumption value.',
 tags:['#ABCAnalysis','#InventoryManagement','#ManufacturingEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
