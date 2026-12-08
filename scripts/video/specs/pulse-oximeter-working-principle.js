// Video spec for /pulse-oximeter-working-principle/. Facts from the article only.
// Transmission clip: red 660 nm and IR 940 nm LEDs above the finger, light passes down to one photodiode below,
// the artery pulses with the heartbeat; photodiode current to TIA, ADC and processor, display. PPG: big DC, small AC.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const RED='#ff5a5a', IR='#b06cff';
let ppg='';for(let x=120;x<=960;x+=4){const t=((x-120)/150)%1;const a=t<0.25?Math.sin(t/0.25*Math.PI/2):Math.cos((t-0.25)/0.75*Math.PI/2);ppg+=(ppg?'L':'M')+x+' '+(600-28*a).toFixed(1)}
BLUE['pulse-oximeter-working-principle'] = {
 pill:'BIOMEDICAL', title:'How a <em>Pulse Oximeter</em> Works',
 svg:`<g class="part" id="clip"><rect x="200" y="40" width="330" height="80" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="200" y="350" width="330" height="70" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="finger"><path d="M30 140H500Q570 140 570 235Q570 330 500 330H30Z" fill="#c98f74" stroke="${LB}" stroke-width="4"/>
  <ellipse cx="230" cy="235" rx="180" ry="30" fill="#eee2cc" stroke="${LB}" stroke-width="3"/>${txt(170,244,'Bone',24,'#0e3a5c')}
  <path d="M470 160Q540 165 548 235" stroke="#f4d9c8" stroke-width="10" fill="none" stroke-linecap="round"/></g>
 <g class="part" id="artery"><path d="M30 292H500" stroke="${RED}" stroke-width="10" opacity=".4"/><g class="pulse"><path d="M60 292H480" stroke="${RED}" stroke-width="18" stroke-linecap="round"/></g></g>
 <g class="part" id="leds"><circle cx="300" cy="108" r="22" fill="${RED}" stroke="#fff" stroke-width="3"/><circle cx="420" cy="108" r="22" fill="${IR}" stroke="#fff" stroke-width="3"/>
  ${txt(300,74,'660 nm',24)}${txt(420,74,'940 nm',24)}</g>
 <g class="part" id="beams"><path class="flow" d="M300 132L350 356" stroke="${RED}" stroke-width="6" style="--p:.6s"/><path class="flow" d="M420 132L370 356" stroke="${IR}" stroke-width="6" style="--p:.6s"/></g>
 <g class="part" id="pd"><rect x="325" y="356" width="70" height="30" rx="5" fill="${TL}" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="chain"><path d="M360 420V460H600" stroke="${LB}" stroke-width="8" opacity=".4" fill="none"/><path class="flow" d="M360 420V460H600" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <rect x="610" y="420" width="120" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(670,470,'TIA',28)}
  <path class="flow" d="M732 460H768" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/>
  <rect x="775" y="420" width="190" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(870,470,'ADC + CPU',26)}
  <path class="flow" d="M870 418V300" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="display"><rect x="650" y="60" width="320" height="230" rx="16" fill="#08263d" stroke="${LB}" stroke-width="4"/>
  ${txt(680,125,'SpO2',30,'#7fd3ff','start')}${txt(940,125,'97.5%',40,'#F5B800','end')}
  ${txt(680,195,'PR',30,'#7fd3ff','start')}${txt(940,195,'75 bpm',36,'#fff','end')}
  <path d="M680 250H730L745 225L760 270L775 240H940" stroke="${TL}" stroke-width="4" fill="none"/></g>
 <g class="part" id="ppg"><path d="M110 540V720H960" stroke="${LB}" stroke-width="3" fill="none"/>
  <rect x="120" y="610" width="840" height="108" fill="${LB}" opacity=".18"/>${txt(540,680,'DC: tissue, bone, venous blood',26)}
  <path d="${ppg}" fill="none" stroke="#fff" stroke-width="5"/><path class="flow" d="${ppg}" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1s"/>
  <path d="M90 572V600" stroke="#F5B800" stroke-width="4"/><path d="M82 572H98M82 600H98" stroke="#F5B800" stroke-width="4"/>${txt(60,594,'AC',26,'#F5B800')}</g>`,
 labels:[[110,90,'Red, IR LEDs',278,104,'middle'],[160,400,'Photodiode',322,372,'middle'],[600,352,'Artery',490,296,'start']],
 steps:[['A <b>red 660 nm</b> and an <b>infrared 940 nm</b> LED shine in turn through the finger onto one <b>photodiode</b>.',['leds','beams','pd','clip']],
        ['Tissue and bone give a steady <b>DC</b> level. Arterial blood adds a small <b>AC</b> pulse with each heartbeat.',['artery','finger','ppg']],
        ['A <b>TIA</b> and ADC digitise it. The <b>ratio of ratios R</b> and a calibration curve give <b>SpO2</b>.',['chain','display']]],
 fact:['R = 0.50 gives SpO2 97.5%','SpO2 ≈ 110 - 25R (teaching curve); pulse every 0.80 s is 75 bpm.'],
 end:'Light absorption, the PPG, ratio of ratios, calibration, accuracy limits and a worked SpO2 example.',
 caption:'How does a pulse oximeter read oxygen through your finger? Two LEDs, one photodiode and the ratio of ratios.',
 tags:['#PulseOximeter','#BiomedicalEngineering','#SpO2','#MedicalDevices','#ZentaEngineering']};
})();
