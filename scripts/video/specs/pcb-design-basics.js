// Video spec for /electronics-engineering/pcb-design-basics/. Facts from the article only.
// Cross-section of a two-layer board (not to scale): IC lead soldered to a surface mount pad, top copper trace,
// plated through via, bottom copper ground plane, FR-4 core, solder mask both sides, silkscreen on top.
// Current runs from the pad along the trace, down the via and into the ground plane.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const CU='#e08a4a';
BLUE['pcb-design-basics'] = {
 pill:'ELECTRONICS', title:'How <em>PCB Design</em> Works',
 svg:`<g class="part" id="core"><rect x="40" y="360" width="920" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M40 410 H960 M40 460 H960 M40 510 H960" stroke="${LB}" stroke-width="2" stroke-dasharray="6 14" opacity=".5"/>${t(320,472,'FR-4 core',34)}</g>
 <g class="part" id="plane"><rect x="40" y="560" width="920" height="50" fill="${CU}" stroke="${LB}" stroke-width="2"/>
  <rect x="40" y="610" width="920" height="28" fill="${TL}" stroke="${LB}" stroke-width="2"/>${t(320,595,'Bottom copper: ground plane',26,'middle','#0e3a5c')}</g>
 <g class="part" id="mask"><path d="M40 280 H230 V360 H40 Z M350 280 H960 V360 H750 V310 H350 Z" fill="${TL}" fill-opacity=".9" stroke="${LB}" stroke-width="2"/>
  <rect x="800" y="266" width="120" height="14" fill="#fff"/>${t(860,252,'U1',28)}</g>
 <g class="part" id="trace"><rect x="230" y="310" width="120" height="50" fill="${CU}" stroke="${LB}" stroke-width="2"/><rect x="230" y="296" width="120" height="14" fill="#F5B800"/>
  <rect x="350" y="310" width="300" height="50" fill="${CU}" stroke="${LB}" stroke-width="2"/>
  ${t(500,352,'Top copper trace',24,'middle','#0e3a5c')}</g>
 <g class="part" id="via"><rect x="640" y="310" width="110" height="50" fill="${CU}" stroke="${LB}" stroke-width="2"/>
  <rect x="664" y="360" width="14" height="200" fill="${CU}"/><rect x="712" y="360" width="14" height="200" fill="${CU}"/>
  <rect x="678" y="310" width="34" height="328" fill="#0a1a2e"/><rect x="664" y="310" width="14" height="50" fill="${CU}"/><rect x="712" y="310" width="14" height="50" fill="${CU}"/></g>
 <g class="part" id="ic"><rect x="40" y="90" width="240" height="120" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(160,163,'IC',36)}
  <path d="M280 170 H300 Q312 170 312 182 V272 Q312 284 324 284 H340" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
  <path d="M296 289 H344" stroke="#d9dde3" stroke-width="10"/></g>
 <g class="part" id="cur"><path class="flow" d="M280 170 H310 V284 H330 V322 H719 V578 H950" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" style="--p:.8s"/></g>`,
 labels:[[380,140,'Pad and solder joint',336,294,'start'],[960,60,'Silkscreen',890,266,'end'],[960,170,'Solder mask',930,300,'end'],
         [960,720,'Plated via',719,640,'end'],[40,720,'1 oz copper, about 35 µm',200,610,'start']],
 steps:[['A PCB is a sandwich: <b>copper</b> about 35 µm thick on an <b>FR-4</b> core, under solder mask and silkscreen.',['core','plane','mask','trace']],
        ['Each <b>trace</b> is sized for its current: 2 A with a 10 °C rise needs about <b>0.8 mm</b> on 1 oz copper.',['trace','ic','cur']],
        ['A plated <b>via</b> carries the current down to the bottom <b>ground plane</b>, a clean return path.',['via','plane','cur']]],
 fact:['I = k ΔT<sup>0.44</sup> A<sup>0.725</sup>','IPC-2221 trace current. k = 0.048 for outer and 0.024 for inner layers.'],
 end:'Layer stack, the design workflow, a worked 2 A trace width, clearance, layout practice and Gerber outputs.',
 caption:'How is a PCB designed? Copper layers, traces sized for current and vias down to the ground plane.',
 tags:['#PCBDesign','#ElectronicsEngineering','#PCB','#IPC2221','#ZentaEngineering']};
})();
