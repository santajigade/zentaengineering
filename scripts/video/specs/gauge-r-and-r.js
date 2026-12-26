// Video spec for /manufacturing-engineering/gauge-r-and-r/. Facts from the article only.
// Teaching study: 5 shafts x 3 operators x 2 trials. Operator means A 25.0037, B 25.0068, C 25.0029 mm.
// Variance shares: part 98.39%, gauge R&R 1.61% (repeatability 0.57%, reproducibility 1.04%).
(()=>{
const X=v=>560+(v-25.002)*370/0.005;
const T=(x,y,t,sz=26,f='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${f}" font-family="Open Sans" font-weight="700" font-size="${sz}">${t}</text>`;
const g1=40+920*0.9839, rr=40+920*(0.57/1.61);
BLUE['gauge-r-and-r'] = {
 pill:'MANUFACTURING', title:'How <em>Gauge R and R</em> Works',
 svg:`<g class="part" id="shaft"><circle cx="190" cy="200" r="60" fill="${TL}" stroke="#fff" stroke-width="5"/>
  <circle cx="190" cy="200" r="12" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="mic"><path d="M115 232 V300 Q115 322 137 322 H343 Q365 322 365 300 V237" stroke="${LB}" stroke-width="14" fill="none"/>
  <rect x="98" y="168" width="32" height="64" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="pulse"><rect x="250" y="182" width="84" height="36" fill="#fff" stroke="${LB}" stroke-width="3"/></g>
  <rect x="334" y="164" width="116" height="72" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[0,1,2,3,4,5].map(i=>`<path d="M${352+i*16} 172 V${i%2?192:204}" stroke="${LB}" stroke-width="3"/>`).join('')}</g>
 <g class="part" id="ops"><path d="M540 250 H950" stroke="${LB}" stroke-width="5"/>
  ${[25.003,25.005,25.007].map(v=>`<path d="M${X(v)} 250 V266" stroke="${LB}" stroke-width="4"/>${T(X(v),300,v.toFixed(3),24)}`).join('')}
  ${[['A',25.0037],['B',25.0068],['C',25.0029]].map(([n,v])=>`<circle class="pulse" cx="${X(v)}" cy="214" r="16" fill="${n==='B'?'#e5654f':'#F5B800'}"/>${T(X(v),176,n,30)}`).join('')}
  ${T(745,345,'Operator mean, mm',26)}</g>
 <g class="part" id="split"><rect x="40" y="420" width="${(g1-40).toFixed(1)}" height="72" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <rect x="${g1.toFixed(1)}" y="420" width="${(960-g1).toFixed(1)}" height="72" fill="#e5654f" stroke="#fff" stroke-width="3"/>
  ${T(490,466,'Part to part 98.39%',30)}
  <path d="M${g1.toFixed(1)} 492 L40 580 M960 492 L960 580" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  <rect x="40" y="580" width="${(rr-40).toFixed(1)}" height="84" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="${rr.toFixed(1)}" y="580" width="${(960-rr).toFixed(1)}" height="84" fill="#e5654f" stroke="#fff" stroke-width="3"/>
  ${T(((40+rr)/2).toFixed(1),632,'Repeatability 0.57%',26)}${T(((rr+960)/2).toFixed(1),632,'Reproducibility 1.04%',28)}
  ${T(500,716,'Gauge R&amp;R share of total variance',26,'#7fd3ff')}</g>`,
 labels:[[190,95,'Shaft',190,138,'middle'],[420,390,'Micrometer',365,332,'middle'],
         [950,110,'Operator B reads high',X(25.0068)+16,214,'end'],[950,392,'Gauge R&R 1.61%',952,418,'end']],
 steps:[['Gauge R and R asks how much of the <b>reading spread</b> comes from the gauge and the people.',['shaft','mic','ops']],
        ['In our 30 reading study, gauge R&R is <b>1.61%</b> of variance: repeatability 0.57%, operators 1.04%.',['split']],
        ['That is <b>12.69%</b> study variation, in the AIAG 10% to 30% band, with <b>11</b> distinct categories.',['split','ops']]],
 fact:['ndc = 1.41 × σparts / σgage','AIAG: under 10% study variation is acceptable, and 5 or more distinct categories.'],
 end:'A worked ANOVA gauge study, %Study Var, %Contribution, ndc and a decision table.',
 caption:'Is your gauge measuring the parts, or the people? A gauge R and R study splits the spread.',
 tags:['#Manufacturing','#GaugeRR','#MSA','#QualityControl','#ZentaEngineering']};
})();
