// Video spec for /civil-engineering/shear-force-and-bending-moment/. Facts from the article only.
// The article's worked example: simply supported 6 m beam, UDL 20 kN/m plus 30 kN at midspan, RA = RB = 75 kN.
// Beam x 120 to 880 (126.7 px per m). SFD to scale (1.2 px per kN, axis y 370): 75 at A, 15 / -15 at midspan, -75 at B.
// BMD drawn below the axis on the tension side (1.333 px per kN m): parabolas from 0 to 135 at midspan, exact
// quadratic Bezier with control points at the end tangents (slope 75 kN m per m), kink at the point load.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const xs=[160,240,320,400,600,680,760,840];
BLUE['shear-force-and-bending-moment'] = {
 pill:'CIVIL', title:'How <em>Shear Force and Bending Moment</em> Work',
 svg:`<g class="part" id="load">
  ${xs.map(x=>`<path d="M${x} 75 V138" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>`).join('')}
  <path d="M120 75 H880" stroke="${LB}" stroke-width="4"/>
  <path d="M500 30 V136" stroke="#fff" stroke-width="6" marker-end="url(#ahw)"/>
  <path class="flow" d="${xs.map(x=>`M${x} 75 V132`).join(' ')} M500 30 V130" stroke="#fff" stroke-width="3" style="--p:.8s"/>
  ${t(300,60,'20 kN/m',26)}${t(570,45,'30 kN',26)}</g>
 <g class="part" id="beam"><rect x="120" y="145" width="760" height="30" rx="4" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M120 175 L95 215 H145 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M880 175 L855 205 H905 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/><circle cx="868" cy="213" r="7" fill="${LB}"/><circle cx="892" cy="213" r="7" fill="${LB}"/>
  ${t(60,170,'A',28)}${t(940,170,'B',28)}</g>
 <g class="part" id="react"><path d="M120 272 V222" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/><path d="M880 272 V226" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M120 272 V228 M880 272 V232" stroke="#fff" stroke-width="3" style="--p:.8s"/>
  ${t(60,262,'75 kN',26)}${t(940,262,'75 kN',26)}</g>
 <g class="part" id="sfd"><path d="M120 370 H880" stroke="${LB}" stroke-width="3"/>
  <path d="M120 370 V280 L500 352 V388 L880 460 V370 Z" fill="${TL}" opacity=".85" stroke="#fff" stroke-width="4"/>
  ${t(60,378,'SFD',28,'middle','#7fd3ff')}${t(180,345,'+75',26)}${t(830,420,'-75',26)}</g>
 <g class="part" id="bmd"><path d="M120 520 H880" stroke="${LB}" stroke-width="3"/>
  <path d="M120 520 Q310 670 500 700 Q690 670 880 520 Z" fill="${TL}" opacity=".85" stroke="#fff" stroke-width="4"/>
  ${t(60,528,'BMD',28,'middle','#7fd3ff')}${t(500,742,'135 kN·m',28)}</g>`,
 labels:[[560,310,'Shear changes sign',500,370,'start'],[960,690,'Max moment',505,700,'end']],
 steps:[['Find the <b>reactions</b> first: total load is 20 × 6 + 30 = 150 kN, so RA = RB = <b>75 kN</b>.',['load','beam','react']],
        ['The <b>shear force</b> falls from 75 kN and changes sign at midspan, from 15 kN to -15 kN.',['sfd']],
        ['Where shear changes sign the <b>bending moment</b> peaks: <b>135 kN·m</b> sagging at midspan.',['bmd']]],
 fact:['Mmax = wL²/8 + PL/4','20 × 6² / 8 + 30 × 6 / 4 = 90 + 45 = 135 kN·m'],
 end:'Sign convention, load, shear and moment relations, how to draw the SFD and BMD, and standard beam cases.',
 caption:'How do you draw shear force and bending moment diagrams? Find the reactions, plot V, then M peaks where V changes sign.',
 tags:['#StructuralEngineering','#BendingMoment','#ShearForce','#CivilEngineering','#ZentaEngineering']};
})();
