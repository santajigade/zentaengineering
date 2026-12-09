// Video spec for /environmental-engineering/sewage-treatment-plant-process/. Facts from the article only.
// Top row left to right: raw sewage -> bar screen -> grit chamber -> primary clarifier (primary sludge to hopper).
// Bottom row right to left: aeration tank (bubbles rise from diffusers) -> secondary clarifier -> disinfection -> outfall.
// Return activated sludge goes from the secondary clarifier back to the aeration tank inlet; waste sludge and primary sludge
// go to sludge treatment.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const BR='#c08a4a';
const pipe=(d,c='#fff',p='.9s',w=4)=>`<path d="${d}" stroke="${LB}" stroke-width="10" fill="none" opacity=".45"/><path class="flow" d="${d}" stroke="${c}" stroke-width="${w}" fill="none" style="--p:${p}"/>`;
BLUE['sewage-treatment-plant-process'] = {
 pill:'ENVIRONMENTAL', title:'How a <em>Sewage Treatment Plant</em> Works',
 svg:`<g class="part" id="screen"><rect x="60" y="100" width="170" height="120" rx="6" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M110 105 L135 215 M135 105 L160 215 M160 105 L185 215" stroke="#fff" stroke-width="5"/>${t(145,250,'Screen',24)}
  ${pipe('M30 150 H105')}</g>
 <g class="part" id="grit"><path d="M270 100 V220 H420 V100" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M290 220 Q345 190 400 220 Z" fill="#c9a94a"/>${t(345,250,'Grit',24)}
  ${pipe('M230 150 H420','#fff','1.6s')}</g>
 <g class="part" id="prim"><path d="M480 100 V200 L510 250 H560 L590 200 H940 V100" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M510 245 L590 205 H935" stroke="${BR}" stroke-width="8" fill="none"/>
  ${t(760,160,'Primary clarifier',24)}
  ${pipe('M420 150 H480 M490 118 H930','#fff','2.4s')}
  <path class="flow" d="M630 172 V198 M760 172 V198 M890 172 V198" stroke="${BR}" stroke-width="5" style="--p:1.6s"/>
  ${pipe('M940 118 H965 V400 H945')}</g>
 <g class="part" id="aer"><rect x="590" y="330" width="350" height="160" rx="6" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M620 470 H910" stroke="#fff" stroke-width="5"/>
  <path class="flow" d="M640 465 V345 M700 465 V345 M760 465 V345 M820 465 V345 M880 465 V345" stroke="#fff" stroke-width="7" stroke-linecap="round" style="stroke-dasharray:1 26;--p:.7s"/>
  ${t(765,528,'Aeration tank',26,'middle')}</g>
 <g class="part" id="sec"><path d="M290 330 V440 L360 500 H420 L490 440 V330" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  ${t(390,380,'Secondary',24)}${t(390,412,'clarifier',24)}
  ${pipe('M590 345 H490')}
  <path class="flow" d="M340 425 V460 M440 425 V460" stroke="${BR}" stroke-width="5" style="--p:1.6s"/></g>
 <g class="part" id="dis"><rect x="30" y="330" width="200" height="130" rx="6" fill="${TL}" fill-opacity=".35" stroke="${LB}" stroke-width="4"/>
  <path d="M95 330 V420 M165 370 V460" stroke="${LB}" stroke-width="5"/>
  ${t(130,318,'Disinfection',24)}
  ${pipe('M290 345 H230')}
  ${pipe('M228 352 H130 V440 H50 V560')}</g>
 <g class="part" id="ras">${pipe('M390 500 V570 H955 V475 H945',BR,'1.2s',6)}</g>
 <g class="part" id="sludge"><rect x="520" y="630" width="440" height="90" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${t(740,672,'Sludge treatment',26)}${t(740,704,'thicken, digest, dewater',24)}
  ${pipe('M700 570 V625',BR,'1.2s',6)}
  ${pipe('M535 250 V625',BR,'1.2s',6)}</g>`,
 labels:[[30,60,'Raw sewage',60,140,'start'],[375,640,'Return sludge (RAS)',390,575,'end'],[100,545,'To outfall',52,555,'start']],
 steps:[['<b>Bar screens</b> catch rags and debris, then the <b>grit chamber</b> slows flow near 0.3 m/s so sand settles.',['screen','grit']],
        ['The <b>primary clarifier</b> holds sewage 1.5 to 2.5 h and removes about 50 to 70% of suspended solids.',['prim']],
        ['Bacteria in the <b>aeration tank</b> consume organic matter, settle in the <b>secondary clarifier</b> and RAS returns.',['aer','sec','ras']]],
 fact:['SOR = Q ÷ A','10,000 m³/d at 40 m³/m²·d needs 250 m², an 18 m primary clarifier.'],
 end:'Screening, grit, primary and secondary treatment, disinfection, sludge, effluent standards and a clarifier example.',
 caption:'Where does sewage go after you flush? Screens, grit, clarifiers, aeration and disinfection, step by step.',
 tags:['#SewageTreatment','#Wastewater','#EnvironmentalEngineering','#CivilEngineering','#ZentaEngineering']};
})();
