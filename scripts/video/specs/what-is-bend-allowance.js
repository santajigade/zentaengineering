// Video spec for /manufacturing-engineering/what-is-bend-allowance/. Facts from the article only.
// Cross-section of a 90 degree sheet metal bend: outer fibre stretches, inner fibre squeezes, neutral axis at K x T, outside setback to the apex.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const ox=360, oy=360, R=130, t=130, n=188; // centre, inside radius, thickness, neutral radius (R + 0.446 T), scaled
BLUE['what-is-bend-allowance'] = {
 pill:'MANUFACTURING', title:'How <em>Bend Allowance</em> Works',
 svg:`<g class="part" id="sheet"><path d="M40 ${oy+R}H${ox}A${R} ${R} 0 0 0 ${ox+R} ${oy}V40H${ox+R+t}V${oy}A${R+t} ${R+t} 0 0 1 ${ox} ${oy+R+t}H40Z" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="outer"><path fill="none" d="M${ox} ${oy+R+t}A${R+t} ${R+t} 0 0 0 ${ox+R+t} ${oy}" stroke="#ff7a59" stroke-width="10"/><path fill="none" class="flow" style="--p:1.2s" d="M${ox} ${oy+R+t}A${R+t} ${R+t} 0 0 0 ${ox+R+t} ${oy}" stroke="#fff" stroke-width="4"/></g>
 <g class="part" id="inner"><path fill="none" d="M${ox} ${oy+R}A${R} ${R} 0 0 0 ${ox+R} ${oy}" stroke="${LB}" stroke-width="10"/><path fill="none" class="flow" style="--p:1.2s" d="M${ox+R} ${oy}A${R} ${R} 0 0 1 ${ox} ${oy+R}" stroke="#fff" stroke-width="4"/>
  <path d="M${ox} ${oy}L${ox+92} ${oy+92}" stroke="#fff" stroke-width="4"/><circle cx="${ox}" cy="${oy}" r="7" fill="#fff"/></g>
 <g class="part" id="neutral"><path fill="none" d="M40 ${oy+n}H${ox}A${n} ${n} 0 0 0 ${ox+n} ${oy}V40" stroke="${TL}" stroke-width="5" stroke-dasharray="16 10"/><path fill="none" class="pulse" d="M${ox} ${oy+n}A${n} ${n} 0 0 0 ${ox+n} ${oy}" stroke="#f5b800" stroke-width="14"/></g>
 <g class="part" id="setback"><path fill="none" d="M${ox} ${oy+R+t}H${ox+R+t}V${oy}" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="${ox+R+t}" cy="${oy+R+t}" r="12" fill="#ff7a59"/>
  <path d="M${ox} 680H${ox+R+t}M${ox} 660V700M${ox+R+t} 660V700" stroke="#fff" stroke-width="4"/>${T(ox+(R+t)/2,738,'OSSB',28)}
  <path d="M680 ${oy}V${oy+R+t}M660 ${oy}H700M660 ${oy+R+t}H700" stroke="#fff" stroke-width="4"/>${T(705,oy+(R+t)/2+10,'OSSB',28,'start')}</g>`,
 labels:[[240,170,'Bend allowance',ox+133,oy+133,'middle'],[170,400,'Inside radius R',ox+46,oy+46,'middle'],[830,200,'Neutral axis',ox+n,240,'middle'],[190,700,'Thickness T',120,oy+R+t,'middle'],[850,640,'Apex',ox+R+t+10,oy+R+t+8,'middle']],
 steps:[['Bending stretches the <b>outer fibre</b> and squeezes the <b>inner fibre</b>. One layer keeps its length.',['outer','inner','sheet']],
        ['That neutral axis sits <b>K × T</b> from the inside. Its arc through the bend is the <b>bend allowance</b>.',['neutral']],
        ['Blank = apex legs minus <b>BD</b>, where BD = 2 OSSB minus BA. Skip it and the part comes out long.',['setback','neutral']]],
 fact:['BA = A (π/180)(R + K T)','2 mm steel, R 2 mm, 90°: cut 76.5 mm, not 80 mm.'],
 end:'K factor tables, outside setback, bend deduction and a 2 mm steel bracket blank checked two ways.',
 caption:'Why does a bent sheet metal part come out too long? Bend allowance explained.',
 tags:['#SheetMetal','#BendAllowance','#KFactor','#Manufacturing','#ZentaEngineering']};
})();
