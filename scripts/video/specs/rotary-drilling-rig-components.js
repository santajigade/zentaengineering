// Video spec for /petroleum-engineering/rotary-drilling-rig-components/. Facts from the article only.
// Side schematic of a land rig. Drawworks reels the drilling line over the crown block to the travelling block.
// Mud path: pump -> standpipe -> top drive -> down inside the string -> out the bit -> up the annulus -> flow line -> shale shaker -> mud tanks -> pump suction.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['rotary-drilling-rig-components'] = {
 pill:'PETROLEUM', title:'How a <em>Rotary Drilling Rig</em> Works',
 svg:`<g class="part" id="earth"><rect x="30" y="430" width="940" height="305" fill="${NV}" opacity=".55"/>
  <path d="M30 430 H970" stroke="${LB}" stroke-width="4"/>
  <path d="M420 430 V735 M520 430 V735" stroke="${LB}" stroke-width="4"/>
  <rect x="422" y="432" width="96" height="303" fill="#0a2238"/></g>
 <g class="part" id="floor"><rect x="50" y="330" width="600" height="16" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path d="M290 346 V430 M630 346 V430 M290 346 L380 430 M630 346 L540 430" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="derrick"><path d="M350 330 L432 55 M590 330 L508 55" stroke="${LB}" stroke-width="7"/>
  <path d="M375 245 H565 M400 160 H540 M375 245 L540 160 M565 245 L400 160" stroke="${LB}" stroke-width="3" opacity=".7"/></g>
 <g class="part" id="crown"><rect x="420" y="22" width="100" height="36" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle cx="450" cy="40" r="10" fill="#fff"/><circle cx="490" cy="40" r="10" fill="#fff"/></g>
 <g class="part" id="line"><path d="M175 300 L430 50" stroke="#fff" stroke-width="4"/>
  <path d="M446 58 V112 M458 58 V112 M482 58 V112 M494 58 V112" stroke="#fff" stroke-width="3"/>
  <path class="flow" d="M175 300 L430 50" stroke="${TL}" stroke-width="4" style="--p:1.2s"/></g>
 <g class="part" id="tblock"><rect x="438" y="110" width="64" height="44" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M470 154 V164" stroke="#fff" stroke-width="5"/></g>
 <g class="part" id="topdrive"><rect x="436" y="164" width="68" height="56" rx="6" fill="#F5B800" stroke="${LB}" stroke-width="4"/>
  <g transform="translate(470 238)"><g class="pulse"><path d="M-24 0 A24 9 0 1 1 18 6" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)"/></g></g></g>
 <g class="part" id="drawworks"><rect x="70" y="262" width="190" height="68" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${t(165,306,'Drawworks',24)}</g>
 <g class="part" id="engines"><rect x="60" y="360" width="200" height="66" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${t(160,402,'Engines',24)}<path d="M240 360 V346" stroke="#F5B800" stroke-width="4"/></g>
 <g class="part" id="bop"><rect x="436" y="352" width="68" height="74" rx="4" fill="#d9534f" stroke="${LB}" stroke-width="4"/>
  <rect x="420" y="372" width="16" height="16" fill="#d9534f" stroke="${LB}" stroke-width="2"/><rect x="504" y="372" width="16" height="16" fill="#d9534f" stroke="${LB}" stroke-width="2"/></g>
 <g class="part" id="string"><rect x="463" y="220" width="14" height="430" fill="#fff"/>
  <rect x="455" y="600" width="30" height="80" fill="#fff" stroke="${LB}" stroke-width="2"/>
  <path d="M446 680 H494 L486 712 H454 Z" fill="#F5B800" stroke="#fff" stroke-width="3"/>
  <path class="flow" d="M470 225 V700" stroke="${TL}" stroke-width="6" style="--p:.6s"/></g>
 <g class="part" id="annulus"><path class="flow" d="M440 722 V365 M500 722 V365" stroke="#F5B800" stroke-width="5" style="--p:.8s"/>
  <path d="M440 360 V352 M500 360 V352" stroke="#F5B800" stroke-width="5"/></g>
 <g class="part" id="returns"><path d="M520 365 H600" stroke="#F5B800" stroke-width="10"/>
  <path class="flow" d="M520 365 H600" stroke="#fff" stroke-width="4" style="--p:.6s"/></g>
 <g class="part" id="shaker"><rect x="590" y="352" width="135" height="74" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${t(657,399,'Shaker',24)}</g>
 <g class="part" id="tanks"><rect x="740" y="352" width="115" height="74" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${t(797,399,'Tanks',24)}<path d="M725 389 H738" stroke="#fff" stroke-width="5"/></g>
 <g class="part" id="pump"><rect x="870" y="352" width="100" height="74" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${t(920,399,'Pump',24)}<path d="M855 389 H868" stroke="#fff" stroke-width="5"/></g>
 <g class="part" id="standpipe"><path d="M940 352 V192 H506" stroke="${LB}" stroke-width="10" fill="none"/>
  <path class="flow" d="M940 352 V192 H508" stroke="#fff" stroke-width="4" fill="none" style="--p:.5s"/></g>
`,
 labels:[[600,62,'Crown block',520,40,'start'],[270,160,'Drilling line',250,227,'end'],[600,120,'Travelling block',502,132,'start'],
  [600,250,'Top drive',504,205,'start'],[300,520,'BOP',436,395,'end'],[300,620,'Drill string',463,560,'end'],
  [300,710,'Bit',446,696,'end'],[600,520,'Annulus',500,480,'start'],[600,640,'Drill collars',485,640,'start']],
 steps:[['The <b>drawworks</b> reels the drilling line over the <b>crown block</b> to raise and lower the <b>travelling block</b>.',['drawworks','line','crown','tblock']],
        ['The <b>top drive</b> turns the drill string from the top, turning the <b>bit</b> as it is pressed into the rock.',['topdrive','string']],
        ['<b>Mud pumps</b> push mud at 200 to 350 bar down the string and up the <b>annulus</b> to the <b>shakers</b>.',['pump','standpipe','annulus','returns','shaker']]],
 fact:['P = ρ g h','Mud hydrostatic pressure holds back formation fluids.'],
 end:'The five rig systems, drill string and bits, mud, the BOP and a worked hook load example.',
 caption:'How does a rotary drilling rig work? The drawworks hoists, the top drive turns the string and mud carries cuttings back up.',
 tags:['#Drilling','#DrillingRig','#OilAndGas','#PetroleumEngineering','#ZentaEngineering']};
})();
