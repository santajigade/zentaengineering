// Video spec for /laws-of-thermodynamics/. Facts from the article only.
// Heat engine: Qh flows down from the hot reservoir, the engine delivers work W, Qc is rejected down to the cold reservoir.
(()=>{
const txt=(x,y,t,s=30,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const sub=(a,b)=>`${a}<tspan font-size="22" dy="8">${b}</tspan>`;
const fl=(d,p='1s',sw=26)=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="${sw}" opacity=".35"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:${p}"/>`;
BLUE['laws-of-thermodynamics'] = {
 pill:'MECHANICAL', title:'How the <em>Laws of Thermodynamics</em> Work',
 svg:`<g class="part" id="hot"><rect x="230" y="40" width="540" height="110" rx="14" fill="#b5532f" stroke="${LB}" stroke-width="4"/>${txt(500,108,sub('T','h'),40)}</g>
 <g class="part" id="qh">${fl('M500 152 V262')}${txt(560,220,sub('Q','h'),34)}</g>
 <g class="part" id="engine"><circle cx="500" cy="380" r="112" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:3s"><circle cx="500" cy="380" r="72" fill="none" stroke="#fff" stroke-width="5"/>
  ${[0,60,120].map(a=>{const [x1,y1]=P(500,380,72,a),[x2,y2]=P(500,380,72,a+180);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="5"/>`}).join('')}<circle cx="500" cy="380" r="16" fill="#fff"/></g></g>
 <g class="part" id="work">${fl('M614 380 H880','.8s')}${txt(800,350,'W',36)}</g>
 <g class="part" id="qc">${fl('M500 494 V598','1.4s')}${txt(560,556,sub('Q','c'),34)}</g>
 <g class="part" id="cold"><rect x="230" y="610" width="540" height="110" rx="14" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,678,sub('T','c'),40)}</g>`,
 labels:[[212,103,'Hot reservoir',228,95,'end'],[360,388,'Heat engine',388,380,'end'],[740,460,'Work out',740,392,'middle'],[212,673,'Cold reservoir',228,665,'end']],
 steps:[['Heat <b>Q<sub>h</sub></b> flows from the <b>hot reservoir</b> into the engine. Heat flows from hot to cold on its own.',['hot','qh']],
        ['The engine turns part of it into <b>work W</b>. By the <b>first law</b>, W = Q<sub>h</sub> − Q<sub>c</sub>.',['engine','work']],
        ['The <b>second law</b>: no engine converts all heat to work. Some heat <b>Q<sub>c</sub></b> goes to the cold reservoir.',['qc','cold']]],
 fact:['η = 1 − T<sub>c</sub>/T<sub>h</sub>','The Carnot limit, with temperatures in kelvin. At 550 °C and 40 °C it is 62 percent.'],
 end:'All four laws, the steady flow energy equation, entropy and a power plant worked example.',
 caption:'Why can no engine turn all its heat into work? The four laws of thermodynamics on one heat engine.',
 tags:['#Thermodynamics','#MechanicalEngineering','#HeatEngine','#EngineeringStudents','#ZentaEngineering']};
})();
