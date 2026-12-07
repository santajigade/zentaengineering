// Video spec for /chemical-engineering/size-reduction-equipment/. Facts from the article only.
// Left: jaw crusher (compression). The swinging jaw pivots at its top eccentric and closes on the fixed jaw;
// rocks get smaller lower in the V chamber and leave through the bottom gap.
// Right: ball mill end view. Shell turns clockwise, so the left side rises: balls are lifted up the left wall
// and cascade down to the toe at bottom right. Charge sits low on the rising (left) side.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const CX=720,CY=410,R=225,RI=200;
const pt=(deg,r)=>P(CX,CY,r,deg).map(v=>v.toFixed(1)).join(' ');
let lift='';for(let a=0;a<360;a+=30){const[x1,y1]=P(CX,CY,RI,a),[x2,y2]=P(CX,CY,RI-24,a);lift+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fff" stroke-width="12"/>`;}
// charge: from shoulder (205 deg) round the bottom to toe (55 deg)
const charge=`M${pt(205,RI-4)} A${RI-4} ${RI-4} 0 0 0 ${pt(65,RI-4)} Q${CX-20} ${CY+70} ${pt(205,RI-4)} Z`;
let balls='';[[560,400],[582,440],[624,440],[560,480],[602,480],[644,480],[624,520],[666,520],[708,520],[644,560],[686,560],[728,560]].forEach(([x,y],i)=>balls+=`<circle cx="${x}" cy="${y}" r="${i%3?17:21}" fill="#fff" stroke="${NV}" stroke-width="3"/>`);
let rocks='';[[225,165,40],[300,175,30],[200,290,26],[260,300,22],[175,400,18],[220,410,15],[165,480,10]].forEach(([x,y,r])=>rocks+=`<path d="M${x-r} ${y} L${x-r*.4} ${y-r} L${x+r*.7} ${y-r*.8} L${x+r} ${y+r*.2} L${x+r*.2} ${y+r} L${x-r*.8} ${y+r*.6} Z" fill="#c9a26b" stroke="${NV}" stroke-width="3"/>`);
BLUE['size-reduction-equipment'] = {
 pill:'CHEMICAL', title:'How <em>Size Reduction Equipment</em> Works',
 svg:`<style>.jaw{transform-box:view-box;transform-origin:392px 100px;animation:jaw 1s ease-in-out infinite alternate}@keyframes jaw{from{transform:rotate(0deg)}to{transform:rotate(3deg)}}</style>
 <g class="part" id="feed"><path d="M240 30 V100" stroke="#F5B800" stroke-width="7" marker-end="url(#ah)"/></g>
 <g class="part" id="fixed"><path d="M60 110 H132 V540 H60 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${[150,210,270,330,390,450,510].map(y=>`<path d="M132 ${y} l14 15 l-14 15" stroke="${LB}" stroke-width="3" fill="none"/>`).join('')}</g>
 <g class="part" id="swing"><g class="jaw"><path d="M368 110 L430 110 L262 545 L196 532 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <circle cx="392" cy="100" r="26" fill="${NV}" stroke="#fff" stroke-width="5"/><circle cx="400" cy="100" r="8" fill="#fff"/></g></g>
 <g class="part" id="rocks">${rocks}</g>
 <g class="part" id="prod"><path d="M164 548 V690 H420 Q500 690 530 600" stroke="#c9a26b" stroke-width="7" fill="none" marker-end="url(#ah)"/>
  <path class="flow" d="M164 548 V690 H420 Q500 690 526 610" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/></g>
 <g class="part" id="mill"><g class="spin-cw" style="--p:6s">${ring(CX,CY,R,RI,TL)}${lift}</g>
  <path d="M${pt(245,R+22)} A${R+22} ${R+22} 0 0 1 ${pt(295,R+22)}" stroke="#F5B800" stroke-width="6" fill="none" marker-end="url(#ah)"/></g>
 <g class="part" id="charge"><path d="${charge}" fill="${NV}" stroke="${LB}" stroke-width="3"/>${balls}</g>
 <g class="part" id="cascade"><path d="M${pt(212,RI-30)} Q${CX-60} ${CY-200} ${pt(40,RI-40)}" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="4 10" marker-end="url(#ahw)"/>
  <path class="flow" d="M${pt(212,RI-30)} Q${CX-60} ${CY-200} ${pt(40,RI-40)}" stroke="#F5B800" stroke-width="4" fill="none" style="--p:.8s"/>
  <circle cx="${(CX-90).toFixed(0)}" cy="${CY-110}" r="15" fill="#fff"/><circle cx="${CX+20}" cy="${CY-60}" r="15" fill="#fff"/></g>`,
 labels:[[290,45,'Feed',250,60,'start'],[30,80,'Fixed jaw',90,125,'start'],[480,95,'Swinging jaw',415,160,'start'],
  [975,110,'Rotating shell',880,250,'end'],[975,725,'Steel balls',705,565,'end'],[250,740,'Crushed feed',300,690,'start']],
 steps:[['A <b>jaw crusher</b> squeezes coarse lumps between a fixed and a swinging jaw until they fracture.',['fixed','swing','rocks','feed']],
        ['Crushed feed goes to a <b>ball mill</b>: the rotating drum lifts steel balls that cascade onto the charge.',['prod','mill','charge']],
        ['The balls grind by <b>impact</b> and <b>attrition</b>, with the mill at 65 to 80% of <b>critical speed</b>.',['charge','cascade']]],
 fact:['W = 10 Wi (1/√P80 − 1/√F80)','Bond\'s law: Wi 13 kWh/t at 50 t/h needs about 585&nbsp;kW.'],
 end:'Breakage mechanisms, crushers, mills and ultrafine grinders, the Rittinger, Kick and Bond laws, and a mill power example.',
 caption:'How do crushers and mills break solids? Compression in a jaw crusher, then impact and attrition in a ball mill.',
 tags:['#SizeReduction','#BallMill','#Crusher','#ChemicalEngineering','#ZentaEngineering']};
})();
