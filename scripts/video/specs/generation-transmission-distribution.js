// Video spec for /generation-transmission-distribution/. Facts from the article only.
// Top row, left to right: generator (11 to 25 kV), step-up transformer, towers carrying the 132 to 765 kV line.
// Right: grid substation steps down to 33 kV. Bottom row, right to left: distribution substation (11 kV),
// distribution transformer on a pole, consumer at 230/400 V. Power flows generator to consumer.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const tx=(x,y,r=26)=>`<circle cx="${x-r*0.7}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${x+r*0.7}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5"/>`;
const tower=x=>`<path d="M${x-40} 330 L${x-12} 150 H${x+12} L${x+40} 330 M${x-30} 270 L${x+20} 200 M${x+30} 270 L${x-20} 200 M${x-60} 150 H${x+60} M${x-45} 190 H${x+45}" fill="none" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>`;
const T=[440,610,780];
const line=`M320 165 Q${(320+T[0])/2} 195 ${T[0]-55} 165 M${T[0]+55} 165 Q${(T[0]+T[1])/2} 195 ${T[1]-55} 165 M${T[1]+55} 165 Q${(T[1]+T[2])/2} 195 ${T[2]-55} 165 M${T[2]+55} 165 Q885 195 900 250`;
BLUE['generation-transmission-distribution'] = {
 pill:'ELECTRICAL', title:'How <em>Generation, Transmission and Distribution</em> Work',
 svg:`<g class="part" id="gen"><rect x="30" y="200" width="170" height="150" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle cx="115" cy="275" r="48" fill="${NV}" stroke="#fff" stroke-width="4"/><g class="spin-cw" style="--p:1.4s"><path d="M115 240V310 M80 275H150" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
  ${txt(115,392,'11 to 25 kV',26)}</g>
 <g class="part" id="up"><path d="M200 275H235" stroke="${LB}" stroke-width="5"/>${tx(262,275)}<path d="M306 275H320V165" fill="none" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M200 275H235" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="lines">${T.map(tower).join('')}
  <path d="${line}" fill="none" stroke="${LB}" stroke-width="5"/><path class="flow" d="${line}" fill="none" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  ${txt(610,90,'132 to 765 kV',30)}</g>
 <g class="part" id="grid"><rect x="840" y="250" width="130" height="150" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${tx(905,325,24)}
  <path d="M905 400V560H760" fill="none" stroke="${LB}" stroke-width="5"/><path class="flow" d="M905 400V560H760" fill="none" stroke="#fff" stroke-width="3"/>
  ${txt(840,600,'33 kV',26)}</g>
 <g class="part" id="dist"><rect x="600" y="490" width="160" height="140" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${tx(680,560,24)}
  <path d="M600 560H380" stroke="${LB}" stroke-width="5"/><path class="flow" d="M600 560H380" stroke="#fff" stroke-width="3"/>
  ${txt(490,600,'11 kV',26)}</g>
 <g class="part" id="pole"><path d="M340 730V470 M300 490H380" stroke="${LB}" stroke-width="6"/><rect x="315" y="525" width="50" height="70" rx="6" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <path d="M315 560H200" stroke="${LB}" stroke-width="5"/><path class="flow" d="M315 560H200" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="home"><path d="M40 730V585L120 520L200 585V730Z" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="95" y="640" width="50" height="90" fill="${NV}" stroke="${LB}" stroke-width="3"/><circle class="pulse" cx="120" cy="590" r="16" fill="#F5B800"/>
  ${txt(232,535,'230/400 V',26)}</g>`,
 labels:[[30,120,'Power station',100,200,'start'],[300,410,'Step-up',262,302,'middle'],[970,60,'Transmission',T[2]+40,150,'end'],
         [870,465,'Grid substation',842,385,'end'],[680,690,'Distribution',680,632,'middle']],
 steps:[['A power station generates three-phase AC at about <b>11 to 25 kV</b>, and a <b>step-up transformer</b> raises it.',['gen','up']],
        ['<b>Transmission lines</b> carry bulk power at 132 kV to 765 kV over tens to hundreds of kilometres.',['lines']],
        ['<b>Substations</b> step down to 33 kV and 11 kV, and distribution transformers supply <b>230/400 V</b>.',['grid','dist','pole','home']]],
 fact:['P<sub>loss</sub> = 3 I² R','10 MW at 132 kV instead of 33 kV: loss falls from 567 kW to 35 kW.'],
 end:'The four stages, why high voltage cuts losses, substations, network arrangements and AC versus HVDC.',
 caption:'From the generator to your socket: why electricity travels at high voltage and comes back down in steps.',
 tags:['#PowerSystems','#Transmission','#ElectricalEngineering','#Substation','#ZentaEngineering']};
})();
