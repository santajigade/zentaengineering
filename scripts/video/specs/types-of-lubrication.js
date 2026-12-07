// Video spec for /mechanical-engineering/types-of-lubrication/. Facts from the article only.
// Top: schematic Stribeck curve (friction against viscosity x speed / load) with the three regime bands.
// Bottom: three close-ups of two rough surfaces. The upper surface slides right over the fixed lower one.
// Boundary: peaks in contact. Mixed: film about as thick as the roughness, only the tallest peaks touch. Full film: gap well above roughness.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const A=[1,.35,.7,.25,.95,.4,.55,.3,1,.45,.8,.2,.65,.35,1];
// rough edge from x0 to x1: top body (dir=1, peaks point down) or bottom body (dir=-1, peaks point up); peaks capped at the midline
const edge=(x0,w,y,amp,dir,cap)=>A.map((a,i)=>{const o=Math.min(amp*a*(i%2?-0.4:1),cap);return `${(x0+i*w/14).toFixed(1)} ${(y+dir*o).toFixed(1)}`;});
const inset=(id,x0,name,lam,gap)=>{
 const w=280,mid=640,amp=18,yT=mid-gap/2-amp*0.0,yB=mid+gap/2;
 const cap=gap/2+amp; // offset that reaches the midline
 const top=edge(x0+10,w-20,mid-gap/2-amp,amp,1,cap);
 const bot=edge(x0+10,w-20,mid+gap/2+amp,amp,-1,cap);
 const yt=mid-gap/2-amp, yb=mid+gap/2+amp;
 return `<g class="part" id="${id}"><rect x="${x0}" y="470" width="${w}" height="262" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${t(x0+w/2,505,name,26)}${t(x0+w/2,724,lam,24,'middle','#F5B800')}
 <rect x="${x0+10}" y="${yt}" width="${w-20}" height="${yb-yt}" fill="${LB}" opacity=".35"/>
 <path d="M${x0+10} 555 L${top.join(' L')} L${x0+w-10} 555 Z" fill="#fff" stroke="${LB}" stroke-width="2"/>
 <path d="M${x0+10} 694 L${bot.join(' L')} L${x0+w-10} 694 Z" fill="${TL}" stroke="${LB}" stroke-width="2"/>
 <path d="M${x0+70} 538 H${x0+200}" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
 <path class="flow" d="M${x0+70} 538 H${x0+194}" stroke="${TL}" stroke-width="3" style="--p:.5s"/></g>`;
};
BLUE['types-of-lubrication'] = {
 pill:'MECHANICAL', title:'How <em>Lubrication</em> Regimes Work',
 svg:`<g class="part" id="bands">
  <rect x="100" y="40" width="230" height="370" fill="#ff6b6b" opacity=".16"/>
  <rect x="330" y="40" width="170" height="370" fill="#F5B800" opacity=".16"/>
  <rect x="500" y="40" width="460" height="370" fill="${TL}" opacity=".22"/>
  ${t(215,390,'Boundary',26)}${t(415,80,'Mixed',26)}${t(730,80,'Hydrodynamic',26)}</g>
 <g class="part" id="axes"><path d="M100 410 V40" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/><path d="M100 410 H965" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>${t(955,450,'Viscosity × speed / load',26,'end','#F5B800')}</g>
 <g class="part" id="curve"><path d="M110 95 C250 98 310 125 370 240 C420 335 450 365 505 365 C620 365 800 325 950 275" stroke="#fff" stroke-width="7" fill="none"/>
  <path class="flow" d="M110 95 C250 98 310 125 370 240 C420 335 450 365 505 365 C620 365 800 325 950 275" stroke="${TL}" stroke-width="4" fill="none" style="--p:1.2s"/>
  <circle cx="505" cy="365" r="11" fill="#F5B800" class="pulse"/></g>
 ${inset('bnd',40,'Boundary','λ below 1',-16)}
 ${inset('mix',360,'Mixed','λ 1 to 3',0)}
 ${inset('hyd',680,'Full film','λ above 3',44)}
`,
 labels:[[140,250,'Friction',102,200,'start'],[620,220,'Minimum friction',508,355,'start']],
 steps:[['The <b>Stribeck curve</b> plots friction against <b>viscosity × speed / load</b>; low speed or high load means high friction.',['axes','curve']],
        ['In <b>boundary</b> lubrication peaks touch and additive layers protect; in <b>mixed</b> the film is about as thick as the roughness.',['bands','bnd','mix']],
        ['In <b>hydrodynamic</b> lubrication motion drags oil into a wedge and a full film separates the surfaces.',['hyd','curve']]],
 fact:['λ = h_min / √(Rq1² + Rq2²)','Below about 1 boundary, 1 to 3 mixed, above about 3 full film.'],
 end:'The Stribeck curve, all four regimes, the film thickness ratio and a worked gear contact example.',
 caption:'Why do bearings wear at start-up? The Stribeck curve shows how friction changes from boundary to mixed to full film lubrication.',
 tags:['#Lubrication','#Tribology','#StribeckCurve','#MechanicalEngineering','#ZentaEngineering']};
})();
