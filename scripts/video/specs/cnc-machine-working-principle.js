// Video spec for /manufacturing-engineering/cnc-machine-working-principle/. Facts from the article only.
// One closed loop CNC axis: controller sends position commands to the servo drive, the drive powers the servo motor,
// the motor turns the ball screw and the nut moves the table and workpiece under the spinning end mill.
// The encoder on the rear of the motor feeds actual position back to the controller (dashed loop).
// A turning screw makes its thread appear to travel axially with the nut, so the thread lines move with the table.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let thr='';for(let x=180;x<=920;x+=24)thr+=`<path d="M${x} 572 L${x+14} 608" stroke="${NV}" stroke-width="4"/>`;
let fl='';for(let y=320;y<=470;y+=20)fl+=`<path d="M590 ${y} L650 ${y+14}" stroke="${NV}" stroke-width="5"/>`;
BLUE['cnc-machine-working-principle'] = {
 pill:'MANUFACTURING', title:'How a <em>CNC Machine</em> Works',
 svg:`<style>.cncX{animation:cncX 5s ease-in-out infinite}@keyframes cncX{0%,100%{transform:translateX(-70px)}50%{transform:translateX(90px)}}
 .flt{animation:flt .4s linear infinite}@keyframes flt{from{transform:translateY(0)}to{transform:translateY(-20px)}}</style>
 <defs><clipPath id="cncscr"><rect x="180" y="572" width="700" height="36"/></clipPath><clipPath id="cnctool"><rect x="596" y="320" width="48" height="128"/></clipPath></defs>
 <g class="part" id="controller"><rect x="90" y="36" width="270" height="150" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="110" y="56" width="120" height="74" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(170,92,'G01',24)}${t(170,120,'X50',24)}
  ${t(300,90,'CNC',28)}${t(225,168,'CONTROLLER',26)}</g>
 <g class="part" id="drive"><rect x="90" y="270" width="270" height="110" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(225,316,'SERVO',28)}${t(225,352,'DRIVE',28)}</g>
 <path class="flow" d="M225 186 V266" stroke="#F5B800" stroke-width="6" fill="none" marker-end="url(#ah)" style="--p:.8s"/>
 <path class="flow" d="M225 380 V536" stroke="#F5B800" stroke-width="6" fill="none" marker-end="url(#ah)" style="--p:.8s"/>
 <g class="part" id="motor"><rect x="90" y="540" width="100" height="100" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${[0,1,2,3].map(i=>`<path d="M${104+i*22} 546 V634" stroke="${NV}" stroke-width="4"/>`).join('')}
  <rect x="190" y="578" width="30" height="24" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="encoder"><rect x="44" y="555" width="46" height="70" rx="6" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M67 555 V110 H86" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:1s"/></g>
 <g class="part" id="screw"><rect x="180" y="572" width="700" height="36" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <g clip-path="url(#cncscr)"><g class="cncX">${thr}</g></g>
  <rect x="880" y="560" width="30" height="80" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="table"><g class="cncX"><rect x="440" y="486" width="300" height="56" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="550" y="542" width="80" height="80" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="490" y="430" width="200" height="56" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/></g></g>
 <g class="part" id="bed"><rect x="30" y="670" width="940" height="60" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(500,711,'BED AND LINEAR GUIDES',24,'middle','#cfe6f5')}
  <rect x="900" y="200" width="70" height="470" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="540" y="200" width="430" height="60" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="spindle"><rect x="560" y="260" width="120" height="60" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="596" y="320" width="48" height="128" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <g clip-path="url(#cnctool)"><g class="flt">${fl}</g></g>
  <path d="M700 300 A60 18 0 1 1 560 300" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" opacity=".9"/></g>`,
 labels:[[480,120,'Spindle',600,272,'middle'],[730,340,'Workpiece',660,446,'start'],[730,410,'Table',640,500,'start'],
         [250,470,'Encoder',84,562,'start'],[250,530,'Motor',190,560,'start'],[300,656,'Ball screw',330,606,'start']],
 steps:[['CAM turns the CAD model into <b>G-code</b>. The <b>controller</b> reads each block and sends position commands.',['controller']],
        ['The <b>servo drive</b> powers the motor, which turns a <b>ball screw</b> to move the table under the spindle.',['drive','motor','screw','table']],
        ['The <b>encoder</b> reports actual position and the servo loop corrects any error thousands of times per second.',['encoder','controller']]],
 fact:['N = 1000 V<sub>c</sub> ÷ (π D)','A 12 mm end mill at 300 m/min needs about 7960 rpm.'],
 end:'Main parts, axes, G-code basics, machine types and a spindle speed and feed example.',
 caption:'From CAD to chips: how a CNC machine turns G-code into precise motion with a closed servo loop.',
 tags:['#CNC','#Machining','#GCode','#Manufacturing','#ZentaEngineering']};
})();
