// Video spec for /green-hydrogen-electrolysis/. Facts from the article only.
// PEM cell: anode (+) left, membrane centre, cathode (-) right, DC supply on top.
// Electrons leave the anode, go through the supply and enter the cathode. Protons cross the membrane left to right.
// Water in at the anode, O2 out of the anode side, H2 out of the cathode side. Bubbles rise.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
let ob='',hb='';
[[250,600],[330,540],[280,470],[360,420],[240,400]].forEach(([x,y],i)=>ob+=`<circle class="pulse" cx="${x}" cy="${y}" r="${10+i%2*4}" fill="none" stroke="#fff" stroke-width="3"/>`);
[[620,630],[640,540],[590,470],[690,410],[550,400],[700,610]].forEach(([x,y],i)=>hb+=`<circle class="pulse" cx="${x}" cy="${y}" r="${12+i%2*4}" fill="none" stroke="#fff" stroke-width="3"/>`);
BLUE['green-hydrogen-electrolysis'] = {
 pill:'RENEWABLE', title:'How <em>Green Hydrogen</em> Electrolysis Works',
 svg:`<g class="part" id="supply"><rect x="380" y="50" width="200" height="100" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${txt(480,112,'DC',36)}${txt(404,94,'+',30,'middle','#F5B800')}${txt(556,94,'−',30,'middle','#F5B800')}</g>
 <g class="part" id="wire"><path d="M190 230 V100 H380" fill="none" stroke="${LB}" stroke-width="6"/><path d="M580 100 H770 V230" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="M190 225 V100 H375" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s"/><path class="flow" d="M585 100 H770 V225" fill="none" stroke="#fff" stroke-width="4" style="--p:.8s" marker-end="url(#ahw)"/>
  ${txt(260,88,'e⁻',30)}${txt(700,88,'e⁻',30)}</g>
 <g class="part" id="anode"><rect x="200" y="230" width="240" height="420" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="180" y="230" width="20" height="420" fill="${LB}"/>
  ${ob}${txt(320,300,'2H₂O →',28)}${txt(320,340,'O₂ + 4H⁺ + 4e⁻',26)}</g>
 <g class="part" id="membrane"><rect x="440" y="230" width="60" height="420" fill="${TL}" stroke="${LB}" stroke-width="4"/>
</g>
 <g class="part" id="cathode"><rect x="500" y="230" width="260" height="420" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="760" y="230" width="20" height="420" fill="${LB}"/>
  ${hb}${txt(630,300,'4H⁺ + 4e⁻',26)}${txt(630,340,'→ 2H₂',28)}</g>
 <g class="part" id="protons"><path class="flow" d="M400 500 H545" stroke="#F5B800" stroke-width="6" style="--p:.7s" marker-end="url(#ah)"/><path class="flow" d="M400 580 H545" stroke="#F5B800" stroke-width="6" style="--p:.7s" marker-end="url(#ah)"/>
  ${txt(470,475,'H⁺',30,'middle','#F5B800')}</g>
 <g class="part" id="water"><path d="M30 600 H180" stroke="${LB}" stroke-width="22"/><path class="flow" d="M30 600 H175" stroke="#fff" stroke-width="5" style="--p:1.2s" marker-end="url(#ahw)"/></g>
 <g class="part" id="o2"><path d="M180 270 H30" stroke="${LB}" stroke-width="22"/><path class="flow" d="M180 270 H35" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="h2"><path d="M780 270 H970" stroke="${LB}" stroke-width="22"/><path class="flow" d="M780 270 H965" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>`,
 labels:[[30,215,'O₂ out',90,262,'start'],[970,215,'H₂ out',880,262,'end'],[30,690,'Water in',90,608,'start'],
         [300,730,'Anode (+)',300,650,'middle'],[650,730,'Cathode (−)',650,650,'middle'],[470,205,'Membrane',470,232,'middle']],
 steps:[['A <b>DC current</b> splits water. At the <b>anode</b>, water gives up oxygen, protons and electrons.',['supply','anode']],
        ['Protons (H⁺) cross the <b>membrane</b>, while electrons travel round the external circuit to the <b>cathode</b>.',['membrane','protons','wire']],
        ['At the cathode they combine into <b>hydrogen</b>. Systems use about <b>50 to 55 kWh</b> per kg.',['cathode','h2']]],
 fact:['2H₂O → 2H₂ + O₂','Minimum cell voltage 1.23 V at 25 °C; practical cells run at 1.7 to 2.0 V.'],
 end:'The colours of hydrogen, alkaline, PEM and solid oxide electrolysers, energy use and a 10 MW plant example.',
 caption:'Water in, hydrogen out: how a PEM electrolyser makes green hydrogen.',
 tags:['#GreenHydrogen','#Electrolysis','#RenewableEnergy','#Hydrogen','#ZentaEngineering']};
})();
