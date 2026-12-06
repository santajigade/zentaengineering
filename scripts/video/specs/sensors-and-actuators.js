// Video spec for /automation-robotics/sensors-and-actuators/. Facts from the article only.
// Closed loop: RTD transmitter in a hot enclosure -> 4 to 20 mA -> controller -> PWM driver -> fan motor -> airflow into the enclosure.
// Signal flows from sensor up to controller, controller right to driver, driver down to the fan; air is blown left into the enclosure.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['sensors-and-actuators'] = {
 pill:'AUTOMATION', title:'How <em>Sensors and Actuators</em> Work',
 svg:`<g class="part" id="proc"><path d="M440 440 V380 H60 V690 H440 V620" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="100" y="560" width="160" height="90" rx="10" fill="#F5B800" opacity=".85" class="pulse"/>${t(180,615,'Hot load',24,'middle','#0e3a5c')}</g>
 <g class="part" id="sensor"><rect x="290" y="250" width="110" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(345,300,'RTD',24)}
  <path d="M345 330 V540" stroke="#fff" stroke-width="10"/><circle cx="345" cy="545" r="12" fill="#fff" class="pulse"/>
  <path d="M345 250 V170 H436" stroke="${LB}" stroke-width="5" fill="none" marker-end="url(#ah)"/><path class="flow" d="M345 250 V170 H430" stroke="#fff" stroke-width="3" fill="none"/></g>
 <g class="part" id="ctrl"><rect x="440" y="110" width="220" height="120" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(550,163,'Controller',26)}${t(550,197,'PLC',22)}
  <path d="M660 170 H726" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M660 170 H720" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="drv"><rect x="730" y="110" width="200" height="120" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(830,163,'Driver',26)}${t(830,197,'PWM',22)}
  <path d="M830 230 V386" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M830 230 V380" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="fan"><circle cx="830" cy="530" r="140" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-cw" style="--p:.9s"><ellipse cx="830" cy="465" rx="26" ry="55" fill="#fff"/><ellipse cx="830" cy="595" rx="26" ry="55" fill="#fff"/><ellipse cx="765" cy="530" rx="55" ry="26" fill="#fff"/><ellipse cx="895" cy="530" rx="55" ry="26" fill="#fff"/></g>
  <circle cx="830" cy="530" r="20" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="air"><path d="M680 480 H460" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path d="M680 530 H460" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path d="M680 580 H460" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <path class="flow" d="M680 480 H466 M680 530 H466 M680 580 H466" stroke="#fff" stroke-width="3" style="--p:.6s"/></g>`,
 labels:[[60,110,'4 to 20 mA',340,200,'start'],[960,740,'Actuator: fan motor',900,660,'end'],[60,740,'Process: hot enclosure',150,690,'start'],[570,420,'Airflow',570,478,'middle']],
 steps:[['The <b>sensor</b>, an RTD transmitter, turns temperature into a <b>4 to 20 mA</b> signal.',['sensor','proc']],
        ['The <b>controller</b> compares it with the set point and sends a command to the <b>driver</b>.',['ctrl','drv']],
        ['The <b>actuator</b>, a fan motor, turns electrical power into <b>airflow</b> that cools the process.',['fan','air']]],
 fact:['12.8 mA = 82.5 °C','PV = LRV + (I − 4) ÷ 16 × span, on a 0 to 150 °C transmitter.'],
 end:'Sensor and actuator types, datasheet terms, a worked 4 to 20 mA example and how to choose each part.',
 caption:'What do sensors and actuators do? The sensor measures, the controller decides and the actuator acts, in one closed loop.',
 tags:['#Mechatronics','#Sensors','#Actuators','#Automation','#ZentaEngineering']};
})();
