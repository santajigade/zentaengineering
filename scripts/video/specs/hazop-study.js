// Video spec for /hazop-study/. Facts from the article only.
// Article example node: storage tank, centrifugal pump, flow control valve, reactor; design intent 10 m3/h.
// Guide word NO plus parameter FLOW gives the deviation NO FLOW. Causes marked: tank empty, pump trip, valve fails closed.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const warn=(x,y)=>`<circle class="pulse" cx="${x}" cy="${y}" r="24" fill="#F5B800"/>${txt(x,y+11,'!',32,'middle','#0b2545')}`;
let blades='';for(const a of [0,90,180,270]){const [x1,y1]=P(400,620,10,a),[x2,y2]=P(400,620,38,a+40);blades+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;}
BLUE['hazop-study'] = {
 pill:'SAFETY', title:'How a <em>HAZOP Study</em> Works',
 svg:`<g class="part" id="gw"><rect x="40" y="50" width="200" height="110" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(140,120,'NO',44)}
  ${txt(290,122,'+',54,'middle','#F5B800')}<rect x="340" y="50" width="220" height="110" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(450,120,'FLOW',44)}
  ${txt(600,122,'=',54,'middle','#F5B800')}<rect class="pulse" x="650" y="50" width="310" height="110" rx="16" fill="${TL}" stroke="#fff" stroke-width="4"/>${txt(805,120,'NO FLOW',44)}</g>
 <g class="part" id="node"><rect x="30" y="230" width="940" height="500" rx="20" fill="none" stroke="${TL}" stroke-width="4" stroke-dasharray="18 12"/></g>
 <g class="part" id="tank"><rect x="60" y="320" width="160" height="340" rx="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M64 450 H216 V640 Q216 656 200 656 H80 Q64 656 64 640 Z" fill="${TL}"/>${txt(140,410,'Tank',28)}</g>
 <g class="part" id="line"><path d="M220 620 H350 M450 620 V420 H790" fill="none" stroke="${LB}" stroke-width="10"/>
  <path class="flow" d="M220 620 H348 M450 620 V420 H782" fill="none" stroke="#fff" stroke-width="3" marker-end="url(#ahw)" style="--p:1s"/>
  ${txt(720,398,'10 m³/h',26)}</g>
 <g class="part" id="pump"><circle cx="400" cy="620" r="50" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-ccw" style="--p:1s">${blades}</g><circle cx="400" cy="620" r="9" fill="${NV}"/></g>
 <g class="part" id="valve"><path d="M590 392 L650 448 V392 L590 448 Z" fill="${NV}" stroke="#fff" stroke-width="4"/>
  <path d="M620 420 V380" stroke="#fff" stroke-width="4"/><path d="M590 380 A30 30 0 0 1 650 380 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="reactor"><rect x="790" y="300" width="160" height="380" rx="60" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(870,500,'Reactor',28)}</g>
 <g class="part" id="causes">${warn(140,560)}${warn(400,700)}${warn(700,330)}</g>`,
 labels:[[540,580,'Pump',452,600,'start'],[620,290,'Control valve',620,350,'middle'],[620,700,'Node',620,730,'middle']],
 steps:[['The team splits the P&amp;IDs into <b>nodes</b>, like this tank to reactor line, each with a <b>design intent</b>.',['node','tank','line','pump','valve','reactor']],
        ['A <b>guide word</b> plus a parameter makes a deviation: <b>No</b> plus flow gives <b>no flow</b>.',['gw']],
        ['For each deviation the team lists <b>causes</b>, <b>consequences</b> and <b>safeguards</b>, then recommends actions.',['causes']]],
 fact:['7 core guide words','No, More, Less, As well as, Part of, Reverse and Other than.'],
 end:'The team, the procedure, guide words, a no flow worksheet example, strengths and limitations.',
 caption:'What if the process does not behave as intended? How a HAZOP study finds hazards in a design.',
 tags:['#HAZOP','#ProcessSafety','#SafetyEngineering','#RiskAssessment','#ZentaEngineering']};
})();
