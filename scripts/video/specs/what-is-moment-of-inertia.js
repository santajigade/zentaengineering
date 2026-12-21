// Video spec for /civil-engineering/what-is-moment-of-inertia/. Facts from the article only.
// T section to scale, 4.6 px per mm: flange 100 x 20, web 20 x 100, centroid 80 mm above the base.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const k=4.6,cx=350,y0=110,fb=y0+20*k,wb=y0+120*k,na=wb-80*k;
BLUE['what-is-moment-of-inertia'] = {
 pill:'CIVIL', title:'How <em>Moment of Inertia</em> Works',
 svg:`<g class="part" id="flange"><rect x="${cx-50*k}" y="${y0}" width="${100*k}" height="${20*k}" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle class="pulse" cx="${cx}" cy="${y0+10*k}" r="11" fill="#fff"/>${T(cx-130,y0+10*k+10,'Flange',30)}</g>
 <g class="part" id="web"><rect x="${cx-10*k}" y="${fb}" width="${20*k}" height="${100*k}" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <circle class="pulse" cx="${cx}" cy="${wb-50*k}" r="11" fill="#fff"/>${T(cx-66,wb-40,'Web',30,'end')}</g>
 <g class="part" id="axis"><path d="M60 ${na}H690" stroke="#ff7a59" stroke-width="5" stroke-dasharray="18 10"/>${T(60,na+40,'Centroidal axis',28,'start','#ff7a59')}</g>
 <g class="part" id="dist"><path d="M${cx+14} ${y0+10*k}H680M${cx+14} ${wb-50*k}H680" stroke="${LB}" stroke-width="3" stroke-dasharray="6 6"/>
  <path d="M660 ${na-6}V${y0+10*k+6}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/><path d="M660 ${na+6}V${wb-50*k-6}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="note">${T(850,332,'I = Σ (Ic + A d²)',30)}</g>`,
 labels:[[700,230,'d = 30 mm',664,(y0+10*k+na)/2,'start'],[700,440,'d = 30 mm',664,(na+wb-50*k)/2,'start']],
 steps:[['It measures how a section spreads its <b>area about an axis</b>. More spread means more <b>bending resistance</b>.',['flange','web','axis']],
        ['Each part brings its <b>own value</b> about its own centroid: <b>b h³ ÷ 12</b> for a rectangle.',['flange','web']],
        ['Then add <b>A d²</b> for its distance from the shared axis. Here that is <b>68%</b> of the total.',['dist','axis','note']]],
 fact:['I = 5.33 × 10⁶ mm⁴','T section, 100 × 20 mm flange on a 20 × 100 mm web.'],
 end:'Formulas for six shapes, the parallel axis theorem and this T section solved step by step.',
 caption:'Moment of inertia: why does a plank on edge resist bending four times better than the same plank laid flat?',
 tags:['#MomentOfInertia','#StrengthOfMaterials','#CivilEngineering','#StructuralEngineering','#ZentaEngineering']};
})();
