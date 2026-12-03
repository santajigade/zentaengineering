// Video spec for /types-of-bearings/. Facts from the article only.
// Deep groove ball bearing, front view: outer ring fixed; shaft and inner ring turn clockwise; balls and cage orbit
// clockwise more slowly; each ball spins anticlockwise about its own centre as it rolls on the fixed outer ring.
(()=>{
const CX=500, CY=400;
let balls='';
for(let k=0;k<8;k++){const [x,y]=P(CX,CY,205,k*45);
 balls+=`<g class="spin-ccw" style="--p:1.4s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="48" fill="#fff" stroke="${LB}" stroke-width="3"/><circle cx="${(x+26).toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#cfe6f5"/></g>`;}
BLUE['types-of-bearings'] = {
 pill:'MECHANICAL', title:'How a <em>Ball Bearing</em> Works',
 svg:`<g class="part" id="outer">${ring(CX,CY,300,258,TL)}</g>
 <g class="part" id="balls"><g class="spin-cw" style="--p:5.2s"><circle cx="${CX}" cy="${CY}" r="205" fill="none" stroke="${NV}" stroke-width="10"/>${balls}</g></g>
 <g class="part" id="shaft"><g class="spin-cw" style="--p:2s">${ring(CX,CY,152,112,'#2f8fcf')}<circle cx="${CX}" cy="${CY}" r="112" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="${CX-14}" y="${CY-112}" width="28" height="34" fill="#cfe6f5"/></g></g>`,
 labels:[[60,120,'Outer ring',300,200,'start'],[960,120,'Balls and cage',689,322,'end'],[960,720,'Inner ring',592,492,'end'],[60,720,'Shaft',440,450,'start']],
 steps:[['The <b>shaft</b> and inner ring turn while the outer ring stays fixed in the housing.',['shaft','outer']],
        ['<b>Balls</b> roll between the raceways. The <b>cage</b> keeps them spaced and turns slower than the shaft.',['balls']],
        ['A ball touches at a point; a <b>roller</b> touches along a line, so it carries heavier loads.',['balls','outer']]],
 fact:['L10 = (C ÷ P)³','A 6208 at 4.0 kN and 1500 rpm gives about 5960 h.'],
 end:'Ball, roller, thrust and plain bearings compared, a selection table and an ISO 281 bearing life example.',
 caption:'Ball, roller, thrust or plain? How bearings work and how to pick one.',
 tags:['#Bearings','#MechanicalEngineering','#MachineDesign','#EngineeringStudents','#ZentaEngineering']};
})();
