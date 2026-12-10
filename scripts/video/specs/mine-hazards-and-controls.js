// Video spec for /mine-hazards-and-controls/. Facts from the article only.
// Left: inverted triangle hierarchy of controls, most effective at the top. Right: side view of an underground drift:
// rock bolts with plates and mesh under the roof, fresh air flowing along the drift from the fan, and a methane
// monitor on the roof that trips power at about 1 to 1.25% methane.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const L=y=>30+(y-40)*110/690, R=y=>450-(y-40)*110/690;
const names=['Elimination','Substitution','Engineering','Administrative','PPE'], fills=['#13a89e','#13a89e','#c99a00','#c99a00','#b8483c'];
let tri='';
for(let i=0;i<5;i++){const a=40+138*i,b=a+138;
 tri+=`<g class="part" id="h${i}"><path d="M${L(a)} ${a} H${R(a)} L${R(b)} ${b} H${L(b)} Z" fill="${fills[i]}" fill-opacity="${i%2?0.6:0.85}" stroke="${LB}" stroke-width="4"/>${txt(240,a+78,names[i],28)}</g>`;}
let bolts='';
for(const x of [600,680,760,840,920]) bolts+=`<path d="M${x} 330 V200" stroke="#fff" stroke-width="6"/><rect x="${x-18}" y="326" width="36" height="10" fill="#fff"/>`;
BLUE['mine-hazards-and-controls'] = {
 pill:'MINING', title:'How <em>Mine Hazard Controls</em> Work',
 svg:`${tri}
 <g class="part" id="rock"><rect x="500" y="130" width="470" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="500" y="610" width="470" height="110" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[[540,170],[880,160],[530,670],[700,680],[900,660]].map(([x,y])=>`<path d="M${x} ${y} l18 -12 l22 10 l-6 18 l-24 4 Z" fill="none" stroke="${LB}" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="bolts">${bolts}<path d="M500 340 H970" stroke="${LB}" stroke-width="3" stroke-dasharray="8 6"/></g>
 <g class="part" id="air"><rect x="505" y="468" width="80" height="134" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(545,544,'Fan',24)}
  <path d="M595 488 H950 M595 584 H950" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <path class="flow" d="M595 488 H940 M595 536 H940 M595 584 H940" stroke="#fff" stroke-width="3" style="--p:.8s"/></g>
 <g class="part" id="ch4"><path d="M880 340 V355" stroke="${LB}" stroke-width="4"/><rect x="820" y="355" width="130" height="50" rx="8" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${txt(885,390,'CH₄ 1%',24)}
  <circle class="pulse" cx="805" cy="380" r="10" fill="#ff7a6b"/></g>`,
 labels:[[970,90,'Rock bolts',920,200,'end'],[690,450,'Fresh air',760,488,'end'],[772,395,'Gas monitor',793,380,'end'],[500,90,'Rock',540,150,'start']],
 steps:[['Controls follow a <b>hierarchy</b>: elimination and substitution first, <b>PPE</b> only as the last line.',['h0','h1','h2','h3','h4']],
        ['<b>Ground falls</b> are controlled by rock bolts, mesh, shotcrete and scaling loose rock after blasting.',['bolts','rock']],
        ['<b>Methane</b> is explosive at 5 to 15% in air, so ventilation runs and monitors cut power at about 1 to 1.25%.',['air','ch4']]],
 fact:['Risk = Likelihood × Consequence','Rock fall: 4&nbsp;×&nbsp;5&nbsp;=&nbsp;20 before bolting and mesh, 2&nbsp;×&nbsp;5&nbsp;=&nbsp;10 after.'],
 end:'Ten major mine hazards, their controls, emergency preparedness, risk scoring and critical control management.',
 caption:'Ground falls, methane, dust and fires: how the hierarchy of controls keeps miners safe.',
 tags:['#MineSafety','#Mining','#MiningEngineering','#HierarchyOfControls','#ZentaEngineering']};
})();
