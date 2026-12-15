// Video spec for /civil-engineering/bridge-bearings/. Facts from the article only.
// Girder reaction passes down through sole plate, laminated pad and pedestal into the pier cap.
// Deck movement is longitudinal (arrow along the girder), end rotation shown as an arc at the bearing.
(()=>{
const fl=(d,w=4,p='1s',m='url(#ahw)')=>`<path class="flow" d="${d}" stroke="#fff" stroke-width="${w}" fill="none" marker-end="${m}" style="--p:${p}"/>`;
const rub=[[256,276],[284,316],[324,356],[364,396],[404,424]], shim=[276,316,356,396];
BLUE['bridge-bearings'] = {
 pill:'CIVIL', title:'How <em>Bridge Bearings</em> Work',
 svg:`<g class="part" id="girder"><rect x="40" y="70" width="760" height="160" rx="6" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${[480,620,760].map(x=>fl(`M${x} 22V64`,5,'.8s')).join('')}</g>
 <g class="part" id="pad"><rect x="450" y="230" width="340" height="26" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${rub.map(([a,b])=>`<rect x="470" y="${a}" width="300" height="${b-a}" fill="${NV}" stroke="${LB}" stroke-width="3"/>`).join('')}
  ${shim.map(y=>`<rect x="470" y="${y}" width="300" height="8" fill="#fff"/>`).join('')}
  ${fl('M620 236V520',4,'1s')}</g>
 <g class="part" id="pier"><rect x="430" y="424" width="380" height="96" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="330" y="520" width="630" height="210" rx="4" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  ${fl('M620 526V720',4,'1s')}</g>
 <g class="part" id="move"><path d="M812 200H968" stroke="#ff8a50" stroke-width="9" marker-end="url(#ah)"/>${fl('M812 200H960',4,'1.2s')}</g>
 <g class="part" id="rot"><path d="M820 420Q880 340 830 262" stroke="#ff8a50" stroke-width="8" fill="none" marker-end="url(#ah)"/></g>`,
 labels:[[110,440,'Girder',110,228,'middle'],[440,320,'Laminated pad',468,300,'end'],[440,392,'Steel shims',468,360,'end'],
         [300,640,'Pier cap',330,640,'end'],[895,140,'Movement',895,192,'middle'],[900,505,'Rotation',856,380,'middle']],
 steps:[['The bearing passes the <b>girder reaction</b> down into the pier without overstressing it.',['girder','pier']],
        ['A <b>laminated pad</b> stacks rubber layers between <b>steel shims</b>.',['pad']],
        ['At an <b>expansion</b> bearing the rubber deforms so the deck can <b>move</b> and <b>rotate</b>.',['move','rot']]],
 fact:['Δs = 1.663 in','Thermal 0.871 in plus creep 0.792 in for 220 ft needs 4.0 in of rubber.'],
 end:'Bearing families compared on AASHTO ranges, a sized laminated pad and a table to pick a type.',
 caption:'Bridge bearings: how a laminated pad carries the girder and lets the deck move and rotate.',
 tags:['#BridgeEngineering','#CivilEngineering','#BridgeBearings','#StructuralEngineering','#ZentaEngineering']};
})();
