// Video spec for /geo-meo-leo-satellites/. Facts from the article only.
// View from above the North Pole, not to scale. Earth and all satellites turn counterclockwise (prograde).
// GEO turns with the Earth (same period), staying above one ground station; MEO (GPS, 12 h) at twice that rate;
// LEO much faster. Coverage cones grow with altitude.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const CX=330, CY=400, RE=95, DAY=12;
const f=a=>a.map(v=>v.toFixed(1)).join(' ');
const sat=(r,deg)=>{const [x,y]=P(CX,CY,r,deg);return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg+90})"><rect x="-34" y="-8" width="22" height="16" fill="${TL}" stroke="${LB}" stroke-width="2"/><rect x="12" y="-8" width="22" height="16" fill="${TL}" stroke="${LB}" stroke-width="2"/><rect x="-12" y="-12" width="24" height="24" rx="3" fill="#fff"/></g>`;};
const cone=(r,deg)=>{const a=Math.acos(RE/r)*180/Math.PI;return `<path d="M${f(P(CX,CY,r,deg))} L${f(P(CX,CY,RE,deg-a))} A${RE} ${RE} 0 0 1 ${f(P(CX,CY,RE,deg+a))} Z" fill="#F5B800" fill-opacity=".22" stroke="#F5B800" stroke-width="2"/>`;};
const orbit=(r,id,per,deg,extra='')=>`<g class="part" id="${id}"><circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="12 9"/>
 <g class="spin-ccw" style="--p:${per}s"><circle cx="${CX}" cy="${CY}" r="${r+34}" fill="none" stroke="none"/>${cone(r,deg)}${extra}${sat(r,deg)}</g></g>`;
const card=(y,a,b)=>`<rect x="690" y="${y}" width="280" height="170" rx="14" fill="${NV}" stroke="${LB}" stroke-width="3"/>`+txt(830,y+105,a)+txt(830,y+145,b,26,'#cfe6f5');
let earth=`<circle cx="${CX}" cy="${CY}" r="${RE}" fill="${TL}" stroke="${LB}" stroke-width="4"/>`;
earth+=`<path d="M${CX-60} ${CY-40} q30 -20 50 5 q15 25 -10 40 q-30 10 -40 -15 Z M${CX+20} ${CY+10} q35 -10 45 20 q-10 30 -40 25 q-20 -20 -5 -45 Z" fill="${NV}" opacity=".7"/>`;
BLUE['geo-meo-leo-satellites'] = {
 pill:'TELECOM', title:'How <em>GEO, MEO and LEO</em> Satellites Compare',
 svg:`<g class="part" id="earth"><g class="spin-ccw" style="--p:${DAY}s">${earth}<circle cx="${CX}" cy="${CY-RE}" r="10" fill="#fff"/></g>
   <circle cx="${CX}" cy="${CY}" r="12" fill="#fff"/></g>
 ${orbit(320,'geo',DAY,-90,`<path class="flow" d="M${CX} ${CY-300} V${CY-RE-14}" stroke="#fff" stroke-width="4" fill="none" style="--p:.8s"/>`)}
 ${orbit(215,'meo',DAY/2,210)}
 ${orbit(140,'leo',1.5,150)}
 <g class="part" id="cards">${card(70,'35 786 km','23 h 56 min')}${card(285,'20 200 km (GPS)','about 12 h')}${card(500,'550 km','95.5 min')}
  ${txt(965,722,'Not to scale',24,'#cfe6f5','end')}</g>`,
 labels:[[710,118,'GEO',P(CX,CY,320,-40)[0],P(CX,CY,320,-40)[1],'start'],[710,333,'MEO',P(CX,CY,215,-10)[0],P(CX,CY,215,-10)[1],'start'],[710,548,'LEO',P(CX,CY,140,20)[0],P(CX,CY,140,20)[1],'start']],
 steps:[['<b>LEO</b> satellites orbit at 160 to 2000 km in 90 to 120 min, with a <b>20 to 40 ms</b> round trip.',['leo']],
        ['<b>MEO</b> lies between: <b>GPS</b> orbits at about 20 200 km, once every 12 hours.',['meo']],
        ['<b>GEO</b> at 35 786 km turns with the Earth, so it appears fixed and sees about <b>one third</b> of it.',['geo','earth']]],
 fact:['T = 2π √(r³ / GM)','Higher orbits are slower: about 95.5 min at 550 km, 23 h 56 min at GEO.'],
 end:'Altitudes, periods, latency, coverage, constellations, a 550 km worked example and how to pick an orbit.',
 caption:'GEO, MEO and LEO compared: altitude sets the period, the coverage and the delay.',
 tags:['#Satellite','#LEO','#GEO','#Telecom','#ZentaEngineering']};
})();
