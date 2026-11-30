// Video spec for /pipeline-pigging/. Facts from the article only.
// Launcher with closure and kicker line at left, pipeline with signaller, receiver at right. Flow runs left to right and pushes the pig.
(()=>{
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const valve=(x,y)=>`<path d="M${x-24} ${y-22} L${x+24} ${y+22} V${y-22} L${x-24} ${y+22} Z" fill="${NV}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/><path d="M${x} ${y} V${y-42} M${x-18} ${y-42} H${x+18}" stroke="${LB}" stroke-width="5"/>`;
const pig=`<g class="pig"><rect x="-24" y="-12" width="48" height="24" rx="6" fill="${NV}" stroke="#fff" stroke-width="3"/>
 ${[-18,0,18].map(x=>`<rect x="${x-4}" y="-22" width="8" height="44" rx="3" fill="#fff"/>`).join('')}</g>`;
BLUE['pipeline-pigging'] = {
 pill:'PETROLEUM', title:'How <em>Pipeline Pigging</em> Works',
 svg:`<style>.pig{animation:pigrun 7s linear infinite}@keyframes pigrun{0%{transform:translate(150px,420px)}8%{transform:translate(150px,420px)}92%{transform:translate(850px,420px)}100%{transform:translate(850px,420px)}}</style>
 <g class="part" id="supply">${fl('M30 250 H370 V392','1s')}</g>
 <g class="part" id="kicker">${fl('M110 250 V360','1s')}</g>
 <g class="part" id="launcher"><rect x="70" y="365" width="170" height="110" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M240 365 L275 395 V445 L240 475" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="48" y="355" width="22" height="130" rx="5" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="pipe"><rect x="275" y="395" width="450" height="50" fill="${TL}" stroke="${LB}" stroke-width="4"/>${fl('M390 420 H650','.8s')}</g>
 <g class="part" id="valves">${valve(300,420)}${valve(700,420)}</g>
 <g class="part" id="signal"><path d="M520 395 V335" stroke="${LB}" stroke-width="5"/><path d="M520 335 L560 348 L520 361 Z" fill="#F5B800" class="pulse"/></g>
 <g class="part" id="receiver"><path d="M760 365 L725 395 V445 L760 475" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="760" y="365" width="170" height="110" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="930" y="355" width="22" height="130" rx="5" fill="${NV}" stroke="${LB}" stroke-width="4"/>${fl('M845 362 V250 H975','1s')}</g>
 <g class="part" id="pigg">${pig}</g>`,
 labels:[[60,215,'Flow in',60,246,'start'],[132,330,'Kicker line',112,318,'start'],[155,560,'Launcher',155,477,'middle'],
         [40,620,'Closure',58,487,'start'],[300,510,'Valve',300,444,'middle'],[560,300,'Signaller',540,342,'middle'],
         [500,540,'Pig rides the flow',500,447,'middle'],[845,560,'Receiver',845,477,'middle'],[960,215,'Out',930,246,'end']],
 steps:[['The pig is loaded in the <b>launcher</b>. Opening the <b>kicker line</b> lets flow push it into the line.',['launcher','kicker','supply','valves']],
        ['Product flow drives the <b>pig</b> at about the <b>average flow velocity</b>, v = Q/A.',['pipe','pigg']],
        ['<b>Signallers</b> confirm it passes. The <b>receiver</b> is isolated and depressurised before opening.',['signal','receiver']]],
 fact:['About 2.2 m/s, 5 h','A 40 km, 0.40 m line carrying 1000 m³/h: travel time is about 5 hours.'],
 end:'Why lines are pigged, utility, gauging and smart pigs, a pigging run, risks and a worked example.',
 caption:'Pigs clean and inspect pipelines from the inside while they stay in service. Here is how a pigging run works.',
 tags:['#Pigging','#Pipelines','#OilAndGas','#PetroleumEngineering','#ZentaEngineering']};
})();
