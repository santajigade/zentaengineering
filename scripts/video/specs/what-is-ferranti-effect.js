// Video spec for /electrical-engineering/what-is-ferranti-effect/. Facts from the article only.
// Line drawn as series inductors with shunt capacitors to earth, receiving end open (no load).
// Charging current flows from the source through the inductors into the capacitors. Below, voltage bars:
// sending end 400 kV and receiving end 437 kV for the 400 km example line.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const coil=x=>`M${x} 180 a12.5 15 0 0 1 25 0 a12.5 15 0 0 1 25 0 a12.5 15 0 0 1 25 0 a12.5 15 0 0 1 25 0`;
const cap=x=>`M${x} 180 V262 M${x-38} 262 H${x+38} M${x-38} 282 H${x+38} M${x} 282 V370`;
BLUE['what-is-ferranti-effect'] = {
 pill:'ELECTRICAL', title:'How the <em>Ferranti Effect</em> Works',
 svg:`<g class="part" id="source"><circle cx="90" cy="275" r="56" fill="${TL}" stroke="#fff" stroke-width="6"/><path d="M58 275 q16 -30 32 0 q16 30 32 0" stroke="#fff" stroke-width="7" fill="none"/><path d="M90 219 V180 M90 331 V370" stroke="${LB}" stroke-width="7"/>${T(90,430,'V<tspan font-size="22">S</tspan>',36,'middle','#F5B800')}</g>
 <g class="part" id="lineL"><path d="M90 180 H200 ${coil(200)} M300 180 H420 ${coil(420)} M520 180 H640 ${coil(640)} M740 180 H930" stroke="${LB}" stroke-width="7" fill="none"/><path d="M90 370 H930" stroke="${LB}" stroke-width="7"/><circle cx="930" cy="180" r="10" fill="${NV}" stroke="#fff" stroke-width="5"/><circle cx="930" cy="370" r="10" fill="${NV}" stroke="#fff" stroke-width="5"/>${T(930,430,'V<tspan font-size="22">R</tspan>',36,'middle','#F5B800')}</g>
 <g class="part" id="shuntc"><path d="${cap(360)} ${cap(580)} ${cap(800)}" stroke="#fff" stroke-width="7" fill="none"/></g>
 <g class="part" id="chg"><path class="flow" d="M90 219 V180 H800 V258" stroke="#F5B800" stroke-width="5" fill="none" style="--p:1s"/><path class="flow" d="M360 180 V258 M580 180 V258" stroke="#F5B800" stroke-width="5" fill="none" style="--p:1s"/></g>
 <g class="part" id="vsend"><rect x="150" y="610" width="330" height="60" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>${T(315,652,'400 kV sent',30)}</g>
 <g class="part" id="vrecv"><rect x="520" y="584" width="430" height="86" rx="10" fill="${TL}" stroke="#fff" stroke-width="5"/><rect class="pulse" x="512" y="576" width="446" height="102" rx="14" fill="none" stroke="#F5B800" stroke-width="4"/>${T(735,640,'437 kV at open end',32)}</g>
 <g class="part" id="linelen">${T(500,540,'400 km line, no load',32,'middle','#F5B800')}</g>`,
 labels:[[250,80,'Series L',250,166,'middle'],[690,330,'Shunt C',762,272,'middle'],[965,110,'Open end',930,168,'end']],
 steps:[['A long line is <b>series inductance</b> with <b>shunt capacitance</b>. Here the far end is open.',['lineL','shuntc']],
        ['<b>Charging current</b> flows through the inductance. The drop adds to the voltage along the line.',['chg','shuntc']],
        ['On the 400 km example, <b>400 kV</b> sent becomes <b>437 kV</b> at the open end, <b>9.4 %</b> higher.',['vsend','vrecv','linelen']]],
 fact:['V<sub>R</sub> = V<sub>S</sub> ÷ cos(βl)','The rise grows with the square of line length and of frequency.'],
 end:'Why charging current raises the voltage, a 400 km example, the square law and shunt reactor sizing.',
 caption:'Why does an unloaded long line deliver more voltage than it receives? That is the Ferranti effect.',
 tags:['#FerrantiEffect','#PowerSystems','#TransmissionLine','#ElectricalEngineering','#ZentaEngineering']};
})();
