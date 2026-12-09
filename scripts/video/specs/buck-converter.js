// Video spec for /electronics-engineering/buck-converter/. Facts from the article only.
// Schematic: Vin, series switch S (MOSFET, PWM), switch node, diode from ground up to the switch node (cathode at node),
// inductor L, output capacitor C and load R. Switch on: current Vin > S > L > load and back. Switch off: diode > L > load.
// Bottom: switch PWM (on for D x T) and the triangular inductor current that rises while on and falls while off.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const W=d=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="5"/>`;
const ind=(x1,x2,y)=>{let d=`M${x1} ${y}`;const n=4,w=(x2-x1)/n;for(let i=0;i<n;i++)d+=` a${w/2} ${w/2} 0 0 1 ${w} 0`;return `<path d="${d}" fill="none" stroke="#fff" stroke-width="6"/>`;};
const resV=(x,y1,y2)=>{let d=`M${x} ${y1}`;const n=6,h=(y2-y1)/n;for(let i=0;i<n;i++)d+=` L${x+(i%2?18:-18)} ${y1+h*(i+.5)}`;return `<path d="${d} L${x} ${y2}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;};
// circuit: top rail y 110, ground y 400. Vin at x 90, switch 200-330, node x 400, inductor 470-650, cap x 760, load x 900.
const T=220,D=0.417,x0=60,yb=720,yt=640; // wave: period 220 px, 4 periods
let pwm=`M${x0} ${yb}`,il=`M${x0} 600`;
for(let k=0;k<4;k++){const a=x0+k*T,b=a+D*T,c=a+T;pwm+=` H${a} V${yt+40} H${b} V${yb} H${c}`;il+=` L${b} 520 L${c} 600`;}
BLUE['buck-converter'] = {
 pill:'ELECTRONICS', title:'How a <em>Buck Converter</em> Works',
 svg:`<g class="part" id="vin"><circle cx="90" cy="255" r="48" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(90,247,'+',30)}${t(90,285,'-',34)}
  ${W('M90 207 V110 H190 M90 303 V400 H900')}${t(90,355,'V<tspan font-size="22" dy="6">in</tspan>',28,'start','#7fd3ff').replace('x="90"','x="150"')}${t(90,450,'12 V',26)}</g>
 <g class="part" id="sw"><path d="M190 110 H220 M300 110 H330" stroke="${LB}" stroke-width="5"/>
  <circle cx="220" cy="110" r="8" fill="#fff"/><circle cx="300" cy="110" r="8" fill="#fff"/><path d="M220 110 L296 80" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  <path d="M296 80 L300 110" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>
  ${t(260,55,'SWITCH S',24)}${t(260,165,'PWM',24,'middle','#7fd3ff')}</g>
 <g class="part" id="diode">${W('M330 110 H470 M400 110 V220 M400 270 V400')}<circle cx="400" cy="110" r="8" fill="${LB}"/>
  <path d="M370 270 H430 L400 222 Z" fill="${TL}" stroke="#fff" stroke-width="4"/><path d="M368 220 H432" stroke="#fff" stroke-width="6"/>${t(445,255,'D',30,'start')}</g>
 <g class="part" id="L">${ind(470,650,110)}${t(560,70,'L = 10 µH',26)}${W('M650 110 H900')}</g>
 <g class="part" id="cap">${W('M760 110 V235 M760 260 V400')}<path d="M725 235 H795 M725 260 H795" stroke="#fff" stroke-width="7"/>${t(745,320,'C',30,'end')}</g>
 <g class="part" id="load">${W('M900 110 V170 M900 340 V400')}${resV(900,170,340)}${t(935,250,'R',30,'start')}${t(935,305,'5 V',26,'start')}</g>
 <g class="part" id="on"><path class="flow" d="M90 195 V122 H470 M650 122 H888 V390 H102 V310" fill="none" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:.7s"/></g>
 <g class="part" id="off"><path class="flow" d="M412 390 V122 H470 M650 98 H912 V412 H412" fill="none" stroke="#fff" stroke-width="5" style="--p:.7s"/></g>
 <g class="part" id="wave"><path d="${pwm}" stroke="#F5B800" stroke-width="4" fill="none"/>${t(x0,630,'S',24,'start','#F5B800')}
  <path d="${il}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M${x0} 560 H940" stroke="${LB}" stroke-width="2" stroke-dasharray="8 8"/>
  ${t(950,567,'I<tspan font-size="18" dy="5">out</tspan>',24,'start','#7fd3ff').replace('x="950"','x="945"')}${t(x0,510,'i<tspan font-size="18" dy="5">L</tspan>',26,'start')}</g>`,
 labels:[[600,215,'Switch node',408,112,'start'],[960,485,'Ripple 20 to 40% of Iout',x0+D*T+T,523,'end']],
 steps:[['Switch on for <b>D × T</b>: the inductor sees Vin minus Vout, so its current <b>rises linearly</b>.',['sw','on','L']],
        ['Switch off: the <b>diode</b> carries the inductor current, which <b>falls linearly</b> as it feeds the load.',['diode','off','L']],
        ['Volt-second balance gives <b>Vout = D × Vin</b>, and the capacitor C smooths the output voltage.',['cap','load','wave']]],
 fact:['V<sub>out</sub> = D × V<sub>in</sub>','12 V to 5 V at 2 A and 500 kHz: D = 0.417, L = 10 µH, C = 22 µF.'],
 end:'Design equations, a 12 V to 5 V worked example, losses, component choice, layout and conduction modes.',
 caption:'How a buck converter steps 12 V down to 5 V with a switch, a diode, an inductor and a capacitor.',
 tags:['#BuckConverter','#PowerElectronics','#DCDC','#ElectronicsEngineering','#ZentaEngineering']};
})();
