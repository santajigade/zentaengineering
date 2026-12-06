// Video spec for /biomedical-engineering/prosthetic-limbs/. Facts from the article only.
// Myoelectric transradial prosthesis. Bottom: residual limb in a socket with surface EMG electrodes, forearm shell with
// battery and controller, motorised hand gripping an object. Top: raw EMG burst and its rectified envelope with a threshold.
// A cursor sweeps both traces in 3 s; while the envelope is above the threshold (29% to 71% of the sweep) the motor turns
// and the finger and thumb close on the object, then open again.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const BY=240;
let raw=`M40 ${BY-75}`;
for(let i=0;i<=156;i++){const x=40+i*2.5, g=Math.exp(-((x-235)**2)/(2*64*64)), n=Math.sin(i*2.3)*0.6+Math.sin(i*5.1+1)*0.4; raw+=` L${x.toFixed(1)} ${(BY-75+n*(8+62*g)).toFixed(1)}`;}
let env=`M540 ${BY}`;
for(let x=540;x<=950;x+=5){env+=` L${x} ${(BY-150*Math.exp(-((x-745)**2)/(2*70*70))).toFixed(1)}`;}
BLUE['prosthetic-limbs'] = {
 pill:'BIOMEDICAL', title:'How a <em>Myoelectric Prosthetic Arm</em> Works',
 svg:`<style>
 .plc1{animation:plc1 3s linear infinite}@keyframes plc1{from{transform:translateX(0)}to{transform:translateX(390px)}}
 .plc2{animation:plc2 3s linear infinite}@keyframes plc2{from{transform:translateX(0)}to{transform:translateX(410px)}}
 .plf{transform-box:view-box;transform-origin:850px 470px;animation:plf 3s linear infinite}@keyframes plf{0%,29%{transform:rotate(-20deg)}35%,71%{transform:rotate(0deg)}77%,100%{transform:rotate(-20deg)}}
 .plt{transform-box:view-box;transform-origin:850px 570px;animation:plt 3s linear infinite}@keyframes plt{0%,29%{transform:rotate(20deg)}35%,71%{transform:rotate(0deg)}77%,100%{transform:rotate(20deg)}}
 .plm{transform-box:fill-box;transform-origin:center;animation:plm 3s linear infinite}@keyframes plm{0%,29%{transform:rotate(0deg)}35%,71%{transform:rotate(180deg)}77%,100%{transform:rotate(0deg)}}
 </style>
 <g class="part" id="emg"><rect x="30" y="40" width="410" height="215" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(50,75,'Raw EMG',24,'start','#cfe6f5')}
  <path d="${raw}" fill="none" stroke="#fff" stroke-width="3"/>
  <path d="M450 150 H516" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  <rect x="530" y="40" width="440" height="215" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>${t(550,75,'Envelope',24,'start','#cfe6f5')}
  <path d="M540 170 H960" stroke="#F5B800" stroke-width="4" stroke-dasharray="12 8"/>
  <path d="${env}" fill="none" stroke="#fff" stroke-width="5"/>
  <g class="plc1"><path d="M40 90 V250" stroke="#ff7a45" stroke-width="4"/></g><g class="plc2"><path d="M540 90 V250" stroke="#ff7a45" stroke-width="4"/></g></g>
 <g class="part" id="socket"><path d="M180 440 H400 Q445 440 445 520 Q445 600 400 600 H180 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M30 470 H330 Q385 470 385 520 Q385 570 330 570 H30" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="285" y="470" width="40" height="12" fill="#fff" class="pulse"/><rect x="285" y="558" width="40" height="12" fill="#fff" class="pulse"/>
  ${t(125,530,'Residual limb',24,'middle','#cfe6f5')}</g>
 <g class="part" id="shell"><rect x="445" y="455" width="285" height="130" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="455" y="485" width="118" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(514,529,'Battery',24)}
  <rect x="582" y="485" width="140" height="70" rx="8" fill="${TL}" stroke="${LB}" stroke-width="3"/>${t(652,529,'Controller',22)}
  <path d="M305 470 V420 H652 V479" fill="none" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/><path class="flow" d="M305 470 V420 H652 V474" fill="none" stroke="#fff" stroke-width="3"/>
  <path d="M722 520 H758" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/></g>
 <g class="part" id="hand"><rect x="735" y="455" width="115" height="130" rx="18" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle cx="795" cy="520" r="28" fill="${NV}" stroke="${LB}" stroke-width="3"/><g class="plm"><path d="M795 496 V544 M771 520 H819" stroke="#fff" stroke-width="6"/></g>
  <circle cx="930" cy="520" r="30" fill="#F5B800" stroke="${LB}" stroke-width="3"/>
  <g class="plf"><rect x="845" y="455" width="120" height="30" rx="15" fill="#fff" stroke="${LB}" stroke-width="3"/></g>
  <g class="plt"><rect x="845" y="555" width="100" height="30" rx="15" fill="#fff" stroke="${LB}" stroke-width="3"/></g></g>`,
 labels:[[40,340,'EMG electrodes',300,476,'start'],[600,340,'Battery and controller',600,455,'middle'],[300,700,'Socket',300,600,'middle'],
         [960,700,'Motorised hand',795,585,'end'],[960,300,'Threshold',930,170,'end']],
 steps:[['Surface <b>electrodes</b> in the socket pick up <b>EMG</b> signals from the residual muscles.',['socket']],
        ['The <b>controller</b> amplifies, filters and rectifies the signal into an <b>envelope</b>.',['shell','emg']],
        ['When the envelope crosses a <b>threshold</b>, <b>motors</b> close or open the hand.',['hand','emg']]],
 fact:['About 240 mAh per day','A 2000 mAh battery, 1600 mAh usable, runs the hand for several days.'],
 end:'Socket, suspension and terminal devices, body-powered versus myoelectric arms, feet, knees and a battery example.',
 caption:'How does a bionic hand know when to grip? Muscle EMG signals, a controller and small motors do the work.',
 tags:['#Prosthetics','#BiomedicalEngineering','#Myoelectric','#Bionics','#ZentaEngineering']};
})();
