// Video spec for /electrical-engineering/what-is-star-delta-starter/. Facts from the article only.
// Power circuit: L1 L2 L3 through KM1 to U1 V1 W1; KM3 shorts U2 V2 W2 (star); KM2 joins L1 to W2, L2 to U2, L3 to V2 (delta).
(()=>{
const t=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${NV}" stroke="${LB}" stroke-width="6"/>${t(x+w/2,y+h/2+11,s,30)}`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="${LB}"/>`;
BLUE['what-is-star-delta-starter'] = {
 pill:'ELECTRICAL', title:'How a <em>Star Delta Starter</em> Works',
 svg:`<g class="part" id="lines"><path d="M130 50 V260 M230 50 V260 M330 50 V260" stroke="${LB}" stroke-width="8" fill="none"/>
  ${t(130,40,'L1',26)}${t(230,40,'L2',26)}${t(330,40,'L3',26)}
  <path d="M130 185 H640 V280 M230 205 H730 V280 M330 225 H820 V280" stroke="${LB}" stroke-width="6" fill="none"/>
  ${dot(130,185)}${dot(230,205)}${dot(330,225)}</g>
 <g class="part" id="km1">${box(90,90,280,60,'KM1')}</g>
 <g class="part" id="wind"><path d="M130 420 V580 M230 420 V580 M330 420 V580" stroke="${LB}" stroke-width="8"/>
  <rect x="113" y="260" width="34" height="160" rx="6" fill="#fff" stroke="${LB}" stroke-width="5"/>
  <rect x="213" y="260" width="34" height="160" rx="6" fill="#fff" stroke="${LB}" stroke-width="5"/>
  <rect x="313" y="260" width="34" height="160" rx="6" fill="#fff" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="km2">${box(600,280,260,60,'KM2')}
  <path d="M640 340 V470 H330 M730 340 V500 H130 M820 340 V530 H230" stroke="${LB}" stroke-width="6" fill="none"/>
  ${dot(330,470)}${dot(130,500)}${dot(230,530)}</g>
 <g class="part" id="km3">${box(90,580,280,60,'KM3')}
  <path d="M130 640 V690 H330 V640 M230 640 V690" stroke="${LB}" stroke-width="8" fill="none"/>${dot(230,690)}</g>
 <g class="part" id="flow"><path class="flow" d="M130 55 V85 M130 155 V575 M230 55 V85 M230 155 V575 M330 55 V85 M330 155 V575" stroke="#F5B800" stroke-width="4" fill="none" style="--p:.8s"/></g>
 <g class="part" id="dflow"><path class="flow" d="M640 345 V465 H335 M730 345 V495 H135 M820 345 V525 H235" stroke="#F5B800" stroke-width="4" fill="none" style="--p:.8s"/></g>`,
 labels:[[470,110,'Main',370,120,'start'],[965,420,'Delta',850,342,'end'],[450,625,'Star',370,610,'start'],[400,385,'Windings',350,350,'start']],
 steps:[['At start <b>KM1</b> and <b>KM3</b> close, so the windings sit in <b>star</b> on line voltage ÷ √3.',['km1','km3','wind']],
        ['Star cuts the starting <b>line current</b> and the <b>torque</b> to <b>one third</b> of direct on line.',['wind','flow']],
        ['The timer opens <b>KM3</b>, then <b>KM2</b> closes and the motor runs in <b>delta</b> at full voltage.',['km2','dflow']]],
 fact:['I star = I direct on line ÷ 3','15 kW motor: 203 A direct on line, 67.7 A in star.'],
 end:'The power circuit terminal by terminal, the one third proof, the overload setting and when not to use it.',
 caption:'Why does a big motor start in star and run in delta? See the three contactors switch.',
 tags:['#StarDelta','#MotorControl','#ElectricalEngineering','#InductionMotor','#ZentaEngineering']};
})();
