// Video spec for /instrumentation-control/thermocouple-vs-rtd/. Facts from the article only.
// Left: thermocouple, two dissimilar wires from the hot junction in the process to the instrument (cold junction, CJC).
// Right: 4-wire RTD, platinum element; current leads (outer) carry I, sense leads (inner) measure V.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['thermocouple-vs-rtd'] = {
 pill:'INSTRUMENTATION', title:'How a <em>Thermocouple vs RTD</em> Works',
 svg:`<g class="part" id="heads">${T(230,60,'THERMOCOUPLE',34)}${T(760,60,'4-WIRE RTD',34)}<path d="M500 40V720" stroke="${LB}" stroke-width="2.5" stroke-dasharray="8 8"/></g>
 <g class="part" id="tc"><path d="M40 160H220V580H40Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(130,205,'PROCESS',26,'middle',LB)}
  <path d="M170 366L340 250" stroke="#ff8a80" stroke-width="9" fill="none"/><path d="M170 384L340 500" stroke="${LB}" stroke-width="9" fill="none"/>
  <path class="flow" d="M170 366L340 250" stroke="#fff" stroke-width="3" fill="none"/><path class="flow" d="M170 384L340 500" stroke="#fff" stroke-width="3" fill="none"/>
  <circle class="pulse" cx="168" cy="375" r="16" fill="#F5B800"/>${T(270,280,'A',28,'middle','#ff8a80')}${T(270,490,'B',28,'middle',LB)}</g>
 <g class="part" id="tcbox"><path d="M340 210H470V540H340Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${T(405,365,'mV',34)}${T(405,410,'+ CJC',28)}</g>
 <g class="part" id="rtd"><path d="M520 160H700V580H520Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(610,205,'PROCESS',26,'middle',LB)}
  <path d="M580 240L640 262L580 284L640 306L580 328L640 350L580 372L640 394L580 416L640 438L580 460L610 470" stroke="#fff" stroke-width="7" fill="none"/></g>
 <g class="part" id="leads"><path d="M580 240L760 190H860" stroke="#ff8a80" stroke-width="7" fill="none"/><path d="M610 470L760 560H860" stroke="#ff8a80" stroke-width="7" fill="none"/>
  <path class="flow" d="M860 190H760L580 240" stroke="#fff" stroke-width="3" fill="none"/><path class="flow" d="M610 470L760 560H860" stroke="#fff" stroke-width="3" fill="none"/>
  <path d="M640 262L780 290H860" stroke="${LB}" stroke-width="6" fill="none"/><path d="M640 438L780 452H860" stroke="${LB}" stroke-width="6" fill="none"/></g>
 <g class="part" id="rbox"><path d="M860 150H970V600H860Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>${T(915,250,'I',34,'middle','#ff8a80')}${T(915,385,'V',34)}${T(915,520,'R=V/I',24)}</g>`,
 labels:[[130,660,'Hot junction',168,392,'middle'],[375,650,'Cold junction',405,540,'middle'],[690,700,'Pt100 element',610,472,'middle'],[760,130,'Current leads',760,190,'middle'],[870,650,'Sense leads',800,455,'middle']],
 steps:[['A <b>thermocouple</b> makes millivolts from the temperature difference between its <b>hot and cold junctions</b>.',['tc','tcbox']],
        ['An <b>RTD</b> is a platinum element whose <b>resistance rises</b> with temperature: a Pt100 is 100.0 Ω at 0 °C.',['rtd']],
        ['With <b>4 wires</b>, two carry the <b>current</b> and two sense the <b>voltage</b>, so lead resistance drops out.',['leads','rbox']]],
 fact:['Class A at 200 °C: ±0.55 °C','But 1.0 Ω of 2-wire leads adds 2.6 °C to a Pt100 reading.'],
 end:'Ranges, IEC 60751 classes, response, drift, wiring and a five minute selection table.',
 caption:'Thermocouple or RTD? One makes a voltage, the other changes resistance, and the wiring can cost you more accuracy than the sensor.',
 tags:['#Thermocouple','#RTD','#Pt100','#Instrumentation','#ZentaEngineering']};
})();
