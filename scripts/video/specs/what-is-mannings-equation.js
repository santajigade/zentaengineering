// Video spec for /mechanical-engineering/what-is-mannings-equation/. Facts from the article only.
// Top: trapezoidal concrete channel to scale (b 2.0 m, y 0.8 m, side slopes 1:2) with the wetted perimeter highlighted.
// Bottom: side view of water flowing downhill along a bed of slope S, water surface parallel to the bed.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
// scale 140 px per metre: bottom 360..640 at y 404, water surface y 292, bank top y 250
const bed=(x)=>540+160*(x-40)/920;
BLUE['what-is-mannings-equation'] = {
 pill:'MECHANICAL', title:'How <em>Manning\'s Equation</em> Works',
 svg:`<g class="part" id="section"><path d="M52 250L360 404H640L948 250" stroke="${LB}" stroke-width="6" fill="none"/>
  <path d="M136 292H864L640 404H360Z" fill="${NV}"/><path d="M136 292H864" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/>
  ${T(500,362,'A',34)}
  <path d="M360 436H640M360 420V452M640 420V452" stroke="#fff" stroke-width="4"/>${T(500,482,'b = 2.0 m',26)}
  <path d="M960 292V404M945 292H975M945 404H975" stroke="#fff" stroke-width="4"/>${T(925,362,'y',30,'end')}</g>
 <g class="part" id="wp"><path d="M136 292L360 404H640L864 292" stroke="${TL}" stroke-width="16" fill="none" stroke-linejoin="round"/></g>
 <g class="part" id="slope"><path d="M40 ${bed(40)}L960 ${bed(960)}V730H40Z" fill="${NV}" opacity="0.6"/>
  <path d="M40 ${bed(40)}L960 ${bed(960)}" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="water2"><path d="M40 ${bed(40)-46}L960 ${bed(960)-46}L960 ${bed(960)}L40 ${bed(40)}Z" fill="${TL}" opacity="0.75"/>
  <path class="flow" style="--p:0.9s" d="M60 ${bed(60)-23}L930 ${bed(930)-23}" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/></g>`,
 labels:[[60,180,'Free surface',170,292,'start'],[940,180,'Wetted perimeter P',768,340,'end'],[60,735,'Bed slope S',300,bed(300),'start']],
 steps:[['Water in an open channel runs downhill under gravity, down a <b>bed slope S</b>.',['slope','water2']],
        ['The bed and sides it touches are the <b>wetted perimeter P</b>. R = A/P is the hydraulic radius.',['section','wp']],
        ['A rougher lining has a bigger <b>n</b>. Doubling n halves the velocity.',['wp','water2']]],
 fact:['V = (1/n) R<sup>2/3</sup> S<sup>1/2</sup>','0.80 m deep: 1.92 m/s and 5.53 m³/s.'],
 end:'n values from published tables, a worked concrete channel and what weeds do to its capacity.',
 caption:'Why is water fast in a concrete drain and slow in a weedy ditch? Manning\'s equation explained.',
 tags:['#FluidMechanics','#ManningsEquation','#OpenChannelFlow','#CivilEngineering','#ZentaEngineering']};
})();
