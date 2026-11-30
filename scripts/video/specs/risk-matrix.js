// Video spec for /safety-engineering/risk-matrix/. Facts from the article only.
// 5 x 5 matrix, likelihood L on x (1 to 5), severity C on y (1 bottom to 5 top). Cell colour from score R = L x C:
// 1 to 4 low (green), 5 to 9 medium (yellow), 10 to 14 high (orange), 15 to 25 extreme (red).
// Worked example hazard A (forklift): L 3, C 4 = 12 high; segregation lowers L to 1: 1 x 4 = 4 low. Marker moves L3 to L1.
(()=>{
const t=(x,y,s,fs=22,a='middle',c='#fff',r='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}"${r}>${s}</text>`;
const X0=200,Y0=150,S=110;
const band=r=>r<=4?'#2e9e5b':r<=9?'#d9b736':r<=14?'#e07f2c':'#cf3f3a';
let cells='';
for(let L=1;L<=5;L++)for(let C=1;C<=5;C++){const x=X0+(L-1)*S,y=Y0+(5-C)*S,r=L*C;
 cells+=`<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${band(r)}" stroke="#0b2545" stroke-width="4"/>`+t(x+10,y+28,r,22,'start','#0b2545');}
const ax=(5-1)*0, mx=X0+2*S+S/2, my=Y0+(5-4)*S+S/2;
BLUE['risk-matrix'] = {
 pill:'SAFETY', title:'How a <em>Risk Matrix</em> Works',
 svg:`<style>.hzA{animation:hzA 6s ease-in-out infinite}@keyframes hzA{0%,35%{transform:translateX(0);opacity:1}55%,88%{transform:translateX(${-2*S}px);opacity:1}94%{transform:translateX(${-2*S}px);opacity:0}96%{transform:translateX(0);opacity:0}100%{transform:translateX(0);opacity:1}}</style>
 <g class="part" id="grid">${cells}<rect x="${X0}" y="${Y0}" width="${5*S}" height="${5*S}" fill="none" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="axes">${[1,2,3,4,5].map(i=>t(X0+(i-1)*S+S/2,Y0+5*S+34,i,26,'middle','#cfe6f5')+t(X0-22,Y0+(5-i)*S+S/2+9,i,26,'middle','#cfe6f5')).join('')}
  ${t(X0+2.5*S,Y0+5*S+74,'Likelihood L',28,'middle','#7fd3ff')}${t(120,Y0+2.5*S,'Severity C',28,'middle','#7fd3ff',` transform="rotate(-90 120 ${Y0+2.5*S})"`)}</g>
 <g class="part" id="haz"><g class="hzA"><circle cx="${mx}" cy="${my}" r="24" fill="#fff" stroke="#0b2545" stroke-width="5"/>${t(mx,my+9,'A',26,'middle','#0b2545')}</g></g>`,
 labels:[[mx,110,'Hazard A',mx,my-28,'middle'],[770,190,'Extreme',735,205,'start'],[770,560,'High',735,535,'start'],[770,680,'Medium',735,645,'start']],
 steps:[['Score <b>likelihood</b> and <b>severity</b> from 1 to 5. Risk is <b>R = L × C</b>.',['grid','axes']],
        ['The score sets the band: <b>1 to 4 low</b>, 5 to 9 medium, 10 to 14 high, <b>15 to 25 extreme</b>.',['grid']],
        ['Forklift hazard: <b>3 × 4 = 12</b>, high. Segregating routes cuts likelihood to 1: <b>1 × 4 = 4</b>, low.',['haz']]],
 fact:['R = 3 × 4 = 12, high','Segregating forklift and pedestrian routes drops likelihood to 1, so R = 1 × 4 = 4, low.'],
 end:'Likelihood and severity scales, risk bands and ALARP, how to use and calibrate a matrix, and its pitfalls.',
 caption:'How do safety teams decide which hazard to fix first? Likelihood times severity, read off a 5 x 5 risk matrix.',
 tags:['#RiskMatrix','#RiskAssessment','#ALARP','#SafetyEngineering','#ZentaEngineering']};
})();
