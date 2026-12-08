// Video spec for /stack-vs-queue/. Facts from the article only.
(()=>{
const t=(x,y,s,z=44)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${z}">${s}</text>`;
const sb=[10,20,30,40].map((v,i)=>{const y=600-i*90;return `<rect x="110" y="${y}" width="220" height="84" rx="8" fill="${i==3?'#F5B800':TL}" fill-opacity="${i==3?.35:1}" stroke="${LB}" stroke-width="4"/>${t(220,y+57,v)}`;}).join('');
const qb=[10,20,30,40].map((v,i)=>{const x=465+i*120;return `<rect x="${x}" y="400" width="112" height="100" rx="8" fill="${i==0?'#F5B800':TL}" fill-opacity="${i==0?.35:1}" stroke="${LB}" stroke-width="4"/>${t(x+56,466,v)}`;}).join('');
BLUE['stack-vs-queue'] = {
 pill:'COMPUTER SCIENCE', title:'How a <em>Stack</em> and a <em>Queue</em> Work',
 svg:`<g class="part" id="stack"><path d="M96 300V700H344V300" fill="none" stroke="${LB}" stroke-width="6"/>${sb}</g>
 <g class="part" id="push"><path d="M170 60V300" stroke="${TL}" stroke-width="12"/><path class="flow" d="M170 60V290" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="pop"><path d="M270 310V70" stroke="${TL}" stroke-width="12"/><path class="flow" d="M270 310V70" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="queue"><path d="M450 390H960M450 510H960" stroke="${LB}" stroke-width="6"/>${qb}</g>
 <g class="part" id="enq"><path d="M881 180V385" stroke="${TL}" stroke-width="12"/><path class="flow" d="M881 180V380" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="deq"><path d="M521 515V700" stroke="${TL}" stroke-width="12"/><path class="flow" d="M521 515V700" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>`,
 labels:[[150,110,'Push',170,140,'end'],[290,110,'Pop',270,140,'start'],[370,290,'Top',330,370,'start'],[112,748,'Stack (LIFO)',104,705,'start'],
         [860,150,'Enqueue',881,200,'end'],[930,590,'Rear',881,500,'middle'],[640,600,'Front',540,500,'start'],[560,690,'Dequeue',521,660,'start'],[600,330,'Queue (FIFO)',592,390,'start']],
 steps:[['A <b>stack</b> is last in, first out (LIFO): <b>push</b> and <b>pop</b> both happen at the top.',['stack','push','pop']],
        ['A <b>queue</b> is first in, first out (FIFO): items <b>enqueue</b> at the rear and <b>dequeue</b> at the front.',['queue','enq','deq']],
        ['Push A, B, C and a stack pops <b>C, B, A</b>; a queue dequeues <b>A, B, C</b> in order.',['stack','queue']]],
 fact:['Push, pop, enqueue, dequeue: O(1)','A circular buffer keeps array queue operations O(1).'],
 end:'LIFO and FIFO, core operations, array and linked list implementations and when to use each.',
 caption:'Stack or queue? LIFO and FIFO explained in 22 seconds.',
 tags:['#Stack','#Queue','#DataStructures','#ComputerScience','#ZentaEngineering']};
})();
