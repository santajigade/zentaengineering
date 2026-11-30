// Video spec for /manufacturing-processes-classification/. Facts from the article only.
// Six cards, one per process group (DIN 8580 logic), each with a small animated sketch: pouring, forging press, milling cutter, weld arc, layers, furnace.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=290,H=320;
const card=(id,x,y,name,sub,icon)=>`<g class="part" id="${id}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 <g transform="translate(${x+W/2} ${y+120})">${icon}</g>${txt(x+W/2,y+258,name,25)}${txt(x+W/2,y+292,sub,20,'#cfe6f5')}</g>`;
// icons drawn around (0,0), roughly -110..110 by -100..90
const cast=`<path d="M-100 -95 L-40 -95 L-48 -50 L-92 -50 Z" fill="${TL}" stroke="${LB}" stroke-width="4" transform="rotate(25 -70 -72)"/>
 <path d="M-38 -58 Q-20 -40 -20 0" fill="none" stroke="#F5B800" stroke-width="12" opacity=".5"/><path class="flow" d="M-38 -58 Q-20 -40 -20 2" fill="none" stroke="#F5B800" stroke-width="6" style="--p:.6s"/>
 <rect x="-90" y="0" width="190" height="90" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M-90 45 H100" stroke="${LB}" stroke-width="3"/>
 <path d="M-30 0 V20 Q-30 70 20 70 H60 V20 H30 V0" fill="#F5B800" opacity=".85"/>`;
const forge=`<rect x="-100" y="50" width="200" height="40" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
 <rect x="-60" y="22" width="120" height="28" rx="8" fill="#F5B800"/>
 <g class="finger"><rect x="-70" y="-100" width="140" height="100" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M0 -100 V-60" stroke="#fff" stroke-width="5"/></g>`;
const gearP=(r,n)=>{let d='';for(let i=0;i<n*2;i++){const a0=i/(n*2)*2*Math.PI,a1=(i+1)/(n*2)*2*Math.PI,rr=i%2?r:r+10;d+=`${i?'L':'M'}${(rr*Math.cos(a0)).toFixed(1)} ${(rr*Math.sin(a0)).toFixed(1)} L${(rr*Math.cos(a1)).toFixed(1)} ${(rr*Math.sin(a1)).toFixed(1)} `;}return d+'Z';};
const mill=`<g transform="translate(0 -40)"><g class="spin-cw" style="--p:1.6s"><path d="${gearP(50,10)}" fill="#fff" stroke="${LB}" stroke-width="3"/><circle r="16" fill="${NV}"/></g></g>
 <path d="M-110 30 H-48 Q-40 20 -30 18 H110 V90 H-110 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
 <path d="M60 10 q8 -14 18 -6 M80 -8 q10 -10 16 0" stroke="#F5B800" stroke-width="5" fill="none" class="pulse"/>`;
const weld=`<rect x="-110" y="40" width="108" height="45" fill="${TL}" stroke="${LB}" stroke-width="4"/><rect x="2" y="40" width="108" height="45" fill="${TL}" stroke="${LB}" stroke-width="4"/>
 <path d="M-14 40 Q0 24 14 40 Z" fill="#F5B800"/>
 <path d="M-14 -100 L14 -100 L8 -10 L-8 -10 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 <g class="pulse"><path d="M0 -8 L-10 10 L4 8 L-4 30" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="0" cy="34" r="12" fill="#fff" opacity=".6"/></g>`;
const add=`<style>.lay{opacity:0;animation:lay 5s linear infinite}@keyframes lay{0%{opacity:0}6%{opacity:1}85%{opacity:1}100%{opacity:0}}</style>
 ${[0,1,2,3,4,5].map(i=>`<rect class="lay" style="animation-delay:${i*0.6}s" x="${-70+i*6}" y="${78-i*22}" width="${140-i*12}" height="18" rx="3" fill="${i%2?'#fff':TL}" stroke="${LB}" stroke-width="2"/>`).join('')}
 <rect x="-100" y="96" width="200" height="8" fill="${LB}"/><path d="M-20 -100 H20 L8 -70 H-8 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>`;
const heat=`<rect x="-110" y="-100" width="220" height="190" rx="10" fill="none" stroke="${LB}" stroke-width="5"/>
 <rect x="-60" y="30" width="120" height="34" rx="6" fill="#F5B800"/>
 ${[-60,-20,20,60].map(x=>`<path class="flow" d="M${x} 20 q-12 -20 0 -40 q12 -20 0 -40" fill="none" stroke="#F5B800" stroke-width="4" style="--p:.8s"/>`).join('')}
 <path d="M-90 78 H90" stroke="#F5B800" stroke-width="6" opacity=".7"/>`;
BLUE['manufacturing-processes-classification'] = {
 pill:'MANUFACTURING', title:'How <em>Manufacturing Processes</em> Are Classified',
 svg:`${card('mp1',40,50,'1 Primary shaping','casting, moulding',cast)}${card('mp2',355,50,'2 Forming','forging, rolling',forge)}${card('mp3',670,50,'3 Material removal','turning, milling',mill)}
 ${card('mp4',40,400,'4 Joining','welding, brazing',weld)}${card('mp5',355,400,'5 Additive','layer by layer',add)}${card('mp6',670,400,'6 Finishing','heat treatment',heat)}`,
 labels:[],
 steps:[['<b>Primary shaping</b> makes a shape from liquid or powder: casting, moulding and powder metallurgy.',['mp1']],
        ['<b>Forming</b> deforms solid metal. <b>Material removal</b> cuts it away and gives the best accuracy.',['mp2','mp3']],
        ['<b>Joining</b>, <b>additive</b> builds layer by layer, and <b>finishing</b> changes properties or surfaces.',['mp4','mp5','mp6']]],
 fact:['Break-even ≈ 2670 parts','A 40 000 die makes die casting cheaper than machining above it.'],
 end:'All six groups with examples, a tolerance and cost comparison, process selection and a break-even example.',
 caption:'Casting, forming, machining, joining, additive and finishing: the six groups every manufacturing route is built from.',
 tags:['#Manufacturing','#Machining','#Casting','#ProductionEngineering','#ZentaEngineering']};
})();
