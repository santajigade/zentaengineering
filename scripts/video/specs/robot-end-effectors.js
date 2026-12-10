// Video spec for /automation-robotics/robot-end-effectors/. Facts from the article only.
// Left: wrist flange, tool changer (robot side over tool side), pneumatic parallel gripper fed by a valve; jaws clamp the
// 2 kg block by friction, clamping force arrows inward, load m(g + a) downward. Right: venturi vacuum gripper:
// compressed air in at the top of the ejector, exhaust out the bottom, air drawn from the cup to the ejector side port;
// atmospheric pressure under the sheet pushes it against the cup.
(()=>{
const T=(x,y,t,s=26,f='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${f}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const up=x=>`<path class="pulse" d="M${x} 640 V512" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>`;
BLUE['robot-end-effectors'] = {
 pill:'AUTOMATION', title:'How <em>Robot End Effectors</em> Work',
 svg:`<g class="part" id="mount"><rect x="120" y="30" width="180" height="26" rx="4" fill="${LB}"/>
  <rect x="140" y="56" width="140" height="32" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="140" y="88" width="140" height="32" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <rect x="670" y="30" width="180" height="26" rx="4" fill="${LB}"/></g>
 <g class="part" id="gripper"><rect x="90" y="120" width="240" height="120" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>${T(210,190,'Gripper',28)}
  <rect x="15" y="270" width="85" height="60" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(57,308,'Valve',24)}
  <path class="flow" d="M57 268 V180 H86" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <rect x="110" y="240" width="30" height="280" rx="4" fill="#fff"/><rect x="280" y="240" width="30" height="280" rx="4" fill="#fff"/>
  <path class="pulse" d="M40 470 H100" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/><path class="pulse" d="M380 470 H320" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)"/>
  ${T(60,450,'F',28,'#F5B800')}${T(360,450,'F',28,'#F5B800')}</g>
 <g class="part" id="part"><rect x="140" y="410" width="140" height="110" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>${T(210,474,'2 kg',28)}
  <path d="M210 524 V630" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>${T(210,680,'m(g + a)',28)}</g>
 <g class="part" id="vacuum"><rect x="740" y="56" width="40" height="344" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M700 460 L720 400 H800 L820 460 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="850" y="180" width="110" height="80" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(905,229,'Ejector',24)}
  <path class="flow" d="M905 70 V176" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.6s"/>${T(895,110,'Air in',24,'#fff','end')}
  <path class="flow" d="M905 262 V340" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.6s"/>${T(905,375,'Exhaust',24)}
  <path class="flow" d="M790 398 V300 H825 V222 H846" stroke="#F5B800" stroke-width="5" fill="none" marker-end="url(#ah)" style="--p:1.2s"/>
  <rect x="580" y="462" width="390" height="34" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(640,487,'Sheet',22,LB)}
  ${up(660)}${up(760)}${up(860)}</g>`,
 labels:[[360,96,'Tool changer',280,90,'start'],[360,300,'Jaws',310,300,'start'],[640,420,'Vacuum cup',712,432,'end'],[760,740,'Atmospheric pressure',760,642,'middle']],
 steps:[['An <b>end effector</b> mounts on the robot wrist flange, often through a <b>tool changer</b>, to do the task.',['mount']],
        ['A <b>parallel gripper</b> closes its jaws and holds the part by <b>friction</b> against weight plus acceleration.',['gripper','part']],
        ['A <b>venturi ejector</b> draws air out of the <b>suction cup</b>, and atmospheric pressure holds the sheet.',['vacuum']]],
 fact:['F = m(g + a)S ÷ (μn)','Example: a 2 kg block needs about 99 N of clamping force.'],
 end:'Mechanical, vacuum and magnetic grippers, process tools, tool changers, grip force sizing and selection.',
 caption:'The same robot can weld, pack or tend a lathe. The difference is the end effector on its wrist.',
 tags:['#Robotics','#EndEffector','#RobotGripper','#Automation','#ZentaEngineering']};
})();
