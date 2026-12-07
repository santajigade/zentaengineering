// Video spec for /petroleum-engineering/subsea-production-systems/. Facts from the article only.
// Schematic (not to scale) as in the article figure: three wells with subsea trees, jumpers into a manifold,
// flowline along the seabed and riser up to an FPSO host; umbilical from the FPSO down to a UTA, flying lead to the manifold.
// Motion: well fluid flows from the trees through jumpers, manifold, flowline and riser up to the host;
// power, control and chemicals flow down the umbilical from the host to the UTA.
(()=>{
const Y='#F5B800';
const prod='M90 550 V500 H470 V570 M210 550 V500 M330 550 V500';
const fl='M520 600 H760 C880 600 890 380 890 175';
const um='M660 175 C630 330 580 400 570 470';
BLUE['subsea-production-systems'] = {
 pill:'PETROLEUM', title:'How <em>Subsea Production Systems</em> Work',
 svg:`<g class="part" id="sea"><rect x="0" y="150" width="1000" height="470" fill="${NV}" opacity=".55"/>
  <rect x="0" y="620" width="1000" height="130" fill="#5a4a32" opacity=".8"/><path d="M0 620 H1000" stroke="${LB}" stroke-width="4"/>
  <path d="M0 150 H1000" stroke="${LB}" stroke-width="4"/><path class="flow" d="M0 150 H1000" stroke="#fff" stroke-width="2" style="--p:2s"/></g>
 <g class="part" id="fpso"><path d="M600 130 H970 L950 178 H620 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="660" y="92" width="70" height="38" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="750" y="92" width="80" height="38" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="870" y="70" width="44" height="60" fill="${NV}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="trees">
  <path d="M90 620 V665 M210 620 V665 M330 620 V665" stroke="#c9ccd1" stroke-width="6"/>
  <rect x="68" y="550" width="44" height="70" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="188" y="550" width="44" height="70" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="308" y="550" width="44" height="70" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="${prod}" fill="none" stroke="${Y}" stroke-width="7" stroke-linejoin="round"/>
  <path class="flow" d="M90 550 V500 H470 V570" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path class="flow" d="M210 550 V500 H330" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  <path class="flow" d="M330 550 V500" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="manifold"><rect x="420" y="570" width="100" height="50" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="flowline"><path d="${fl}" fill="none" stroke="${Y}" stroke-width="7"/>
  <path class="flow" d="${fl}" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="umb"><path d="${um}" fill="none" stroke="#ff9f43" stroke-width="6"/>
  <path class="flow" d="${um}" fill="none" stroke="#fff" stroke-width="2.5" style="--p:2s"/>
  <rect x="530" y="470" width="90" height="46" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <text x="575" y="502" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">UTA</text>
  <path d="M550 516 L505 570" stroke="#ff9f43" stroke-width="4" stroke-dasharray="8 6"/></g>`,
 labels:[[785,45,'FPSO host',785,70,'middle'],[150,440,'Jumpers',150,500,'middle'],[30,705,'Subsea trees',90,650,'start'],
         [470,705,'Manifold',470,620,'middle'],[700,705,'Flowline',680,600,'middle'],[830,330,'Riser',883,345,'end'],
         [520,300,'Umbilical',606,354,'end']],
 steps:[['Each <b>subsea tree</b> on the seabed controls its well with valves and a choke.',['trees']],
        ['A <b>manifold</b> gathers the wells, then the <b>flowline</b> and <b>riser</b> carry the flow to the host.',['manifold','flowline']],
        ['The <b>umbilical</b> brings power, control signals and chemicals down from the host.',['umb']]],
 fact:['p = ρgh','A 1500 m oil column in the riser adds about 12.5 MPa of back pressure.'],
 end:'Trees, manifolds, flowlines, risers, umbilicals, controls, field layouts, flow assurance and a worked example.',
 caption:'How do oil wells on the seabed send their oil to a floating host? Subsea production systems explained.',
 tags:['#SubseaEngineering','#OilAndGas','#PetroleumEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
