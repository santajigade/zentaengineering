// Video spec for /aerospace-engineering/what-is-mach-number/. Facts from the article only.
// Wavefronts from a source at Mach 2, drawn to scale: pulse emitted t ago has radius 70t, centre 140t behind the source.
// The two common tangents make the Mach cone with half angle 30 degrees (sin mu = 1/2).
(()=>{
const SX=880, SY=400, L=640, c=Math.cos(Math.PI/6), s=Math.sin(Math.PI/6);
const circ=[1,2,3,4].map(t=>`<circle cx="${SX-140*t}" cy="${SY}" r="${70*t}" fill="none" stroke="${LB}" stroke-width="5"/>`).join('');
BLUE['what-is-mach-number'] = {
 pill:'AEROSPACE', title:'What Is <em>Mach Number</em>?',
 svg:`<g class="part" id="waves">${circ}
  <path d="M${SX} ${SY} H${SX-560}" stroke="${LB}" stroke-width="2" stroke-dasharray="10 10" opacity=".6"/></g>
 <g class="part" id="cone"><path d="M${SX} ${SY} L${(SX-L*c).toFixed(1)} ${SY-L*s} M${SX} ${SY} L${(SX-L*c).toFixed(1)} ${SY+L*s}" stroke="#F5B800" stroke-width="7" fill="none"/></g>
 <g class="part" id="angle"><path d="M${SX-50} ${SY} A50 50 0 0 1 ${(SX-50*c).toFixed(1)} ${SY-50*s}" stroke="#fff" stroke-width="6" fill="none"/>
  <text x="${SX-80}" y="${SY-65}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="34">μ</text></g>
 <g class="part" id="source"><path d="M${SX} ${SY} H970" stroke="#fff" stroke-width="6" marker-end="url(#ahw)"/>
  <path class="flow" d="M${SX} ${SY} H960" stroke="${LB}" stroke-width="3" style="--p:.8s"/>
  <circle cx="${SX}" cy="${SY}" r="18" fill="${TL}" stroke="#fff" stroke-width="5"/></g>`,
 labels:[[170,90,'Sound waves',320,122,'middle'],[700,150,'Mach cone',700,296,'middle'],[800,580,'Jet at M = 2',880,420,'middle']],
 steps:[['Mach number is speed divided by the <b>local speed of sound</b>: M = v / a.',['source']],
        ['Sound is slower in cold air: <b>340.3 m/s at sea level, 295.2 m/s at 11,000 m</b>.',['waves']],
        ['Above Mach 1 the jet outruns its waves, which form a <b>Mach cone, sin μ = 1/M</b>.',['cone','angle']]],
 fact:['M = v / a','At Mach 2 the Mach cone half angle is 30°.'],
 end:'Speed of sound with altitude, the flight regimes, compressibility and two worked examples.',
 caption:'Why does the same airspeed give a higher Mach number at cruise altitude? Mach number and the Mach cone explained.',
 tags:['#Aerospace','#Aerodynamics','#MachNumber','#EngineeringStudents','#ZentaEngineering']};
})();
