// Video spec for /mechanical-engineering/factor-of-safety/. Facts from the article only.
// Left: the worked example steel link (20 mm bar, Sy = 250 MPa) hangs from a support and carries a steady 25 kN tensile load.
// Right: bars to scale: working stress 79.6 MPa, allowable stress S/n = 100 MPa (n = 2.5), yield strength 250 MPa.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let hatch='';for(let x=50;x<360;x+=30)hatch+=`M${x} 70 L${x+24} 40 `;
const B=660, k=1.84; // baseline y, px per MPa
const y=v=>(B-k*v).toFixed(1);
BLUE['factor-of-safety'] = {
 pill:'MECHANICAL', title:'How the <em>Factor of Safety</em> Works',
 svg:`<g class="part" id="support"><rect x="40" y="70" width="330" height="40" fill="${NV}" stroke="${LB}" stroke-width="5"/><path d="${hatch}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="link"><rect x="175" y="110" width="60" height="460" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <path d="M140 300 H270" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>${t(280,345,'d = 20 mm',28,'start')}
  ${t(280,410,'Sy = 250 MPa',28,'start')}</g>
 <g class="part" id="load"><path class="flow" d="M205 580 V720" stroke="#fff" stroke-width="10" marker-end="url(#ahw)" style="--p:.7s"/>${t(250,680,'F = 25 kN',30,'start')}</g>
 <g class="part" id="axes"><path d="M440 ${B} H965" stroke="${LB}" stroke-width="5"/>
  ${t(505,700,'σ',30)}${t(675,700,'S / n',30)}${t(845,700,'Sy',30)}</g>
 <g class="part" id="work"><rect x="450" y="${y(79.6)}" width="110" height="${(k*79.6).toFixed(1)}" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(505,Number(y(79.6))+40,'79.6',28)}</g>
 <g class="part" id="allow"><rect x="620" y="${y(100)}" width="110" height="${(k*100).toFixed(1)}" fill="#9fd9d4" stroke="${LB}" stroke-width="4"/>${t(675,B-24,'100',28,'middle','#0e3a5c')}
  <path d="M440 ${y(100)} H965" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="10 8"/></g>
 <g class="part" id="yield"><rect x="790" y="${y(250)}" width="110" height="${(k*250).toFixed(1)}" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(845,Number(y(250))+40,'250',28)}</g>
 <g class="part" id="reserve"><path d="M940 ${Number(y(79.6))} V${Number(y(250))+14}" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/><path d="M560 ${y(79.6)} H955" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 8"/>
  <circle class="pulse" cx="940" cy="${y(79.6)}" r="10" fill="#fff"/></g>`,
 labels:[[30,200,'Steel link',175,230,'start'],[965,120,'n = Sy / σ = 3.14',940,200,'end']],
 steps:[['A steel link carries <b>25 kN</b>. In a 20 mm bar the <b>working stress</b> is σ = F ÷ A = <b>79.6 MPa</b>.',['link','load','work']],
        ['A ductile part fails by <b>yielding</b>, so compare σ with the <b>yield strength</b> Sy = 250 MPa.',['yield','link']],
        ['<b>Factor of safety</b> n = Sy ÷ σ = 250 ÷ 79.6 = <b>3.14</b>, above the required 2.5.',['reserve','allow']]],
 fact:['n = S / σ','Allowable stress is S / n: 250 ÷ 2.5 = 100 MPa for this link.'],
 end:'What the factor of safety covers, typical values, sizing a steel link and a step by step way to choose one.',
 caption:'What is the factor of safety? Strength divided by working stress, the reserve that covers load, material and analysis uncertainty.',
 tags:['#MechanicalEngineering','#FactorOfSafety','#MachineDesign','#StrengthOfMaterials','#ZentaEngineering']};
})();
