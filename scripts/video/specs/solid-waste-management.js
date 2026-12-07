// Video spec for /environmental-engineering/solid-waste-management/. Facts from the article only.
// Flow: segregated bins at source -> collection truck (drives right, wheels turn clockwise) -> recycling (MRF) and compost/biogas -> residue to a sanitary landfill.
// Landfill cutaway: clay and HDPE liner, waste layers with daily cover, final cap, rain percolates down, leachate drains to the base pipe and is pumped out, gas rises to the gas well.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wheel=(cx,cy)=>`<g transform="translate(${cx} ${cy})"><g class="spin-cw" style="--p:.8s"><circle r="22" fill="${NV}" stroke="#fff" stroke-width="5"/><path d="M-16 0 H16 M0 -16 V16" stroke="#fff" stroke-width="4"/></g></g>`;
BLUE['solid-waste-management'] = {
 pill:'ENVIRONMENTAL', title:'How <em>Solid Waste Management</em> Works',
 svg:`<g class="part" id="house"><path d="M70 120 L180 40 L290 120 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="95" y="120" width="170" height="105" fill="${NV}" stroke="${LB}" stroke-width="5"/><rect x="160" y="160" width="40" height="65" fill="${TL}"/></g>
 <g class="part" id="bins"><rect x="30" y="240" width="90" height="90" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(75,295,'Wet',24)}
  <rect x="135" y="240" width="90" height="90" rx="8" fill="#2f7fd0" stroke="${LB}" stroke-width="4"/>${t(180,295,'Dry',24)}
  <rect x="240" y="240" width="90" height="90" rx="8" fill="#d9534f" stroke="${LB}" stroke-width="4"/>
  <path d="M285 258 L308 304 H262 Z" fill="none" stroke="#fff" stroke-width="4"/><path d="M285 274 V290" stroke="#fff" stroke-width="4"/><circle cx="285" cy="297" r="2.5" fill="#fff"/>
  <path d="M340 250 H392" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M340 250 H386" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="truck"><rect x="400" y="180" width="160" height="90" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M560 205 H610 L635 235 V270 H560 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="M572 213 H604 L620 233 H572 Z" fill="#7fd3ff" opacity=".6"/>
  ${wheel(440,280)}${wheel(520,280)}${wheel(605,280)}</g>
 <g class="part" id="mrf"><rect x="700" y="40" width="260" height="120" rx="10" fill="#2f7fd0" stroke="${LB}" stroke-width="4"/>${t(830,92,'Recycling',26)}${t(830,128,'(MRF)',24)}
  <path d="M590 175 V100 H692" stroke="${LB}" stroke-width="5" fill="none" marker-end="url(#ah)"/><path class="flow" d="M590 175 V100 H686" stroke="#fff" stroke-width="3" fill="none"/></g>
 <g class="part" id="compost"><rect x="700" y="190" width="260" height="110" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(830,238,'Compost',26)}${t(830,274,'and biogas',24)}
  <path d="M640 245 H692" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M640 245 H686" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="residue"><path d="M900 300 V425 L822 458" stroke="#F5B800" stroke-width="6" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M900 300 V425 L828 455" stroke="#fff" stroke-width="3" fill="none"/></g>
 <g class="part" id="ground"><rect x="30" y="470" width="940" height="265" fill="${NV}" opacity=".55"/><path d="M30 470 H970" stroke="${LB}" stroke-width="4"/>
  <path d="M230 470 L335 720 H705 L810 470" fill="#3a2a1a" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="waste"><path d="M250 470 L350 705 H690 L790 470 Q520 330 250 470 Z" fill="${TL}" opacity=".85"/>
  <path d="M290 520 H750 M316 580 H724 M341 640 H699" stroke="${NV}" stroke-width="8"/></g>
 <g class="part" id="liner"><path d="M250 470 L350 705 H690 L790 470" stroke="#F5B800" stroke-width="7" fill="none"/></g>
 <g class="part" id="cap"><path d="M250 470 Q520 330 790 470" stroke="#5cb85c" stroke-width="12" fill="none"/></g>
 <g class="part" id="rain"><path d="M350 360 V400" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/><path d="M395 355 V393" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M350 360 V396 M395 355 V389" stroke="#fff" stroke-width="2" style="--p:.6s"/></g>
 <g class="part" id="leachate"><path d="M360 697 H690 L770 505 H870" stroke="#fff" stroke-width="10" fill="none"/><path d="M868 505 H915" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>
  <path class="flow" d="M360 697 H690 L770 505 H870" stroke="#d9534f" stroke-width="4" fill="none" style="--p:.9s"/></g>
 <g class="part" id="gas"><rect x="613" y="400" width="14" height="260" fill="#fff" stroke="${LB}" stroke-width="2"/>
  <path class="flow" d="M620 655 V405" stroke="${TL}" stroke-width="5" style="--p:.7s"/>
  <path class="pulse" d="M620 350 Q640 375 628 398 H612 Q600 375 620 350 Z" fill="#F5B800" stroke="#fff" stroke-width="2"/></g>
 <g class="part" id="mwell"><rect x="934" y="445" width="14" height="255" fill="#fff" stroke="${LB}" stroke-width="2"/><rect x="926" y="440" width="30" height="12" fill="${LB}"/></g>
`,
 labels:[[480,150,'Truck',480,180,'middle'],[300,385,'Hazardous',285,330,'end'],[230,448,'Final cap',272,440,'end'],
  [270,565,'HDPE liner',292,568,'end'],[300,645,'Daily cover',360,640,'end'],[330,738,'Leachate pipe',420,697,'end'],
  [660,372,'Landfill gas',628,380,'start'],[960,746,'Monitoring well',941,700,'end']],
 steps:[['Homes <b>segregate</b> wet, dry and hazardous waste at source, the most effective step for recovery.',['bins','house']],
        ['Trucks take dry waste to <b>recycling</b>, and wet waste is <b>composted</b> or digested to biogas.',['truck','mrf','compost']],
        ['Only the <b>residue</b> goes to a lined <b>sanitary landfill</b> that collects leachate and gas.',['residue','liner','leachate','gas','cap']]],
 fact:['V = M ÷ ρ × (1 + c)','A town of 200 000 needs about 336 000 m³ of landfill for 20 years.'],
 end:'The waste hierarchy, segregation, collection, recycling, composting, waste to energy and landfill sizing.',
 caption:'How does solid waste management work? Segregate at source, recycle and compost, and landfill only the residue.',
 tags:['#WasteManagement','#Recycling','#Composting','#Landfill','#ZentaEngineering']};
})();
