// Video spec for /telecommunication-engineering/single-mode-vs-multimode-fiber/. Facts from the article only.
// Longitudinal sections, core to cladding ratio to scale: multimode 50 µm core in 125 µm cladding (top), single-mode
// about 9 µm core (bottom). Light flows left (source) to right (output pulse). Graded index multimode rays follow
// smooth curved paths of different lengths inside the core; single-mode carries one straight path. Output pulse is
// spread for multimode, sharp for single-mode.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X0=170, X1=830;
const sine=(yc,A,per,ph)=>{let d='';for(let x=X0;x<=X1;x+=6){const y=yc+A*Math.sin(2*Math.PI*(x-X0)/per+ph);d+=(d?' L':'M')+x+' '+y.toFixed(1);}return d;};
const ray=(d,c,p='.9s')=>`<path d="${d}" stroke="${c}" stroke-width="5" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="3" fill="none" style="--p:${p}"/>`;
// multimode: cladding y 110-310 (125 µm), core 50 µm -> 80 px, y 170-250
const MC=210, SC=540;
BLUE['single-mode-vs-multimode-fiber'] = {
 pill:'TELECOM', title:'How <em>Single-Mode vs Multimode Fiber</em> Works',
 svg:`${t(30,70,'Multimode',32,'start')}${t(30,400,'Single-mode',32,'start')}
 <g class="part" id="mmclad"><rect x="${X0}" y="110" width="${X1-X0}" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="${X0}" y="170" width="${X1-X0}" height="80" fill="${TL}" opacity=".55"/></g>
 <g class="part" id="smclad"><rect x="${X0}" y="440" width="${X1-X0}" height="200" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="${X0}" y="${SC-7}" width="${X1-X0}" height="14" fill="${TL}"/></g>
 <g class="part" id="mm">${ray(sine(MC,34,220,0),'#F5B800')}${ray(sine(MC,22,165,Math.PI),'#ff7a45','1s')}${ray(`M${X0} ${MC} H${X1}`,'#7fd3ff','.8s')}</g>
 <g class="part" id="sm">${ray(`M${X0} ${SC} H${X1}`,'#ff7a45','.8s')}</g>
 <g class="part" id="srcm"><rect x="30" y="150" width="130" height="120" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(95,204,'VCSEL',24)}${t(95,236,'850 nm',22)}</g>
 <g class="part" id="srcs"><rect x="30" y="480" width="130" height="120" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(95,534,'Laser',24)}${t(95,566,'1310 nm',22)}</g>
 <g class="part" id="pm"><path d="M845 260 C878 260 885 195 907 195 S936 260 970 260" stroke="#F5B800" stroke-width="6" fill="none"/>${t(907,300,'spread',24,'middle','#F5B800')}</g>
 <g class="part" id="ps"><path d="M845 590 H893 V480 H917 V590 H970" stroke="#ff7a45" stroke-width="6" fill="none" stroke-linejoin="round"/>${t(907,630,'sharp',24,'middle','#ff7a45')}</g>`,
 labels:[[480,370,'Core 50 µm',480,250,'middle'],[760,370,'Cladding 125 µm',700,310,'middle'],[480,705,'Core about 9 µm',480,547,'middle'],[800,705,'Cladding 125 µm',760,640,'middle']],
 steps:[['Light stays in the glass <b>core</b> by total internal reflection at the lower index <b>cladding</b>.',['mmclad','smclad']],
        ['A <b>multimode</b> 50 or 62.5 µm core carries many paths, so pulses spread: <b>modal dispersion</b>.',['mm','srcm','pm']],
        ['A <b>single-mode</b> core of about 9 µm carries one path, so links reach <b>tens of kilometres</b>.',['sm','srcs','ps']]],
 fact:['0.2 dB/km at 1550 nm','Single-mode loss. Multimode loses about 3 dB/km at 850 nm.'],
 end:'Core sizes, modes and modal dispersion, OM and OS grades, connectors and a 6 km loss budget example.',
 caption:'Yellow or aqua? Single-mode vs multimode fiber: core size, light source and how far each link reaches.',
 tags:['#FiberOptics','#SingleMode','#Multimode','#Telecommunications','#ZentaEngineering']};
})();
