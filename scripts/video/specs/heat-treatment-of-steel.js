// Video spec for /heat-treatment-of-steel/. Facts from the article only.
// Schematic temperature against time (not to scale): heat above A1 (727 °C) into austenite and hold, then
// furnace cool (annealing), air cool (normalizing), or quench to martensite then temper below A1 and cool.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const heat='M90 670 L250 150 H350', ann='M350 150 Q720 170 965 560', nor='M350 150 Q450 420 620 670',
      qu='M350 150 L385 670 H660', te='M660 670 L710 500 H820 L870 670 H965';
const fl=(d,p)=>`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" style="--p:${p}"/>`;
BLUE['heat-treatment-of-steel'] = {
 pill:'MATERIALS', title:'How <em>Heat Treatment of Steel</em> Works',
 svg:`<g class="part" id="axes"><path d="M80 40 V690 H970" fill="none" stroke="${LB}" stroke-width="4"/>
  ${txt(530,732,'Time',26)}<text x="52" y="370" text-anchor="middle" transform="rotate(-90 52 370)" fill="#fff" font-family="Open Sans" font-weight="800" font-size="26">Temperature</text></g>
 <g class="part" id="a1"><path d="M80 300 H970" stroke="#cfe6f5" stroke-width="3" stroke-dasharray="12 9"/>${txt(965,334,'A1 727 °C',26,'end','#cfe6f5')}</g>
 <g class="part" id="heat"><path d="${heat}" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>${txt(300,128,'Austenite',26)}</g>
 <g class="part" id="anneal"><path d="${ann}" fill="none" stroke="${TL}" stroke-width="8"/>${fl(ann,'2s')}</g>
 <g class="part" id="norm"><path d="${nor}" fill="none" stroke="${LB}" stroke-width="8"/>${fl(nor,'1.4s')}</g>
 <g class="part" id="quench"><path d="${qu}" fill="none" stroke="#F5B800" stroke-width="8" stroke-linejoin="round"/>${fl(qu,'0.8s')}${txt(480,655,'Martensite',24)}</g>
 <g class="part" id="temper"><path d="${te}" fill="none" stroke="#ff8a7a" stroke-width="8" stroke-linejoin="round"/>${fl(te,'1.2s')}</g>`,
 labels:[[880,238,'Anneal',690,262,'middle'],[500,345,'Normalize',467,415,'start'],[345,600,'Quench',378,570,'end'],[765,462,'Temper',765,500,'middle']],
 steps:[['Steel is heated above the critical temperature into <b>austenite</b> and held until it is uniform.',['heat','a1']],
        ['Cooling rate decides: furnace cool <b>anneals</b>, still air <b>normalizes</b>, a fast <b>quench</b> forms hard martensite.',['anneal','norm','quench']],
        ['Brittle martensite is then <b>tempered</b>: reheated below A1, at 150 to 650 °C, to restore toughness.',['temper']]],
 fact:['A1 = 727 °C','About 0.6% C or more quenches to around 60 to 65 HRC.'],
 end:'Annealing, normalizing, hardening, tempering, case hardening, TTT diagrams and a full route for a shaft.',
 caption:'Same steel, soft or hard: how annealing, quenching and tempering change its properties.',
 tags:['#HeatTreatment','#Steel','#Metallurgy','#MaterialsEngineering','#ZentaEngineering']};
})();
