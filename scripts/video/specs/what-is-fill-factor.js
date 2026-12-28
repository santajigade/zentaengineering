// Video spec for /what-is-fill-factor/. Facts from the article only.
// I-V curve of an ideal diode cell, Voc = 0.65 V at 25 C, with the Voc x Isc box (dashed) and the Vmp x Imp box (shaded) touching the maximum power point.
BLUE['what-is-fill-factor'] = {
 pill:'RENEWABLE', title:'How the <em>Fill Factor</em> of a Solar Cell Works',
 svg:`<g class="part" id="axes"><path d="M80 60 V640 H950" fill="none" stroke="${LB}" stroke-width="4"/>
  <text x="460" y="700" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">Cell voltage</text>
  <text x="66" y="128" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">Isc</text>
  <text x="841" y="676" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">Voc</text></g>
 <g class="part" id="big"><rect x="80" y="120.0" width="761.4" height="520.0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/></g>
 <g class="part" id="small"><rect x="80" y="142.5" width="666.9" height="497.5" fill="${TL}" fill-opacity="0.55" stroke="${LB}" stroke-width="3"/>
  <text x="413" y="420" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="34">Vmp × Imp</text>
  <text x="747" y="676" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">Vmp</text></g>
 <g class="part" id="curve"><path d="M80.0 120.0 L138.6 120.0 L197.1 120.0 L255.7 120.0 L314.3 120.0 L372.9 120.0 L431.4 120.0 L490.0 120.0 L548.6 120.0 L607.1 120.2 L665.7 121.5 L689.1 123.3 L695.0 124.0 L700.9 124.9 L706.7 125.9 L712.6 127.2 L718.4 128.7 L724.3 130.6 L730.1 132.9 L736.0 135.7 L741.9 139.0 L747.7 143.1 L753.6 148.1 L759.4 154.1 L765.3 161.4 L771.1 170.3 L777.0 181.1 L782.9 194.3 L788.7 210.2 L794.6 229.6 L800.4 253.2 L806.3 281.8 L812.1 316.5 L818.0 358.7 L823.9 410.0 L829.7 472.3 L835.6 548.0 L841.4 640.0" fill="none" stroke="${LB}" stroke-width="7"/>
  <path class="flow" d="M80.0 120.0 L138.6 120.0 L197.1 120.0 L255.7 120.0 L314.3 120.0 L372.9 120.0 L431.4 120.0 L490.0 120.0 L548.6 120.0 L607.1 120.2 L665.7 121.5 L689.1 123.3 L695.0 124.0 L700.9 124.9 L706.7 125.9 L712.6 127.2 L718.4 128.7 L724.3 130.6 L730.1 132.9 L736.0 135.7 L741.9 139.0 L747.7 143.1 L753.6 148.1 L759.4 154.1 L765.3 161.4 L771.1 170.3 L777.0 181.1 L782.9 194.3 L788.7 210.2 L794.6 229.6 L800.4 253.2 L806.3 281.8 L812.1 316.5 L818.0 358.7 L823.9 410.0 L829.7 472.3 L835.6 548.0 L841.4 640.0" fill="none" stroke="#fff" stroke-width="3" style="--p:1.4s"/></g>
 <g class="part" id="mpp"><g class="pulse"><circle cx="746.9" cy="142.5" r="16" fill="#F5B800" stroke="#fff" stroke-width="3"/></g></g>`,
 labels:[[300,270,'I-V curve',300,120,'middle'],[560,520,'Ideal FF about 0.84',560,560,'middle'],[440,70,'Maximum power point',733,132,'middle'],[880,70,'Voc × Isc',841,120,'middle']],
 steps:[['The <b>fill factor</b> is maximum power divided by <b>Voc × Isc</b>, the dashed box around the I-V curve.',['curve','big']],
        ['The shaded box is the largest rectangle under the curve, with its corner on the <b>maximum power point</b>.',['small','mpp']],
        ['A higher <b>Voc</b> allows a squarer curve: ideal FF is <b>0.83</b> for commercial and <b>0.85</b> for lab silicon.',['curve','mpp']]],
 fact:['FF = Vmp × Imp / (Voc × Isc)','Typical crystalline silicon cells measure 0.75 to 0.80.'],
 end:'The two rectangle picture, Green\'s formula, a 0.65 V cell worked to 19.1 % and a check for measured values.',
 caption:'What is the fill factor of a solar cell? The two rectangles under the I-V curve in 22 seconds.',
 tags:['#SolarCell','#SolarPV','#RenewableEnergy','#EngineeringStudents','#ZentaEngineering']};
