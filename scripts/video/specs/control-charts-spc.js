// Video spec for /control-charts-spc/. Facts from the article only.
// X-bar chart of the shaft example: centre line 25.012 mm, UCL 25.0235 mm, LCL 25.0005 mm; 20 subgroup means plotted
// left to right in time order, sample 16 above the UCL (special cause).
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const X0=230, DX=37, Y=v=>380-(v-25.012)*(210/0.0115);
const vals=[25.013,25.006,25.018,25.004,25.011,25.020,25.008,25.015,25.003,25.012,25.019,25.007,25.010,25.021,25.009,25.031,25.012,25.005,25.017,25.010];
const pts=vals.map((v,i)=>[X0+DX*i,Y(v)]);
const poly=pts.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ');
const dots=pts.map((p,i)=>i==15?'':`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9" fill="#fff"/>`).join('');
const [ox,oy]=pts[15];
BLUE['control-charts-spc'] = {
 pill:'MANUFACTURING', title:'How <em>Control Charts</em> Work',
 svg:`<g class="part" id="axes"><path d="M200 40 V680 H970" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(585,725,'Sample number (time)',26)}</g>
 <g class="part" id="cl"><path d="M200 380 H960" stroke="${TL}" stroke-width="6"/>${txt(30,374,'CL',28,'start','#7fffd4')}${txt(30,406,'25.012',24,'start')}</g>
 <g class="part" id="ucl"><path d="M200 170 H960" stroke="#ff8a7a" stroke-width="5" stroke-dasharray="16 10"/>${txt(30,164,'UCL',28,'start','#ff8a7a')}${txt(30,196,'25.0235',24,'start')}</g>
 <g class="part" id="lcl"><path d="M200 590 H960" stroke="#ff8a7a" stroke-width="5" stroke-dasharray="16 10"/>${txt(30,584,'LCL',28,'start','#ff8a7a')}${txt(30,616,'25.0005',24,'start')}</g>
 <g class="part" id="pts"><polyline points="${poly}" fill="none" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>${dots}
  <polyline class="flow" points="${poly}" fill="none" stroke="#fff" stroke-width="2" style="--p:1.4s"/></g>
 <g class="part" id="out"><circle cx="${ox}" cy="${oy.toFixed(1)}" r="12" fill="#F5B800"/><circle class="pulse" cx="${ox}" cy="${oy.toFixed(1)}" r="26" fill="none" stroke="#F5B800" stroke-width="5"/></g>`,
 labels:[[ox-50,70,'Out of control',ox-24,oy-10,'end'],[390,652,'Common cause noise',X0+DX*3,Y(25.004)+12,'middle'],[835,652,'±3 sigma limits',880,592,'middle']],
 steps:[['Each <b>subgroup mean</b> is plotted in time order against a <b>centre line</b> and limits at <b>±3 sigma</b>.',['axes','cl','ucl','lcl']],
        ['Points wandering inside the limits are <b>common cause</b> noise: the process is stable. Leave it alone.',['pts']],
        ['A point beyond a limit, or eight in a row on one side, signals a <b>special cause</b> to find and remove.',['out']]],
 fact:['UCL = X̿ + A₂R̄','For n = 5, A₂ = 0.577. Shaft example: limits 25.0005 to 25.0235 mm.'],
 end:'Common and special causes, X-bar and R, p and c charts, Western Electric rules and a worked shaft example.',
 caption:'Is your process stable or drifting? How SPC control charts separate noise from real problems.',
 tags:['#SPC','#ControlCharts','#QualityControl','#Manufacturing','#ZentaEngineering']};
})();
