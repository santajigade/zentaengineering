// Video spec for /environmental-engineering/water-treatment-process/. Facts from the article only.
// Conventional train, left to right on top row then right to left on bottom row:
// screen -> rapid mix (alum dosed, fast mixer) -> flocculation (slow paddles) -> sedimentation (flocs settle,
// sludge drawn off the bottom) -> rapid sand filter (water flows down through the bed) -> chlorine contact -> to taps.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const dots=(pts,r)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('');
BLUE['water-treatment-process'] = {
 pill:'ENVIRONMENTAL', title:'How <em>Water Treatment</em> Works',
 svg:`<g class="part" id="intake"><rect x="30" y="150" width="120" height="180" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M70 160 V320 M90 160 V320 M110 160 V320" stroke="${LB}" stroke-width="4"/>${t(90,135,'Screen',24)}
  <path d="M150 260 H200" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/><path class="flow" d="M30 260 H195" stroke="#fff" stroke-width="3" style="--p:.7s"/></g>
 <g class="part" id="mix"><rect x="205" y="170" width="160" height="160" rx="8" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="4"/>
  <rect x="282" y="115" width="36" height="40" rx="5" fill="${NV}" stroke="${LB}" stroke-width="3"/><path d="M300 155 V250" stroke="#fff" stroke-width="5"/>
  <g class="spin-cw" style="--p:.5s"><path d="M270 250 H330 M300 225 V275" stroke="#fff" stroke-width="7"/></g>
  <path d="M195 60 H280 V100 H195 Z" fill="#F5B800" stroke="${LB}" stroke-width="3"/>${t(237,90,'Alum',24,'middle','#0e3a5c')}
  <path d="M237 100 V160" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)"/>
  ${t(285,360,'Rapid mix',24)}
  <path d="M365 260 H405" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="floc"><rect x="410" y="170" width="250" height="160" rx="8" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:4s"><path d="M490 205 V295 M445 250 H535" stroke="#fff" stroke-width="7"/></g>
  <g class="spin-cw" style="--p:4s"><path d="M590 205 V295 M545 250 H635" stroke="#fff" stroke-width="7"/></g>
  ${dots([[470,210],[610,300],[520,300],[565,205]],7)}
  ${t(535,360,'Flocculation',24)}
  <path d="M660 260 H700" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="sed"><path d="M705 150 H970 V300 L860 340 H815 L705 300 Z" fill="${TL}" fill-opacity=".3" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M715 190 H955" stroke="#fff" stroke-width="3" style="--p:2s"/>
  <path class="flow" d="M760 210 V290 M820 210 V310 M880 210 V300 M935 210 V280" stroke="#fff" stroke-width="5" style="--p:1.4s"/>
  <path d="M810 320 H865 V332 H810 Z" fill="#8a6d1c"/>
  <path d="M838 340 V385" stroke="#8a6d1c" stroke-width="6" marker-end="url(#ah)"/>${t(820,400,'Sludge',24,'end')}
  ${t(838,135,'Sedimentation',24)}
  <path d="M970 190 H985 V520 H960" stroke="${LB}" stroke-width="6" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M970 190 H985 V520 H965" stroke="#fff" stroke-width="3" fill="none" style="--p:.9s"/></g>
 <g class="part" id="filter"><rect x="710" y="470" width="240" height="250" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="712" y="530" width="236" height="40" fill="${TL}" fill-opacity=".35"/>
  <rect x="712" y="570" width="236" height="90" fill="#c9a94a" fill-opacity=".7"/>
  <rect x="712" y="660" width="236" height="40" fill="#8a8f99" fill-opacity=".8"/>
  ${t(830,625,'Sand',26,'middle','#0e3a5c')}
  <path class="flow" d="M770 535 V700 M830 535 V700 M890 535 V700" stroke="#fff" stroke-width="4" style="--p:1.1s"/>
  ${t(830,455,'Rapid sand filter',24)}
  <path d="M710 700 H650" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="cl"><rect x="400" y="540" width="245" height="180" rx="8" fill="${TL}" fill-opacity=".45" stroke="${LB}" stroke-width="4"/>
  <path d="M470 540 V650 M575 610 V720" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M640 700 H600 V570 H520 V700 H440 V570" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/>
  <path d="M480 450 H580 V490 H480 Z" fill="#7fff9f" stroke="${LB}" stroke-width="3"/>${t(530,480,'Cl₂',26,'middle','#0e3a5c')}
  <path d="M530 490 V535" stroke="#7fff9f" stroke-width="4" marker-end="url(#ah)"/>
  ${t(522,750,'Chlorine contact',24)}
  <path d="M400 600 H215" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/><path class="flow" d="M400 600 H221" stroke="#fff" stroke-width="3" style="--p:.7s"/></g>
 <g class="part" id="store"><path d="M40 540 V720 H210 V540" stroke="${LB}" stroke-width="4" fill="none"/><rect x="42" y="580" width="166" height="138" fill="${TL}" fill-opacity=".6"/>${t(125,660,'Clear',24)}${t(125,690,'water',24)}</g>
`,
 labels:[[240,490,'To taps',205,560,'start'],[30,430,'Raw water',60,330,'start'],[440,60,'Slow paddles',490,205,'start']],
 steps:[['<b>Alum</b> in a rapid mix tank neutralises the charge on fine particles so they can stick together.',['intake','mix']],
        ['Slow paddles grow <b>flocs</b> over 20 to 40 minutes, then they <b>settle</b> as sludge in the sedimentation tank.',['floc','sed']],
        ['A <b>sand filter</b> removes fine flocs and <b>chlorine</b> disinfects and leaves a residual for the pipes.',['filter','cl','store']]],
 fact:['SOR = Q ÷ A','Conventional settling basins run at about 1 to 2.5 m/h.'],
 end:'Screening, coagulation, flocculation, sedimentation, filtration, disinfection, sludge and a 20 MLD alum example.',
 caption:'How does river water become safe tap water? Alum, flocculation, settling, sand filters and chlorine, step by step.',
 tags:['#WaterTreatment','#DrinkingWater','#EnvironmentalEngineering','#CivilEngineering','#ZentaEngineering']};
})();
