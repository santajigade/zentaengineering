// Video spec for /underground-mine-development/. Facts from the article only.
BLUE['underground-mine-development'] = {
 pill:'MINING', title:'How <em>Underground Mine Development</em> Works',
 svg:`<g class="part" id="rock"><rect x="30" y="130" width="940" height="600" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M30 130 H970" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="ore"><path d="M640 230 H740 L820 700 H720 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="headframe"><path d="M160 130 L200 44 L240 130" fill="none" stroke="${LB}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="200" cy="50" r="14" fill="${NV}" stroke="#fff" stroke-width="4"/></g>
 <g class="part" id="shaft"><rect x="180" y="130" width="40" height="560" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M200 670 V70" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="levels"><rect x="220" y="320" width="540" height="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="220" y="540" width="580" height="20" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M560 550 H370" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:1s"/></g>
 <g class="part" id="raise"><rect x="420" y="340" width="16" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="orepass"><rect x="560" y="340" width="18" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M569 345 V530" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.6s"/></g>
 <g class="part" id="crusher"><rect x="240" y="590" width="130" height="50" rx="6" fill="none" stroke="#fff" stroke-width="4"/>
  <text x="305" y="624" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="24">CRUSHER</text></g>
 <g class="part" id="decline"><path d="M800 550 L960 130" stroke="${LB}" stroke-width="26"/><path d="M800 550 L960 130" stroke="${NV}" stroke-width="16"/>
  <path class="flow" d="M806 535 L952 152" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1s"/></g>`,
 labels:[[260,80,'Headframe',215,60,'start'],[480,290,'Level',480,320,'middle'],[320,450,'Raise',420,440,'middle'],
         [600,640,'Ore pass',569,560,'start'],[640,705,'Orebody',730,660,'end'],[840,620,'Decline',806,545,'start'],[900,95,'Portal',955,132,'end']],
 steps:[['Access is a <b>shaft</b> or a <b>decline</b>. Every mine needs at least two connections to the surface.',['shaft','headframe','decline']],
        ['<b>Levels</b> run off the shaft to the ore. A <b>raise</b> links levels and an <b>ore pass</b> drops rock by gravity.',['levels','raise','orepass']],
        ['Ore is <b>crushed</b> and <b>hoisted</b> in skips, while trucks climb a decline, usually at 1:7 or 1:8.',['crusher','shaft','decline']]],
 fact:['240 m ÷ 0.15 = 1,600 m','A minus 15 percent ramp runs 6.7 times the length of a 240 m shaft.'],
 end:'Shaft vs decline vs adit, development openings, a 240 m access example and a planning checklist.',
 caption:'How does a mine reach its orebody? Shafts, declines, levels and ore passes in 22 seconds.',
 tags:['#MiningEngineering','#UndergroundMining','#MineDevelopment','#EngineeringStudents','#ZentaEngineering']};
