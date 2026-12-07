// Video spec for /safety-engineering/types-of-fire-detectors/. Facts from the article only.
// Room section. Left: optical smoke chamber (enlarged cutaway) on the ceiling: LED beam crosses the chamber, misses the photodiode,
// smoke from a smouldering fire rises into the chamber and scatters light onto the photodiode. Middle: ceiling heat detector with the hot plume
// rising from a flame. Right: IR3 flame detector on the wall, flame radiation travels flame -> detector.
(()=>{
const txt=(x,y,t,s=28,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const OR='#ff8a70';
BLUE['types-of-fire-detectors'] = {
 pill:'SAFETY', title:'How a <em>Fire Detector</em> Works',
 svg:`<g class="part" id="room"><path d="M30 40 H970 M30 730 H970 M970 40 V730" stroke="${LB}" stroke-width="6" fill="none"/>
  <path d="M30 40 H970" stroke="${LB}" stroke-width="14" opacity=".35"/></g>
 <g class="part" id="optical"><rect x="40" y="50" width="380" height="270" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M60 320 v-22 M100 320 v-22 M140 320 v-22 M180 320 v-22 M280 320 v-22 M320 320 v-22 M360 320 v-22 M400 320 v-22" stroke="${LB}" stroke-width="4"/>
  <rect x="62" y="150" width="46" height="40" rx="6" fill="#F5B800" stroke="#fff" stroke-width="3"/>${txt(85,226,'LED',24)}
  <path d="M110 170 H370" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M112 170 H366" stroke="#fff" stroke-width="3" style="--p:.7s"/>
  <rect x="372" y="140" width="34" height="60" fill="#0b2545" stroke="${LB}" stroke-width="3"/>
  <path d="M205 172 L238 238 M250 172 L248 236" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" class="flow" style="--p:.7s"/>
  <rect x="215" y="242" width="60" height="30" rx="5" fill="${TL}" stroke="#fff" stroke-width="3"/>
  ${[[205,178],[250,180],[180,214],[300,200],[150,230]].map(([x,y])=>`<g class="pulse"><circle cx="${x}" cy="${y}" r="8" fill="#cfd6de"/></g>`).join('')}
  ${txt(230,105,'Optical smoke',28)}</g>
 <g class="part" id="smoke"><rect x="135" y="660" width="190" height="60" rx="8" fill="#5b4a3f" stroke="${LB}" stroke-width="3"/>${txt(230,700,'Smouldering',24)}
  <path d="M200 655 C180 590 250 560 220 500 S240 400 210 340" fill="none" stroke="#cfd6de" stroke-width="16" opacity=".55"/>
  <path class="flow" d="M200 655 C180 590 250 560 220 500 S240 400 210 340" fill="none" stroke="#fff" stroke-width="4" style="--p:1.4s"/>
  <path d="M260 655 C280 590 230 560 255 480 S230 400 250 340" fill="none" stroke="#cfd6de" stroke-width="12" opacity=".45"/>
  <path class="flow" d="M260 655 C280 590 230 560 255 480 S230 400 250 340" fill="none" stroke="#fff" stroke-width="3" style="--p:1.6s"/></g>
 <g class="part" id="heat"><path d="M500 46 H640 V80 Q640 120 570 120 Q500 120 500 80 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <circle cx="570" cy="132" r="12" fill="#F5B800" stroke="#fff" stroke-width="3"/>
  ${txt(570,92,'Heat',26)}</g>
 <g class="part" id="flame"><g class="pulse"><path d="M640 725 C590 690 600 640 630 600 C640 640 655 630 650 580 C690 610 720 650 700 725 Z" fill="${OR}" stroke="#F5B800" stroke-width="4"/>
  <path d="M650 725 C630 700 640 675 655 655 C665 680 680 690 675 725 Z" fill="#F5B800"/></g>
  <path d="M610 590 C560 450 520 300 505 150 H635 C650 300 680 450 690 590 Z" fill="${OR}" opacity=".22"/>
  ${['M630 580 C600 450 560 300 545 152','M650 580 C640 450 600 300 590 152','M670 580 C665 450 630 300 625 152'].map(d=>`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>`).join('')}
</g>
 <g class="part" id="irdet"><rect x="870" y="140" width="96" height="110" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <circle cx="872" cy="230" r="24" fill="${TL}" stroke="#fff" stroke-width="3"/>
  ${txt(918,192,'IR3',26)}
  ${[[700,610,852,246],[690,630,852,256],[720,620,856,250]].map(([x1,y1,x2,y2])=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#F5B800" stroke-width="3" class="flow" style="--p:.5s"/>`).join('')}</g>`,
 labels:[[330,420,'Photodiode',260,276,'start'],[370,560,'Smoke',255,560,'start'],
         [740,120,'57 to 90 °C',584,128,'start'],[880,470,'4.3 µm IR',790,435,'middle'],[840,690,'Flame',712,680,'end']],
 steps:[['In an <b>optical</b> smoke detector, smoke particles scatter <b>LED</b> light onto a <b>photodiode</b>.',['optical','smoke']],
        ['A <b>heat detector</b> alarms at a set point of about <b>57 to 90 °C</b>, or on a fast rate of rise.',['heat','flame']],
        ['A <b>flame detector</b> senses flame radiation, such as the CO₂ band near <b>4.3 µm</b>, very fast.',['irdet','flame']]],
 fact:['Point smoke: 7.5 m radius','BS 5839 flat ceiling coverage; point heat detectors about 5.3 m.'],
 end:'Optical, ionisation, beam, aspirating, heat, flame and multi-sensor detectors, with siting and a five area example.',
 caption:'Smoke, heat or flame? How fire detectors sense a fire and where each type belongs.',
 tags:['#FireDetection','#FireSafety','#SafetyEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
