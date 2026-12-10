// Video spec for /environmental-engineering/landfill-design/. Facts from the article only.
// Cross section of a lined cell: compacted clay with a geomembrane on top (composite liner), drainage layer and
// perforated pipe at the base falling to a sump, leachate pumped up a side riser to treatment. Rain percolates
// down through the waste (leachate), landfill gas rises up the vertical well to the header and flare.
// Final cover on top, groundwater monitoring well outside the liner, water table below the base.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const xl=y=>130+(y-250)*(150/340), xr=y=>790-(y-250)*(150/340);
let lifts='';for(const y of [340,430,515])lifts+=`M${xl(y).toFixed(0)} ${y}H${xr(y).toFixed(0)}`;
BLUE['landfill-design'] = {
 pill:'ENVIRONMENTAL', title:'How <em>Landfill Design</em> Works',
 svg:`<g class="part" id="ground"><path d="M20 250H70M850 250H980" stroke="#c98a3a" stroke-width="5"/>
  <path d="M20 700H980" stroke="${LB}" stroke-width="3" stroke-dasharray="14 10"/>${t(975,690,'Water table',24,'end',LB)}</g>
 <g class="part" id="liner"><path d="M70 250L255 668H665L850 250H810L645 630H275L110 250Z" fill="#8a5a2b" stroke="${LB}" stroke-width="3"/>
  <path d="M110 250L275 630H645L810 250" fill="none" stroke="#fff" stroke-width="6"/></g>
 <g class="part" id="waste"><path d="M130 250L280 590H640L790 250Z" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path d="${lifts}" stroke="${LB}" stroke-width="3" stroke-dasharray="12 8"/>${t(300,395,'Waste',28)}</g>
 <g class="part" id="leach"><path d="M120 250L277 612H643L800 250" fill="none" stroke="${TL}" stroke-width="16" stroke-opacity=".7"/>
  <path class="flow" d="M230 330V560M380 300V560M540 300V560M690 330V560" stroke="#ff8a50" stroke-width="4" style="--p:1.4s" marker-end="url(#ah)"/>
  <path class="flow" d="M290 612H636L770 300V210H880" fill="none" stroke="#fff" stroke-width="7" style="--p:1s" marker-end="url(#ahw)"/>
  <circle cx="636" cy="612" r="12" fill="#ff8a50" stroke="#fff" stroke-width="3"/>
  <rect x="890" y="160" width="90" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(935,205,'Treat',24)}</g>
 <g class="part" id="cover"><path d="M110 250Q460 120 810 250Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M150 238Q460 140 770 238" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/>
  <path class="flow" d="M540 105V170M620 105V178M700 110V190" stroke="${LB}" stroke-width="4" style="--p:1s" marker-end="url(#ah)"/></g>
 <g class="part" id="gas"><path class="flow" d="M460 570V80H700" fill="none" stroke="#F5B800" stroke-width="8" style="--p:.9s" marker-end="url(#ah)"/>
  <rect x="705" y="45" width="120" height="70" rx="8" fill="${NV}" stroke="#F5B800" stroke-width="4"/>${t(765,90,'Flare',26)}</g>
 <g class="part" id="mon"><rect x="28" y="180" width="22" height="550" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect class="pulse" x="31" y="680" width="16" height="45" fill="${LB}"/></g>`,
 labels:[[20,50,'Monitoring well',39,190,'start'],[230,725,'Composite liner',200,560,'middle'],[540,725,'Leachate pipe',560,612,'middle'],
         [440,120,'Gas well',458,150,'end']],
 steps:[['Waste sits on a <b>composite liner</b>: an HDPE geomembrane in direct contact with low permeability clay.',['liner','waste']],
        ['Rain that percolates becomes <b>leachate</b>. Drains and pipes keep its head on the liner below 30 cm.',['leach','cover']],
        ['Wells and a blower pull <b>landfill gas</b>, about half methane, to a flare. A final cover caps the top.',['gas','cover']]],
 fact:['Q = k × i × A','A clay only liner leaks about 1.3 m³ a day per hectare at 30 cm head.'],
 end:'Siting, composite liners, leachate and gas control, daily and final cover, monitoring and a liner leakage example.',
 caption:'Landfill design: composite liner, leachate collection, gas wells and a final cover that keep waste isolated.',
 tags:['#Landfill','#SolidWaste','#EnvironmentalEngineering','#Leachate','#ZentaEngineering']};
})();
