// Video spec for /mechanical-engineering/what-is-darcy-weisbach-equation/. Facts from the article only.
// Level pipe of length L and diameter D, water flowing left to right, two piezometers: the downstream level stands lower by the friction head loss.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const py=470, ph=120, x1=230, x2=770, h1=150, h2=300; // pipe top y, pipe height, tube x, water surface y in tubes
BLUE['what-is-darcy-weisbach-equation'] = {
 pill:'MECHANICAL', title:'How the <em>Darcy-Weisbach Equation</em> Works',
 svg:`<g class="part" id="pipe"><rect x="40" y="${py}" width="890" height="${ph}" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M70 ${py+ph/2}H870" stroke="${TL}" stroke-width="12" marker-end="url(#ah)"/><path class="flow" style="--p:0.9s" d="M70 ${py+ph/2}H870" stroke="#fff" stroke-width="4" fill="none"/>
  <path d="M${x1} 680H${x2}M${x1} 660V700M${x2} 660V700" stroke="#fff" stroke-width="4"/>${T((x1+x2)/2,730,'L',32)}
  <path d="M955 ${py}V${py+ph}" stroke="#fff" stroke-width="4"/>${T(955,py-14,'D',32)}</g>
 <g class="part" id="tube1"><rect x="${x1-20}" y="90" width="40" height="${py-90}" fill="none" stroke="${LB}" stroke-width="4"/><rect x="${x1-16}" y="${h1}" width="32" height="${py-h1}" fill="${TL}"/></g>
 <g class="part" id="tube2"><rect x="${x2-20}" y="90" width="40" height="${py-90}" fill="none" stroke="${LB}" stroke-width="4"/><rect x="${x2-16}" y="${h2}" width="32" height="${py-h2}" fill="${TL}"/></g>
 <g class="part" id="hgl"><path d="M${x1} ${h1}L${x2} ${h2}" stroke="#ff7a59" stroke-width="6" stroke-dasharray="18 10"/><path d="M${x1} ${h1}H${x2+120}" stroke="${LB}" stroke-width="3" stroke-dasharray="6 8"/>
  <path d="M${x2+90} ${h1+8}V${h2-8}" stroke="#ff7a59" stroke-width="5" marker-end="url(#ah)"/>${T(x2+110,(h1+h2)/2+10,'h<tspan font-size="22" dy="8">f</tspan>',32,'start','#ff7a59')}
  <circle class="pulse" cx="${x1}" cy="${h1}" r="12" fill="#f5b800"/><circle class="pulse" cx="${x2}" cy="${h2}" r="12" fill="#f5b800"/></g>`,
 labels:[[110,60,'Piezometer 1',x1-22,120,'start'],[620,60,'Piezometer 2',x2-22,120,'middle'],[430,400,'Hydraulic grade line',500,228,'middle'],[160,640,'Water flow',300,py+ph/2,'middle']],
 steps:[['Water loses energy to <b>friction at the wall</b>, so the second piezometer stands lower.',['pipe','tube1','tube2']],
        ['That drop is the <b>head loss h<sub>f</sub></b>. It grows with length L and with <b>V squared</b>.',['hgl']],
        ['The <b>friction factor f</b> comes from 64/Re in laminar flow, or Colebrook when turbulent.',['pipe','hgl']]],
 fact:['h<sub>f</sub> = f (L/D) V²/2g','100 mm steel pipe at 2 m/s: 1.90 m lost in 50 m.'],
 end:'Friction factors from Colebrook, Swamee-Jain and Haaland compared, plus a worked steel pipe.',
 caption:'Why does the water level drop along a pipe? The Darcy-Weisbach equation explained.',
 tags:['#FluidMechanics','#DarcyWeisbach','#FrictionFactor','#MechanicalEngineering','#ZentaEngineering']};
})();
