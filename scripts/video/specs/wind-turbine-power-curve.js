// Video spec for /wind-turbine-power-curve/. Facts from the article only.
// Left: front view of a three blade turbine turning clockwise (seen from upwind). Right: power curve, % of rated
// power against hub height wind speed 0 to 30 m/s: zero to cut-in 3 m/s, cubic rise to rated at 12 m/s,
// flat to cut-out 25 m/s, then zero.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const X=v=>300+22*v, Y=p=>620-440*p;
let r2=`M${X(3)} ${Y(0)}`;
for(let v=3.5;v<=12.001;v+=0.5){r2+=` L${X(v).toFixed(1)} ${Y((v**3-27)/(1728-27)).toFixed(1)}`;}
const curve=`M${X(0)} ${Y(0)} H${X(3)} ${r2.slice(r2.indexOf('L'))} H${X(25)} V${Y(0)} H${X(30)}`;
const CX=150, CY=390;
let blades='';
for(const a of [-90,30,150]){const pts=[[28,a-30],[62,a-12],[120,a-2],[120,a+3],[62,a+17],[28,a+30]].map(([r,d])=>P(CX,CY,r,d).map(v=>v.toFixed(1)).join(' '));
 blades+=`<path d="M${pts.join(' L')} Z" fill="#fff" stroke="${LB}" stroke-width="3" stroke-linejoin="round"/>`;}
BLUE['wind-turbine-power-curve'] = {
 pill:'RENEWABLE ENERGY', title:'How a <em>Wind Turbine Power Curve</em> Works',
 svg:`<g class="part" id="tower"><path d="M140 405 L126 730 H174 L160 405 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="rotor"><g class="spin-cw" style="--p:2.4s"><circle cx="${CX}" cy="${CY}" r="120" fill="none" stroke="none"/>${blades}</g><circle cx="${CX}" cy="${CY}" r="24" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <path d="M${P(CX,CY,140,-120).map(v=>v.toFixed(1)).join(' ')} A140 140 0 0 1 ${P(CX,CY,140,-60).map(v=>v.toFixed(1)).join(' ')}" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/>
 <g class="part" id="axes"><path d="M300 150 V620 H965" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M300 ${Y(1)} H960" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="10 8"/>
  ${[0,10,20].map(v=>txt(X(v),656,v,24)).join('')}${txt(968,656,'30 m/s',24,'end')}
  ${txt(288,Y(1)+8,'100%',24,'end')}${txt(288,628,'0%',24,'end')}</g>
 <g class="part" id="r1"><path d="M${X(0)} ${Y(0)} H${X(3)}" stroke="#F5B800" stroke-width="8"/><circle cx="${X(3)}" cy="${Y(0)}" r="11" fill="#F5B800"/></g>
 <g class="part" id="r2"><path d="${r2}" fill="none" stroke="#F5B800" stroke-width="8" stroke-linejoin="round"/>${txt(X(9.5)-8,Y(0.5),'v³',30,'end')}</g>
 <g class="part" id="r3"><path d="M${X(12)} ${Y(1)} H${X(25)}" stroke="#F5B800" stroke-width="8"/><circle cx="${X(12)}" cy="${Y(1)}" r="11" fill="#F5B800"/>${txt(X(18.5),Y(1)+48,'Pitch control',26)}</g>
 <g class="part" id="r4"><path d="M${X(25)} ${Y(1)} V${Y(0)} H${X(30)}" fill="none" stroke="#F5B800" stroke-width="8"/><circle class="pulse" cx="${X(25)}" cy="${Y(1)}" r="11" fill="#fff"/>${txt(X(27.5),Y(0)-26,'Stopped',24)}</g>
 <g class="part" id="trace"><path class="flow" d="${curve}" fill="none" stroke="#fff" stroke-width="3" style="--p:1.2s"/></g>`,
 labels:[[380,712,'Cut-in 3 m/s',X(3),Y(0)+12,'start'],[X(12),112,'Rated 12 m/s',X(12),Y(1)-12,'middle'],[840,112,'Cut-out 25 m/s',X(25),Y(1)-12,'middle'],[30,190,'Rotor',118,330,'start']],
 steps:[['Below <b>cut-in</b>, about 3 to 4 m/s, output is zero. Above it, power rises with the <b>cube</b> of wind speed.',['r1','r2','rotor']],
        ['At <b>rated speed</b>, about 11 to 13 m/s, the generator reaches rated power and <b>pitch control</b> holds it flat.',['r3']],
        ['At <b>cut-out</b>, about 25 m/s, the blades pitch to feather and the rotor idles to protect the structure.',['r4']]],
 fact:['P = ½ ρ A v³ C<sub>p</sub>','C<sub>p</sub> can never exceed the Betz limit of 16/27, about 0.593.'],
 end:'The four regions, IEC 61400-12-1 testing, annual energy production and capacity factor with an example.',
 caption:'Cut-in, rated and cut-out: how a wind turbine power curve turns wind speed into output.',
 tags:['#WindEnergy','#WindTurbine','#PowerCurve','#RenewableEnergy','#ZentaEngineering']};
})();
