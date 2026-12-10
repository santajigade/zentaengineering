// Video spec for /finite-element-analysis-basics/. Facts from the article only.
// Cantilever fixed on the left, tip load F downwards. Mesh of 16 elements and 27 nodes (8 x 2 elements),
// drawn on the deflected shape v = d (x/L)^2 (3 - x/L) / 2 (exaggerated), undeformed outline dashed.
// Element colour shows bending stress, highest at the support, falling to zero at the tip.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const f=v=>v.toFixed(1), X0=100, L=800, Y0=250, H=130, D=150;
const v=x=>{const s=(x-X0)/L;return D*s*s*(3-s)/2;};
const xs=[...Array(9)].map((_,i)=>X0+i*L/8), ys=[Y0,Y0+H/2,Y0+H];
const nd=(i,j)=>[xs[i],ys[j]+v(xs[i])];
const mix=t=>{const a=[0xF5,0xB8,0x00],b=[0x13,0xa8,0x9e];return 'rgb('+a.map((c,k)=>Math.round(c*t+b[k]*(1-t))).join(',')+')';};
let els='',nodes='';
for(let i=0;i<8;i++)for(let j=0;j<2;j++){const p=[nd(i,j),nd(i+1,j),nd(i+1,j+1),nd(i,j+1)];
 els+=`<path d="M${p.map(q=>f(q[0])+' '+f(q[1])).join(' L')} Z" fill="${mix(1-(i+0.5)/8)}" stroke="${LB}" stroke-width="3"/>`;}
for(let i=0;i<9;i++)for(let j=0;j<3;j++){const [x,y]=nd(i,j);nodes+=`<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#fff"/>`;}
let hatch='';for(let y=150;y<=500;y+=35)hatch+=`M${X0-40} ${y+30} L${X0-10} ${y}`;
const [tx,ty]=nd(8,0);
BLUE['finite-element-analysis-basics'] = {
 pill:'MECHANICAL', title:'How <em>Finite Element Analysis</em> Works',
 svg:`<g class="part" id="wall"><rect x="${X0-20}" y="130" width="20" height="400" fill="${NV}" stroke="${LB}" stroke-width="4"/><path d="${hatch}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="undef"><rect x="${X0}" y="${Y0}" width="${L}" height="${H}" fill="none" stroke="${LB}" stroke-width="3" stroke-dasharray="12 10" opacity=".7"/></g>
 <g class="part" id="mesh">${els}${nodes}</g>
 <g class="part" id="load"><g class="pulse"><path d="M${f(tx)} ${f(ty-150)} V${f(ty-14)}" stroke="#fff" stroke-width="7" marker-end="url(#ahw)"/></g>
  ${txt(f(tx-20),f(ty-160),'F = 1 kN',26,'end')}</g>
 <g class="part" id="eq"><rect x="40" y="590" width="440" height="120" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(260,668,'[K] {u} = {F}',44)}</g>
 ${txt(960,722,'Deflection exaggerated',24,'end',LB)}`,
 labels:[[40,80,'Fixed support',X0-10,150,'start'],[430,150,'Node',f(nd(4,0)[0]),f(nd(4,0)[1]-8),'middle'],
         [960,80,'Load',f(tx+6),f(ty-90),'end'],[700,620,'Element',f((xs[5]+xs[6])/2),f(ys[1]+v(xs[5])+30),'middle']],
 steps:[['The part is divided into small, simple <b>elements</b> joined at <b>nodes</b>: this is the mesh.',['mesh']],
        ['Element stiffness equations form one system, <b>[K]{u} = {F}</b>, solved for the <b>nodal displacements</b>.',['eq','load']],
        ['<b>Strains and stresses</b> follow from the displacements. Check the result with a <b>hand calculation</b>.',['mesh']]],
 fact:['δ = F L³ / (3 E I) = 0.40 mm','Hand check of a 1 m steel cantilever under 1 kN: FEA gives 0.41 mm, within about 3 percent.'],
 end:'Elements and nodes, the stiffness method, pre-processing, solving, post-processing and verifying results.',
 caption:'Mesh, solve, check: the basic steps of finite element analysis.',
 tags:['#FEA','#FiniteElementAnalysis','#MechanicalEngineering','#Simulation','#ZentaEngineering']};
})();
