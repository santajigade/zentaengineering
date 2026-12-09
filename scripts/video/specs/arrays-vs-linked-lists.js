// Video spec for /arrays-vs-linked-lists/. Facts from the article only.
// Top: array, one contiguous block of equal cells, direct jump to index 3. Bottom: singly linked list of
// scattered nodes (value | next pointer), traversal follows the pointers from the head, last pointer null.
(()=>{
const txt=(x,y,t,s=28,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const vals=[12,7,31,4,25];
const cells=vals.map((v,i)=>`<rect x="${100+i*160}" y="110" width="160" height="100" fill="${i==3?TL:NV}" stroke="${LB}" stroke-width="4"/>${txt(180+i*160,172,v,34)}${txt(180+i*160,252,'['+i+']',26)}`).join('');
const node=(x,y,v,last)=>`<rect x="${x}" y="${y}" width="180" height="80" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="${x+110}" y="${y}" width="70" height="80" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(x+55,y+51,v,30)}${last?txt(x+145,y+49,'null',24):`<circle cx="${x+145}" cy="${y+40}" r="8" fill="#fff"/>`}`;
const link=(d)=>`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:1s"/>`;
BLUE['arrays-vs-linked-lists'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Arrays vs Linked Lists</em> Work',
 svg:`<g class="part" id="arr">${cells}</g>
 <g class="part" id="jump"><path class="flow" d="M110 100 Q380 0 650 100" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="list">${node(40,470,12)}${node(430,580,7)}${node(620,380,31)}${node(780,620,25,1)}</g>
 <g class="part" id="links">${link('M185 510 C230 510 230 360 255 360')}${link('M575 620 C600 620 640 520 655 465')}${link('M765 420 C840 420 860 520 865 612')}</g>
 <g class="part" id="ins">${node(260,320,9)}<path class="flow" d="M405 360 C470 360 470 470 495 572" fill="none" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:1s"/></g>`,
 labels:[[970,40,'Jump straight to [3]',560,70,'end'],[40,440,'Head',90,470,'start'],[220,725,'Pointer to next node',575,655,'start'],[460,300,'New node',350,320,'start']],
 steps:[['An <b>array</b> stores elements side by side, so element i sits at base + i × size: <b>O(1)</b> access.',['arr','jump']],
        ['A <b>linked list</b> chains separate nodes, each with a value and a <b>pointer</b> to the next: access is O(n).',['list','links']],
        ['Inserting at a known node is <b>O(1)</b> in a list (relink pointers), but an array must <b>shift</b> elements: O(n).',['ins']]],
 fact:['Array 4 MB vs list 16 MB','One million 32-bit integers on a 64-bit system: each list node takes 16 B with its pointer.'],
 end:'Memory layout, operation costs, cache behaviour, a memory worked example and when to use each.',
 caption:'Arrays or linked lists? See memory layout, O(1) access and pointer chains side by side.',
 tags:['#DataStructures','#Arrays','#LinkedList','#ComputerScience','#ZentaEngineering']};
})();
