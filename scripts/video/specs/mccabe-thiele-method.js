// Video spec for /chemical-engineering/mccabe-thiele-method/. Facts from the article only.
// Diagram computed: alpha 2.4, xD 0.95, xF 0.50 (q = 1), xB 0.05, R = 1.5 Rmin. The staircase runs from xD down to xB.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const al=2.4,xD=.95,xF=.5,xB=.05,X=x=>(120+x*640).toFixed(1),Y=y=>(690-y*640).toFixed(1);
const f=x=>al*x/(1+(al-1)*x),g=y=>y/(al-(al-1)*y),R=1.5*(xD-f(xF))/(f(xF)-xF);
const op=x=>R/(R+1)*x+xD/(R+1),yq=op(xF),sl=(yq-xB)/(xF-xB);
let eq='';for(let i=0;i<=50;i++)eq+=(i?' L':'M')+X(i/50)+' '+Y(f(i/50));
let st=`M${X(xD)} ${Y(xD)}`,x=xD,y=xD;
while(x>xB){x=g(y);st+=` L${X(x)} ${Y(y)}`;y=x>xF?op(x):xB+sl*(x-xB);if(x<=xB)y=x;st+=` L${X(x)} ${Y(y)}`;}
BLUE['mccabe-thiele-method'] = {
 pill:'CHEMICAL', title:'How the <em>McCabe Thiele</em> Method Works',
 svg:`<g class="part" id="axes"><path d="M120 50V690H760" fill="none" stroke="${LB}" stroke-width="4"/><path d="M120 690L760 50" stroke="${LB}" stroke-width="2.5" stroke-dasharray="10 8"/>
  ${T(100,66,'y',32,'end')}${T(775,735,'x',32)}</g>
 <g class="part" id="curve"><path d="${eq}" fill="none" stroke="#fff" stroke-width="6"/></g>
 <g class="part" id="q"><path d="M${X(xF)} ${Y(xF)}V${Y(f(xF))}" stroke="#c39bff" stroke-width="6"/><circle cx="${X(xF)}" cy="${Y(xF)}" r="9" fill="#c39bff"/>${T(X(xF),735,'xF',30)}</g>
 <g class="part" id="lines"><path d="M${X(xD)} ${Y(xD)}L${X(xF)} ${Y(yq)}L${X(xB)} ${Y(xB)}" fill="none" stroke="${TL}" stroke-width="6"/>
  <circle cx="${X(xD)}" cy="${Y(xD)}" r="9" fill="#fff"/><circle cx="${X(xB)}" cy="${Y(xB)}" r="9" fill="#fff"/>${T(X(xD)-20,735,'xD',30)}${T(X(xB),735,'xB',30)}</g>
 <g class="part" id="steps"><path d="${st}" fill="none" stroke="#ff7a59" stroke-width="4"/><path class="flow" d="${st}" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.9s"/></g>`,
 labels:[[150,130,'Equilibrium curve',X(.4),Y(f(.4)),'start'],[610,360,'Operating lines',X(.72),Y(op(.72)),'start'],[590,520,'Feed q-line',X(xF),Y(.57),'start']],
 steps:[['Plot the <b>equilibrium curve</b> and mark the distillate, feed and bottoms on the <b>45° line</b>.',['axes','curve']],
        ['Draw the <b>q-line</b> for the feed, then the two <b>operating lines</b> that meet on it.',['q','lines']],
        ['Step from <b>xD</b> across to the curve and down to the line until you pass <b>xB</b>. Each step is a stage.',['steps']]],
 fact:['13 stages at R = 1.78','Benzene and toluene, α = 2.4, feed on stage 6, reboiler included.'],
 end:'The solved column, stage counts at six reflux ratios and how to get from steps to real trays.',
 caption:'How many trays does a distillation column need? The McCabe Thiele method finds out with a staircase.',
 tags:['#McCabeThiele','#Distillation','#MassTransfer','#ChemicalEngineering','#ZentaEngineering']};
})();
