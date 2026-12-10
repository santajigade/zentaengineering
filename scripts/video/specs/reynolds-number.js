// Video spec for /mechanical-engineering/reynolds-number/. Facts from the article only.
// Two pipes, flow left to right. Top: laminar, straight parallel layers, centre layers faster, parabolic profile
// u = umax(1 - (r/R)^2). Bottom: turbulent, wavy mixing lines and eddies near the walls, flatter profile
// (one seventh power law). Eddy sense follows the wall shear: counterclockwise under the top wall, clockwise above the bottom wall.
(()=>{
const T=(x,y,t,s=26,f='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${f}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const R=90, X0=30, X1=680;
const pipe=(c)=>`<rect x="${X0}" y="${c-R}" width="${X1-X0}" height="${2*R}" fill="${NV}"/><path d="M${X0} ${c-R} H${X1} M${X0} ${c+R} H${X1}" stroke="${LB}" stroke-width="7"/>`;
const lam=[-60,-30,0,30,60].map(r=>{const u=1-(r/R)**2;return `<path class="flow" d="M45 ${180+r} H665" stroke="#fff" stroke-width="5" style="--p:${(0.55/u).toFixed(2)}s"/>`;}).join('');
const wavy=(y0,ph)=>{let d=`M45 ${y0}`;for(let x=45;x<665;x+=62){const s=((x/62+ph)%2<1)?1:-1;d+=` Q${x+31} ${y0+s*16} ${x+62} ${y0}`;}return d;};
const turb=[-50,-20,10,40].map((r,i)=>`<path class="flow" d="${wavy(470+r,i)}" fill="none" stroke="#fff" stroke-width="5" style="--p:.55s"/>`).join('');
const eddy=(x,y,cls)=>`<g class="${cls}" style="--p:1.6s"><circle cx="${x}" cy="${y}" r="22" fill="none" stroke="none"/><path d="M${x+22} ${y} A22 22 0 1 0 ${x} ${y+22}" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)"/></g>`;
const eddyR=(x,y,cls)=>`<g class="${cls}" style="--p:1.6s"><circle cx="${x}" cy="${y}" r="22" fill="none" stroke="none"/><path d="M${x-22} ${y} A22 22 0 1 1 ${x} ${y+22}" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)"/></g>`;
const prof=(c,f,L)=>{const rs=[-80,-55,-28,0,28,55,80];
 const arr=rs.map(r=>`<path d="M720 ${c+r} H${(720+L*f(Math.abs(r)/R)).toFixed(0)}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)"/>`).join('');
 let env='';for(let r=-R;r<=R;r+=6){env+=(env?' L':'M')+(720+L*f(Math.abs(r)/R)).toFixed(1)+' '+(c+r);}
 return `<path d="M720 ${c-R} V${c+R}" stroke="${LB}" stroke-width="5"/>${arr}<path d="${env}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="8 6"/>`;};
BLUE['reynolds-number'] = {
 pill:'MECHANICAL', title:'How the <em>Reynolds Number</em> Works',
 svg:`<g class="part" id="lam">${T(30,66,'LAMINAR: Re below about 2300',26,LB,'start')}${pipe(180)}${lam}</g>
 <g class="part" id="lamprof">${prof(180,s=>1-s*s,230)}</g>
 <g class="part" id="turb">${T(30,366,'TURBULENT: Re above about 4000',26,LB,'start')}${pipe(470)}${turb}
  ${eddy(170,418,'spin-ccw')}${eddy(420,418,'spin-ccw')}${eddyR(300,522,'spin-cw')}${eddyR(560,522,'spin-cw')}</g>
 <g class="part" id="turbprof">${prof(470,s=>Math.pow(Math.max(1-s,0),1/7),200)}</g>
 <g class="part" id="formula"><rect x="180" y="610" width="460" height="120" rx="14" fill="${NV}" stroke="#F5B800" stroke-width="4"/>
  ${T(410,668,'Re = ρVD / μ',40)}${T(410,710,'inertia ÷ viscous forces',24,LB)}</g>`,
 labels:[[970,330,'Parabolic profile',860,262,'end'],[970,620,'Flatter profile',830,552,'end']],
 steps:[['The <b>Reynolds number</b> Re = ρVD/μ compares <b>inertial</b> forces with <b>viscous</b> forces in a flow.',['formula']],
        ['Below about <b>2300</b> pipe flow is <b>laminar</b>: smooth parallel layers and a parabolic profile.',['lam','lamprof']],
        ['Above about <b>4000</b> it is <b>turbulent</b>: eddies mix the fluid and the profile is flatter.',['turb','turbprof']]],
 fact:['Re = ρVD / μ','Water at 1.5 m/s in a 50 mm pipe gives Re about 74,700: turbulent.'],
 end:'The formula, laminar, transitional and turbulent limits, characteristic length, entrance length and a worked example.',
 caption:'Laminar or turbulent? The Reynolds number tells you, and it decides friction, pressure drop and heat transfer.',
 tags:['#ReynoldsNumber','#FluidMechanics','#MechanicalEngineering','#TurbulentFlow','#ZentaEngineering']};
})();
