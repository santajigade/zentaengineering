// Video spec for /hardness-testing-methods/. Facts from the article only.
// Three indenters in section over one specimen: Brinell carbide ball, Vickers 136 degree pyramid (faces 22 degrees
// below horizontal), Rockwell 120 degree cone (faces 30 degrees below horizontal). Each indenter moves down, dwells
// under force and lifts. Rockwell: preliminary force F0 seats it (shallow), F0 + F1 drives it deepest, removing F1
// lets it rise a little (elastic recovery) to the permanent depth, then it lifts. Depths exaggerated.
(()=>{
const S=470;                       // specimen surface
const txt=(x,y,t,s=24,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const t22=Math.tan(22*Math.PI/180), t30=Math.tan(30*Math.PI/180);
// Brinell: ball r 80, loaded depth 24
const BX=190, BR=80, BD=24, Bw=Math.sqrt(BR*BR-(BR-BD)**2);
// Vickers: loaded depth 24
const VX=500, VD=24, Vw=VD/t22, VH=80, Vh=VH*t22;
// Rockwell: F0 depth 8, total depth 56, permanent depth 36
const RX=790, R0=8, R1=56, R2=36, RW=110, Rh=RW*t30, Rw2=R2/t30;
const UP=-90;
const dent=`M60 ${S} H${(BX-Bw).toFixed(1)} A${BR} ${BR} 0 0 0 ${(BX+Bw).toFixed(1)} ${S} H${(VX-Vw).toFixed(1)} L${VX} ${S+VD} L${(VX+Vw).toFixed(1)} ${S} H${(RX-Rw2).toFixed(1)} L${RX} ${S+R2} L${(RX+Rw2).toFixed(1)} ${S} H940 V620 H60 Z`;
const arrow=(x,y)=>`<path d="M${x} ${y-70} V${y-14}" stroke="#ff7a45" stroke-width="8"/><path d="M${x-14} ${y-20} L${x} ${y} L${x+14} ${y-20}Z" fill="#ff7a45"/>`;
BLUE['hardness-testing-methods'] = {
 pill:'MATERIALS', title:'How <em>Hardness Testing</em> Works',
 svg:`<style>
 .pbr{animation:pbr 4s ease-in-out infinite}@keyframes pbr{0%,100%{transform:translateY(${UP}px)}30%,70%{transform:translateY(0)}}
 .pvk{animation:pvk 4s ease-in-out infinite;animation-delay:-1s}@keyframes pvk{0%,100%{transform:translateY(${UP}px)}30%,70%{transform:translateY(0)}}
 .prw{animation:prw 6s ease-in-out infinite}@keyframes prw{0%,100%{transform:translateY(${UP}px)}15%,30%{transform:translateY(${R0-R1}px)}45%,60%{transform:translateY(0)}72%,86%{transform:translateY(${R2-R1}px)}}
 </style>
 <g class="part" id="specimen"><path d="${dent}" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  ${txt(BX,670,'HBW',30,'#cfe6f5')}${txt(VX,670,'HV',30,'#cfe6f5')}${txt(RX,670,'HRC',30,'#cfe6f5')}</g>
 <g class="part" id="depth"><path d="M690 ${S+R0} H905 M690 ${S+R2} H905 M690 ${S+R1} H905" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".75"/>
  <path d="M676 ${S+R0} V${S+R2} M666 ${S+R0} H686 M666 ${S+R2} H686" stroke="#F5B800" stroke-width="4"/>${txt(654,S+R0+(R2-R0)/2+10,'h',30,'#F5B800','end')}</g>
 <g class="part" id="brinell"><g class="pbr">${arrow(BX,S-BR*2+BD-6)}<circle cx="${BX}" cy="${S-BR+BD}" r="${BR}" fill="#fff" stroke="${LB}" stroke-width="4"/><circle cx="${BX-26}" cy="${S-BR+BD-26}" r="14" fill="#cfe6f5"/></g></g>
 <g class="part" id="vickers"><g class="pvk">${arrow(VX,S+VD-Vh-120)}<rect x="${VX-35}" y="${(S+VD-Vh-120).toFixed(1)}" width="70" height="120" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M${VX-VH} ${(S+VD-Vh).toFixed(1)} H${VX+VH} L${VX} ${S+VD} Z" fill="#fff" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/></g></g>
 <g class="part" id="rockwell"><g class="prw">${arrow(RX,S+R1-Rh-110)}<rect x="${RX-45}" y="${(S+R1-Rh-110).toFixed(1)}" width="90" height="110" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M${RX-RW} ${(S+R1-Rh).toFixed(1)} H${RX+RW} L${RX} ${S+R1} Z" fill="#fff" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/></g></g>`,
 labels:[[60,130,'Carbide ball',130,360,'start'],[640,130,'136° pyramid',535,360,'middle'],[940,130,'120° cone',835,330,'end'],
         [940,730,'Specimen',900,600,'end']],
 steps:[['<b>Brinell</b> presses a carbide ball into the metal and measures the <b>dent diameter</b>.',['brinell','specimen']],
        ['<b>Vickers</b> presses a 136° diamond pyramid in and measures both <b>diagonals</b>.',['vickers','specimen']],
        ['<b>Rockwell</b> applies F0, then F0 + F1, then F0 again. The permanent depth <b>h</b> gives HRC.',['rockwell','depth']]],
 fact:['HRC = 100 − h ÷ 0.002','In the worked example, h = 0.090 mm gives 55 HRC.'],
 end:'Rockwell, Brinell and Vickers compared, their formulas, the test procedure, which test to use and a worked example.',
 caption:'Ball, pyramid or cone? How Rockwell, Brinell and Vickers hardness tests measure a metal.',
 tags:['#HardnessTesting','#Rockwell','#MaterialsEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
