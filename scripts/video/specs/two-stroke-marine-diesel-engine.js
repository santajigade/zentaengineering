// Video spec for /marine-engineering/two-stroke-marine-diesel-engine/. Facts from the article only.
// Uniflow scavenged crosshead cylinder. Piston, piston rod and crosshead move together with true slider crank
// kinematics (crank r 65, connecting rod 180, crankshaft turns clockwise, one cycle 3 s).
// Exhaust valve opens before the piston uncovers the ports; scavenge air enters only while the ports are open;
// fuel burns around TDC.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const R=65, L=180, CX=500, CY=655, T=3, N=48;
const rad=d=>d*Math.PI/180;
const disp=th=>R*(1-Math.cos(rad(th)))+L-Math.sqrt(L*L-Math.pow(R*Math.sin(rad(th)),2));
const phi=th=>Math.asin(R*Math.sin(rad(th))/L)*180/Math.PI;
let kPis='',kRod='',kCrank='';
for(let i=0;i<=N;i++){const th=360*i/N,p=(100*i/N).toFixed(3);
 kPis+=`${p}%{transform:translateY(${disp(th).toFixed(2)}px)}`;
 kRod+=`${p}%{transform:translateY(${disp(th).toFixed(2)}px) rotate(${(-phi(th)).toFixed(2)}deg)}`;
 kCrank+=`${p}%{transform:rotate(${th}deg)}`;}
