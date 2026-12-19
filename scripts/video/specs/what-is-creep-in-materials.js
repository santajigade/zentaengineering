// Video spec for /materials-engineering/what-is-creep-in-materials/. Facts from the article only.
// Left: creep test at constant load and temperature: specimen in a furnace, dead weight hanging below.
// The gauge length stretches with creep timing (fast primary, slow steady secondary, fast tertiary)
// and the weight moves down by the same amount. Right: creep curve with instant strain, three stages and rupture.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff',r='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}"${r}>${s}</text>`;
const KF='0%{transform:translateY(0)}12%{transform:translateY(12px)}70%{transform:translateY(24px)}90%,100%{transform:translateY(40px)}';
const KS='0%{transform:scaleY(1)}12%{transform:scaleY(1.075)}70%{transform:scaleY(1.15)}90%,100%{transform:scaleY(1.25)}';
BLUE['what-is-creep-in-materials'] = {
 pill:'MATERIALS', title:'How <em>Creep</em> in Materials Works',
 svg:`<style>.cpd{animation:cpd 6s linear infinite}@keyframes cpd{${KF}}
 .cpg{transform-box:fill-box;transform-origin:top center;animation:cpg 6s linear infinite}@keyframes cpg{${KS}}
 .cpc{stroke-dasharray:100;stroke-dashoffset:100;animation:cpc 6s linear infinite}@keyframes cpc{0%{stroke-dashoffset:100}90%,100%{stroke-dashoffset:0}}</style>
 <g class="part" id="rig">
  <rect x="40" y="40" width="360" height="34" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="210" y="74" width="20" height="150" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="190" y="224" width="60" height="36" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <rect class="cpg" x="205" y="260" width="30" height="160" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <g class="cpd"><rect x="190" y="420" width="60" height="36" fill="${TL}" stroke="${LB}" stroke-width="3"/>
   <rect x="210" y="456" width="20" height="110" fill="${NV}" stroke="${LB}" stroke-width="3"/>
   <rect x="150" y="566" width="140" height="100" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(220,628,'W',36,'middle','#F5B800')}</g>
 </g>
 <g class="part" id="furnace"><rect x="120" y="190" width="200" height="300" rx="10" fill="none" stroke="#ff6b5a" stroke-width="5" stroke-dasharray="16 10"/>
  <path class="pulse" d="M140 215 l14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18" fill="none" stroke="#ff6b5a" stroke-width="5"/>
  <path class="pulse" d="M300 215 l-14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18 14 18 -14 18" fill="none" stroke="#ff6b5a" stroke-width="5"/>
  <rect x="118" y="508" width="204" height="38" rx="6" fill="${NV}"/>${t(220,535,'T above 0.4 Tm',26,'middle','#ff9d8f')}</g>
 <g class="part" id="axes"><path d="M480 60 V630 H975" fill="none" stroke="${LB}" stroke-width="4"/>
  ${t(780,690,'Time at constant load',26,'middle','#cfe6f5')}${t(500,50,'Strain',26,'start','#cfe6f5')}</g>
 <g class="part" id="primary"><rect x="482" y="70" width="138" height="558" fill="${TL}" fill-opacity="0.22"/>${t(551,610,'Primary',24)}</g>
 <g class="part" id="secondary"><rect x="620" y="70" width="210" height="558" fill="#cfe6f5" fill-opacity="0.10"/>${t(725,610,'Secondary',24)}</g>
 <g class="part" id="tertiary"><rect x="830" y="70" width="120" height="558" fill="#F5B800" fill-opacity="0.18"/>${t(890,610,'Tertiary',24)}</g>
 <g class="part" id="curve"><path d="M482 628 V560 C520 510 570 485 620 478 L830 410 C880 390 915 300 935 150" fill="none" stroke="${LB}" stroke-width="4" opacity="0.35"/>
  <path class="cpc" pathLength="100" d="M482 628 V560 C520 510 570 485 620 478 L830 410 C880 390 915 300 935 150" fill="none" stroke="#F5B800" stroke-width="8"/></g>
 <g class="part" id="rupture"><path d="M917 132 L953 168 M953 132 L917 168" stroke="#ff6b5a" stroke-width="8" stroke-linecap="round"/><circle class="pulse" cx="935" cy="150" r="26" fill="none" stroke="#ff6b5a" stroke-width="4"/></g>`,
 labels:[[60,150,'Furnace',122,196,'start'],[360,320,'Specimen',236,330,'start'],[310,724,'Constant load',290,640,'start'],
         [700,300,'Steady rate',725,440,'middle'],[930,90,'Rupture',935,120,'end']],
 steps:[['At constant load, a metal above about <b>0.4 Tm</b> keeps stretching with time. That slow strain is <b>creep</b>.',['rig','furnace']],
        ['<b>Primary</b> creep slows down, then <b>secondary</b> creep runs at a steady <b>minimum creep rate</b>.',['primary','secondary','curve']],
        ['In <b>tertiary</b> creep, cavities, cracks and necking speed it up until <b>rupture</b>.',['tertiary','rupture']]],
 fact:['LMP = T (C + log t)','C about 20: a 1,000 h test at 650 °C predicts about 20,750 h at 600 °C.'],
 end:'The 0.4 Tm rule, the three creep stages, Norton\'s law, a Larson-Miller life estimate and design fixes.',
 caption:'Why hot metal keeps stretching under a constant load: the three stages of creep and how to predict rupture life.',
 tags:['#Creep','#MaterialsEngineering','#LarsonMiller','#FailureAnalysis','#ZentaEngineering']};
})();
