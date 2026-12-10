// Video spec for /fiber-splicing-fusion-vs-mechanical/. Facts from the article only.
// Side views, not to scale. Top: fusion splice, two cleaved fibers held in V-groove clamps, two electrodes strike an arc
// at the joint and weld the ends into one piece of glass; light passes straight on through the core.
// Bottom: mechanical splice, ends butted in an alignment sleeve with index matching gel, held by a clamp; light passes
// on and a small part reflects back at the joint (higher reflectance than fusion).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const fib=(x1,x2,y)=>`<rect x="${x1}" y="${y-20}" width="${x2-x1}" height="40" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="${x1}" y="${y-5}" width="${x2-x1}" height="10" fill="${TL}"/>`;
BLUE['fiber-splicing-fusion-vs-mechanical'] = {
 pill:'TELECOM', title:'How <em>Fiber Splicing</em> Works',
 svg:`${t(40,80,'FUSION',30,'start',LB)}${t(40,420,'MECHANICAL',30,'start',LB)}
 <g class="part" id="fibers">${fib(40,494,200)}${fib(506,960,200)}
  <path d="M150 220H330V290H150Z M670 220H850V290H670Z" fill="${TL}" fill-opacity=".5" stroke="${LB}" stroke-width="4"/>
  <path d="M215 220L240 240L265 220M735 220L760 240L785 220" fill="none" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M40 200H960" stroke="#fff" stroke-width="5" style="--p:.7s"/></g>
 <g class="part" id="arc"><path d="M478 40H522L508 148H492Z" fill="#c7d3df" stroke="${LB}" stroke-width="4"/>
  <path d="M478 360H522L508 252H492Z" fill="#c7d3df" stroke="${LB}" stroke-width="4"/>
  <path class="pulse" d="M500 150L488 168L512 184L488 200L512 216L488 232L500 250" fill="none" stroke="#F5B800" stroke-width="6" stroke-linejoin="round"/></g>
 <g class="part" id="mech"><rect x="300" y="520" width="400" height="100" rx="14" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="5"/>
  <rect x="380" y="486" width="240" height="34" rx="6" fill="#c7d3df" stroke="${LB}" stroke-width="4"/>
  ${fib(40,494,570)}${fib(506,960,570)}
  <rect x="482" y="546" width="36" height="48" rx="10" fill="#F5B800" fill-opacity=".75"/>
  <path class="flow" d="M40 570H960" stroke="#fff" stroke-width="5" style="--p:.7s"/>
  <path class="flow" d="M490 600V660H360" fill="none" stroke="#ff8a50" stroke-width="5" style="--p:.7s" marker-end="url(#ah)"/>
  ${t(330,668,'Back reflection',24,'end','#ff8a50')}</g>`,
 labels:[[620,80,'Electric arc',505,160,'start'],[960,355,'V-groove clamp',760,290,'end'],
         [960,440,'Clamp',620,500,'end'],[40,480,'Alignment sleeve',330,530,'start'],[960,730,'Index matching gel',512,594,'end']],
 steps:[['Both fibers are stripped, cleaned and <b>cleaved</b>, then aligned in <b>V-grooves</b> to a fraction of a micrometre.',['fibers']],
        ['A <b>fusion splicer</b> strikes an electric arc and welds the ends into one piece of glass: loss below 0.1 dB.',['arc','fibers']],
        ['A <b>mechanical splice</b> butts the ends in a sleeve with <b>index matching gel</b>: loss a few tenths of a dB.',['mech']]],
 fact:['L ≈ 4.34 (d / w)² dB','With w about 4.6 µm, a 1 µm core offset already costs about 0.2 dB.'],
 end:'Causes of splice loss, fusion and mechanical steps, reflectance, cost, when to use each and a 10 km link budget.',
 caption:'Fusion vs mechanical fiber splicing: an arc weld below 0.1 dB against a gel filled sleeve of a few tenths of a dB.',
 tags:['#FiberOptics','#FiberSplicing','#Telecom','#FTTH','#ZentaEngineering']};
})();
