// Video spec for /environmental-engineering/wet-scrubber-working-principle/. Facts from the article only.
// Counter-current packed tower: dirty gas enters below the packing and rises through the wet packed bed,
// the distributor and the chevron mist eliminator, then leaves at the top. Liquid is sprayed from the distributor,
// trickles down the packing to the sump, and the recirculation pump returns it to the distributor.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
let pack='';for(let r=0;r<5;r++)for(let c=0;c<5;c++){const x=378+c*38+(r%2)*19,y=268+r*42;pack+=`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${LB}" stroke-width="4"/>`;}
let chev='';for(let i=0;i<9;i++){const x=352+i*24;chev+=`<path d="M${x} 112l12 14l-12 14l12 14" fill="none" stroke="${LB}" stroke-width="4"/>`;}
let drops='';for(let i=0;i<5;i++){const x=385+i*40;drops+=`<path class="flow" d="M${x} 205V500" stroke="${TL}" stroke-width="6" fill="none" style="--p:${(1+i*.07).toFixed(2)}s"/>`;}
BLUE['wet-scrubber-working-principle'] = {
 pill:'ENVIRONMENTAL', title:'How a <em>Wet Scrubber</em> Works',
 svg:`<g class="part" id="tower"><path d="M330 90H570V700H330Z" fill="${NV}" stroke="${LB}" stroke-width="6"/><path d="M420 90V40H480V90" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <path d="M30 520H330M30 590H330" stroke="${LB}" stroke-width="6"/><path d="M330 610H570V700H330Z" fill="${TL}" opacity=".85"/>
  <path d="M340 490H560" stroke="#fff" stroke-width="5" stroke-dasharray="14 8"/></g>
 <g class="part" id="mist">${chev}</g>
 <g class="part" id="bed">${pack}</g>
 <g class="part" id="dist"><path d="M570 195H360" stroke="#fff" stroke-width="7"/>${[380,425,470,515].map(x=>`<path d="M${x-10} 197h20l-10 16z" fill="#fff"/>`).join('')}</g>
 <g class="part" id="liquid">${drops}</g>
 <g class="part" id="gas"><path class="flow" d="M40 555H300" stroke="#fff" stroke-width="7" fill="none" marker-end="url(#ahw)" style="--p:.9s"/>
  <path class="flow" d="M450 560V30" stroke="#fff" stroke-width="7" fill="none" marker-end="url(#ahw)" style="--p:.9s" opacity=".9"/></g>
 <g class="part" id="recirc"><path d="M570 680H760V195H570" stroke="${LB}" stroke-width="14" fill="none" opacity=".5"/>
  <path class="flow" d="M570 680H760V195H582" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <circle cx="760" cy="560" r="42" fill="${TL}" stroke="${LB}" stroke-width="5"/><g transform="translate(760 560)"><g class="spin-ccw"><path d="M0-28V28M-28 0H28" stroke="#fff" stroke-width="6"/></g></g></g>`,
 labels:[[30,140,'Mist eliminator',350,140,'start'],[30,330,'Packed bed',375,330,'start'],[30,470,'Dirty gas in',120,555,'start'],[620,52,'Clean gas out',450,60,'start'],[800,300,'Distributor',580,195,'start'],[30,665,'Sump',345,660,'start'],[970,728,'Recirculation pump',790,590,'end']],
 steps:[['Dirty gas rises through the wet <b>packed bed</b> while scrubbing liquid trickles down: <b>counter-current</b> contact.',['gas','bed','liquid']],
        ['Pollutants such as <b>HCl</b> and <b>SO2</b> dissolve and react in the liquid film on the packing.',['bed','liquid']],
        ['The <b>mist eliminator</b> catches droplets, and a <b>pump</b> returns sump liquid to the distributor.',['mist','recirc','dist']]],
 fact:['η = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub>','800 to 20 mg/m³ of HCl is 97.5% removal.'],
 end:'Working principle, packed tower parts, five scrubber types and design equations with an HCl example.',
 caption:'Gas up, liquid down: how a packed tower wet scrubber removes HCl, SO2 and dust.',
 tags:['#WetScrubber','#AirPollutionControl','#EnvironmentalEngineering','#FGD','#ZentaEngineering']};
})();
