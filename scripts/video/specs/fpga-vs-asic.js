// Video spec for /electronics-engineering/fpga-vs-asic/. Facts from the article only.
// Left: FPGA, a 3x3 array of logic blocks (LUT and flip-flop) with programmable routing channels and switch points;
// a configuration flash loads the bitstream into the chip at power-up, and a signal is routed through the channels.
// Right: ASIC die with rows of standard cells and fixed metal wiring running over them; the mask set patterns the die.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const xs=[95,210,325], ys=[135,250,365];
const blocks=xs.map(x=>ys.map(y=>`<rect x="${x}" y="${y}" width="80" height="80" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/>`+t(x+40,y+36,'LUT',20)+t(x+40,y+62,'FF',17,'middle','#e6f6ff')).join('')).join('');
const chan=`<path d="M192 105V495M307 105V495M65 232H435M65 347H435" stroke="${LB}" stroke-width="5" opacity=".8"/>`+
  [[192,232],[307,232],[192,347],[307,347]].map(([x,y])=>`<rect x="${x-9}" y="${y-9}" width="18" height="18" fill="${NV}" stroke="#fff" stroke-width="3"/>`).join('');
const rowsY=[130,205,280,355,430];
const widths=[[60,40,80,50,70,45],[45,75,55,60,40,70],[80,50,40,65,55,55],[50,60,70,45,80,40],[70,45,55,80,40,55]];
const cells=rowsY.map((y,i)=>{let x=585,o='';widths[i].forEach(w=>{o+=`<rect x="${x}" y="${y}" width="${w-6}" height="50" rx="3" fill="${TL}" stroke="${LB}" stroke-width="2.5"/>`;x+=w;});return o;}).join('');
BLUE['fpga-vs-asic'] = {
 pill:'ELECTRONICS', title:'How an <em>FPGA</em> Differs from an ASIC',
 svg:`<g class="part" id="fpga">${t(250,70,'FPGA',34,'middle','#7fd3ff')}
  <rect x="60" y="100" width="380" height="400" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${chan}${blocks}
  <path class="flow" d="M175 175H192V232H307V405H325" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="flash"><rect x="150" y="585" width="200" height="80" rx="10" fill="#0b2545" stroke="${LB}" stroke-width="4"/>${t(250,620,'Config flash',24)}${t(250,648,'bitstream',18,'middle','#e6f6ff')}
  <path d="M250 585V504" stroke="${LB}" stroke-width="5"/><path class="flow" d="M250 583V506" stroke="#F5B800" stroke-width="4" fill="none" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="asic">${t(760,70,'ASIC',34,'middle','#7fd3ff')}
  <rect x="560" y="100" width="400" height="400" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${cells}
  <path d="M600 192H760V267H900V342H700V417H880" stroke="#F5B800" stroke-width="6" fill="none"/>
  <path class="flow" d="M600 192H760V267H900V342H700V417H880" stroke="#fff" stroke-width="2.5" fill="none" style="--p:.8s"/></g>
 <g class="part" id="masks">${[0,1,2].map(i=>`<rect x="${650+i*14}" y="${575+i*12}" width="200" height="70" rx="6" fill="#0b2545" stroke="${LB}" stroke-width="3"/>`).join('')}
  ${t(778,640,'Mask set',24)}
  <path d="M760 575V504" stroke="${LB}" stroke-width="5"/><path class="flow" d="M760 573V506" stroke="#F5B800" stroke-width="4" fill="none" marker-end="url(#ah)" style="--p:.8s"/></g>`,
 labels:[[70,548,'Routing',192,470,'start'],[960,548,'Metal wiring',880,425,'end']],
 steps:[['An <b>FPGA</b> is a ready-made chip of <b>LUTs</b>, flip-flops and programmable routing, loaded with a bitstream.',['fpga','flash']],
        ['An <b>ASIC</b> has your circuit fixed in <b>standard cells</b>. A change needs new masks and new wafers.',['asic','masks']],
        ['For logic only, Kuon and Rose measured about <b>35 times</b> the area and 3 to 4 times the delay on the FPGA.',['fpga','asic']]],
 fact:['Break-even ≈ 55,700 units','Assumed costs: 1,950,000 extra NRE ÷ 35 saved per chip.'],
 end:'Architecture, design flows, the speed, area and power gap, NRE and unit cost, and how to choose.',
 caption:'FPGA or ASIC? One is a chip you configure and can change, the other is built for one design.',
 tags:['#FPGA','#ASIC','#VLSI','#Electronics','#ZentaEngineering']};
})();
