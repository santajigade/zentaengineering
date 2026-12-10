// Video spec for /transformer-losses-and-efficiency/. Facts from the article only.
// Left: core type transformer, core loss (hysteresis and eddy) marked in the core, copper loss (I squared R) in both windings.
// Right: the article's 200 kVA example (Pi 1.5 kW, Pcu,fl 3.0 kW, pf 0.8). Top: efficiency against load fraction x,
// peak 97.42% at x = 0.707. Bottom: constant core loss and copper loss rising with x squared, crossing at the same x.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const f=v=>v.toFixed(1);
const coil=(cx,ys)=>ys.map(y=>`<rect x="${cx-52}" y="${y-10}" width="104" height="20" rx="10" fill="#c98a3a" stroke="#fff" stroke-width="2.5"/>`).join('');
const prim=Array.from({length:9},(_,i)=>250+i*32), sec=Array.from({length:5},(_,i)=>266+i*58);
const eta=x=>160*x/(160*x+1.5+3*x*x);
const X=x=>640+300*(x-0.1)/1.1;            // x from 0.1 to 1.2
const YE=e=>320-220*(e-0.90)/0.09;          // efficiency 0.90 to 0.99
const YL=p=>660-180*p/4.5;                  // loss 0 to 4.5 kW
let ec='',cu='';for(let x=0.1;x<=1.2001;x+=0.02){ec+=(x>0.1?' L':'M')+f(X(x))+' '+f(YE(eta(x)));cu+=(x>0.1?' L':'M')+f(X(x))+' '+f(YL(3*x*x));}
const xm=Math.sqrt(0.5);
BLUE['transformer-losses-and-efficiency'] = {
 pill:'ELECTRICAL', title:'How <em>Transformer Losses</em> Work',
 svg:`<g class="part" id="core"><path d="M60 150H500V650H60Z M140 230V570H420V230Z" fill="${TL}" fill-rule="evenodd" stroke="${LB}" stroke-width="4"/>
  ${[80,100,120,440,460,480].map(x=>`<path d="M${x} 152V648" stroke="${LB}" stroke-width="1.5" opacity=".45"/>`).join('')}
  <path class="flow" d="M100 190H460V610H100Z" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="coreheat">${[[280,190],[100,190],[460,610],[280,610]].map(([x,y])=>`<circle class="pulse" cx="${x}" cy="${y}" r="16" fill="#F5B800" stroke="#fff" stroke-width="3"/>`).join('')}
  ${txt(280,370,'Core loss',26)}${txt(280,404,'constant',24,'middle',LB)}</g>
 <g class="part" id="prim">${coil(100,prim)}</g>
 <g class="part" id="sec">${coil(460,sec)}</g>
 <g class="part" id="cuheat">${txt(162,300,'I²R',26,'start','#ff7a59')}${txt(398,300,'I²R',26,'end','#ff7a59')}
  <circle class="pulse" cx="100" cy="378" r="12" fill="#ff7a59" stroke="#fff" stroke-width="2"/><circle class="pulse" cx="460" cy="382" r="12" fill="#ff7a59" stroke="#fff" stroke-width="2"/></g>
 <g class="part" id="chart"><path d="M${X(0.1)} 90V320H${X(1.2)}" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M${X(0.1)} 450V660H${X(1.2)}" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(X(0.1)+12,82,'η',30,'start')}${txt(X(0.1)+12,444,'Loss',26,'start')}${txt(X(1.2),700,'Load x',26,'end')}
  <path d="${ec}" fill="none" stroke="#F5B800" stroke-width="7"/>
  <path d="M${f(X(0.1))} ${f(YL(1.5))}H${X(1.2)}" stroke="#fff" stroke-width="5"/><path d="${cu}" fill="none" stroke="#ff7a59" stroke-width="6"/>
  ${txt(X(1.2),YL(1.5)-12,'Core',24,'end')}${txt(X(0.22),560,'Copper',24,'start','#ff7a59')}
  <path d="M${f(X(xm))} ${f(YE(eta(xm)))}V660" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <circle class="pulse" cx="${f(X(xm))}" cy="${f(YE(eta(xm)))}" r="12" fill="#fff" stroke="#F5B800" stroke-width="4"/>
  <circle class="pulse" cx="${f(X(xm))}" cy="${f(YL(1.5))}" r="12" fill="#fff" stroke="#F5B800" stroke-width="4"/></g>`,
 labels:[[40,110,'Laminated core',150,152,'start'],[960,50,'Peak efficiency',f(X(xm)+8),f(YE(eta(xm))-8),'end'],
         [60,735,'Windings',100,520,'start']],
 steps:[['<b>Core loss</b> comes from <b>hysteresis</b> and <b>eddy currents</b> in the core. It is almost constant at any load.',['core','coreheat']],
        ['<b>Copper loss</b> is I²R heating in the windings. At a fraction x of full load it is <b>x² times</b> the full load value.',['prim','sec','cuheat']],
        ['Efficiency peaks where <b>copper loss equals core loss</b>, at x = √(P<sub>i</sub> / P<sub>cu,fl</sub>).',['chart']]],
 fact:['η = P<sub>out</sub> / (P<sub>out</sub> + losses)','200 kVA example: 97.26% at full load, peak 97.42% at about 141 kVA.'],
 end:'Core and copper loss, the open and short circuit tests, maximum and all-day efficiency, and a worked example.',
 caption:'Where does a transformer lose energy? Core loss, copper loss and the condition for maximum efficiency.',
 tags:['#Transformer','#TransformerLosses','#ElectricalEngineering','#Efficiency','#ZentaEngineering']};
})();
