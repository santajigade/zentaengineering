// Video spec for /biomedical-engineering/spectrophotometer-working-principle/. Facts from the article only.
// Single beam UV-Vis spectrophotometer, light travels left to right: lamp, entrance slit, diffraction grating
// (spreads wavelengths), exit slit (selects one), cuvette (path length l), detector, display. Calibration line A vs c below.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['spectrophotometer-working-principle'] = {
 pill:'BIOMEDICAL', title:'How a <em>Spectrophotometer</em> Works',
 svg:`<g class="part" id="lamp"><circle class="pulse" cx="95" cy="330" r="48" fill="#F5B800" stroke="${LB}" stroke-width="5"/>
  <path d="M75 330 Q85 305 95 330 Q105 355 115 330" stroke="${NV}" stroke-width="5" fill="none"/></g>
 <g class="part" id="mono">
  <path d="M215 250 V318 M215 342 V410" stroke="${LB}" stroke-width="10"/>
  <path d="M143 330 H215 L330 330" stroke="#F5B800" stroke-width="7"/>
  <path class="flow" d="M143 330 H330" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  <g transform="rotate(-18 330 330)"><rect x="318" y="240" width="24" height="180" fill="${TL}" stroke="${LB}" stroke-width="4"/>
   <path d="M342 255 h8 M342 275 h8 M342 295 h8 M342 315 h8 M342 335 h8 M342 355 h8 M342 375 h8 M342 395 h8" stroke="${LB}" stroke-width="3"/></g>
  <path d="M345 330 L470 275" stroke="#a78bfa" stroke-width="6"/><path d="M345 330 L470 330" stroke="${TL}" stroke-width="6"/><path d="M345 330 L470 385" stroke="#ef4444" stroke-width="6"/>
  <path d="M478 240 V318 M478 342 V420" stroke="${LB}" stroke-width="10"/></g>
 <g class="part" id="beam"><path d="M478 330 H590" stroke="${TL}" stroke-width="9"/><path class="flow" d="M478 330 H590" stroke="#fff" stroke-width="3" style="--p:.6s"/>
  <path d="M660 330 H760" stroke="${TL}" stroke-width="4"/><path class="flow" d="M660 330 H760" stroke="#fff" stroke-width="2" style="--p:.6s"/>
  ${t(534,300,'I₀',36,'middle','#fff')}${t(710,300,'I',36,'middle','#fff')}</g>
 <g class="part" id="cuv"><rect x="590" y="240" width="70" height="180" rx="6" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="5"/>
  <rect x="595" y="290" width="60" height="125" fill="${TL}" fill-opacity=".7"/>
  <path d="M590 455 H660 M590 443 V467 M660 443 V467" stroke="${LB}" stroke-width="3"/>${t(625,500,'l = 10 mm',26)}</g>
 <g class="part" id="det"><rect x="760" y="285" width="44" height="90" rx="4" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M804 330 H835" stroke="${LB}" stroke-width="4"/>
  <rect x="835" y="265" width="140" height="130" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(905,318,'T = I/I₀',26)}${t(905,365,'A',34,'middle','#F5B800')}</g>
 <g class="part" id="graph"><path d="M330 720 H930 M330 720 V540" stroke="${LB}" stroke-width="4"/>
  <path d="M330 720 L910 560" stroke="${TL}" stroke-width="6"/>
  <circle cx="440" cy="690" r="11" fill="#fff"/><circle cx="560" cy="657" r="11" fill="#fff"/><circle cx="680" cy="624" r="11" fill="#fff"/><circle cx="800" cy="590" r="11" fill="#fff"/>
  ${t(300,560,'A',30,'end')}${t(950,730,'c',30,'start')}${t(330,540,'Calibration line',26,'start',LB)}</g>
`,
 labels:[[40,170,'Light source',95,282,'start'],[330,90,'Grating',322,245,'middle'],[478,170,'Exit slit',478,240,'middle'],
  [650,90,'Cuvette',625,240,'middle'],[870,170,'Detector',782,285,'middle'],[40,470,'Entrance slit',215,410,'start']],
 steps:[['A lamp shines into a <b>monochromator</b>: a grating spreads the light and a slit picks one wavelength.',['lamp','mono']],
        ['That light passes through the sample in a <b>cuvette</b>, usually 10 mm long, which absorbs part of it.',['beam','cuv']],
        ['The <b>detector</b> gives T = I/I₀ and A = −log₁₀T, which rises in a straight line with concentration.',['det','graph']]],
 fact:['A = ε l c','An absorbance of 1 means only 10% of the light is transmitted.'],
 end:'The light path, single and double beam, Beer-Lambert law, calibration curves and worked DNA examples.',
 caption:'How does a spectrophotometer measure concentration? One wavelength passes through the sample and the Beer-Lambert law turns absorbance into concentration.',
 tags:['#Spectrophotometer','#BeerLambertLaw','#Absorbance','#LabInstrumentation','#ZentaEngineering']};
})();
