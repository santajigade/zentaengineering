// Video spec for /civil-engineering/bolted-vs-welded-connections/. Facts from the article only.
// Side views of a lap joint under tension P, plate thickness exaggerated. Top: bolted, 5 x M20 class 4.6, end distance 40,
// pitch 60 (drawn 1 unit = 1 mm along the joint), force crosses the shear plane. Bottom: two 6 mm shop fillet side welds,
// each 140 mm long, force passes through the weld throat t_e = 0.7 s. Worked example: 200 kN.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const bolt=x=>`<rect x="${x-11}" y="148" width="22" height="104" fill="#fff" stroke="${LB}" stroke-width="2"/><rect x="${x-19}" y="136" width="38" height="14" rx="2" fill="#fff" stroke="${LB}" stroke-width="2"/><rect x="${x-19}" y="250" width="38" height="16" rx="2" fill="#fff" stroke="${LB}" stroke-width="2"/>`;
const bx=[420,480,540,600,660];
BLUE['bolted-vs-welded-connections'] = {
 pill:'CIVIL', title:'How <em>Bolted vs Welded</em> Joints Work',
 svg:`<g class="part" id="bplates">
  <rect x="110" y="150" width="590" height="50" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="380" y="200" width="510" height="50" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M100 175H40" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>${t(60,145,'P',30)}
  <path d="M900 225H960" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>${t(960,290,'P = 200 kN',28,'end')}</g>
 <g class="part" id="bolts">${bx.map(bolt).join('')}
  <path d="M380 200H700" stroke="#ff5a5a" stroke-width="4" stroke-dasharray="10 6"/>
  ${t(540,115,'5 x M20, pitch 60',26)}</g>
 <g class="part" id="bpath"><path class="flow" d="M885 225H660V175H120" stroke="#F5B800" stroke-width="6" fill="none" style="--p:1s"/></g>
 <g class="part" id="wplates">
  <rect x="110" y="470" width="450" height="50" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="420" y="520" width="470" height="50" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M100 495H40" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>${t(60,465,'P',30)}
  <path d="M900 545H960" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/>${t(940,605,'P',30)}</g>
 <g class="part" id="weld">
  <rect x="420" y="500" width="140" height="20" fill="#F5B800" stroke="#fff" stroke-width="2"/>
  <path d="M430 520l10 -20M450 520l10 -20M470 520l10 -20M490 520l10 -20M510 520l10 -20M530 520l10 -20M550 520l8 -16" stroke="#3d3510" stroke-width="3"/>
  ${t(660,630,'6 mm fillet, 140 mm each side',26)}${t(660,670,'throat 0.7 x 6 = 4.2 mm',26,'middle','#F5B800')}</g>
 <g class="part" id="wpath"><path class="flow" d="M885 545H540V495H120" stroke="#F5B800" stroke-width="6" fill="none" style="--p:1s"/></g>`,
 labels:[[30,60,'Bolted lap joint',150,150,'start'],[30,410,'Welded lap joint',150,470,'start'],[30,330,'Shear plane',400,200,'start'],[30,720,'Fillet weld',430,515,'start']],
 steps:[['In a <b>bolted joint</b> the force crosses the <b>shear plane</b> through the bolts, by shear and bearing.',['bplates','bolts','bpath']],
        ['In a <b>welded joint</b> the force passes through the <b>weld throat</b>, with no holes in the plates.',['wplates','weld','wpath']],
        ['For <b>200 kN</b>: five <b>M20 class 4.6</b> bolts, or two <b>6 mm fillet welds</b> each 140 mm long.',['bolts','weld']]],
 fact:['t_e = 0.7 s','Fillet weld throat in IS 800, the section that carries the force.'],
 end:'Bolt shear and bearing, HSFG bolts, fillet and butt welds, IS 800 checks, a 200 kN worked example and inspection.',
 caption:'Bolted vs welded connections: bolts carry load across the shear plane, welds through the throat. Same 200 kN joint designed both ways.',
 tags:['#SteelStructures','#StructuralEngineering','#IS800','#CivilEngineering','#ZentaEngineering']};
})();
