// Video spec for /how-mri-works/. Facts from the article only.
// Left: scanner cross section (superconducting magnet, gradient coils, RF body coil, patient on the table).
// Right: B0 along z, and after a 90 degree pulse the magnetisation M lies in the xy plane and precesses about B0
// (drawn as a vector turning on a tilted circle, clockwise seen from above for hydrogen). Below: the decaying FID signal.
(()=>{
const txt=(x,y,t,a='middle',s=24,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const C=[250,390];
const dots=(r,n)=>Array.from({length:n},(_,i)=>{const [x,y]=P(C[0],C[1],r,i*360/n);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#fff" opacity=".85"/>`;}).join('');
const rungs=Array.from({length:12},(_,i)=>{const [x1,y1]=P(C[0],C[1],128,i*30),[x2,y2]=P(C[0],C[1],146,i*30);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fff" stroke-width="4"/>`;}).join('');
// FID: decaying cosine
const fid=(()=>{let d='';for(let i=0;i<=380;i+=2){const t=i/380;const y=640-80*Math.exp(-3*t)*Math.cos(2*Math.PI*9*t);d+=(i?' L':'M')+(575+i)+' '+y.toFixed(1);}return d;})();
const env=(()=>{let d='';for(let i=0;i<=380;i+=4){const t=i/380;d+=(i?' L':'M')+(575+i)+' '+(640-80*Math.exp(-3*t)).toFixed(1);}return d;})();
const O=[770,370], R=170;
BLUE['how-mri-works'] = {
 pill:'BIOMEDICAL', title:'How <em>MRI</em> Works',
 svg:`<g class="part" id="magnet">${ring(C[0],C[1],222,176,NV)}${dots(199,24)}</g>
 <g class="part" id="grad">${ring(C[0],C[1],170,152,TL)}</g>
 <g class="part" id="rf"><circle cx="${C[0]}" cy="${C[1]}" r="146" fill="none" stroke="${LB}" stroke-width="3"/><circle cx="${C[0]}" cy="${C[1]}" r="128" fill="none" stroke="${LB}" stroke-width="3"/>${rungs}</g>
 <g class="part" id="patient"><rect x="140" y="458" width="220" height="22" rx="6" fill="${LB}" opacity=".8"/>
  <ellipse cx="${C[0]}" cy="400" rx="92" ry="55" fill="#1b2633" stroke="#fff" stroke-width="4"/><circle cx="${C[0]}" cy="400" r="16" fill="${TL}" opacity=".7"/>${txt(C[0],330,'B0 along bore','middle',24,LB)}</g>
 <g class="part" id="prec"><path d="M${O[0]} ${O[1]+20} V95" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>${txt(O[0]+18,110,'B0 (z)','start',26)}
  <ellipse cx="${O[0]}" cy="${O[1]}" rx="${R}" ry="${R*0.34}" fill="${TL}" fill-opacity=".18" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8"/>
  <g transform="translate(${O[0]} ${O[1]}) scale(1 .34)"><g class="spin-cw" style="--p:1.6s"><circle r="${R}" fill="none" stroke="none"/>
   <path d="M0 0 H${R-24}" stroke="#F5B800" stroke-width="12"/><path d="M${R-30} -20 L${R} 0 L${R-30} 20 Z" fill="#F5B800"/></g></g>
  <circle cx="${O[0]}" cy="${O[1]}" r="9" fill="#fff"/>${txt(O[0]-R-10,O[1]+8,'x','end',26)}</g>
 <g class="part" id="fid"><path d="M575 720 V545 M575 640 H965" stroke="${LB}" stroke-width="3"/>
  <path d="${env}" fill="none" stroke="${LB}" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="${fid}" fill="none" stroke="#fff" stroke-width="4"/>${txt(960,690,'time','end',24,LB)}</g>
 <g class="part" id="sig"><path class="flow" d="M398 540 Q480 640 565 640" fill="none" stroke="#F5B800" stroke-width="5" marker-end="url(#ah)" style="--p:.9s"/></g>`,
 labels:[[30,60,'Superconducting magnet',140,215,'start'],[30,720,'Gradient coils',140,515,'start'],[470,720,'RF coil',318,509,'end'],
         [480,215,'Precession at f0',640,355,'start'],[985,520,'FID signal',820,600,'end']],
 steps:[['In the strong static field <b>B0</b>, hydrogen nuclei align and build a net magnetisation <b>M0</b> along z.',['magnet','patient']],
        ['An <b>RF pulse</b> at the Larmor frequency tips M into the xy plane, where it <b>precesses</b> about B0.',['rf','prec']],
        ['Precession induces the <b>FID signal</b> in the coil; <b>gradients</b> encode position for the Fourier transform.',['grad','sig','fid']]],
 fact:['f<sub>0</sub> = (γ/2π) × B<sub>0</sub>','For hydrogen, 42.58 MHz/T: about 63.9 MHz at 1.5 T and 127.7 MHz at 3 T.'],
 end:'Spin, resonance, T1 and T2 relaxation, gradient encoding, scanner hardware and a Larmor frequency example.',
 caption:'How does an MRI scanner make an image from hydrogen nuclei? Magnet, radio pulse, precession and signal.',
 tags:['#MRI','#MedicalImaging','#BiomedicalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
