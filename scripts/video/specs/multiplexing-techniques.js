// Video spec for /telecommunication-engineering/multiplexing-techniques/. Facts from the article only.
// The article's TDM figure: channels A, B and C feed contacts on a MUX commutator, one shared link carries
// frames of time slots, and a DEMUX commutator turning in step hands each slot to its own output.
// MUX arm turns counterclockwise on screen (A at upper left, then B, then C); DEMUX arm turns clockwise
// (A at upper right, then B, then C), same period, so the two arms stay mirrored and in step.
// Dashes on the link move left to right, from MUX to DEMUX.
(()=>{
const T=(x,y,t,z=28,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${z}">${t}</text>`;
const MX=290, DX=710, CY=380, R=85;
const box=(x,y,t)=>`<rect x="${x}" y="${y-42}" width="150" height="84" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>${T(x+75,y+9,t,26)}`;
const [a1x,a1y]=P(MX,CY,R,225), [c1x,c1y]=P(MX,CY,R,135);
const [a2x,a2y]=P(DX,CY,R,-45), [c2x,c2y]=P(DX,CY,R,45);
const dot=(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#fff"/>`;
const arm=(cx,dir,cls)=>`<g class="${cls}" style="--p:3s"><circle cx="${cx}" cy="${CY}" r="${R}" fill="none" stroke="none"/><path d="M${cx} ${CY}H${cx+dir*(R-12)}" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`;
const slots=['C','B','A','C','B','A'];
BLUE['multiplexing-techniques'] = {
 pill:'TELECOM', title:'How <em>Time Division Multiplexing</em> Works',
 svg:`<g class="part" id="inputs">${box(25,170,'Channel A')}${box(25,380,'Channel B')}${box(25,590,'Channel C')}
  <path d="M175 170H190L${a1x.toFixed(1)} ${a1y.toFixed(1)}M175 380H${MX-R}M175 590H190L${c1x.toFixed(1)} ${c1y.toFixed(1)}" stroke="${LB}" stroke-width="4" fill="none"/></g>
 <g class="part" id="link"><path d="M${MX} ${CY}H${DX}" stroke="${TL}" stroke-width="18"/>
  <path class="flow" d="M${MX+R} ${CY}H${DX-R}" stroke="#fff" stroke-width="5" style="--p:.9s"/>
  ${slots.map((s,i)=>`<rect x="${380+i*40}" y="200" width="40" height="52" fill="${i%3==2?TL:NV}" stroke="${LB}" stroke-width="3"/>${T(400+i*40,236,s,28)}`).join('')}</g>
 <g class="part" id="mux"><circle cx="${MX}" cy="${CY}" r="${R}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  ${dot(a1x,a1y)}${dot(MX-R,CY)}${dot(c1x,c1y)}${arm(MX,-1,'spin-ccw')}<circle cx="${MX}" cy="${CY}" r="13" fill="${LB}"/>${T(MX,520,'MUX',30)}</g>
 <g class="part" id="demux"><circle cx="${DX}" cy="${CY}" r="${R}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  ${dot(a2x,a2y)}${dot(DX+R,CY)}${dot(c2x,c2y)}${arm(DX,1,'spin-cw')}<circle cx="${DX}" cy="${CY}" r="13" fill="${LB}"/>${T(DX,520,'DEMUX',30)}</g>
 <g class="part" id="outputs">${box(825,170,'Channel A')}${box(825,380,'Channel B')}${box(825,590,'Channel C')}
  <path d="M${a2x.toFixed(1)} ${a2y.toFixed(1)}L810 170H825M${DX+R} 380H825M${c2x.toFixed(1)} ${c2y.toFixed(1)}L810 590H825" stroke="${LB}" stroke-width="4" fill="none"/></g>`,
 labels:[[500,150,'Frame of time slots',500,200,'middle'],[500,470,'Shared link',500,392,'middle'],[500,660,'Arms turn in step',DX-45,CY+65,'middle']],
 steps:[['Each voice channel is sampled <b>8000 times a second</b> and coded as an <b>8 bit</b> word: 64 kb/s.',['inputs']],
        ['The <b>MUX</b> takes one word from each channel in turn and puts it in that channel\'s <b>time slot</b>.',['mux','link']],
        ['The <b>DEMUX</b> turns in step and sends each slot to its own output. A frame repeats every <b>125 µs</b>.',['demux','outputs']]],
 fact:['T1 = (24 x 8 + 1) x 8000','193 bits per frame gives a line rate of 1.544 Mb/s.'],
 end:'FDM, TDM and WDM, T1 and E1 frames, the CWDM and DWDM grids, key formulas and a worked T1 example.',
 caption:'How do many phone calls share one line? Time division multiplexing gives each one its own time slot.',
 tags:['#Telecom','#Multiplexing','#TDM','#EngineeringStudents','#ZentaEngineering']};
})();
