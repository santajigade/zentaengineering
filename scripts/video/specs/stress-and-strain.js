// Video spec for /mechanical-engineering/stress-and-strain/. Facts from the article only.
// Left: the worked example tie rod (20 mm, 2 m, E = 200 GPa) hangs from a support and is pulled down by 40 kN, so it stretches.
// Right: engineering stress strain curve for ductile steel, traced from the origin through elastic, yield, hardening, UTS, necking, fracture.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let hatch='';for(let x=60;x<380;x+=30)hatch+=`M${x} 70 L${x+24} 40 `;
const curve='M520 680 L610 330 L622 306 L634 336 L690 336 C760 260 830 210 880 208 C915 208 935 232 950 280';
BLUE['stress-and-strain'] = {
 pill:'MECHANICAL', title:'How <em>Stress and Strain</em> Work',
 svg:`<g class="part" id="support"><rect x="50" y="70" width="340" height="40" fill="${NV}" stroke="${LB}" stroke-width="5"/><path d="${hatch}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="rod"><rect x="190" y="110" width="60" height="440" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <rect class="pulse" x="190" y="550" width="60" height="36" fill="#fff" stroke="${LB}" stroke-width="4"/>
  <path d="M120 110 V550 M105 110 H135 M105 550 H135" stroke="#fff" stroke-width="4"/>${t(100,340,'L = 2 m',28,'end')}
  ${t(270,330,'d = 20 mm',28,'start')}${t(270,580,'ΔL',30,'start','#F5B800')}</g>
 <g class="part" id="load"><path class="flow" d="M220 600 V715" stroke="#fff" stroke-width="10" marker-end="url(#ahw)" style="--p:.7s"/>${t(270,680,'F = 40 kN',30,'start')}</g>
 <g class="part" id="axes"><path d="M520 680 H965 M520 680 V60" stroke="${LB}" stroke-width="5"/>${t(940,725,'Strain ε',28,'end')}${t(540,70,'Stress σ',28,'start')}</g>
 <g class="part" id="elastic"><path d="M520 680 L610 330" stroke="${TL}" stroke-width="12" stroke-linecap="round"/>${t(585,560,'σ = E ε',30,'start','#F5B800')}</g>
 <g class="part" id="plastic"><path d="${curve}" stroke="${LB}" stroke-width="7" fill="none"/><path class="flow" d="${curve}" stroke="#fff" stroke-width="3" fill="none" style="--p:1.2s"/>
  <circle class="pulse" cx="622" cy="306" r="11" fill="#F5B800"/><circle class="pulse" cx="880" cy="208" r="11" fill="#F5B800"/><path d="M950 280 l-12 -12 M950 280 l12 -12" stroke="#fff" stroke-width="4"/></g>`,
 labels:[[560,250,'Yield point',620,300,'start'],[950,150,'Ultimate strength',880,200,'end'],[700,450,'Elastic: slope E',570,480,'start']],
 steps:[['<b>Stress</b> is internal force per unit area: 40 kN on a 20 mm rod gives σ = F ÷ A = <b>127 MPa</b>.',['rod','load']],
        ['<b>Strain</b> is the stretch over the original length, ε = ΔL ÷ L. It has <b>no unit</b>.',['rod','support']],
        ['Up to the proportional limit <b>Hooke\'s law</b> σ = E ε holds. Past <b>yield</b> the bar deforms permanently.',['axes','elastic','plastic']]],
 fact:['σ = E ε','Steel tie rod: 127 MPa, 637 microstrain, about 1.3 mm stretch.'],
 end:'Types of stress and strain, Hooke\'s law, elastic constants, the stress strain curve and a worked tie rod example.',
 caption:'What are stress and strain? Force per unit area and stretch per unit length, linked by Hooke\'s law up to the proportional limit.',
 tags:['#MechanicalEngineering','#StressAndStrain','#HookesLaw','#StrengthOfMaterials','#ZentaEngineering']};
})();
