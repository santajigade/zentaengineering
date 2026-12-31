// Video spec for /electrical-engineering/voltage-sag-and-swell/. Facts from the article only.
// Top: substation bus feeding two feeders. A fault on the lower (adjacent) feeder; our load is on the upper feeder.
// Current flows from the source along each feeder. Bottom: rms trace at the load, 1.0 pu, sagging to 0.6 pu, then recovering.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
const Y1=150, Y2=330, BUS=230;
// rms panel: 0.1 pu = 25 px, 1.0 pu at y 530
const py=(pu)=> 530 + (1-pu)*250;
BLUE['voltage-sag-and-swell'] = {
 pill:'ELECTRICAL', title:'How a <em>Voltage Sag</em> Happens',
 svg:`<g class="part" id="source"><circle cx="100" cy="255" r="62" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M68 255 q16 -30 32 0 t32 0" stroke="#fff" stroke-width="6" fill="none"/>
  <path d="M162 255 H${BUS}" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="bus"><rect x="${BUS-9}" y="${Y1-40}" width="18" height="${Y2-Y1+80}" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="feeder1"><path d="M${BUS} ${Y1} H760" stroke="${LB}" stroke-width="6"/>
  <path class="flow" style="--p:1s" d="M${BUS} ${Y1} H760" stroke="#fff" stroke-width="3"/>
  <rect x="320" y="${Y1-28}" width="56" height="56" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="348" y="${Y1+10}" text-anchor="middle" ${F} font-size="26" fill="#fff">CB</text></g>
 <g class="part" id="load"><rect x="760" y="${Y1-70}" width="200" height="140" rx="10" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <text x="860" y="${Y1-12}" text-anchor="middle" ${F} font-size="30" fill="#fff">YOUR</text>
  <text x="860" y="${Y1+28}" text-anchor="middle" ${F} font-size="30" fill="#fff">LOAD</text></g>
 <g class="part" id="feeder2"><path d="M${BUS} ${Y2} H640" stroke="${LB}" stroke-width="6"/>
  <path class="flow" style="--p:.4s" d="M${BUS} ${Y2} H640" stroke="#fff" stroke-width="3"/>
  <rect x="320" y="${Y2-28}" width="56" height="56" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="348" y="${Y2+10}" text-anchor="middle" ${F} font-size="26" fill="#fff">CB</text></g>
 <g class="part" id="fault"><g class="pulse"><path d="M640 ${Y2} L615 ${Y2+35} L660 ${Y2+35} L630 ${Y2+75}" stroke="#F5B800" stroke-width="8" fill="none" stroke-linejoin="round"/>
  <path d="M600 ${Y2+90} H680 M615 ${Y2+104} H665 M630 ${Y2+118} H650" stroke="${LB}" stroke-width="5"/></g></g>
 <g class="part" id="trace">
  <rect x="40" y="470" width="930" height="260" fill="${NV}" opacity=".55" stroke="${LB}" stroke-width="3"/>
  <path d="M160 ${py(0.9)} H950" stroke="#F5B800" stroke-width="3" stroke-dasharray="12 10"/>
  <path d="M160 ${py(1.0)} H380 L392 ${py(0.6)} H640 L652 ${py(1.0)} H950" stroke="#fff" stroke-width="7" fill="none"/>
  <path class="flow" style="--p:1.2s" d="M160 ${py(1.0)} H380 L392 ${py(0.6)} H640 L652 ${py(1.0)} H950" stroke="${TL}" stroke-width="3" fill="none"/>
  <text x="145" y="${py(1.0)+9}" text-anchor="end" ${F} font-size="26" fill="#fff">1.0 pu</text>
  <text x="145" y="${py(0.9)+16}" text-anchor="end" ${F} font-size="26" fill="#F5B800">0.9 pu</text>
  <text x="145" y="${py(0.6)+9}" text-anchor="end" ${F} font-size="26" fill="#fff">0.6 pu</text>
  <text x="516" y="${py(0.6)+48}" text-anchor="middle" ${F} font-size="26" fill="#fff">SAG AT THE LOAD</text>
 </g>`,
 labels:[[30,60,'Supply',100,195],[560,60,'Healthy feeder',560,Y1-6],[985,282,'Fault on nearby feeder',650,Y2+15,'end'],[300,430,'Breaker',348,Y2+30]],
 steps:[['A fault on a <b>nearby feeder</b> drags down the voltage that your healthy feeder shares with it.',['fault','feeder2','bus']],
        ['Your load sees a <b>voltage sag</b>: rms of <b>0.1 to 0.9 pu</b> for half a cycle up to one minute.',['trace','load']],
        ['The breaker clears the fault and the voltage recovers. Adjacent feeder faults can sag you to <b>60 %</b>.',['feeder2','trace']]],
 fact:['Sag: 0.1 to 0.9 pu','ITIC equipment rides through 70 % for 0.5 s and 80 % for 10 s.'],
 end:'IEEE 1159 sag and swell bands, causes, why short dips stop lines and four events checked against ITIC.',
 caption:'Why do the lights dip when a fault hits the next feeder? Voltage sag and swell in 22 seconds.',
 tags:['#VoltageSag','#PowerQuality','#ElectricalEngineering','#PowerSystems','#ZentaEngineering']};
})();
