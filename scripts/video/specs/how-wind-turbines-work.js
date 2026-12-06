// Video spec for /renewable-energy/how-wind-turbines-work/. Facts from the article only.
// Side cutaway of a geared horizontal axis turbine. Wind blows left to right into the rotor.
// In side view the blade pointing up shows full length and the two lower blades (at 120 deg) project to half length.
// Power flows rotor -> low speed shaft -> gearbox -> high speed shaft -> generator -> cable down the tower -> transformer.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['how-wind-turbines-work'] = {
 pill:'RENEWABLE ENERGY', title:'How a <em>Wind Turbine</em> Works',
 svg:`<g class="part" id="wind">
  <path d="M30 160 H140" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path d="M30 300 H140" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path d="M30 440 H140" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <path class="flow" d="M30 160 H134 M30 300 H134 M30 440 H134" stroke="#fff" stroke-width="3" style="--p:.7s"/></g>
 <g class="part" id="tower"><path d="M480 420 H570 L590 735 H460 Z" fill="${NV}" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="nac"><rect x="240" y="170" width="600" height="240" rx="22" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M800 170 V110" stroke="${LB}" stroke-width="5"/><path d="M770 110 H830" stroke="${LB}" stroke-width="5"/>
  <circle cx="770" cy="110" r="11" fill="#fff"/><circle cx="830" cy="110" r="11" fill="#fff"/>
  <rect x="640" y="195" width="170" height="70" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(725,240,'Controller',24)}</g>
 <g class="part" id="rotor">
  <path d="M190 260 L184 40 Q195 22 206 40 L216 260 Z" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <path d="M192 290 L190 400 Q199 416 208 400 L214 290 Z" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <path d="M240 225 H215 Q160 230 155 275 Q160 320 215 325 H240 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="shaft"><rect x="240" y="263" width="215" height="24" fill="#fff"/>
  <rect x="280" y="248" width="40" height="54" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M250 275 H450" stroke="${TL}" stroke-width="6" style="--p:1.6s"/></g>
 <g class="part" id="gear"><rect x="380" y="185" width="190" height="210" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="455" y="205" width="34" height="140" rx="4" fill="#fff" stroke="${NV}" stroke-width="3"/>
  <rect x="455" y="345" width="34" height="40" rx="4" fill="#fff" stroke="${NV}" stroke-width="3"/></g>
 <g class="part" id="gen"><rect x="489" y="356" width="161" height="18" fill="#fff"/>
  <path class="flow" d="M492 365 H645" stroke="${TL}" stroke-width="6" style="--p:.35s"/>
  <rect x="650" y="290" width="170" height="110" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="672" y="335" width="126" height="20" rx="4" fill="#fff"/>${t(735,322,'Generator',24)}</g>
 <g class="part" id="grid"><path d="M700 400 V470 H525 V680 H660" stroke="#F5B800" stroke-width="5" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M700 400 V470 H525 V680 H654" stroke="#fff" stroke-width="3" fill="none" style="--p:.6s"/>
  <rect x="665" y="640" width="200" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(765,690,'Transformer',24)}
  <path d="M865 680 H966" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path class="flow" d="M865 680 H960" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="yaw"><rect x="465" y="410" width="120" height="34" rx="6" fill="#F5B800" stroke="${LB}" stroke-width="3"/></g>
`,
 labels:[[40,110,'Wind',80,155,'start'],[300,70,'Blade',206,110,'start'],[520,140,'Gearbox',520,190,'middle'],[960,60,'Anemometer',800,98,'end'],
  [450,490,'Low speed shaft',350,292,'end'],[960,500,'Yaw drive',585,427,'end'],[280,690,'Tower',470,640,'start']],
 steps:[['Wind flows over the <b>blades</b>, and <b>lift</b> on the aerofoils turns the rotor at about 5 to 15 rpm.',['wind','rotor','shaft']],
        ['The <b>gearbox</b> raises the speed to about 1000 to 1800 rpm to drive the <b>generator</b>.',['gear','gen']],
        ['The <b>transformer</b> steps up the voltage, while <b>yaw</b> motors keep the nacelle facing the wind.',['grid','yaw']]],
 fact:['P = ½ ρ A v³ Cp','Cp can never exceed the Betz limit of 16/27, or 59.3%.'],
 end:'Blades and lift, the main parts, the power curve, the Betz limit and a worked 120 m rotor example.',
 caption:'How does a wind turbine make electricity? Lift on the blades turns the rotor, a gearbox speeds it up and a generator makes power.',
 tags:['#WindEnergy','#WindTurbine','#RenewableEnergy','#BetzLimit','#ZentaEngineering']};
})();
