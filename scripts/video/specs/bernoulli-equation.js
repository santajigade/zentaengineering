// Video spec for /bernoulli-equation/. Facts from the article only.
// Horizontal venturi, flow left to right. Throat radius 60 vs 90 at inlet: area ratio 2.25, so velocity 2.25 times
// and velocity head about 5 times. Piezometer tubes show pressure head: inlet high, throat low, outlet back to the
// inlet level (frictionless). Energy line H is level (no friction). Gap between energy line and water = v^2/2g.
(()=>{
const txt=(x,y,t,s=26,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const c=520, Ri=90, Rt=60, H=110, hi=160, ht=H+(hi-H)*Math.pow(Ri/Rt,4); // ht about 363
const wall=s=>`M30 ${c+s*Ri} H300 C360 ${c+s*Ri} 370 ${c+s*Rt} 420 ${c+s*Rt} H520 C640 ${c+s*Rt} 700 ${c+s*Ri} 800 ${c+s*Ri} H970`;
const tube=(x,r,lvl)=>`<rect x="${x-17}" y="140" width="34" height="${c-r-140}" fill="none"/><rect x="${x-14}" y="${lvl.toFixed(0)}" width="28" height="${(c-r-lvl).toFixed(0)}" fill="${TL}"/>
  <path d="M${x-17} 130 V${c-r} M${x+17} 130 V${c-r}" stroke="${LB}" stroke-width="4"/><path d="M${x-14} ${lvl.toFixed(0)} H${x+14}" stroke="#fff" stroke-width="4"/>`;
BLUE['bernoulli-equation'] = {
 pill:'MECHANICAL', title:'How the <em>Bernoulli Equation</em> Works',
 svg:`<g class="part" id="pipe">
  <path d="M30 ${c-Ri} H300 C360 ${c-Ri} 370 ${c-Rt} 420 ${c-Rt} H520 C640 ${c-Rt} 700 ${c-Ri} 800 ${c-Ri} H970 V${c+Ri} H800 C700 ${c+Ri} 640 ${c+Rt} 520 ${c+Rt} H420 C370 ${c+Rt} 360 ${c+Ri} 300 ${c+Ri} H30 Z" fill="${NV}"/>
  <path d="${wall(-1)}" fill="none" stroke="${LB}" stroke-width="6"/><path d="${wall(1)}" fill="none" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="flow"><path class="flow" d="M40 ${c} H330" stroke="#fff" stroke-width="6" style="--p:1.2s"/>
  <path class="flow" d="M340 ${c} H590" stroke="#fff" stroke-width="6" style="--p:.53s"/>
  <path class="flow" d="M620 ${c} H955" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:1.2s"/>
  ${txt(150,c-30,'v₁',28)}${txt(470,c-20,'v₂',28)}</g>
 <g class="part" id="tubes">${tube(150,Ri,hi)}${tube(470,Rt,ht)}${tube(870,Ri,hi)}</g>
 <g class="part" id="egl"><path d="M60 ${H} H960" stroke="#F5B800" stroke-width="5" stroke-dasharray="16 10"/>
  <path d="M195 ${H} V${hi} M515 ${H} V${ht.toFixed(0)}" stroke="#fff" stroke-width="3"/>
  ${txt(210,145,'v²/2g',26,'start')}${txt(530,250,'v²/2g',26,'start')}${txt(195,300,'p/ρg',26,'start')}${txt(910,300,'p/ρg',26,'start')}</g>`,
 labels:[[500,62,'Energy line H, level',640,108,'middle'],[40,700,'Inlet A₁',120,612,'start'],
         [500,700,'Throat A₂: fast, low p',470,582,'middle'],[960,700,'Outlet',880,612,'end']],
 steps:[['Along a streamline, <b>p + ½ρv² + ρgz</b> stays constant in steady, incompressible, frictionless flow.',['pipe','egl']],
        ['The throat is smaller, so <b>velocity rises</b> (Q = A₁v₁ = A₂v₂) and <b>static pressure falls</b>.',['flow','tubes']],
        ['In <b>head form</b> every term is metres of fluid: <b>p/ρg + v²/2g + z = H</b>. Without friction H stays level.',['egl','tubes']]],
 fact:['p + ½ρv² + ρgz = constant','Venturi example: 20 kPa across a 100 to 50 mm venturi gives 6.5 m/s in the throat.'],
 end:'Head form, a derivation from energy, the assumptions, venturi and pitot meters, grade lines and a worked example.',
 caption:'Why does pressure drop where a pipe narrows? The Bernoulli equation explained with a venturi.',
 tags:['#BernoulliEquation','#FluidMechanics','#MechanicalEngineering','#Venturi','#ZentaEngineering']};
})();
