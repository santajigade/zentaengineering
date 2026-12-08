// Video spec for /types-of-cement/. Facts from the article only.
// Raw mix enters the upper end of the inclined rotary kiln and moves down toward the flame (1450 C) while hot gas flows up,
// clinker leaves the lower end, is ground in the mill with gypsum, and the cement goes to OPC, blended or special types.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,c='#fff',p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".4"/><path class="flow" d="${d}" fill="none" stroke="${c}" stroke-width="4" marker-end="url(${c==='#fff'?'#ahw':'#ah'})" style="--p:${p}"/>`;
const bag=(y,t1,t2)=>`<path d="M800 ${y} H950 L960 ${y+90} H790 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t2?txt(875,y+40,t1,24)+txt(875,y+72,t2,24):txt(875,y+56,t1,28)}`;
BLUE['types-of-cement'] = {
 pill:'CIVIL', title:'How <em>Types of Cement</em> Work',
 svg:`<g class="part" id="raw"><path d="M40 40 H230 L170 150 H100 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[[90,70],[130,85],[170,68],[110,110],[150,118],[195,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${TL}" stroke="#fff" stroke-width="2"/>`).join('')}</g>
 <g class="part" id="feed">${fl('M135 155 V215 H245','#fff','.8s')}</g>
 <g class="part" id="kiln"><g transform="translate(255,215) rotate(12.8)">
  <rect x="0" y="-48" width="460" height="96" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="95" y="-58" width="26" height="116" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="330" y="-58" width="26" height="116" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M15 30 H440" stroke="#fff" stroke-width="6" stroke-dasharray="14 10" marker-end="url(#ahw)" style="--p:1.4s"/>
  <path class="flow" d="M320 -18 H140" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:.8s"/>
  <text x="232" y="8" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">1450 °C</text></g></g>
 <g class="part" id="burner"><path d="M840 340 L735 317" stroke="${LB}" stroke-width="14"/>
  <path class="pulse" d="M735 317 Q700 300 660 300 Q700 318 660 330 Q700 330 735 317 Z" fill="#F5B800" stroke="#fff" stroke-width="2"/></g>
 <g class="part" id="clinker">${fl('M705 345 V410 H575 V452','#fff','.9s')}</g>
 <g class="part" id="gyp"><path d="M40 450 H230 L190 560 H80 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(135,515,'GYPSUM',26)}
  ${fl('M135 565 V590 H438','#fff','.9s')}</g>
 <g class="part" id="mill"><circle cx="560" cy="590" r="115" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <g class="spin-cw" style="--p:4s">${Array.from({length:8},(_,i)=>{const [x1,y1]=P(560,590,112,i*45),[x2,y2]=P(560,590,90,i*45);return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${LB}" stroke-width="6"/>`}).join('')}</g>
  <g class="pulse">${[[520,640],[560,655],[600,640],[540,610],[585,615],[500,605],[620,605]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="${LB}" stroke-width="2"/>`).join('')}</g></g>
 <g class="part" id="out">${fl('M678 590 H740 V425 H780','#fff','1s')}${fl('M740 590 V545 H780','#fff','1s')}${fl('M740 590 V665 H780','#fff','1s')}</g>
 <g class="part" id="bags">${bag(380,'OPC')}${bag(500,'PPC','PSC')}${bag(620,'SPECIAL')}</g>`,
 labels:[[250,60,'Limestone and clay',225,80,'start'],[560,150,'Rotary kiln',600,262,'middle'],[985,280,'Flame',800,330,'end'],
         [440,420,'Clinker',570,410,'end'],[340,740,'Cement mill',465,680,'middle']],
 steps:[['Limestone and clay are burned in a <b>rotary kiln</b> at about <b>1450 °C</b> to form <b>clinker</b>.',['raw','feed','kiln','burner']],
        ['Clinker is ground with a little <b>gypsum</b> to control setting, giving <b>OPC</b> in 33, 43 and 53 grades.',['clinker','gyp','mill']],
        ['Replacing some clinker with <b>fly ash</b> or <b>slag</b> gives PPC and PSC. Special cements change the compounds.',['out','bags']]],
 fact:['OPC 53: 53 MPa at 28 days','The grade is the minimum 28 day strength of standard mortar cubes in MPa.'],
 end:'OPC grades, PPC and PSC, special cements, standard tests and how to choose the right type.',
 caption:'How is cement made, and how do OPC, PPC, PSC and special cements differ? Kiln, clinker and grades in one picture.',
 tags:['#Cement','#CivilEngineering','#ConcreteTechnology','#ConstructionMaterials','#ZentaEngineering']};
})();
