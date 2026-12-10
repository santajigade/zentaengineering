// Video spec for /aircraft-materials/. Facts from the article only.
// Top view of an airliner, nose to the right, with material zones as in the article figure:
// aluminium fuselage and wing skins, titanium pylons and gear fittings, composite flaps, ailerons and tail.
// Below: mass of the 50 kN, 1.0 m tension tie from the worked example.
(()=>{
const AL='#2a5a80', TI='#F5B800';
const txt=(x,y,t,a='start',s=24,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
// wing geometry (upper wing in the picture; the lower one is mirrored about y = 280)
const LE=y=>580-(255-y)*180/205, TE=y=>440-(255-y)*100/205;
const m=y=>560-y; // mirror
const wing=s=>{const f=y=>s?y:m(y);return `<path d="M${LE(255)} ${f(255)} L400 ${f(50)} L340 ${f(50)} L${TE(255)} ${f(255)} Z" fill="${AL}" stroke="${LB}" stroke-width="4"/>`;};
const flap=s=>{const f=y=>s?y:m(y);const y1=240,y2=70;return `<path d="M${TE(y1)} ${f(y1)} L${TE(y2)} ${f(y2)} L${TE(y2)+16} ${f(y2)} L${TE(y1)+16} ${f(y1)} Z" fill="${TL}" stroke="${LB}" stroke-width="2"/>`;};
const stab=s=>{const f=y=>s?y:m(y);return `<path d="M200 ${f(258)} L130 ${f(150)} L100 ${f(150)} L95 ${f(258)} Z" fill="${TL}" stroke="${LB}" stroke-width="3"/>`;};
const eng=s=>{const f=y=>s?y:m(y);return `<rect x="510" y="${f(150)-18}" width="85" height="36" rx="14" fill="${NV}" stroke="${LB}" stroke-width="3"/>`;};
const pyl=s=>{const f=y=>s?y:m(y);return `<rect x="470" y="${f(150)-7}" width="44" height="14" fill="${TI}" stroke="#fff" stroke-width="2"/>`;};
const bars=[['2024-T3',0.401,AL],['7075-T6',0.277,AL],['Ti-6Al-4V',0.267,TI],['CFRP',0.065,TL]];
BLUE['aircraft-materials'] = {
 pill:'AEROSPACE', title:'How <em>Aircraft Materials</em> Are Chosen',
 svg:`<g class="part" id="wing">${wing(1)}${wing(0)}</g>
 <g class="part" id="fus"><path d="M80 258 H860 Q935 262 945 280 Q935 298 860 302 H80 Q64 280 80 258 Z" fill="${AL}" stroke="${LB}" stroke-width="4"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(i=>`<rect x="${640+i*14}" y="263" width="7" height="6" rx="2" fill="${LB}" opacity=".7"/>`).join('')}</g>
 <g class="part" id="eng">${eng(1)}${eng(0)}</g>
 <g class="part" id="ti"><g class="pulse">${pyl(1)}</g><g class="pulse">${pyl(0)}</g>
  <rect x="452" y="230" width="26" height="12" fill="${TI}" stroke="#fff" stroke-width="2"/><rect x="452" y="318" width="26" height="12" fill="${TI}" stroke="#fff" stroke-width="2"/></g>
 <g class="part" id="comp">${flap(1)}${flap(0)}${stab(1)}${stab(0)}<rect x="70" y="276" width="110" height="8" fill="${TL}" stroke="${LB}" stroke-width="2"/></g>
 <g class="part" id="bars">${txt(30,560,'Mass of a 50 kN, 1.0 m tension tie','start',26,LB)}
  ${bars.map(([n,v,c],i)=>{const y=578+i*42,w=v*1500;return `${txt(185,y+26,n,'end',24)}<rect x="200" y="${y}" width="${w}" height="32" rx="4" fill="${c}" stroke="${LB}" stroke-width="2"/>${txt(212+w,y+26,v.toFixed(3)+' kg','start',24)}`;}).join('')}</g>`,
 labels:[[790,215,'Fuselage skin',790,262,'middle'],[560,60,'Wing skin',430,125,'middle'],[700,112,'Ti pylon',492,146,'start'],
         [40,120,'Composite tail',150,200,'start'],[60,470,'Composite flaps',395,400,'start'],[660,410,'Ti gear fittings',470,328,'start']],
 steps:[['<b>Aluminium 2024</b> skins the fuselage and lower wing in tension; stronger <b>7075</b> takes the upper wing skin.',['fus','wing']],
        ['<b>Titanium</b> Ti-6Al-4V is used for engine pylons and gear fittings: it keeps its strength hot and resists corrosion.',['ti','eng']],
        ['<b>Carbon fibre</b> flaps and tail save weight: a 50 kN tie is <b>0.065 kg</b> in CFRP, 0.401 kg in 2024-T3.',['comp','bars']]],
 fact:['Specific strength = σ ÷ ρ','CFRP along the fibres reaches 775 kN·m/kg, against 124.5 for 2024-T3.'],
 end:'Aluminium, titanium, steel and composites, where each is used, and a specific strength example.',
 caption:'Why is an airliner built from aluminium, titanium and carbon fibre? Specific strength, fatigue and corrosion decide.',
 tags:['#AircraftMaterials','#AerospaceEngineering','#Composites','#EngineeringStudents','#ZentaEngineering']};
})();
