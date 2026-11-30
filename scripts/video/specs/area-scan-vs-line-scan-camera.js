// Video spec for /area-scan-vs-line-scan-camera/. Facts from the article only.
// Left: area scan camera over a conveyor (rollers clockwise, top belt and part moving right), whole frame exposed at once.
// Right: line scan camera over a web moving right; measuring wheel under the web (top touches web, so it turns clockwise);
// encoder pulses run along the wire to the camera; line light and camera view one narrow line across the web.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const roll=(cx)=>`<circle cx="${cx}" cy="555" r="35" fill="${NV}" stroke="${LB}" stroke-width="4"/><g class="spin-cw" style="--p:1.4s"><circle cx="${cx}" cy="555" r="26" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M${cx-26} 555 H${cx+26} M${cx} 529 V581" stroke="#fff" stroke-width="5"/></g>`;
let grid='';for(let i=0;i<5;i++)for(let j=0;j<3;j++)grid+=`<rect x="${190+i*16}" y="${160+j*16}" width="14" height="14" fill="#fff" opacity=".8"/>`;
let row='';for(let i=0;i<6;i++)row+=`<rect x="${672+i*16}" y="178" width="14" height="14" fill="#fff" opacity=".8"/>`;
BLUE['area-scan-vs-line-scan-camera'] = {
 pill:'AUTOMATION', title:'How <em>Area Scan vs Line Scan</em> Cameras Work',
 svg:`<g class="part" id="belt"><path d="M80 520 H400 M80 590 H400" stroke="${LB}" stroke-width="6"/>${roll(80)}${roll(400)}
  <path class="flow" d="M80 520 H400" stroke="#fff" stroke-width="3" style="--p:.9s"/><path class="flow" d="M400 590 H80" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  <rect x="175" y="462" width="110" height="58" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="acam"><rect x="170" y="140" width="120" height="110" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${grid}${t(230,232,'2D array',20)}
  <rect x="205" y="250" width="50" height="60" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="frame"><path d="M212 310 L115 448 M248 310 L345 448" stroke="#F5B800" stroke-width="3" stroke-dasharray="10 8"/>
  <g class="pulse"><rect x="110" y="448" width="240" height="88" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 8"/></g></g>
 <g class="part" id="web"><rect x="540" y="500" width="400" height="80" fill="${TL}" stroke="${LB}" stroke-width="4" opacity=".9"/>
  <path class="flow" d="M545 522 H935 M545 558 H935" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  <path d="M790 470 H870" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/></g>
 <g class="part" id="lcam"><rect x="660" y="140" width="120" height="110" rx="12" fill="${NV}" stroke="${LB}" stroke-width="5"/>${row}${t(720,232,'1 row',20)}
  <rect x="695" y="250" width="50" height="60" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M708 310 L717 500 H723 L732 310 Z" fill="#F5B800" opacity=".35"/>
  <g class="pulse"><rect x="715" y="500" width="10" height="80" fill="#F5B800"/></g></g>
 <g class="part" id="light"><rect x="560" y="400" width="100" height="24" rx="12" fill="#fff" stroke="${LB}" stroke-width="4"/>
  <path d="M648 426 L712 496" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".8"/></g>
 <g class="part" id="enc"><circle cx="600" cy="612" r="32" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:1.2s"><path d="M574 612 H626 M600 586 V638" stroke="#fff" stroke-width="5"/></g></g>
 <g class="part" id="wire"><path d="M632 612 H960 V195 H780" fill="none" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M632 612 H960 V195 H780" fill="none" stroke="#fff" stroke-width="3" style="--p:.8s"/></g>`,
 labels:[[155,200,'Area scan',168,195,'end'],[645,200,'Line scan',658,195,'end'],[545,418,'Line light',558,412,'end'],
  [150,700,'Part on conveyor',130,594,'start'],[650,700,'Encoder',618,642,'start'],[810,700,'Moving web',790,584,'start']],
 steps:[['An <b>area scan</b> camera has a <b>2D pixel array</b> and captures a whole frame in one exposure.',['acam','frame']],
        ['A <b>line scan</b> camera has one row of pixels and takes one line across the <b>moving web</b>.',['lcam','web']],
        ['An <b>encoder</b> triggers one line per fixed distance, and the lines stack into a 2D image.',['enc','wire']]],
 fact:['2000 ÷ 0.244 ≈ 8192 lines/s','Line rate for a 1000 mm web at 2 m/s seen by a 4096 pixel camera.'],
 end:'How each camera forms an image, line rate and exposure, lighting and where each type fits.',
 caption:'Area scan or line scan? One captures a full frame, the other builds the image line by line from a moving web.',
 tags:['#MachineVision','#LineScan','#IndustrialAutomation','#EngineeringStudents','#ZentaEngineering']};
})();
