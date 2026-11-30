// Video spec for /logic-gates/. Facts from the article only.
// Half adder: inputs A and B feed both an XOR gate (sum) and an AND gate (carry). Signals flow left to right.
(()=>{
const txt=(x,y,t,s=30,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const w=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="8" opacity=".55"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3.5" style="--p:${p}"/>`;
BLUE['logic-gates'] = {
 pill:'ELECTRONICS', title:'How <em>Logic Gates</em> Work',
 svg:`<g class="part" id="inA">${txt(70,262,'A',40)}<circle cx="110" cy="250" r="9" fill="#fff"/>${w('M110 250 H260 V215 H426')}${w('M260 250 V475 H430')}<circle cx="260" cy="250" r="9" fill="#fff"/></g>
 <g class="part" id="inB">${txt(70,522,'B',40)}<circle cx="110" cy="510" r="9" fill="#fff"/>${w('M110 510 H330 V285 H426')}${w('M330 510 V545 H430')}<circle cx="330" cy="510" r="9" fill="#fff"/></g>
 <g class="part" id="xor"><path d="M410 170 Q450 250 410 330" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M430 170 Q530 170 610 250 Q530 330 430 330 Q470 250 430 170 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(515,261,'XOR',30)}</g>
 <g class="part" id="and"><path d="M430 430 H515 A80 80 0 0 1 515 590 H430 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,521,'AND',30)}</g>
 <g class="part" id="sum">${w('M610 250 H860')}<circle cx="870" cy="250" r="11" fill="#fff"/>${txt(925,262,'S',40)}</g>
 <g class="part" id="carry">${w('M595 510 H860')}<circle cx="870" cy="510" r="11" fill="#fff"/>${txt(925,522,'C',40)}</g>`,
 labels:[[180,130,'Inputs',260,245,'middle'],[515,110,'XOR gate',515,172,'middle'],[515,670,'AND gate',515,590,'middle'],
         [760,180,'Sum bit',760,246,'middle'],[760,600,'Carry bit',760,514,'middle']],
 steps:[['A logic gate gives a <b>binary output</b>, 0 or 1, from its inputs by a fixed rule: its <b>truth table</b>.',['inA','inB']],
        ['In a half adder, an <b>XOR gate</b> gives the sum: <b>S = A ⊕ B</b>, 1 only when the inputs differ.',['xor','sum']],
        ['An <b>AND gate</b> gives the carry: <b>C = A·B</b>. So 1 + 1 gives sum 0, carry 1.',['and','carry']]],
 fact:['S = A ⊕ B,&nbsp; C = A·B','Seven basic gates. NAND and NOR are universal: each alone can build any logic function.'],
 end:'All seven gates with truth tables, universal gates, De Morgan\'s theorems, logic levels and the half adder.',
 caption:'How do logic gates add two bits? One XOR gate gives the sum, one AND gate gives the carry.',
 tags:['#LogicGates','#DigitalElectronics','#BooleanAlgebra','#EngineeringStudents','#ZentaEngineering']};
})();
