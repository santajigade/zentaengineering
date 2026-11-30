// Video spec for /biomedical-engineering/medical-imaging-modalities/. Facts from the article only.
// Four panels: X-ray (tube above, beam through body to detector), CT (tube and detector rotate around the patient),
// MRI (patient in the bore of a 3 T magnet, B0 along the bore, RF coil pulses), ultrasound (transducer pulse down to a boundary and echo back).
// Ultrasound timing: pulse travels down then the echo returns along the same path (4 s loop).
(()=>{
const t=(x,y,s,fs=24,a='start',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const panel=(x,y)=>`<rect x="${x}" y="${y}" width="470" height="350" rx="16" fill="none" stroke="${LB}" stroke-width="3" opacity=".55"/>`;
BLUE['medical-imaging-modalities'] = {
 pill:'BIOMEDICAL', title:'How <em>Medical Imaging</em> Works',
 svg:`<style>.usp{animation:usp 4s linear infinite}@keyframes usp{0%{transform:translateY(0);opacity:1}48%{transform:translateY(150px);opacity:1}50%{transform:translateY(150px);opacity:0}100%{opacity:0}}
 .use{animation:use 4s linear infinite}@keyframes use{0%,48%{transform:translateY(150px);opacity:0}50%{transform:translateY(150px);opacity:1}98%{transform:translateY(0);opacity:1}100%{opacity:0}}</style>
 <g class="part" id="xray">${panel(15,15)}${t(40,58,'X-ray',28)}
  <rect x="205" y="70" width="80" height="40" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <ellipse cx="245" cy="215" rx="115" ry="50" fill="${TL}" stroke="${LB}" stroke-width="4"/><ellipse cx="245" cy="215" rx="34" ry="18" fill="#fff" opacity=".85"/>
  <rect x="140" y="318" width="210" height="18" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${[[228,160],[245,245],[262,330]].map(([a,x])=>`<path class="flow" d="M${a} 116 L${x} 306" stroke="#fff" stroke-width="3.5" fill="none" marker-end="url(#ahw)" style="--p:.7s"/>`).join('')}</g>
 <g class="part" id="ct">${panel(515,15)}${t(540,58,'CT',28)}
  ${ring(745,205,130,100,NV)}<ellipse cx="745" cy="205" rx="58" ry="38" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:4s"><circle cx="745" cy="205" r="118" fill="none" stroke="none"/>
   <rect x="725" y="75" width="40" height="24" rx="5" fill="#fff"/><path d="M675 316 A118 118 0 0 0 815 316" stroke="#fff" stroke-width="14" fill="none"/>
   <path d="M745 100 L690 312 M745 100 L800 312" stroke="#fff" stroke-width="2.5" opacity=".7"/></g></g>
 <g class="part" id="mri">${panel(15,395)}${t(40,438,'MRI',28)}
  <rect x="70" y="455" width="240" height="60" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="70" y="655" width="240" height="60" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="90" y="580" width="200" height="40" rx="20" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M110 545 H270" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${t(292,553,'B₀',26)}
  <g class="pulse"><path d="M150 640 q12 -14 24 0 t24 0 t24 0 t24 0" stroke="#F5B800" stroke-width="4" fill="none"/></g></g>
 <g class="part" id="us">${panel(515,395)}${t(540,438,'Ultrasound',28)}
  <rect x="705" y="430" width="90" height="50" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="545" y="480" width="410" height="235" fill="${TL}" opacity=".85"/><path d="M545 480 H955" stroke="${LB}" stroke-width="4"/>
  <path d="M560 640 Q750 620 940 640" stroke="#fff" stroke-width="6" fill="none"/>
  <path d="M735 482 V628 M765 482 V628" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 8" opacity=".6"/>
  <g class="usp"><rect x="720" y="478" width="30" height="8" rx="3" fill="#fff"/></g>
  <g class="use"><rect x="750" y="478" width="30" height="8" rx="3" fill="#F5B800"/></g></g>`,
 labels:[[310,95,'X-ray tube',285,90,'start'],[960,60,'Gantry',838,112,'end'],[470,478,'3 T magnet',310,488,'end'],[830,455,'Transducer',795,455,'start'],[940,700,'Boundary',900,636,'end']],
 steps:[['<b>X-ray</b> and <b>CT</b> measure attenuation, I = I₀e<sup>−μx</sup>. CT rotates the tube to build slices.',['xray','ct']],
        ['<b>MRI</b> tips hydrogen protons in a 1.5 or 3 T field. The signal is at <b>42.58 MHz per tesla</b>.',['mri']],
        ['<b>Ultrasound</b> times echoes at 1540 m/s in tissue. <b>Depth = speed × time ÷ 2</b>.',['us']]],
 fact:['104 µs echo = 8.0 cm deep','Depth = 1540 × 104 µs ÷ 2. A 3 T scanner images hydrogen at 127.7 MHz.'],
 end:'X-ray, CT, MRI, ultrasound and PET compared: physics, uses, radiation dose, resolution and cost.',
 caption:'X-ray, CT, MRI and ultrasound: four ways to see inside the body, and the physics behind each.',
 tags:['#MedicalImaging','#MRI','#Ultrasound','#BiomedicalEngineering','#ZentaEngineering']};
})();
