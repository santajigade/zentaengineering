// Video spec for /fault-tree-analysis/. Facts from the article only.
// Article tree: top event no water delivered on demand; OR gate over power supply fails (E1, 0.01),
// both pumps fail (AND of pump A E2 0.05 and pump B E3 0.05) and valve fails closed (E4, 0.002).
// T = E1 + E2.E3 + E4, P_T about 0.0145, power supply about 69 percent. Failure logic flows upward.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,w,l1,l2)=>`<rect x="${x}" y="270" width="${w}" height="90" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(x+w/2,307,l1,26)}${txt(x+w/2,341,l2,26)}`;
const ev=(cx,cy,n)=>`<circle cx="${cx}" cy="${cy}" r="45" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(cx,cy+10,n,30)}`;
const st=`fill="none" stroke="${LB}" stroke-width="4"`;
const fl=(d,m='')=>`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" ${m} style="--p:1.2s"/>`;
BLUE['fault-tree-analysis'] = {
 pill:'SAFETY', title:'How <em>Fault Tree Analysis</em> Works',
 svg:`<g class="part" id="wires"><path d="M500 140 V165 M500 225 V250 M160 250 H840 M160 250 V270 M500 250 V270 M840 250 V270 M160 360 V405 M840 360 V405 M500 360 V390 M500 455 V490 M400 490 H600 M400 490 V525 M600 490 V525" ${st}/>
  ${fl('M400 525 V490 H500 V458')}${fl('M600 525 V490 H500')}${fl('M500 390 V362')}${fl('M160 405 V362')}${fl('M840 405 V362')}
  ${fl('M160 270 V250 H500 V228')}${fl('M840 270 V250 H500')}${fl('M500 270 V250')}${fl('M500 165 V143','marker-end="url(#ahw)"')}</g>
 <g class="part" id="top"><rect class="pulse" x="250" y="30" width="500" height="110" rx="14" fill="${TL}" stroke="#fff" stroke-width="4"/>${txt(500,78,'No water delivered',32)}${txt(500,118,'on demand',32)}</g>
 <g class="part" id="or"><path d="M455 225 Q500 205 545 225 Q540 182 500 160 Q460 182 455 225 Z" fill="${NV}" stroke="#fff" stroke-width="4"/>${txt(500,207,'OR',22)}</g>
 <g class="part" id="mid">${box(30,260,'Power supply','fails')}${box(370,260,'Both pumps','fail')}${box(710,260,'Valve fails','closed')}</g>
 <g class="part" id="and"><path d="M460 455 H540 V425 A40 35 0 0 0 460 425 Z" fill="${NV}" stroke="#fff" stroke-width="4"/>${txt(500,442,'AND',24)}</g>
 <g class="part" id="e1">${ev(160,450,'E1')}${txt(160,530,'P = 0.01',26)}</g>
 <g class="part" id="e4">${ev(840,450,'E4')}${txt(840,530,'P = 0.002',26)}</g>
 <g class="part" id="e2">${ev(400,570,'E2')}${txt(400,650,'Pump A',26)}${txt(400,684,'P = 0.05',26)}</g>
 <g class="part" id="e3">${ev(600,570,'E3')}${txt(600,650,'Pump B',26)}${txt(600,684,'P = 0.05',26)}</g>`,
 labels:[[130,95,'Top event',250,85,'middle'],[580,205,'OR gate',540,200,'start'],[580,420,'AND gate',540,435,'start'],[860,690,'Basic events',640,590,'middle']],
 steps:[['Start from one <b>top event</b>, here <b>no water delivered on demand</b>, and work down to its causes.',['top']],
        ['An <b>OR gate</b> fires if any input occurs; an <b>AND gate</b> needs all of them, like both pumps failing.',['or','and']],
        ['Minimal cut sets: <b>E1</b>, <b>E4</b> and the pair <b>E2 and E3</b>. E1 and E4 are single points of failure.',['e1','e4','e2','e3']]],
 fact:['P(top) ≈ 0.0145 per demand','The single power supply gives about 69% of it.'],
 end:'Symbols, gates, minimal cut sets, gate probability formulas, a fire water example and importance measures.',
 caption:'What has to go wrong, and in what combination? How fault tree analysis traces one top event to its causes.',
 tags:['#FaultTreeAnalysis','#FTA','#SafetyEngineering','#Reliability','#ZentaEngineering']};
})();
