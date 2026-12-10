// Video spec for /petroleum-engineering/well-completion-types/. Facts from the article only.
// Two vertical well sections side by side through the same reservoir band. Left, open hole: casing and cement end
// just above the reservoir, the reservoir section is bare rock, oil flows in along the whole rock face. Right, cased
// and perforated: casing and cement run through the reservoir, perforation tunnels cross casing and cement into the
// rock and oil enters only through them. In both, tubing hangs from the wellhead, a packer seals the annulus above
// the pay, and oil enters the tubing below the packer and rises to the wellhead.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const OIL='#F5B800', CEM='#8fa3b8';
const TOP=150, RT=440, RB=700;
const well=(cx,shoe,id)=>`<rect x="${cx-80}" y="${TOP}" width="30" height="${shoe-TOP}" fill="${CEM}" fill-opacity=".55"/>
  <rect x="${cx+50}" y="${TOP}" width="30" height="${shoe-TOP}" fill="${CEM}" fill-opacity=".55"/>
  <path d="M${cx-50} ${TOP-10} V${shoe} M${cx+50} ${TOP-10} V${shoe}" stroke="${LB}" stroke-width="8"/>
  <rect x="${cx-64}" y="54" width="128" height="50" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M${cx+64} 79 H${cx+150}" stroke="${LB}" stroke-width="10"/>`;
const tubing=cx=>`<path d="M${cx-14} 104 V420 M${cx+14} 104 V420" stroke="#fff" stroke-width="5"/>
  <rect x="${cx-48}" y="372" width="30" height="34" fill="${TL}" stroke="#fff" stroke-width="3"/><rect x="${cx+18}" y="372" width="30" height="34" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <path class="flow" d="M${cx} 520 V100 M${cx+64} 79 H${cx+145}" stroke="${OIL}" stroke-width="7" fill="none" style="--p:.9s" marker-end="url(#ah)"/>`;
let perfs='', perfFlow='';
for(const y of [480,540,600,660]){for(const s of [-1,1]){const x0=750+s*50,x1=750+s*150;
  perfs+=`<path d="M${x0} ${y} L${x1} ${y}" stroke="${OIL}" stroke-width="9" stroke-linecap="round"/>`;
  perfFlow+=`<path class="flow" d="M${750+s*215} ${y} H${750+s*58}" stroke="#fff" stroke-width="4" style="--p:1s" marker-end="url(#ahw)"/>`;}}
let ohFlow='';for(const y of [480,550,620,680]){for(const s of [-1,1]){ohFlow+=`<path class="flow" d="M${250+s*215} ${y} H${250+s*80}" stroke="#fff" stroke-width="4" style="--p:1s" marker-end="url(#ahw)"/>`;}}
BLUE['well-completion-types'] = {
 pill:'PETROLEUM', title:'How <em>Well Completion Types</em> Work',
 svg:`<g class="part" id="ground"><path d="M30 ${TOP} H970" stroke="#c98a3a" stroke-width="6"/>
  <rect x="30" y="${RT}" width="940" height="${RB-RT}" fill="#c9975b" fill-opacity=".35" stroke="#c9975b" stroke-width="3"/>
  ${txt(500,RB+32,'Reservoir',26,'middle','#e8c08a')}</g>
 <g class="part" id="open">${well(250,RT-20)}
  <path d="M170 ${RT-20} Q160 480 176 530 Q186 580 168 630 Q160 680 180 ${RB} H320 Q340 660 330 620 Q318 570 334 520 Q344 470 330 ${RT-20} Z" fill="${NV}" stroke="${LB}" stroke-width="3" stroke-dasharray="8 6"/>
  ${ohFlow}${txt(250,30,'Open hole',28,'middle')}</g>
 <g class="part" id="cased">${well(750,RB)}<path d="M700 ${RB} H800" stroke="${LB}" stroke-width="8"/>
  ${txt(750,30,'Cased and perforated',28,'middle')}</g>
 <g class="part" id="perfs">${perfs}${perfFlow}</g>
 <g class="part" id="tubing">${tubing(250)}${tubing(750)}</g>`,
 labels:[[380,250,'Casing',300,250,'start'],[380,330,'Cement',320,300,'start'],[960,300,'Packer',797,390,'end'],
         [970,220,'Tubing',764,250,'end'],[40,748,'Bare rock face',176,665,'start']],
 steps:[['<b>Open hole</b>: casing is cemented just above the reservoir, so oil enters along the whole bare rock face.',['open']],
        ['<b>Cased and perforated</b>: a perforating gun shoots tunnels through casing and cement into the rock.',['cased','perfs']],
        ['Oil enters the <b>tubing</b> below the <b>packer</b>, which seals the annulus, and rises to the wellhead.',['tubing']]],
 fact:['P = ρgh = 29.4 MPa','Brine at 1200 kg/m³ over 2500 m holds back a 27.0 MPa reservoir.'],
 end:'Open hole and cased wells, liners, gravel packs, single and multiple zone designs and a brine pressure example.',
 caption:'Open hole against cased and perforated: how oil gets from the reservoir into a well.',
 tags:['#WellCompletion','#PetroleumEngineering','#OilAndGas','#Perforation','#ZentaEngineering']};
})();
