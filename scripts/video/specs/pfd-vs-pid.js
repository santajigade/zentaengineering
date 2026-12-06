// Video spec for /chemical-engineering/pfd-vs-pid/. Facts from the article only.
// The same pump-out section drawn twice: PFD on the left (tank T-101, pump P-101, stream 3),
// P&ID on the right (isolation valve, LT-101 field bubble, LIC-101 panel bubble with a line through it,
// control valve LV-101 on the pump discharge, line number 2"-P-1003-A1A).
// Liquid flows tank -> pump -> out to the right; the signal goes LT -> LIC -> LV on dashed lines.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const tank=(x)=>`<path d="M${x} 210 Q${x} 160 ${x+70} 160 Q${x+140} 160 ${x+140} 210 V420 Q${x+140} 470 ${x+70} 470 Q${x} 470 ${x} 420 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
 <path d="M${x+3} 300 H${x+137} V420 Q${x+137} 467 ${x+70} 467 Q${x+3} 467 ${x+3} 420 Z" fill="${TL}" opacity=".8"/>${t(x+70,250,'T-101',26)}`;
const pump=(cx)=>`<circle cx="${cx}" cy="580" r="40" fill="${NV}" stroke="${LB}" stroke-width="5"/><path d="M${cx} 540 H${cx+44}" stroke="${LB}" stroke-width="5"/>
 <g class="spin-cw" style="--p:.8s"><path d="M${cx-24} 580 H${cx+24} M${cx} 556 V604" stroke="#fff" stroke-width="6"/></g>`;
const bow=(cx,cy)=>`<path d="M${cx-24} ${cy-18} L${cx+24} ${cy+18} V${cy-18} L${cx-24} ${cy+18} Z" fill="#fff" stroke="${LB}" stroke-width="3"/>`;
BLUE['pfd-vs-pid'] = {
 pill:'CHEMICAL', title:'How <em>PFD and P&amp;ID</em> Drawings Work',
 svg:`<path d="M500 60 V740" stroke="${LB}" stroke-width="3" stroke-dasharray="10 10" opacity=".7"/>
 <g class="part" id="pfd">${t(250,80,'PFD',34,'middle','#7fd3ff')}${tank(60)}${pump(250)}
  <path d="M130 470 V580 H210" stroke="#fff" stroke-width="5" fill="none"/><path d="M294 540 H470" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <path class="flow" d="M130 470 V580 H206 M298 540 H460" stroke="${TL}" stroke-width="3" fill="none"/>
  <path d="M390 500 L420 540 L390 580 L360 540 Z" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${t(390,549,'3',26)}
  ${t(250,660,'P-101',26)}
  <rect x="60" y="680" width="400" height="56" rx="8" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(260,717,'Stream table',26)}</g>
 <g class="part" id="pid">${t(750,80,'P&amp;ID',34,'middle','#7fd3ff')}${tank(530)}${pump(720)}
  <path d="M600 470 V580 H680" stroke="#fff" stroke-width="5" fill="none"/><path d="M764 540 H966" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <path class="flow" d="M600 470 V580 H676 M768 540 H956" stroke="${TL}" stroke-width="3" fill="none"/>
  ${bow(600,520)}${t(720,660,'P-101',26)}</g>
 <g class="part" id="line">${t(760,725,'2"-P-1003-A1A',28)}</g>
 <g class="part" id="loop"><path d="M670 330 H738" stroke="${LB}" stroke-width="4"/>
  <circle cx="780" cy="330" r="42" fill="${NV}" stroke="#fff" stroke-width="4"/>${t(780,325,'LT',24)}${t(780,352,'101',24)}
  <circle cx="900" cy="200" r="42" fill="${NV}" stroke="#fff" stroke-width="4"/><path d="M858 200 H942" stroke="#fff" stroke-width="3"/>${t(900,192,'LIC',24)}${t(900,226,'101',24)}
  <path d="M780 288 V200 H852" stroke="#F5B800" stroke-width="4" fill="none" stroke-dasharray="12 8" marker-end="url(#ah)"/>
  <path d="M900 242 V478" stroke="#F5B800" stroke-width="4" fill="none" stroke-dasharray="12 8" marker-end="url(#ah)"/>
  <path class="flow" d="M780 288 V200 H852 M900 242 V472" stroke="#fff" stroke-width="2" fill="none" style="--p:.7s"/>
  ${bow(900,540)}<path d="M900 522 V506 M876 506 Q900 476 924 506 Z" stroke="${LB}" stroke-width="4" fill="#fff"/>
  ${t(900,610,'LV-101',24)}</g>`,
 labels:[[470,450,'Stream 3',390,502,'end'],[690,145,'Signal line',780,250,'start']],
 steps:[['A <b>PFD</b> shows the process concept: major equipment, main streams and a <b>stream table</b>.',['pfd']],
        ['A <b>P&amp;ID</b> adds every line, valve and instrument, each with its own tag or <b>line number</b>.',['pid','line']],
        ['<b>LT-101</b> measures the level, <b>LIC-101</b> compares it with the set point and positions valve <b>LV-101</b>.',['loop']]],
 fact:['ISA 5.1 tags','First letter is the measured variable, the next letters the function.'],
 end:'What each drawing shows, a side by side comparison, ISA 5.1 letters and a step by step P&amp;ID reading guide.',
 caption:'PFD vs P&ID: the PFD shows what the process does, the P&ID shows how the plant is built, operated and controlled.',
 tags:['#PFD','#PandID','#ChemicalEngineering','#ProcessDesign','#ZentaEngineering']};
})();
