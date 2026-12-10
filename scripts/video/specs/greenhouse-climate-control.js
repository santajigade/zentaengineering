// Video spec for /greenhouse-climate-control/. Facts from the article only.
// Side section of a fan and pad greenhouse: outside air enters through the wet pad on the left end wall, crosses the
// crop and leaves through the exhaust fan on the right end wall. Heating pipe along the floor, aspirated sensor at crop
// height, climate controller reading the sensor and commanding the fan. Sun adds solar gain through the roof.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const plants=[230,330,430,530,630].map(x=>`<path d="M${x} 668 V630" stroke="#2e9e5b" stroke-width="6"/><ellipse cx="${x}" cy="618" rx="34" ry="26" fill="#2e9e5b" stroke="${LB}" stroke-width="2"/>`).join('');
const blades=[0,120,240].map(a=>{const [x1,y1]=P(840,540,62,a-14),[x2,y2]=P(840,540,62,a+14);return `<path d="M840 540 L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fff"/>`;}).join('');
BLUE['greenhouse-climate-control'] = {
 pill:'AGRICULTURAL', title:'How <em>Greenhouse Climate Control</em> Works',
 svg:`<g class="part" id="sun"><circle class="pulse" cx="90" cy="90" r="48" fill="#F5B800"/>
  <path class="flow" d="M140 120 L315 282 M106 150 L196 340" stroke="#F5B800" stroke-width="5" fill="none" style="--p:1.4s"/></g>
 <g class="part" id="house"><path d="M120 700 V400 L480 190 L840 400 V700" fill="${NV}" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M20 700 H980" stroke="#c48a3a" stroke-width="5"/>${plants}</g>
 <g class="part" id="pad"><rect x="104" y="450" width="34" height="240" fill="#7fd3ff" stroke="#fff" stroke-width="3"/>
  <path class="flow" d="M112 456 V686 M121 456 V686 M130 456 V686" stroke="#0e3a5c" stroke-width="3" style="--p:1.6s"/>
  <path class="flow" d="M20 570 H96" stroke="#ff8a3d" stroke-width="7" fill="none" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="air"><path class="flow" d="M150 520 H770 M150 575 H770" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.9s"/></g>
 <g class="part" id="fan"><circle cx="840" cy="540" r="70" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-cw" style="--p:.7s"><circle cx="840" cy="540" r="64" fill="none"/>${blades}</g><circle cx="840" cy="540" r="12" fill="${NV}"/>
  <path class="flow" d="M915 540 H985" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="heat"><path class="pulse" d="M150 686 H800" stroke="#ff6b3d" stroke-width="10" stroke-linecap="round"/></g>
 <g class="part" id="sensor"><rect x="380" y="410" width="140" height="56" rx="8" fill="#fff" stroke="${LB}" stroke-width="3"/>${t(450,448,'T RH CO2',24,'middle','#0e3a5c')}</g>
 <g class="part" id="ctrl"><rect x="690" y="40" width="280" height="110" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${t(830,88,'Climate',28)}${t(830,124,'controller',28)}
  <path class="flow" d="M520 430 L690 130" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 8" fill="none" style="--p:1s"/>
  <path class="flow" d="M930 150 V300 L870 470" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 8" fill="none" style="--p:1s"/></g>`,
 labels:[[30,420,'Wet pad',110,470,'start'],[970,750,'Exhaust fan',880,600,'end'],[400,750,'Heating pipe',400,690,'middle'],
         [300,340,'Sensor',400,412,'middle']],
 steps:[['<b>Sensors</b> at crop height read temperature, humidity and CO2; the <b>controller</b> compares them with setpoints.',['sensor','ctrl']],
        ['Exhaust <b>fans</b> pull outside air through a <b>wet pad</b>, where evaporation cools it before it crosses the crop.',['pad','air','fan']],
        ['<b>Heating pipes</b> add heat on cold nights. The heating setpoint stays below the vent setpoint so they never fight.',['heat']]],
 fact:['T<sub>pad</sub> = T<sub>db</sub> − η(T<sub>db</sub> − T<sub>wb</sub>)','35 °C air, 24 °C wet bulb and 0.80 efficiency: about 26.2 °C off the pad.'],
 end:'Sensors, controller, fan and pad cooling, heating, VPD and CO2 control, with a ventilation sizing example.',
 caption:'Sensors, wet pad, exhaust fan and heating pipe: how a greenhouse keeps its crop in range.',
 tags:['#Greenhouse','#ClimateControl','#EvaporativeCooling','#AgriculturalEngineering','#ZentaEngineering']};
})();
