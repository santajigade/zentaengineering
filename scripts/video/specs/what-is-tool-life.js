// Video spec for /manufacturing-engineering/what-is-tool-life/. Facts from the article only.
// End view of turning: the bar turns clockwise, its right side moves down onto the tool's top rake face, the chip curls up off the rake face.
// Flank wear land VB on the flank face below the edge. Right: flank wear against cutting time, three intervals, life T at the wear limit.
(()=>{
const CX=215, CY=420, R=190, F='font-family="Open Sans" font-weight="800"';
BLUE['what-is-tool-life'] = {
 pill:'MANUFACTURING', title:'How <em>Tool Life</em> Works',
 svg:`<g class="part" id="work"><g class="spin-cw" style="--p:2.4s"><circle cx="${CX}" cy="${CY}" r="${R}" fill="${NV}" stroke="${LB}" stroke-width="6"/>
  <circle cx="${CX}" cy="${CY}" r="30" fill="#c9d3de"/>
  <path d="M${CX} ${CY-160} V${CY-110} M${CX} ${CY+110} V${CY+160} M${CX-160} ${CY} H${CX-110} M${CX+110} ${CY} H${CX+160}" stroke="${LB}" stroke-width="6"/></g>
  <path d="M${CX-110} ${CY-225} A 240 240 0 0 1 ${CX+150} ${CY-190}" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)"/></g>
 <g class="part" id="tool"><path d="M${CX+R+2} ${CY+2} L560 ${CY-14} L560 ${CY+150} L${CX+R+30} ${CY+150} Z" fill="${TL}" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="chip"><path d="M${CX+R+6} ${CY-6} C ${CX+R+20} ${CY-90}, ${CX+R+70} ${CY-150}, ${CX+R+130} ${CY-140} C ${CX+R+180} ${CY-130}, ${CX+R+170} ${CY-80}, ${CX+R+130} ${CY-75}" stroke="#c9d3de" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path class="flow" d="M${CX+R+6} ${CY-6} C ${CX+R+20} ${CY-90}, ${CX+R+70} ${CY-150}, ${CX+R+130} ${CY-140} C ${CX+R+180} ${CY-130}, ${CX+R+170} ${CY-80}, ${CX+R+130} ${CY-75}" stroke="#fff" stroke-width="4" fill="none" style="--p:1s"/></g>
 <g class="part" id="vb"><path d="M${CX+R+3} ${CY+4} L${CX+R+11} ${CY+46}" stroke="#e5654f" stroke-width="12"/></g>
 <g class="part" id="graph"><path d="M620 690 V90 M620 690 H975" stroke="${LB}" stroke-width="5" fill="none"/>
  <text x="635" y="110" fill="#fff" ${F} font-size="30">VB</text>
  <text x="790" y="728" fill="#fff" ${F} font-size="28" text-anchor="middle">cutting time</text>
  <path d="M620 330 H975" stroke="#e5654f" stroke-width="4" stroke-dasharray="14 10" fill="none"/>
  <path d="M620 690 C 640 610, 660 590, 700 578 L 880 500 C 915 485, 935 420, 952 150" stroke="#fff" stroke-width="7" fill="none"/>
  <path d="M942 330 V690" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" fill="none"/>
  <text x="942" y="728" fill="#fff" ${F} font-size="30" text-anchor="middle">T</text>
  <text x="680" y="640" fill="#fff" ${F} font-size="30">I</text>
  <text x="790" y="590" fill="#fff" ${F} font-size="30">II</text>
  <text x="855" y="440" fill="#fff" ${F} font-size="30">III</text></g>`,
 labels:[[30,140,'Workpiece',CX-120,CY-40,'start'],[380,745,'Flank wear VB',CX+R+8,CY+30,'middle'],
         [470,640,'Tool',500,CY+100,'middle'],[650,285,'Wear limit',720,330,'start']],
 steps:[['As the bar turns, wear grows on the tool <b>flank</b>. Life ends when the land <b>VB</b> reaches a set limit.',['work','tool','vb']],
        ['Wear runs fast, then steady, then fast again. <b>Taylor\'s equation</b> describes the steady middle part.',['graph']],
        ['Two tests, <b>110 m/min for 15 min</b> and <b>65 m/min for 60 min</b>, give <b>n = 0.38</b> and <b>C = 308</b>.',['tool','graph']]],
 fact:['V T<sup>n</sup> = C','At 90 m/min the same tool lasts about 25.5 min.'],
 end:'Flank and crater wear, fitting n and C, published constants, and how to pick a cutting speed.',
 caption:'Turn the speed up and the insert dies sooner. Taylor\'s tool life equation tells you how much sooner.',
 tags:['#ToolLife','#Machining','#TaylorEquation','#ManufacturingEngineering','#ZentaEngineering']};
})();
