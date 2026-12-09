// Video spec for /manufacturing-engineering/cnc-turning-vs-milling/. Facts from the article only.
// Left, turning: chuck holds the bar, the bar rotates about Z (end view below), a single point tool feeds along Z
// toward the chuck and the stock it passes is removed (smaller diameter behind the tool).
// Right, milling: vertical spindle with a multi-tooth end mill (top view below, cutter rotates), work clamped on the
// table feeds to the left past the cutter; the slot it has cut lies to the left of the cutter.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const ax=230; // turning axis y
const teeth=(cx,cy,r,n)=>{let d='';for(let i=0;i<n;i++){const a=i*360/n;const [x1,y1]=P(cx,cy,r,a),[x2,y2]=P(cx,cy,r+18,a+12),[x3,y3]=P(cx,cy,r,a+40);d+=`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} Z `;}return d;};
BLUE['cnc-turning-vs-milling'] = {
 pill:'MANUFACTURING', title:'How <em>CNC Turning vs Milling</em> Work',
 svg:`<style>.zfeed{animation:zfeed 3s linear infinite}@keyframes zfeed{from{transform:translateX(0)}to{transform:translateX(-230px)}}</style>
 <defs><clipPath id="tvskin"><rect x="150" y="${ax-56}" width="300" height="112"/></clipPath></defs>
 <path d="M500 40 V730" stroke="${LB}" stroke-width="2" opacity=".35" stroke-dasharray="10 10"/>
 <g class="part" id="chuck"><rect x="40" y="${ax-110}" width="80" height="220" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="120" y="${ax-80}" width="30" height="28" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="120" y="${ax+52}" width="30" height="28" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="work"><rect x="120" y="${ax-44}" width="330" height="88" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <g clip-path="url(#tvskin)"><g class="zfeed"><rect x="40" y="${ax-56}" width="380" height="12" fill="#cfe6f5" stroke="${LB}" stroke-width="2"/><rect x="40" y="${ax+44}" width="380" height="12" fill="#cfe6f5" stroke="${LB}" stroke-width="2"/></g></g>
  <path d="M110 ${ax} H470" stroke="${NV}" stroke-width="3" stroke-dasharray="14 8"/></g>
 <g class="part" id="tool"><g class="zfeed"><path d="M418 ${ax-44} L436 ${ax-90} H470 V${ax-60} Z" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <rect x="436" y="80" width="34" height="${ax-170}" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
  <path class="flow" d="M400 96 H260" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="axes"><path d="M190 395 H320" stroke="${TL}" stroke-width="5" marker-end="url(#ah)"/>${t(338,404,'Z',28,'start',TL)}
  <path d="M190 395 V325" stroke="${TL}" stroke-width="5" marker-end="url(#ah)"/>${t(190,312,'X',28,'middle',TL)}</g>
 <g class="part" id="tend"><circle cx="250" cy="590" r="112" fill="none" stroke="${LB}" stroke-width="3" opacity=".5"/>
  <g class="spin-cw" style="--p:1.6s"><circle cx="250" cy="590" r="88" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  ${[0,90,180,270].map(a=>{const [x,y]=P(250,590,64,a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="${TL}"/>`;}).join('')}<circle cx="250" cy="590" r="16" fill="${NV}"/></g>
  <path d="M110 640 A150 150 0 0 1 150 470" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${t(250,722,'TURNING: work rotates',26)}</g>
 <g class="part" id="spindle"><rect x="690" y="80" width="120" height="80" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="733" y="160" width="34" height="38" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="728" y="198" width="44" height="80" fill="#fff" stroke="${LB}" stroke-width="3"/>
  ${[0,1,2,3].map(i=>`<path d="M728 ${210+i*18} L772 ${200+i*18}" stroke="${NV}" stroke-width="4"/>`).join('')}</g>
 <g class="part" id="mwork"><rect x="530" y="262" width="430" height="86" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <rect x="520" y="348" width="450" height="34" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path class="flow" d="M930 412 H600" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="mtop"><rect x="530" y="484" width="430" height="196" fill="#cfe6f5" stroke="${LB}" stroke-width="3"/>
  <rect x="530" y="538" width="220" height="88" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <g class="spin-cw" style="--p:1.2s"><circle cx="750" cy="582" r="44" fill="#fff" stroke="${LB}" stroke-width="3"/>${[45,135,225,315].map(a=>{const [x,y]=P(750,582,37,a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${NV}"/>`;}).join('')}<circle cx="750" cy="582" r="14" fill="${NV}"/></g>
  ${t(745,722,'MILLING: cutter rotates',26)}</g>`,
 labels:[[40,385,'Chuck',80,342,'start'],[350,350,'Workpiece',350,288,'middle'],[300,46,'Tool feeds along Z',330,96,'middle'],
         [700,240,'End mill',728,236,'end'],[960,456,'Table feed',820,414,'end']],
 steps:[['In <b>turning</b> the workpiece spins in the chuck while a <b>single point tool</b> feeds along Z.',['work','tool','tend']],
        ['In <b>milling</b> a multi-tooth <b>cutter</b> spins and the table feeds the work past it in X, Y and Z.',['spindle','mwork','mtop']],
        ['Both use <b>N = 1000 V<sub>c</sub> ÷ (π D)</b>: D is the work diameter in turning, the cutter diameter in milling.',['work','mtop']]],
 fact:['1273 rpm vs 2387 rpm','A 50 mm bar turned at 200 m/min, and a 20 mm end mill at 150 m/min.'],
 end:'Motions, axes, tools, a comparison table, MRR formulas and a worked speed and feed example for both.',
 caption:'Turning spins the work, milling spins the cutter. See the motions, axes and the one speed formula both use.',
 tags:['#CNC','#Machining','#Turning','#Milling','#ZentaEngineering']};
})();
