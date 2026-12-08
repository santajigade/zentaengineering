// Video spec for /solar-panel-efficiency/. Facts from the article only.
BLUE['solar-panel-efficiency'] = {
 pill:'RENEWABLE ENERGY', title:'How <em>Solar Panel Efficiency</em> Works',
 svg:`<g class="part" id="sun"><circle cx="120" cy="130" r="58" fill="#F5B800"/>
  <g class="spin-cw" style="--p:8s">${Array.from({length:12},(_,i)=>{const [x1,y1]=P(120,130,72,i*30),[x2,y2]=P(120,130,100,i*30);return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#F5B800" stroke-width="7" stroke-linecap="round"/>`}).join('')}</g></g>
 <g class="part" id="rays">${[[180,190,300,340],[205,165,450,300],[160,215,270,500]].map(([a,b,c,d])=>`<path class="flow" d="M${a} ${b} L${c} ${d}" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/>`).join('')}</g>
 <g class="part" id="panel"><rect x="250" y="280" width="360" height="320" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  ${Array.from({length:30},(_,i)=>{const c=i%6,r=Math.floor(i/6);return `<rect x="${262+c*57}" y="${292+r*60}" width="51" height="54" fill="${TL}" stroke="${LB}" stroke-width="1.5"/>`}).join('')}</g>
 <g class="part" id="temp"><rect x="688" y="90" width="24" height="240" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect class="pulse" x="694" y="170" width="12" height="160" fill="#ff6b5a"/><circle cx="700" cy="345" r="28" fill="#ff6b5a" stroke="${LB}" stroke-width="3"/>
  <text x="732" y="200" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">55 °C</text></g>
 <g class="part" id="iv"><path d="M660 430 V700 H960" fill="none" stroke="${LB}" stroke-width="3"/>
  <path d="M660 470 L830 478 Q895 492 930 700" fill="none" stroke="#fff" stroke-width="6"/>
  <rect x="660" y="500" width="215" height="200" fill="${TL}" opacity=".35"/>
  <circle class="pulse" cx="875" cy="500" r="13" fill="#F5B800"/>
  <text x="652" y="478" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">I<tspan font-size="18">sc</tspan></text>
  <text x="930" y="735" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">V<tspan font-size="18">oc</tspan></text>
  <text x="768" y="620" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">P<tspan font-size="20">max</tspan></text></g>`,
 labels:[[320,110,'Irradiance G',330,270],[430,690,'Module area A',430,605,'middle'],[985,60,'Cell temperature',714,110,'end'],[985,415,'Max power point',878,488,'end']],
 steps:[['Sunlight of irradiance <b>G</b> falls on module area <b>A</b>. At STC that is <b>1000 W/m²</b> at 25 °C.',['sun','rays','panel']],
        ['The module gives most power at the <b>maximum power point</b>, where V<sub>mp</sub> times I<sub>mp</sub> is largest.',['iv']],
        ['Hot cells lose power: at <b>-0.35 %/°C</b>, a cell at 55 °C gives about <b>89.5%</b> of STC power.',['temp','panel']]],
 fact:['η = P<sub>max</sub> ÷ (G × A)','A 400 Wp module of 1.953 m² is 20.5 percent efficient at STC.'],
 end:'The formula, STC, cell versus module efficiency, the I-V curve, field losses and a worked example.',
 caption:'What does solar panel efficiency really mean? Irradiance, module area, temperature and the maximum power point in 22 seconds.',
 tags:['#SolarPanel','#SolarEnergy','#RenewableEnergy','#EngineeringStudents','#ZentaEngineering']};
