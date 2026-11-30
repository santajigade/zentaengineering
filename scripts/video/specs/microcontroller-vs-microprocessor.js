// Video spec for /electronics-engineering/microcontroller-vs-microprocessor/. Facts from the article only.
// Left: microcontroller, one chip with CPU core, flash, SRAM and peripherals on an on-chip bus; a sensor feeds the ADC.
// Right: microprocessor with external DRAM (memory bus both ways), external storage and a power management IC feeding the chip.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const blk=(x,y,w,h,a,b,f=TL)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f}" stroke="${LB}" stroke-width="4"/>`+t(x+w/2,y+h/2+(b?-4:9),a,24)+(b?t(x+w/2,y+h/2+24,b,18,'middle','#e6f6ff'):'');
BLUE['microcontroller-vs-microprocessor'] = {
 pill:'ELECTRONICS', title:'How a <em>Microcontroller</em> Differs from a Microprocessor',
 svg:`<g class="part" id="mcu">${t(250,70,'Microcontroller',30,'middle','#7fd3ff')}
  <rect x="60" y="100" width="380" height="400" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${[0,1,2,3,4,5,6].map(i=>`<path d="M${95+i*50} 100 V84 M${95+i*50} 500 V516" stroke="${LB}" stroke-width="6"/>`).join('')}
  ${blk(85,125,155,110,'CPU core')}${blk(260,125,155,110,'Flash','program')}${blk(85,310,155,110,'SRAM','variables')}${blk(260,310,155,110,'Peripherals','ADC, PWM')}
  <path d="M100 272 H400" stroke="${LB}" stroke-width="8"/><path class="flow" d="M100 272 H400" stroke="#fff" stroke-width="3" fill="none" style="--p:.8s"/>
  ${[162,337].map(x=>`<path d="M${x} 235 V268 M${x} 276 V310" stroke="${LB}" stroke-width="5"/>`).join('')}
  ${t(250,470,'One chip',24,'middle','#cfe6f5')}</g>
 <g class="part" id="sensor">${blk(270,590,140,70,'Sensor','','#0b2545')}<path d="M340 590 V520" stroke="${LB}" stroke-width="5"/><path class="flow" d="M340 588 V422" stroke="#fff" stroke-width="3" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="mpu">${t(760,70,'Microprocessor',30,'middle','#7fd3ff')}
  <rect x="650" y="270" width="220" height="190" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(760,350,'CPU cores',26)}${t(760,388,'MMU, caches',20,'middle','#cfe6f5')}</g>
 <g class="part" id="ext">${blk(600,100,320,80,'External DRAM','','#0b2545')}${blk(560,560,190,90,'Storage','eMMC, SD, SSD','#0b2545')}${blk(780,560,190,90,'Power ICs','voltage rails','#0b2545')}
  <path class="flow" d="M725 182 V266" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M795 268 V184" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M680 462 V556" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M875 558 V510 H845 V464" stroke="#F5B800" stroke-width="4" fill="none" marker-end="url(#ah)" style="--p:.8s"/></g>`,
 labels:[[250,565,'ADC input',338,555,'end'],[990,236,'Memory bus',800,225,'end']],
 steps:[['A <b>microcontroller</b> puts CPU core, flash, SRAM and peripherals such as ADC and PWM on <b>one chip</b>.',['mcu','sensor']],
        ['A <b>microprocessor</b> needs external DRAM, storage and power ICs, and usually runs <b>Linux</b> or Windows.',['mpu','ext']],
        ['MCUs boot in milliseconds and draw milliwatts. A 12-bit ADC at 3.3 V gives <b>4096 steps</b>.',['mcu','sensor']]],
 fact:['3.3 V ÷ 4096 = 0.81 mV','One LSB of a 12-bit microcontroller ADC with a 3.3 V reference, which has 4096 steps.'],
 end:'Architecture, memory, peripherals, operating systems, power, real-time response and how to choose.',
 caption:'Microcontroller or microprocessor? One is a whole computer on a chip, the other needs memory and storage around it.',
 tags:['#Microcontroller','#Microprocessor','#EmbeddedSystems','#Electronics','#ZentaEngineering']};
})();
