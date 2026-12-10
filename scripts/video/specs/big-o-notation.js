// Video spec for /computer-science/big-o-notation/. Facts from the article only.
// Graph of operations against input size n (1 to 16) for O(1), O(log n), O(n), O(n log n) and O(n^2);
// curves above the top are cut off, as in the article figure. Dashes trace each curve as n increases.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X0=120,Y0=690,KX=46,KY=9.4,YT=70;
const pts=f=>{let d='';for(let i=0;i<=60;i++){const n=1+15*i/60,v=f(n);const y=Y0-v*KY;d+=(i?'L':'M')+(X0+n*KX).toFixed(1)+' '+Math.max(y,YT-30).toFixed(1);if(y<YT-30)break;}return d;};
const cv=(f,c,w=6)=>`<path d="${pts(f)}" stroke="${c}" stroke-width="${w}" fill="none" opacity=".5"/><path class="flow" d="${pts(f)}" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/>`;
const lg=Math.log2;
BLUE['big-o-notation'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Big O Notation</em> Works',
 svg:`<defs><clipPath id="bo"><rect x="${X0}" y="${YT}" width="${16*KX+40}" height="${Y0-YT}"/></clipPath></defs>
 <g class="part" id="axes"><path d="M${X0} ${YT-20}V${Y0}H${X0+16*KX+8}" stroke="${LB}" stroke-width="5" fill="none" marker-end="url(#ah)"/>
  ${[4,8,12,16].map(n=>`<path d="M${X0+n*KX} ${Y0}v14" stroke="${LB}" stroke-width="4"/>`+t(X0+n*KX,Y0+42,n,26)).join('')}
  ${t(X0-20,Y0+42,'n',28,'end')}</g>
 <g clip-path="url(#bo)">
 <g class="part" id="slow">${cv(n=>1,TL)}${cv(n=>lg(n),'#7fd3ff')}</g>
 <g class="part" id="lin">${cv(n=>n,'#F5B800')}</g>
 <g class="part" id="nlogn">${cv(n=>n*lg(n),'#ff8a50')}</g>
 <g class="part" id="quad">${cv(n=>n*n,'#ff5a7a')}</g></g>
 <g class="part" id="names">${t(X0+16*KX+30,Y0-1*KY+9,'O(1)',24,'start',TL)}${t(X0+16*KX+30,Y0-4*KY+2,'O(log n)',24,'start',LB)}${t(X0+16*KX+14,Y0-16*KY+9,'O(n)',28,'start','#F5B800')}
  ${t(X0+16*KX-30,YT+40,'O(n log n)',28,'end','#ff8a50')}${t(X0+8*KX-20,YT+40,'O(n²)',28,'end','#ff5a7a')}</g>`,
 labels:[[200,40,'Operations',X0,YT,'start'],[640,500,'Input size n',X0+16*KX,Y0,'middle']],
 steps:[['Big O describes how <b>running time grows</b> with input size n, ignoring constants and lower order terms.',['axes']],
        ['<b>O(1)</b> stays flat, <b>O(log n)</b> rises slowly and <b>O(n)</b> grows in a straight line.',['slow','lin']],
        ['<b>O(n log n)</b> grows faster than n, and <b>O(n²)</b>, comparing every pair, soon leaves the chart.',['nlogn','quad']]],
 fact:['log₂(10⁶) ≈ 20 comparisons','Binary search on a million items; a pairwise check takes about 500 s.'],
 end:'The formal definition, every common complexity class, rules for finding Big O of code, space complexity and pitfalls.',
 caption:'Big O notation: how running time grows with n, from O(1) and O(log n) to O(n log n) and O(n²).',
 tags:['#BigO','#Algorithms','#ComputerScience','#Programming','#ZentaEngineering']};
})();
