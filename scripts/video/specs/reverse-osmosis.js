// Video spec for /reverse-osmosis/. Facts from the article only.
BLUE['reverse-osmosis'] = {
 pill:'ENVIRONMENTAL', title:'How <em>Reverse Osmosis</em> Works',
 svg:`<g class="part" id="pre"><path class="flow" d="M30 260 H108" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:.9s"/>
  <rect x="115" y="170" width="170" height="180" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  ${[150,185,220,255].map(x=>`<path d="M${x} 190 V330" stroke="${LB}" stroke-width="3" stroke-dasharray="6 6"/>`).join('')}
  <text x="200" y="395" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">Filters</text>
  <path class="flow" d="M285 260 H322" stroke="#fff" stroke-width="7" style="--p:.9s"/></g>
 <g class="part" id="pump">${ring(400,260,76,60,TL)}<circle cx="400" cy="260" r="60" fill="${NV}"/>
  <g class="spin-cw" style="--p:1.2s">${[0,60,120,180,240,300].map(a=>{const [x,y]=P(400,260,50,a);return `<path d="M400 260 L${x} ${y}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}).join('')}<circle cx="400" cy="260" r="12" fill="#fff"/></g>
  <text x="400" y="395" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">HP pump</text>
  <path class="flow" d="M476 260 H520" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:.6s"/></g>
 <g class="part" id="vessel"><rect x="525" y="120" width="370" height="530" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="875" y="172" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="32">P &gt; π</text></g>
 <g class="part" id="salt">${[[580,235],[640,290],[700,225],[760,280],[820,230],[860,330],[600,345],[730,340]].map(([x,y],i)=>`<circle class="pulse" cx="${x}" cy="${y}" r="10" fill="#F5B800" style="animation-delay:${i*0.15}s"/>`).join('')}</g>
 <g class="part" id="mem"><rect x="525" y="400" width="370" height="16" fill="${TL}" stroke="#fff" stroke-width="2"/></g>
 <g class="part" id="pass">${[570,645,720,795,860].map(x=>`<path class="flow" d="M${x} 340 V500" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/>`).join('')}
  ${[600,690,780,860].map((x,i)=>`<circle cx="${x}" cy="${i%2?590:570}" r="7" fill="#fff" opacity=".85"/>`).join('')}</g>
 <g class="part" id="conc"><path class="flow" d="M895 200 H975" stroke="#F5B800" stroke-width="8" marker-end="url(#ah)" style="--p:.8s"/>
  <path d="M912 178 L946 222 V178 L912 222 Z" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="perm"><path class="flow" d="M710 650 V715 H960" fill="none" stroke="#fff" stroke-width="8" marker-end="url(#ahw)" style="--p:.8s"/></g>`,
 labels:[[30,330,'Feed',62,262],[200,120,'Pretreatment',200,170,'middle'],[560,80,'Salts held back',580,235,'middle'],[990,80,'Concentrate',935,190,'end'],[440,570,'Membrane',530,408,'end'],[600,740,'Permeate',710,715,'end']],
 steps:[['In <b>osmosis</b>, water flows into the salty side until the <b>osmotic pressure</b> π balances the flow.',['mem','salt']],
        ['A <b>high pressure pump</b> raises the feed above π, forcing water through the <b>membrane</b>. Salts stay behind.',['pump','pass']],
        ['Cross-flow sweeps salts out as <b>concentrate</b>. Seawater plants recover 35 to 50% as <b>permeate</b>.',['conc','perm']]],
 fact:['J<sub>w</sub> = A (ΔP − Δπ)','Water flux rises with applied pressure, but salt flux does not.'],
 end:'Osmotic pressure, plant layout, pretreatment, recovery and rejection, and a worked seawater example.',
 caption:'How does reverse osmosis make fresh water? Pump, membrane, permeate and concentrate in 22 seconds.',
 tags:['#ReverseOsmosis','#Desalination','#WaterTreatment','#EnvironmentalEngineering','#ZentaEngineering']};
