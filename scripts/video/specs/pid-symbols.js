// Video spec for /pid-symbols/. Facts from the article only.
BLUE['pid-symbols'] = {
 pill:'CHEMICAL', title:'How <em>P&amp;ID Symbols</em> Work',
 svg:`<g class="part" id="vessel"><rect x="40" y="160" width="120" height="300" rx="50" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="100" y="320" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">V-101</text></g>
 <g class="part" id="line"><path d="M100 460 V560 H258" fill="none" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M100 464 V560 H254" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path d="M322 560 V420 H950" fill="none" stroke="${LB}" stroke-width="8" marker-end="url(#ah)"/>
  <path class="flow" d="M322 556 V420 H940" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path d="M170 540 L210 580 V540 L170 580 Z" fill="${NV}" stroke="#fff" stroke-width="3"/>
  <path d="M410 392 V448 M430 392 V448" stroke="#fff" stroke-width="5"/></g>
 <g class="part" id="pump"><circle cx="290" cy="560" r="32" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M270 586 L256 610 H324 L310 586" fill="none" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="ft"><path d="M420 392 V338" stroke="#fff" stroke-width="3"/>
  <circle class="pulse" cx="420" cy="300" r="38" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="420" y="296" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="22">FT</text>
  <text x="420" y="322" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="600" font-size="18">101</text></g>
 <g class="part" id="fic"><rect x="540" y="110" width="80" height="80" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <circle cx="580" cy="150" r="40" fill="none" stroke="${LB}" stroke-width="4"/><path d="M540 150 H620" stroke="${LB}" stroke-width="4"/>
  <text x="580" y="142" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="20">FIC</text>
  <text x="580" y="176" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="600" font-size="18">101</text></g>
 <g class="part" id="sig"><path d="M458 300 H500 V150 H540" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="12 9"/>
  <path d="M620 150 H840 V262" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="12 9"/>
  <path d="M802 300 H720 V350" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="M746 312 L758 288 M762 312 L774 288" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M458 300 H500 V150 H540 M620 150 H840 V262 M802 300 H720 V350" fill="none" stroke="#fff" stroke-width="2" style="--p:1.4s"/></g>
 <g class="part" id="fy"><circle cx="840" cy="300" r="38" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="840" y="296" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="22">FY</text>
  <text x="840" y="322" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="600" font-size="18">101</text></g>
 <g class="part" id="valve"><path d="M690 380 A30 30 0 0 1 750 380 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M720 380 V420" stroke="#fff" stroke-width="4"/>
  <path d="M690 400 L750 440 V400 L690 440 Z" fill="${NV}" stroke="#fff" stroke-width="3"/>
  <text x="680" y="378" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="800" font-size="22">FC</text></g>`,
 labels:[[100,120,'Vessel',100,158,'middle'],[290,690,'Pump P-101',290,612,'middle'],[420,520,'Orifice FE-101',420,450,'middle'],[420,215,'Transmitter',420,260,'middle'],[580,70,'DCS controller',580,108,'middle'],[870,390,'I/P converter',850,340,'middle'],[770,575,'Control valve FV-101',720,442,'middle']],
 steps:[['A <b>heavy solid line</b> is process piping. Here fluid runs from V-101 through pump P-101 to E-101.',['vessel','line','pump']],
        ['The <b>bubble</b> shows device and location: FT&#8209;101 is in the field, FIC&#8209;101 is a DCS function.',['ft','fic']],
        ['A <b>dashed</b> line is an electric signal; hash marks mean <b>pneumatic</b>. FY&#8209;101 drives fail closed FV&#8209;101.',['sig','fy','valve']]],
 fact:['3"-P-1001-A1A','A line number gives nominal size, fluid service, sequence number and piping class.'],
 end:'Instrument bubbles, signal lines, valves, actuators, equipment symbols and a worked line decoding example.',
 caption:'How do you read P&ID symbols? Instrument bubbles, signal lines, control valves and line numbers explained in 22 seconds.',
 tags:['#PID','#ChemicalEngineering','#ProcessEngineering','#Instrumentation','#ZentaEngineering']};
