// Video spec for /sorting-algorithms/. Facts from the article only.
// The article's bottom up merge sort of 5 2 4 7 1 3 2 6: three merge passes (log2 8 = 3), each pair of sorted
// groups merges into one sorted group in the row below. Flow runs top to bottom, pass by pass.
(()=>{
const txt=(x,y,t,s=40)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const rows=[[5,2,4,7,1,3,2,6],[2,5,4,7,1,3,2,6],[2,4,5,7,1,2,3,6],[1,2,2,3,4,5,6,7]];
const Y=[40,230,420,610], BW=88, BH=82, X0=180, AV=790;
const xs=r=>{const g=1<<r, ng=8/g, nb=ng-1; const inner=r==3?(AV-8*BW)/7:4; const between=r==3?inner:(AV-8*BW-(8-ng)*inner)/nb;
  let x=X0, a=[]; for(let i=0;i<8;i++){a.push(x); x+=BW+(((i+1)%g==0)?between:inner);} return a;};
const P=rows.map((_,r)=>xs(r));
const row=r=>rows[r].map((v,i)=>`<rect x="${P[r][i]}" y="${Y[r]}" width="${BW}" height="${BH}" rx="8" fill="${r==3?TL:NV}" stroke="${LB}" stroke-width="4"/>${txt(P[r][i]+BW/2,Y[r]+56,v)}`).join('');
const gc=(r,g,size)=>(P[r][g*size]+P[r][g*size+size-1]+BW)/2;
const merge=r=>{const size=1<<r, n=8/size; let d='';
  for(let g=0;g<n;g++){const to=gc(r+1,g>>1,size*2); const fr=gc(r,g,size); d+=`<path class="flow" d="M${fr} ${Y[r]+BH+6} L${to+(g%2?14:-14)} ${Y[r+1]-10}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.9s"/>`;}
  return d;};
BLUE['sorting-algorithms'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Sorting Algorithms</em> Work',
 svg:`<g class="part" id="r0">${row(0)}</g><g class="part" id="m1">${merge(0)}</g><g class="part" id="r1">${row(1)}</g>
 <g class="part" id="m2">${merge(1)}</g><g class="part" id="r2">${row(2)}</g><g class="part" id="m3">${merge(2)}</g><g class="part" id="r3">${row(3)}</g>`,
 labels:[[150,Y[0]+52,'Start',176,Y[0]+41,'end'],[150,Y[1]+52,'Pass 1',176,Y[1]+41,'end'],[150,Y[2]+52,'Pass 2',176,Y[2]+41,'end'],[150,Y[3]+52,'Pass 3',176,Y[3]+41,'end']],
 steps:[['Simple sorts like <b>bubble, selection and insertion</b> take about <b>n²</b> steps as the list grows.',['r0']],
        ['<b>Merge sort</b> merges sorted groups: 5 2 4 7 1 3 2 6 is sorted in log₂ 8 = <b>3 passes</b>.',['m1','r1','m2','r2','m3']],
        ['Each pass is linear, so merge sort takes <b>n log n</b>. Counting and radix sorts reach <b>linear time</b>.',['r3']]],
 fact:['T(n) = 2T(n/2) + Θ(n)','For 1 000 000 items: about 83 minutes for selection sort, 0.2 s for an n log n sort.'],
 end:'Bubble, selection, insertion, merge, quick, heap, counting and radix sorts, a comparison table and the n log n limit.',
 caption:'Why is merge sort so much faster than bubble sort? Watch 8 numbers sorted in 3 merge passes.',
 tags:['#SortingAlgorithms','#MergeSort','#ComputerScience','#Algorithms','#ZentaEngineering']};
})();
