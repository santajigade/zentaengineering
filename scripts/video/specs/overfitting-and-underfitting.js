// Video spec for /overfitting-and-underfitting/. Facts from the article only.
(()=>{
const us=[.08,.2,.32,.44,.56,.68,.8,.92], nz=[.07,-.06,.08,-.07,.06,-.08,.07,-.05];
const f=u=>.25+2.4*(u-.5)**2;
const pts=(x0)=>us.map((u,i)=>[x0+20+u*260,90+220*(1-(f(u)+nz[i]))]);
const dots=x0=>pts(x0).map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9" fill="#F5B800" stroke="#061630" stroke-width="2"/>`).join('');
const cr=p=>{let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;for(let i=0;i<p.length-1;i++){const a=p[Math.max(i-1,0)],b=p[i],c=p[i+1],e=p[Math.min(i+2,p.length-1)];
 d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;}return d;};
const smooth=x0=>{let d='';for(let k=0;k<=40;k++){const u=.04+.92*k/40;d+=(k?'L':'M')+(x0+20+u*260).toFixed(1)+' '+(90+220*(1-f(u))).toFixed(1);}return d;};
const my=us.reduce((s,u,i)=>s+f(u)+nz[i],0)/8, ly=(90+220*(1-my)).toFixed(1);
const panel=(id,x0,name,curve)=>`<g class="part" id="${id}"><rect x="${x0}" y="30" width="300" height="300" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>
 <path d="M${x0+18} 55V312H${x0+285}" fill="none" stroke="${LB}" stroke-width="3"/>
 <text x="${x0+155}" y="68" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">${name}</text>
 <path d="${curve}" fill="none" stroke="${TL}" stroke-width="9"/><path class="flow" d="${curve}" fill="none" stroke="#fff" stroke-width="4" style="--p:1s"/>${dots(x0)}</g>`;
const X=x=>130+800*x, tr=x=>.85*Math.exp(-2.5*x)+.05, va=x=>tr(x)-.05+.1+.7*x*x, Y=e=>700-300*e;
const cv=g=>{let d='';for(let k=0;k<=50;k++){const x=k/50;d+=(k?'L':'M')+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1);}return d;};
const tx=(x,y,s,z=26)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${z}">${s}</text>`;
BLUE['overfitting-and-underfitting'] = {
 pill:'AI AND DATA', title:'How <em>Overfitting and Underfitting</em> Work',
 svg:`${panel('under',30,'Underfit',`M50 ${ly}H310`)}${panel('good',350,'Good fit',smooth(350))}${panel('over',670,'Overfit',cr(pts(670)))}
 <g class="part" id="chart"><path d="M${X(0)} 395V700H950" fill="none" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>
  <path d="M${X(.45)} 405V700" stroke="#F5B800" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="${cv(tr)}" fill="none" stroke="${TL}" stroke-width="9"/><path class="flow" d="${cv(tr)}" fill="none" stroke="#fff" stroke-width="4" style="--p:1s"/>
  <path d="${cv(va)}" fill="none" stroke="#ff8a50" stroke-width="9"/><path class="flow" d="${cv(va)}" fill="none" stroke="#fff" stroke-width="4" style="--p:1s"/>
  <circle cx="${X(.45)}" cy="${Y(va(.45)).toFixed(1)}" r="12" fill="#F5B800"/>
  ${tx(260,660,'Underfitting')}${tx(800,560,'Overfitting')}${tx(165,735,'Simple',24)}${tx(890,735,'Complex',24)}
  <text x="95" y="560" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26" transform="rotate(-90 95 560)">Error</text></g>`,
 labels:[[500,378,'Best model',X(.45),402,'start'],[965,425,'Validation error',870,Y(va(.925)),'end'],[965,625,'Training error',895,Y(tr(.955)),'end']],
 steps:[['<b>Underfitting</b>: a model too simple, like a straight line on a curve, has high error on both sets.',['under','chart']],
        ['<b>Overfitting</b>: a flexible model fits the noise; training error is low but validation error is much higher.',['over','chart']],
        ['A <b>good fit</b> ignores the noise. The best model sits near the bottom of the U shaped <b>validation</b> curve.',['good','chart']]],
 fact:['Error = Bias² + Variance + Noise','Irreducible noise is randomness that no model can remove.'],
 end:'Bias and variance, learning curves, cross validation, and how to fix each problem with an example.',
 caption:'Why does a model that aces training fail on new data? Overfitting and underfitting in 22 seconds.',
 tags:['#MachineLearning','#Overfitting','#DataScience','#AI','#ZentaEngineering']};
})();
