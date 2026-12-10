// Video spec for /absorption-vs-adsorption/. Facts from the article only.
// Absorption: solute into the bulk of a liquid; counter-current packed absorber, gas rises, solvent flows down,
// lean solvent in at top, rich solvent out at bottom. Adsorption: molecules held on the surface of a porous solid.
// Langmuir isotherm q = q_m K p / (1 + K p) levels off at the monolayer capacity. Example: K p = 3.0, 75% coverage, 15 kg carbon.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
let pack='';for(let y=200;y<=580;y+=38)pack+=`<path d="M216 ${y} L384 ${y+30}" stroke="${LB}" stroke-width="2" opacity="0.6"/>`;
// porous particle with pores; molecules lining the pore walls
const cx=770,cy=255,R=185;
let pores='',mols='';
const pp=[[200,60],[250,40],[320,70],[20,50],[110,45],[160,30]];
for(const [a,l] of pp){const [x1,y1]=P(cx,cy,R+4,a),[x2,y2]=P(cx,cy,R-l-60,a+15);
 pores+=`<path d="M${x1.toFixed(0)} ${y1.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="${NV}" stroke-width="34" stroke-linecap="round"/>`;
 for(let k=0;k<4;k++){const t=0.15+k*0.22,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,nx=-(y2-y1),ny=(x2-x1),n=Math.hypot(nx,ny);
  mols+=`<circle class="pulse" cx="${(x+nx/n*11).toFixed(0)}" cy="${(y+ny/n*11).toFixed(0)}" r="7" fill="#fff"/><circle cx="${(x-nx/n*11).toFixed(0)}" cy="${(y-ny/n*11).toFixed(0)}" r="7" fill="#fff"/>`;}}
// Langmuir curve q = 4 K p /(1+K p), K = 0.25, p 0..40 kPa
const X0=600,Y0=700,sx=8.5,sy=34;let c='M'+X0+' '+Y0;
for(let p=1;p<=40;p++){const q=4*0.25*p/(1+0.25*p);c+=` L${(X0+p*sx).toFixed(1)} ${(Y0-q*sy).toFixed(1)}`;}
BLUE['absorption-vs-adsorption'] = {
 pill:'CHEMICAL', title:'How <em>Absorption vs Adsorption</em> Works',
 svg:`<defs><clipPath id="pcl"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
 <g class="part" id="absorber"><rect x="210" y="90" width="180" height="600" rx="40" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="216" y="190" width="168" height="420" fill="${TL}" opacity="0.35"/>${pack}
  <path d="M30 160 H210 M390 140 H500 M210 640 H30 M500 650 H390" stroke="${LB}" stroke-width="10" fill="none"/>
  ${fl('M30 160 H206')}${fl('M390 140 H496')}${fl('M210 640 H34')}${fl('M500 650 H394')}
  ${fl('M265 130 V640','1.6s')}${fl('M335 640 V130','1.2s')}
  ${txt(30,112,'Lean',24,'start')}${txt(30,140,'solvent',24,'start')}${txt(396,118,'Clean gas',24,'start')}${txt(500,694,'Gas in',24,'end')}${txt(30,684,'Rich',24,'start')}${txt(30,712,'solvent',24,'start')}</g>
 <g class="part" id="adsorber"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${TL}" stroke="${LB}" stroke-width="4"/><g clip-path="url(#pcl)">${pores}${mols}</g>
  ${fl('M520 230 H580')}${fl('M520 300 H580')}</g>
 <g class="part" id="iso"><path d="M${X0} 520 V${Y0} H960" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M${X0} ${Y0-4*sy} H960" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="${c}" fill="none" stroke="#F5B800" stroke-width="6"/>
  ${txt(X0-12,640,'q',26,'end')}${txt(960,738,'p',26,'end')}${txt(X0-12,Y0-4*sy+8,'q',26,'end')}${txt(X0-12,Y0-4*sy+20,'m',18,'start')}</g>`,
 labels:[[240,40,'Absorber',240,90,'middle'],[650,490,'Porous solid',700,420,'end'],[950,665,'Isotherm',800,584,'end']],
 steps:[['<b>Absorption</b> takes a gas into the <b>bulk</b> of a liquid solvent, as in a counter-current packed column.',['absorber']],
        ['<b>Adsorption</b> holds molecules on the <b>surface</b> of a porous solid such as activated carbon.',['adsorber']],
        ['Adsorption loading follows an <b>isotherm</b> and levels off at the <b>monolayer capacity</b> as sites fill.',['iso']]],
 fact:['q = q<sub>m</sub>Kp ÷ (1 + Kp)','At Kp = 3.0 coverage is 75%, so 45 mol needs 15 kg of carbon.'],
 end:'A side by side table, Henry\'s law, Langmuir isotherms, mass transfer, regeneration and a carbon bed example.',
 caption:'One letter apart: absorption takes a gas into a liquid, adsorption holds it on a solid surface.',
 tags:['#Absorption','#Adsorption','#ChemicalEngineering','#MassTransfer','#ZentaEngineering']};
})();