// window keyframes from [theta, value] points
const win=(name,prop,pts)=>`@keyframes ${name}{`+pts.map(([th,v])=>`${(th/3.6).toFixed(2)}%{${prop}:${v}}`).join('')+'}';
const css=`<style>
.vb{transform-box:view-box;animation-duration:${T}s;animation-iteration-count:infinite;animation-timing-function:linear}
.tsPis{animation-name:tsPis}.tsRod{animation-name:tsRod;transform-origin:500px 410px}.tsCrank{animation-name:tsCrank;transform-origin:${CX}px ${CY}px}
.tsValve{animation-name:tsValve}.tsAir{animation-name:tsAir}.tsExh{animation-name:tsExh}.tsFire{animation-name:tsFire}
@keyframes tsPis{${kPis}}@keyframes tsRod{${kRod}}@keyframes tsCrank{${kCrank}}
${win('tsValve','transform',[[0,'translateY(0)'],[85,'translateY(0)'],[110,'translateY(20px)'],[230,'translateY(20px)'],[255,'translateY(0)'],[360,'translateY(0)']])}
${win('tsAir','opacity',[[0,0],[105,0],[115,1],[240,1],[250,0],[360,0]])}
${win('tsExh','opacity',[[0,0],[90,0],[105,1],[245,1],[255,0],[360,0]])}
${win('tsFire','opacity',[[0,.9],[35,.9],[50,0],[345,0],[355,.9],[360,.9]])}
</style>`;
BLUE['two-stroke-marine-diesel-engine'] = {
 pill:'MARINE', title:'How a <em>Two-Stroke Marine Diesel Engine</em> Works',
 svg:css+`<g class="part" id="recv"><rect x="40" y="225" width="920" height="90" rx="14" fill="${TL}" fill-opacity=".55" stroke="${LB}" stroke-width="4"/>
  ${t(175,280,'Scavenge air',26)}${t(835,280,'Scavenge air',26)}</g>
 <g class="part" id="liner"><rect x="410" y="140" width="180" height="225" fill="${NV}"/>
  <path d="M395 140 V255 H410 V140 Z M395 285 V365 H410 V285 Z M590 140 V255 H605 V140 Z M590 285 V365 H605 V285 Z" fill="${LB}"/></g>
 <g class="part" id="exh"><path d="M450 112 V50 H700" fill="none" stroke="${LB}" stroke-width="6"/><path d="M550 112 V96 H700" fill="none" stroke="${LB}" stroke-width="6"/>
  <g class="vb tsExh"><path class="flow" d="M500 150 V80 H690" fill="none" stroke="#ff8a50" stroke-width="6" style="--p:.5s"/>
  <path class="flow" d="M430 330 Q450 220 490 155 M570 330 Q550 220 510 155" fill="none" stroke="#ff8a50" stroke-width="4" opacity=".8" style="--p:.6s"/></g></g>
 <g class="part" id="cover"><path d="M375 112 H450 V140 H375 Z M550 112 H625 V140 H550 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M410 140 l10 14 l10 -14 Z M570 140 l10 14 l10 -14 Z" fill="#F5B800"/></g>
 <g class="part" id="valve"><g class="vb tsValve"><rect x="495" y="40" width="10" height="92" fill="#fff"/><path d="M455 140 L470 126 H530 L545 140 Z" fill="#fff"/></g></g>
 <g class="part" id="fire"><ellipse class="vb tsFire" cx="500" cy="154" rx="78" ry="12" fill="#F5B800"/></g>
 <g class="part" id="air"><g class="vb tsAir"><path class="flow" d="M330 270 H420 M670 270 H580" fill="none" stroke="#fff" stroke-width="6" style="--p:.5s"/>
  <path d="M300 270 H425" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" opacity=".9"/><path d="M700 270 H575" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" opacity=".9"/></g></g>
 <g class="part" id="turbo"><rect x="700" y="20" width="270" height="185" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <circle cx="770" cy="92" r="46" fill="${TL}" stroke="${LB}" stroke-width="4"/><circle cx="900" cy="92" r="46" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="816" y="86" width="30" height="12" fill="${LB}"/>
  <g class="spin-cw" style="--p:.5s"><path d="M770 52 V132 M730 92 H810 M742 64 L798 120 M798 64 L742 120" stroke="#fff" stroke-width="8"/></g>
  <g class="spin-cw" style="--p:.5s"><path d="M900 52 V132 M860 92 H940 M872 64 L928 120 M928 64 L872 120" stroke="#fff" stroke-width="8"/></g>
  ${t(835,180,'Turbocharger',26)}<path d="M900 205 V224" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/><path class="flow" d="M900 200 V222" stroke="#fff" stroke-width="4"/></g>
 <g class="part" id="piston"><g class="vb tsPis"><rect x="412" y="165" width="176" height="60" rx="6" fill="#fff"/>
  <path d="M412 180 H588 M412 192 H588" stroke="${NV}" stroke-width="3"/>
  <rect x="491" y="225" width="18" height="185" fill="#fff"/>
  <rect x="455" y="395" width="90" height="30" rx="6" fill="#fff"/><circle cx="500" cy="410" r="9" fill="${NV}"/></g></g>
 <g class="part" id="frame"><path d="M380 375 H620" stroke="${LB}" stroke-width="6"/><rect x="474" y="364" width="52" height="22" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect x="441" y="390" width="10" height="175" fill="${LB}"/><rect x="549" y="390" width="10" height="175" fill="${LB}"/></g>
 <g class="part" id="crank"><circle cx="${CX}" cy="${CY}" r="88" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="vb tsCrank"><path d="M470 ${CY} A30 30 0 0 0 530 ${CY} L520 ${CY-R} A20 20 0 0 0 480 ${CY-R} Z" fill="${TL}" stroke="${LB}" stroke-width="3"/><circle cx="${CX}" cy="${CY-R}" r="14" fill="#fff"/></g>
  <circle cx="${CX}" cy="${CY}" r="16" fill="${LB}"/></g>
 <g class="part" id="conrod"><g class="vb tsRod"><path d="M500 410 V590" stroke="#fff" stroke-width="20" stroke-linecap="round"/><circle cx="500" cy="410" r="7" fill="${NV}"/><circle cx="500" cy="590" r="7" fill="${NV}"/></g></g>`,
 labels:[[60,60,'Exhaust valve',493,70,'start'],[60,190,'Fuel injectors',412,148,'start'],[60,380,'Scavenge ports',396,282,'start'],
         [60,480,'Crosshead',440,470,'start'],[960,700,'Crankshaft',588,660,'end'],[960,420,'Cylinder liner',607,340,'end']],
 steps:[['Air from the <b>turbocharger</b> enters through <b>scavenge ports</b> near bottom dead centre and pushes exhaust up.',['recv','air','turbo','exh']],
        ['The piston rises and compresses the air to about <b>150 bar</b>. Injected <b>fuel</b> then ignites on its own.',['piston','fire','cover']],
        ['Hot gas drives the piston down through the <b>crosshead</b> to the <b>crankshaft</b>: one power stroke every revolution.',['piston','conrod','crank','frame']]],
 fact:['Efficiency above 50%','Low speed, about 60 to 120 rpm, coupled directly to the propeller.'],
 end:'The uniflow cycle, main components, a worked 12.2 MW power example, starting, reversing and fuels.',
 caption:'How does a two-stroke marine diesel engine work? Uniflow scavenging, a crosshead and one power stroke every revolution.',
 tags:['#MarineEngineering','#DieselEngine','#ShipPropulsion','#TwoStroke','#ZentaEngineering']};
})();
