// Video spec for /anomaly-detection-industrial/. Facts from the article only.
// Pump bearing temperature, 22 readings 10 min apart: baseline mean 62.08 °C, s 0.586 °C, z = 3 line 63.84 °C.
// EWMA (lambda 0.2, 3 sigma) starts at reading 12 and crosses its limit at reading 20; no raw reading reaches z = 3.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const X0=200, DX=36, Y=v=>650-(v-61)*(560/3);
const X=i=>X0+DX*(i-1);
const raw=[61.4,62.6,61.9,62.8,61.2,62.3,62.9,61.6,62.2,61.5,62.7,61.9,62.4,61.8,62.6,62.3,63.0,62.5,63.3,63.1,63.6,63.4];
const mu=62.0833, s=0.5859;
let z=mu; const ew=[[X(12),Y(mu)]], ucl=[];
for(let i=1;i<=10;i++){ z=0.2*raw[11+i]+0.8*z; ew.push([X(12+i),Y(z)]);
  ucl.push([X(12+i),Y(mu+3*s*Math.sqrt(0.2/1.8*(1-Math.pow(0.8,2*i))))]); }
const P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const rawP=P(raw.map((v,i)=>[X(i+1),Y(v)]));
const dots=raw.map((v,i)=>`<circle cx="${X(i+1)}" cy="${Y(v).toFixed(1)}" r="8" fill="#fff"/>`).join('');
const [fx,fy]=ew[8];
BLUE['anomaly-detection-industrial'] = {
 pill:'AI AND DATA', title:'How <em>Anomaly Detection</em> Works',
 svg:`<g class="part" id="axes"><path d="M180 40 V670 H970" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(170,Y(61)+9,'61',26,'end')}${txt(170,Y(62)+9,'62',26,'end')}${txt(170,Y(63)+9,'63',26,'end')}${txt(170,Y(64)+9,'64',26,'end')}
  ${txt(40,360,'°C',28,'start')}${txt(575,722,'Reading number, 10 min apart',26)}</g>
 <g class="part" id="mean"><path d="M180 ${Y(mu).toFixed(1)} H960" stroke="${TL}" stroke-width="5"/></g>
 <g class="part" id="zl"><path d="M180 ${Y(63.84).toFixed(1)} H960" stroke="#ff8a7a" stroke-width="5" stroke-dasharray="16 10"/></g>
 <g class="part" id="raw"><polyline points="${rawP}" fill="none" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>${dots}</g>
 <g class="part" id="ewma"><polyline points="${P(ucl)}" fill="none" stroke="#F5B800" stroke-width="5" stroke-dasharray="14 9"/>
  <polyline points="${P(ew)}" fill="none" stroke="#7fffd4" stroke-width="8" stroke-linejoin="round"/>
  <polyline class="flow" points="${P(ew)}" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="flag"><circle class="pulse" cx="${fx}" cy="${fy.toFixed(1)}" r="24" fill="none" stroke="#ff5a4a" stroke-width="6"/></g>`,
 labels:[[400,100,'z = 3 limit, 63.8 °C',400,Y(63.84)-4,'middle'],[370,230,'Baseline mean 62.1 °C',370,Y(mu)-4,'middle'],[760,640,'EWMA, λ = 0.2',X(16),ew[4][1]+8,'middle'],[640,185,'Flag at reading 20',fx-18,fy-18,'middle']],
 steps:[['A healthy pump gives a <b>baseline</b>: 12 bearing readings, mean <b>62.08 °C</b>, s <b>0.586 °C</b>.',['axes','mean','raw']],
        ['A slow drift starts. No reading passes the <b>z = 3</b> line at 63.84 °C, so a z-score sees only noise.',['zl','raw']],
        ['The <b>EWMA</b> remembers past readings and crosses its limit at <b>reading 20</b>, 80 minutes in.',['ewma','flag']]],
 fact:['z = λx + (1 − λ)z','With λ = 0.2 and 3 sigma, the EWMA limit tends to 62.67 °C.'],
 end:'Z-score, EWMA and isolation forest worked by hand on one pump bearing trace.',
 caption:'Your bearing is drifting but no alarm trips. How anomaly detection catches it early.',
 tags:['#AnomalyDetection','#IndustrialAI','#PredictiveMaintenance','#DataScience','#ZentaEngineering']};
})();
