// Video spec for /5s-methodology/. Facts from the article only.
// Left: the 5S cycle, Sort, Set in order, Shine, Standardize, Sustain, arrows running clockwise, Sustain feeding back
// into Sort. Right: a shadow board from Set in order, with tool outlines; one outline is empty so the missing tool shows.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const CX=320, CY=405, R=228, f=v=>v.toFixed(1);
const names=[['Sort'],['Set in','order'],['Shine'],['Standardize'],['Sustain']];
const node=(i)=>{const [x,y]=P(CX,CY,R,-90+72*i);const n=names[i];
 return `<g class="part" id="s${i+1}"><circle cx="${f(x)}" cy="${f(y)}" r="88" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${t(f(x),f(y-50),i+1,26,'middle','#0e3a5c')}${n.length==1?t(f(x),f(y+12),n[0],n[0].length>8?23:28):t(f(x),f(y-2),n[0],26)+t(f(x),f(y+30),n[1],26)}</g>`;};
const arc=(i)=>{const a1=-90+72*i+25,a2=-90+72*(i+1)-27;const [x1,y1]=P(CX,CY,R,a1),[x2,y2]=P(CX,CY,R,a2);
 return `<path class="flow" d="M${f(x1)} ${f(y1)} A${R} ${R} 0 0 1 ${f(x2)} ${f(y2)}" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:1s"/>`;};
const wrench=(x,y,c,w)=>`<path d="M${x} ${y} v230" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="${y-12}" r="24" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const hammer=(x,y,c,w)=>`<path d="M${x} ${y} v240" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><rect x="${x-40}" y="${y-28}" width="80" height="30" rx="5" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const driver=(x,y,c,w)=>`<rect x="${x-14}" y="${y}" width="28" height="90" rx="10" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M${x} ${y+90} v130" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
BLUE['5s-methodology'] = {
 pill:'MANUFACTURING', title:'How the <em>5S Methodology</em> Works',
 svg:`<g class="part" id="arrows">${[0,1,2,3,4].map(arc).join('')}${t(CX,CY-6,'Sustain feeds',24,'middle','#cfe6f5')}${t(CX,CY+26,'back into Sort',24,'middle','#cfe6f5')}</g>
 ${[0,1,2,3,4].map(node).join('')}
 <g class="part" id="board"><rect x="650" y="120" width="320" height="460" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(810,180,'Shadow board',26,'middle','#cfe6f5')}
  ${wrench(715,280,'#fff',10)}${hammer(808,270,'#fff',10)}
  <g class="pulse" stroke-dasharray="10 7">${driver(905,250,'#F5B800',5)}</g></g>`,
 labels:[[810,690,'Empty shadow',905,475,'middle']],
 steps:[['<b>Sort</b> removes unneeded items with red tags, and <b>Set in order</b> gives every item a labelled home.',['s1','s2','board']],
        ['<b>Shine</b> is cleaning as inspection: wiping a machine reveals oil leaks, loose bolts and worn belts.',['s3']],
        ['<b>Standardize</b> makes it routine and <b>Sustain</b> makes it a habit, feeding back into the next Sort.',['s4','s5','arrows']]],
 fact:['Searching: 5.2% to 1.25%','In the example cell 5S released about 317 operator hours a year.'],
 end:'Each S with examples, the 5S audit score, time saved, and how to implement 5S step by step.',
 caption:'Sort, Set in order, Shine, Standardize, Sustain: how 5S makes a workplace easy to read.',
 tags:['#5S','#LeanManufacturing','#VisualWorkplace','#ManufacturingEngineering','#ZentaEngineering']};
})();
