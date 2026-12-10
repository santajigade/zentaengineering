// Video spec for /combine-harvester-working-principle/. Facts from the article only.
// Side view of a conventional combine moving to the left. Crop goes front to rear: reel and cutterbar,
// feeder house, cylinder and concave, straw walkers (straw out at the back), grain pan and sieves with the
// cleaning fan blowing chaff out of the rear, clean grain auger and elevator to the grain tank.
// The reel and cylinder turn so their lower side moves rearward (counterclockwise on screen); the wheels roll to the left.
(()=>{
const txt=(x,y,t,a='middle',s=24)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const spokes=(n,r,w,c='#fff')=>`<circle r="${r}" fill="none" stroke="none"/>`+Array.from({length:n},(_,i)=>{const [x,y]=P(0,0,r,i*360/n);return `<path d="M0 0 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${c}" stroke-width="${w}"/>`;}).join('');
const wheel=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b2633" stroke="${LB}" stroke-width="5"/><g transform="translate(${cx} ${cy})"><g class="spin-ccw" style="--p:3s">${spokes(6,r-12,4,LB)}</g></g><circle cx="${cx}" cy="${cy}" r="10" fill="#fff"/>`;
const walkers=()=>{let d='M540 335';for(let x=540;x<880;x+=68)d+=` L${x+60} 305 V335`;return d;};
const sieve=y=>Array.from({length:14},(_,i)=>`<path d="M${565+i*22} ${y+6} L${579+i*22} ${y-6}" stroke="${LB}" stroke-width="3"/>`).join('');
BLUE['combine-harvester-working-principle'] = {
 pill:'AGRICULTURAL', title:'How a <em>Combine Harvester</em> Works',
 svg:`<path d="M20 720 H980" stroke="${LB}" stroke-width="3" opacity=".6"/>
 <g class="part" id="body"><path d="M360 180 H900 V590 H360 Z" fill="${NV}" stroke="${LB}" stroke-width="4" opacity=".95"/>
  <rect x="250" y="120" width="120" height="140" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="265" y="135" width="90" height="70" rx="6" fill="${TL}" opacity=".5"/>
  ${wheel(450,650,65)}${wheel(820,675,45)}</g>
 <g class="part" id="header"><path d="M40 560 H240 V600 H40 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M30 600 L70 590 L30 580" fill="#fff"/><circle cx="200" cy="575" r="20" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <g transform="translate(120 455)"><g class="spin-ccw" style="--p:2.4s">${spokes(6,72,5)}${Array.from({length:6},(_,i)=>{const [x,y]=P(0,0,72,i*60);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${TL}" stroke="#fff" stroke-width="2"/>`;}).join('')}</g></g>
  <circle cx="120" cy="455" r="10" fill="#fff"/>
  <path class="flow" d="M60 545 Q110 548 170 570" fill="none" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:1s"/></g>
 <g class="part" id="feeder"><path d="M225 555 L250 600 L430 372 L400 330 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M245 575 L410 355" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:.9s"/></g>
 <g class="part" id="cyl"><g transform="translate(470 320)"><g class="spin-ccw" style="--p:.8s"><circle r="52" fill="${TL}" stroke="#fff" stroke-width="4"/>${Array.from({length:8},(_,i)=>{const [x,y]=P(0,0,46,i*45);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#fff"/>`;}).join('')}</g></g>
  <circle cx="470" cy="320" r="10" fill="${NV}" stroke="#fff" stroke-width="3"/>
  <path d="M${P(470,320,66,20).join(' ')} A66 66 0 0 1 ${P(470,320,66,160).join(' ')}" fill="none" stroke="${LB}" stroke-width="8" stroke-dasharray="10 6"/></g>
 <g class="part" id="walkers"><path d="${walkers()}" fill="none" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M565 290 H900 Q935 300 938 560" fill="none" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:1.1s"/></g>
 <g class="part" id="shoe"><path d="M470 425 H620" stroke="${LB}" stroke-width="5"/>${sieve(460)}${sieve(500)}
  <g transform="translate(430 510)"><g class="spin-cw" style="--p:.6s">${spokes(4,30,7,'#fff')}</g></g><circle cx="430" cy="510" r="34" fill="none" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M468 520 C620 525 760 500 950 440" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M470 392 V420 M600 430 V455 M720 470 V548" stroke="#F5B800" stroke-width="5" style="--p:.7s"/>
  <circle cx="720" cy="565" r="16" fill="${TL}" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="tank"><rect x="520" y="70" width="240" height="110" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(640,135,'Grain tank')}
  <path d="M704 565 H540" stroke="${LB}" stroke-width="3" opacity=".6"/><rect x="526" y="182" width="28" height="395" rx="6" fill="${NV}" stroke="${LB}" stroke-width="3"/><path class="flow" d="M704 565 H540 V196" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>`,
 labels:[[120,350,'Reel',120,385,'middle'],[60,665,'Cutterbar',50,598,'start'],[215,300,'Feeder house',330,445,'middle'],
         [450,250,'Cylinder',462,268,'middle'],[720,262,'Straw walkers',720,306,'middle'],[345,515,'Fan',398,510,'end'],
         [960,540,'Sieves',850,500,'end'],[965,640,'Straw',936,580,'end']],
 steps:[['The <b>reel</b> pushes standing crop onto the <b>cutterbar</b>, and the <b>feeder house</b> lifts it to the thresher.',['header','feeder']],
        ['The rotating <b>cylinder</b> rubs the heads against the <b>concave</b>; <b>straw walkers</b> shake out trapped grain.',['cyl','walkers']],
        ['The <b>fan</b> blows chaff off the <b>sieves</b>, and clean grain is carried up to the <b>grain tank</b>.',['shoe','tank']]],
 fact:['C<sub>e</sub> = S W E<sub>f</sub> ÷ 10','At 4.5 km/h with a 4.2 m header and 0.70 field efficiency: about 1.32 ha/h.'],
 end:'The five stages, main parts, combine types, field capacity and how to cut grain losses.',
 caption:'How does a combine harvester cut, thresh, separate and clean grain in one pass? Follow the crop through the machine.',
 tags:['#CombineHarvester','#FarmMachinery','#AgriculturalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
