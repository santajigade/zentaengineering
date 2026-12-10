// Video spec for /mining-engineering/mine-gases/. Facts from the article only.
// Longitudinal section of an underground roadway: rock above and below, light methane (RD 0.55) layering along the
// roof, heavy CO2 (RD 1.52) and H2S (RD 1.18) pooled in a floor dip, ventilating air flowing left to right through
// the middle and sweeping the layers away. A methane detector hangs near the roof, a multigas monitor sits low.
// Right: the methane action levels from the article (1.0% stop work, 1.5% withdraw and cut power, 5 to 15% explosive).
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const rock='#3b4a5c';
let hatch='';for(let x=70;x<730;x+=40){hatch+=`M${x} 40 l-30 30 `+(x+20<=720?`M${x+20} 90 l-30 30 `:"");}
let fh='';for(let x=60;x<720;x+=40){fh+=`M${x} 690 l-30 30 `;}
const box=(y,h,big,l1,l2,col,cls='')=>`<rect ${cls} x="750" y="${y}" width="220" height="${h}" rx="14" fill="${NV}" stroke="${col}" stroke-width="5"/>
  ${txt(860,y+44,big,32,'middle',col)}${txt(860,y+80,l1,24)}${l2?txt(860,y+110,l2,24):''}`;
BLUE['mine-gases'] = {
 pill:'MINING', title:'How <em>Mine Gas Control</em> Works',
 svg:`<g class="part" id="road"><path d="M30 30 H720 V150 H30 Z" fill="${rock}" stroke="${LB}" stroke-width="4"/>
  <path d="${hatch}" stroke="${LB}" stroke-opacity=".5" stroke-width="3"/>
  <path d="M30 610 H360 L400 680 H560 L600 610 H720 V730 H30 Z" fill="${rock}" stroke="${LB}" stroke-width="4"/>
  <path d="${fh}" stroke="${LB}" stroke-opacity=".5" stroke-width="3"/></g>
 <g class="part" id="ch4"><path d="M30 150 H720 V200 Q620 230 520 205 Q420 180 320 212 Q220 240 120 205 Q70 190 30 200 Z" fill="#7fffd4" fill-opacity=".35" stroke="#7fffd4" stroke-width="3"/>
  ${txt(200,188,'CH₄ (light)',26,'middle','#7fffd4')}</g>
 <g class="part" id="heavy"><path d="M367 622 Q480 600 593 622 L560 680 H400 Z" fill="#ff8a50" fill-opacity=".5" stroke="#ff8a50" stroke-width="3"/>
  ${txt(480,662,'CO₂, H₂S',26,'middle','#fff')}</g>
 <g class="part" id="air"><path class="flow" d="M40 300 H700" stroke="#fff" stroke-width="6" style="--p:.9s" marker-end="url(#ahw)"/>
  <path class="flow" d="M40 400 H700" stroke="#fff" stroke-width="6" style="--p:.9s" marker-end="url(#ahw)"/>
  <path class="flow" d="M40 500 H700" stroke="#fff" stroke-width="6" style="--p:.9s" marker-end="url(#ahw)"/>
  ${txt(120,370,'Fresh air',26,'start')}</g>
 <g class="part" id="det"><path d="M620 150 V176" stroke="${LB}" stroke-width="5"/><rect x="590" y="176" width="60" height="44" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <circle class="pulse" cx="620" cy="198" r="9" fill="#F5B800"/>
  <rect x="210" y="560" width="70" height="50" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/><circle class="pulse" cx="245" cy="585" r="9" fill="#F5B800"/></g>
 <g class="part" id="limits">${txt(860,62,'Methane',28,'middle','#7fffd4')}
  ${box(90,110,'1.0%','stop work','','#F5B800')}${box(230,140,'1.5%','withdraw,','power off','#ff8a50')}
  ${box(400,140,'5 to 15%','explosive','in air','#ff5a4f','class="pulse"')}
  ${txt(860,620,'Design limit',24)}${txt(860,660,'0.5%',32,'middle','#7fffd4')}</g>`,
 labels:[[420,260,'Methane detector',592,200,'start'],[40,570,'Multigas',212,585,'start']],
 steps:[['Light <b>methane</b> (firedamp) layers along the roof, while heavy <b>CO₂ and H₂S</b> pool in dips and sumps.',['ch4','heavy']],
        ['Detectors sit where each gas collects: <b>methane near the roof</b>, CO₂ and H₂S checks low down.',['det','limits']],
        ['Fresh <b>ventilating air</b> breaks up the layers and dilutes the gas below its limit.',['air']]],
 fact:['Q = q / c = 30 m³/s','Dilutes 0.15 m³/s of methane to 0.5%, half the 1.0% action level.'],
 end:'Methane, CO, CO₂, H₂S, NOx, SO₂ and hydrogen, the damps, gas detectors and a dilution airflow example.',
 caption:'Firedamp at the roof, heavy gases in the dips: how mines detect and dilute dangerous gases.',
 tags:['#MineGases','#MineVentilation','#MiningEngineering','#MineSafety','#ZentaEngineering']};
})();
