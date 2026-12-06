// Video spec for /mining-engineering/rock-mass-classification/. Facts from the article only.
// Top: the article's 1500 mm core run at 0.6 px per mm (pieces 250,60,350,50,70,200,90,210 mm, 220 mm lost); pieces of 100 mm or more shaded.
// Bottom: jointed rock mass around a horseshoe drive with radial rock bolts and shotcrete; groundwater seeps down a joint to the crown.
// Right: the worked granite RMR ratings (12+13+10+25+10, minus 5 = 65).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const L=[250,60,350,50,70,200,90,210]; let x=50, core='';
L.forEach(l=>{const w=l*0.6; core+=`<rect x="${x+2}" y="80" width="${w-4}" height="56" rx="6" fill="${l>=100?TL:NV}" stroke="${LB}" stroke-width="3"/>`+(l>=100?t(x+w/2,66,l,24):''); x+=w;});
core+=`<rect x="${x+2}" y="80" width="${220*0.6-4}" height="56" rx="6" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>`;
const cx=315, cy=520, R=130;
let bolts='';
[200,225,250,270,290,315,340].forEach(a=>{const [x1,y1]=P(cx,cy,R+8,a),[x2,y2]=P(cx,cy,R+95,a),[p1,q1]=P(cx,cy,R+8,a);
 bolts+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="${p1.toFixed(1)}" cy="${q1.toFixed(1)}" r="8" fill="#fff"/>`;});
[590,640].forEach(y=>{bolts+=`<path d="M${cx-R-8} ${y} H${cx-R-95} M${cx+R+8} ${y} H${cx+R+95}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="${cx-R-8}" cy="${y}" r="8" fill="#fff"/><circle cx="${cx+R+8}" cy="${y}" r="8" fill="#fff"/>`;});
let joints='';
for(let i=-6;i<10;i++) joints+=`<path d="M${30+i*90} 230 l300 470" stroke="${LB}" stroke-width="2.5" opacity=".55"/>`;
for(let i=0;i<14;i++) joints+=`<path d="M${30+i*80} 230 l-380 470" stroke="${LB}" stroke-width="2.5" opacity=".35"/>`;
const rows=[['Strength','12'],['RQD','13'],['Spacing','10'],['Joints','25'],['Water','10'],['Orientation','−5']];
BLUE['rock-mass-classification'] = {
 pill:'MINING', title:'How <em>Rock Mass Classification</em> Works',
 svg:`<defs><clipPath id="rmc"><rect x="30" y="230" width="570" height="470" rx="14"/></clipPath></defs>
 <g class="part" id="core">${core}${t(500,190,'RQD = 1010 ÷ 1500 = 67%',30)}</g>
 <g class="part" id="rock"><rect x="30" y="230" width="570" height="470" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/><g clip-path="url(#rmc)">${joints}</g>
  <path class="flow" d="M${cx-102} 230 L${cx-2} ${cy-R-8}" stroke="#fff" stroke-width="4" style="--p:1.2s"/>
  <circle cx="${cx}" cy="${cy-R+18}" r="7" fill="#fff" class="pulse"/></g>
 <g class="part" id="tunnel"><path d="M${cx-R} 698 V${cy} A${R} ${R} 0 0 1 ${cx+R} ${cy} V698 Z" fill="#071a30"/><path d="M${cx-R} 698 V${cy} A${R} ${R} 0 0 1 ${cx+R} ${cy} V698" fill="none" stroke="${TL}" stroke-width="14"/>${t(cx,640,'Drive',26)}</g>
 <g class="part" id="bolts">${bolts}</g>
 <g class="part" id="panel"><rect x="630" y="230" width="340" height="470" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(800,274,'RMR ratings',28,'middle','#F5B800')}
  ${rows.map(([a,b],i)=>t(655,326+i*50,a,26,'start')+t(945,326+i*50,b,26,'end',LB)).join('')}
  <path d="M655 600 H945" stroke="${LB}" stroke-width="3"/>${t(800,646,'RMR = 65',32)}${t(800,684,'Class II, good rock',24,'middle',LB)}</g>`,
 labels:[[960,36,'Lost core',885,80,'end'],[40,745,'Rock bolts',145,640,'start'],[595,745,'Joint sets',545,690,'end']],
 steps:[['<b>RQD</b> counts core pieces of 100 mm or more: 1010 ÷ 1500 mm gives <b>67%</b>, fair rock.',['core']],
        ['<b>RMR</b> adds five ratings on a 0 to 100 scale, then adjusts for <b>joint orientation</b>.',['panel','rock']],
        ['The <b>Q-system</b> chart uses Q and span to pick <b>bolt</b> spacing and <b>shotcrete</b> thickness.',['bolts','tunnel']]],
 fact:['RMR 65: Class II, Q ≈ 10','Granite drive: basic RMR 70, minus 5 for joint orientation; RMR ≈ 9 ln Q + 44.'],
 end:'RQD, the five RMR parameters and classes, GSI, the Q-system chart and a worked granite drive example.',
 caption:'How good is the rock? RQD, RMR and the Q-system turn core logs and joint mapping into a rating that guides tunnel support.',
 tags:['#RockMechanics','#MiningEngineering','#RMR','#Tunnelling','#ZentaEngineering']};
})();
