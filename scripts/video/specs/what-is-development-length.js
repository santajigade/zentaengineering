// Video spec for /civil-engineering/what-is-development-length/. Facts from the article only.
// Steel bar embedded in a concrete block over Ld, pulled out to the right by T; bond stress on the bar acts to the left, against the pull.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const cx1=40, cx2=700, cy1=170, cy2=560, by=335, bh=50, bx1=110, bx2=880;
let bond='';
for(let i=0;i<6;i++){const x=180+i*85;
 bond+=`<path d="M${x+65} ${by-40}H${x}" stroke="${TL}" stroke-width="6" marker-end="url(#ah)"/><path d="M${x+65} ${by+bh+40}H${x}" stroke="${TL}" stroke-width="6" marker-end="url(#ah)"/>`;
 bond+=`<path class="flow" style="--p:1.2s" d="M${x+50} ${by-40}H${x+10}" stroke="#fff" stroke-width="3" fill="none"/><path class="flow" style="--p:1.2s" d="M${x+50} ${by+bh+40}H${x+10}" stroke="#fff" stroke-width="3" fill="none"/>`;}
BLUE['what-is-development-length'] = {
 pill:'CIVIL', title:'How <em>Development Length</em> Works',
 svg:`<g class="part" id="concrete"><rect x="${cx1}" y="${cy1}" width="${cx2-cx1}" height="${cy2-cy1}" rx="8" fill="${NV}" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="bar"><rect x="${bx1}" y="${by}" width="${bx2-bx1}" height="${bh}" rx="6" fill="#fff" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="bond">${bond}</g>
 <g class="part" id="pull"><g class="pulse"><path d="M${bx2+10} ${by+bh/2}H${bx2+80}" stroke="#ff7a59" stroke-width="12" marker-end="url(#ah)"/></g>${T(bx2+20,by+bh+70,'T',40,'middle','#ff7a59')}</g>
 <g class="part" id="ld"><path d="M${bx1} 640H${cx2}M${bx1} 615V665M${cx2} 615V665" stroke="#fff" stroke-width="5"/>${T((bx1+cx2)/2,710,'L<tspan font-size="26" dy="8">d</tspan>',44)}</g>`,
 labels:[[60,90,'Concrete',150,cy1+10,'start'],[810,250,'Steel bar',800,by,'middle'],[420,90,'Bond stress',430,by-40,'middle']],
 steps:[['A bar pulled with force <b>T</b> is held only by <b>bond</b> along its surface in the concrete.',['bar','pull','concrete']],
        ['Bond stress <b>τ<sub>bd</sub></b> acts over the perimeter, so the bar needs enough embedded length.',['bond']],
        ['That length is <b>L<sub>d</sub></b>: about <b>47 bar diameters</b> for Fe 415 in M20 concrete.',['ld']]],
 fact:['L<sub>d</sub> = φσ<sub>s</sub> / 4τ<sub>bd</sub>','20 mm Fe 415 bar in M25: 806 mm.'],
 end:'Ld for every grade, hooks, bundles and a checked beam support detail to IS 456.',
 caption:'How long must a bar sit in concrete? Development length to IS 456 explained.',
 tags:['#CivilEngineering','#RCCDesign','#IS456','#Rebar','#ZentaEngineering']};
})();
