// Video spec for /ship-resistance-and-powering/. Facts from the article only.
// Side view, bow to the right, ship moving right. Water flows aft along the hull (friction), bow and stern waves
// (residuary), total resistance RT acts aft against the motion. Power goes engine, shaft, propeller.
(()=>{
const txt=(x,y,t,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
BLUE['ship-resistance-and-powering'] = {
 pill:'MARINE', title:'How <em>Ship Resistance</em> Works',
 svg:`<rect x="30" y="372" width="940" height="358" fill="${NV}" opacity=".45"/>
 <g class="part" id="hull"><path d="M110 250 H850 C862 330 845 420 805 480 H270 C248 480 236 455 228 420 L160 398 L110 250 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="140" y="130" width="140" height="120" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="230" y="80" width="34" height="50" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  ${[0,1,2,3,4].map(i=>`<rect x="${330+i*95}" y="196" width="82" height="54" fill="${NV}" stroke="${LB}" stroke-width="2"/>`).join('')}
  <rect x="120" y="402" width="18" height="78" rx="4" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="waves"><path d="M30 372 H150 Q200 345 250 372 T350 372 H680 Q740 372 790 332 Q830 312 860 345 Q900 385 940 372 H970" fill="none" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="engine"><rect x="300" y="390" width="130" height="70" rx="8" fill="${NV}" stroke="#fff" stroke-width="3"/>${txt(365,435,'Engine',26)}
  <path d="M300 438 H182" stroke="${LB}" stroke-width="10"/><path class="flow" d="M300 438 H182" stroke="#fff" stroke-width="4" style="--p:.6s"/>
  <g class="pulse"><ellipse cx="172" cy="438" rx="10" ry="38" fill="#fff"/><circle cx="172" cy="438" r="10" fill="${LB}"/></g></g>
 <g class="part" id="friction">${[520,600,680].map(y=>`<path class="flow" d="M${y===520?790:y===600?830:870} ${y} H${y===520?280:y===600?240:200}" stroke="#fff" stroke-width="${y===520?6:4}" marker-end="url(#ahw)" opacity="${y===520?1:.6}" style="--p:${y===520?.7:y===600?.9:1.1}s"/>`).join('')}</g>
 <g class="part" id="rt"><path d="M965 300 H872" stroke="#F5B800" stroke-width="9" marker-end="url(#ah)"/>${txt(925,282,'R<tspan font-size="20" dy="6">T</tspan>',30)}</g>
 <g class="part" id="speed"><path d="M560 150 H800" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/></g>`,
 labels:[[600,60,'Ship speed V',680,150,'middle'],[880,215,'Wave making',825,318,'middle'],[40,60,'Superstructure',160,130],
         [960,700,'Frictional drag on wetted hull',700,600,'end'],[40,560,'Propeller',165,470]],
 steps:[['Water drags on the wetted hull as <b>frictional resistance</b>; bow and stern waves add <b>residuary resistance</b>.',['friction','waves']],
        ['Total resistance <b>R<sub>T</sub> = ½ ρ S V² C<sub>T</sub></b>, with C<sub>T</sub> = C<sub>F</sub> + C<sub>R</sub> + C<sub>A</sub> and C<sub>F</sub> from the <b>ITTC 1957 line</b>.',['rt','hull']],
        ['Effective power <b>P<sub>E</sub> = R<sub>T</sub> V</b>. Propeller and shaft losses mean the <b>engine</b> must give more.',['engine','speed']]],
 fact:['R<sub>T</sub> ≈ 200 kN at 15 knots','Worked example: P<sub>E</sub> about 1.54 MW, brake power about 2.24 MW, friction about 62 percent.'],
 end:'Resistance components, Froude and Reynolds numbers, the ITTC 1957 line and a worked powering example.',
 caption:'Why does a ship need such a big engine? Frictional and wave resistance, the ITTC 1957 line and effective power.',
 tags:['#ShipResistance','#NavalArchitecture','#MarineEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
