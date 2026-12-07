// Video spec for /electronics-engineering/what-is-a-diode/. Facts from the article only.
// Top: forward biased circuit. Supply + terminal at top, conventional current flows clockwise:
// supply -> resistor -> diode anode -> cathode -> back to the supply - terminal.
// Bottom: PN junction. Holes drift P to N, electrons drift N to P, depletion region with fixed ions in the middle.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let holes='',elec='',ionsN='',ionsP='';
[[130,500],[210,560],[300,500],[380,560],[160,640],[260,650],[360,640]].forEach(([x,y])=>holes+=`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#fff" stroke-width="4"/>`);
[[600,500],[690,520],[830,500],[900,560],[620,590],[870,610]].forEach(([x,y])=>elec+=`<circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`);
[495,550,605].forEach(y=>{ionsP+=`<circle cx="475" cy="${y}" r="16" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(475,y+9,'−',28)}`;ionsN+=`<circle cx="525" cy="${y}" r="16" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(525,y+9,'+',28)}`;});
BLUE['what-is-a-diode'] = {
 pill:'ELECTRONICS', title:'How a <em>Diode</em> Works',
 svg:`<g class="part" id="wire"><path d="M80 170 V60 H250 M410 60 H580 M650 60 H920 V300 H80 V210" stroke="${LB}" stroke-width="6" fill="none"/></g>
 <g class="part" id="batt"><path d="M40 170 H120" stroke="#fff" stroke-width="7"/><path d="M58 210 H102" stroke="#fff" stroke-width="12"/>
  ${t(150,165,'+',40,'middle','#F5B800')}${t(150,228,'−',40,'middle','#F5B800')}</g>
 <g class="part" id="res"><path d="M250 60 L265 32 L290 88 L315 32 L340 88 L365 32 L390 88 L410 60" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/></g>
 <g class="part" id="diode"><path d="M580 22 V98 L650 60 Z" fill="${TL}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M652 20 V100" stroke="#fff" stroke-width="9"/></g>
 <g class="part" id="cur"><path class="flow" d="M80 170 V60 H250 M410 60 H580 M650 60 H920 V300 H80 V210" stroke="#fff" stroke-width="3" fill="none" style="--p:.7s"/>
  <path d="M920 140 V190" stroke="#F5B800" stroke-width="8" marker-end="url(#ah)"/>${t(880,180,'I',40,'middle','#F5B800')}</g>
 <g class="part" id="pside"><rect x="60" y="440" width="390" height="270" fill="#3a2a5c" stroke="${LB}" stroke-width="5"/>${holes}${t(255,600,'P',64,'middle','#F5B800')}${t(255,700,'holes',26)}</g>
 <g class="part" id="nside"><rect x="550" y="440" width="390" height="270" fill="${TL}" stroke="${LB}" stroke-width="5"/>${elec}${t(745,600,'N',64,'middle','#F5B800')}${t(745,700,'electrons',26)}</g>
 <g class="part" id="depl"><rect x="450" y="440" width="100" height="270" fill="${NV}" stroke="${LB}" stroke-width="5"/>${ionsP}${ionsN}</g>
 <g class="part" id="drift"><path d="M100 470 H520" stroke="#ff9e7a" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M100 470 H510" stroke="#fff" stroke-width="2.5" style="--p:1.2s"/>
  <path d="M900 655 H480" stroke="#7fffd4" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M900 655 H490" stroke="#fff" stroke-width="2.5" style="--p:1.2s"/></g>`,
 labels:[[330,170,'Resistor',330,92,'middle'],[560,170,'Anode',590,100,'end'],[680,170,'Cathode',652,104,'start'],[110,270,'Supply',90,215,'start'],[500,405,'Depletion region',500,440,'middle']],
 steps:[['A diode is a <b>PN junction</b>: a <b>depletion region</b> forms where holes and electrons meet.',['pside','nside','depl']],
        ['In <b>forward bias</b> the anode is positive, and current flows once silicon reaches about 0.6 to 0.7&nbsp;V.',['batt','diode','cur','drift']],
        ['In <b>reverse bias</b> the depletion region widens and only a tiny leakage flows until breakdown.',['depl','diode']]],
 fact:['Silicon VF: 0.6 to 0.7 V','Current rises about ten times for every 60 mV or so (n = 1).'],
 end:'The PN junction, the diode equation, the main types, datasheet ratings, an LED resistor example and testing.',
 caption:'What is a diode? A PN junction that lets current flow from anode to cathode and blocks it in reverse.',
 tags:['#Diode','#PNJunction','#Electronics','#Semiconductor','#ZentaEngineering']};
})();
