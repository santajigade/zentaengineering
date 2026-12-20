// Video spec for /mechanical-engineering/otto-vs-diesel-cycle/. Facts from the article only.
// P-v diagram computed as in the article figure: compression ratio 8, same heat input, k = 1.4.
// Otto: 2 to 3 at constant volume to 2.4 x p2; Diesel: 2 to 3 at constant pressure to v = 2 (cut-off ratio 2).
// Both cycles run clockwise 1-2-3-4-1 (flow dashes follow that order).
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const k=1.4,f=v=>v.toFixed(1),X=v=>110+v*(840/8.4),Y=p=>690-p*(620/46),p2=Math.pow(8,k);
const curve=(va,vb,c,m)=>{let s='';for(let i=0;i<=40;i++){const v=va+(vb-va)*i/40;s+=(i||!m?' L':'M')+f(X(v))+' '+f(Y(c/Math.pow(v,k)));}return s;};
const comp=curve(8,1,Math.pow(8,k),1);
const oexp=curve(1,8,2.4*p2,0), dexp=curve(2,8,p2*Math.pow(2,k),0);
const o4=2.4*p2/Math.pow(8,k), d4=p2*Math.pow(2/8,k);
const otto=`M${f(X(1))} ${f(Y(p2))} L${f(X(1))} ${f(Y(2.4*p2))}${oexp} L${f(X(8))} ${f(Y(1))}`;
const dsl=`M${f(X(1))} ${f(Y(p2))} L${f(X(2))} ${f(Y(p2))}${dexp} L${f(X(8))} ${f(Y(1))}`;
BLUE['otto-vs-diesel-cycle'] = {
 pill:'MECHANICAL', title:'How <em>Otto vs Diesel</em> Cycles Work',
 svg:`<g class="part" id="axes"><path d="M110 40V700H970" fill="none" stroke="${LB}" stroke-width="4"/>
  ${T(92,62,'p',32,'end')}${T(968,744,'v',32,'end')}${T(X(1),740,'TDC',26)}${T(X(8)-10,740,'BDC',26,'end')}</g>
 <g class="part" id="comp"><path d="${comp}" fill="none" stroke="#fff" stroke-width="7"/>
  <path class="flow" d="${comp}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/>
  <circle cx="${f(X(8))}" cy="${f(Y(1))}" r="10" fill="#fff"/><circle cx="${f(X(1))}" cy="${f(Y(p2))}" r="10" fill="#fff"/>
  ${T(f(X(1)-22),f(Y(p2)+10),'2',30,'end')}${T(f(X(8)+18),f(Y(1)-4),'1',30,'start')}</g>
 <g class="part" id="otto"><path d="${otto}" fill="none" stroke="#ff7a59" stroke-width="7"/>
  <path class="flow" d="${otto}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/>
  <circle cx="${f(X(1))}" cy="${f(Y(2.4*p2))}" r="10" fill="#ff7a59"/>${T(f(X(1)+24),f(Y(2.4*p2)+10),'3 Otto',30,'start','#ff7a59')}</g>
 <g class="part" id="diesel"><path d="${dsl}" fill="none" stroke="${TL}" stroke-width="7"/>
  <path class="flow" d="${dsl}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/>
  <circle cx="${f(X(2))}" cy="${f(Y(p2))}" r="10" fill="${TL}"/>${T(f(X(2)+20),f(Y(p2)-22),'3 Diesel',30,'start',LB)}</g>
 <g class="part" id="note">${T(960,120,'r = 8, same heat in',28,'end')}${T(960,160,'k = 1.4',28,'end')}</g>`,
 labels:[[520,300,'Heat in at constant v',f(X(1)+6),f(Y(30)),'start'],[560,560,'Heat in at constant p',f(X(1.5)),f(Y(p2)),'start'],[560,745,'Isentropic compression',f(X(3)),f(Y(Math.pow(8,k)/Math.pow(3,k))),'middle']],
 steps:[['Both cycles <b>compress air isentropically</b>. The Otto cycle then adds heat at <b>constant volume</b>.',['comp','otto']],
        ['The Diesel cycle adds heat at <b>constant pressure</b> while the volume grows by the <b>cut-off ratio</b>.',['comp','diesel']],
        ['At the same ratio <b>Otto wins</b>, but diesels run <b>12 to 24</b> against 7 to 10 for petrol.',['otto','diesel']]],
 fact:['Otto 60.2%, Diesel 63.2%','Ideal: Otto at 10:1, Diesel at 18:1 with cut-off ratio 2, k = 1.4.'],
 end:'Both cycles to scale, the efficiency formulas, a table from 8:1 to 22:1 and why knock limits petrol engines.',
 caption:'Otto vs diesel cycle: the Otto cycle is more efficient at the same compression ratio, so why do diesels use less fuel?',
 tags:['#OttoCycle','#DieselCycle','#Thermodynamics','#MechanicalEngineering','#ZentaEngineering']};
})();
