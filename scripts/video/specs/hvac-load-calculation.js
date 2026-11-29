// Video spec for /hvac-load-calculation/. Facts from the article only.
// Room in section: solar through the window, conduction through wall and roof, lights, people and equipment
// releasing heat inside, infiltration air leaking in, and cool supply air from the AC unit removing the total.
(()=>{
const HOT='#ff7a45', SUN='#F5B800';
const arr=(d,c,p)=>`<path d="${d}" stroke="${c}" stroke-width="7" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="3" fill="none" marker-end="url(#ahw)" style="--p:${p||'1s'}"/>`;
BLUE['hvac-load-calculation'] = {
 pill:'MECHANICAL', title:'How an <em>HVAC Load Calculation</em> Works',
 svg:`<g class="part" id="room"><path d="M250 200 H760 M250 200 V300 M250 420 V640 M760 200 V570 M760 610 V640 M243 640 H767" stroke="${LB}" stroke-width="14" fill="none"/>
  <rect x="244" y="300" width="12" height="120" fill="#cfe8ff" stroke="${LB}" stroke-width="3"/><rect x="263" y="207" width="490" height="426" fill="${NV}" opacity=".45"/></g>
 <g class="part" id="sun"><circle class="pulse" cx="110" cy="110" r="45" fill="${SUN}"/>${[0,45,90,135,180,225,270,315].map(a=>{const [x1,y1]=P(110,110,55,a),[x2,y2]=P(110,110,72,a);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${SUN}" stroke-width="5"/>`}).join('')}</g>
 <g class="part" id="solar">${arr('M120 220 L430 470',SUN,'.9s')}${arr('M120 260 L400 486',SUN,'.9s')}</g>
 <g class="part" id="wall">${arr('M90 540 H330',HOT)}</g>
 <g class="part" id="roof">${arr('M380 80 V300',HOT)}</g>
 <g class="part" id="lamp"><rect x="440" y="212" width="100" height="16" fill="#fff7e0" stroke="${LB}" stroke-width="3"/>${arr('M470 236 V320',SUN,'1.1s')}${arr('M510 236 V320',SUN,'1.1s')}</g>
 <g class="part" id="person"><circle cx="500" cy="478" r="20" fill="#fff"/><path d="M500 498 V570 M500 570 L478 630 M500 570 L522 630 M465 520 H535" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>${arr('M500 448 V370',HOT,'1.2s')}</g>
 <g class="part" id="equip"><rect x="600" y="560" width="80" height="60" rx="4" fill="${TL}" stroke="${LB}" stroke-width="3"/>${arr('M640 548 V470',HOT,'1.2s')}</g>
 <g class="part" id="infil">${arr('M975 590 H700','#9fb6cc','1s')}</g>
 <g class="part" id="ac"><rect x="640" y="230" width="105" height="60" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/><path d="M655 275 H730" stroke="#fff" stroke-width="4"/>${arr('M660 300 L590 380',LB,'.9s')}${arr('M700 300 L650 400',LB,'.9s')}</g>`,
 labels:[[40,430,'Solar gain',200,325],[20,700,'Wall conduction',180,540],[400,120,'Roof conduction',384,170,'start'],
         [985,160,'Lights',540,220,'end'],[985,330,'Cool supply air',745,265,'end'],[985,520,'Infiltration',900,588,'end'],
         [985,700,'Equipment',680,600,'end'],[400,720,'People',488,560,'middle']],
 steps:[['Heat enters by <b>conduction</b> through walls, roof and glass, and as <b>solar radiation</b> through windows.',['room','sun','solar','wall','roof']],
        ['<b>People</b>, <b>lights</b> and <b>equipment</b> add heat inside: about 70 W sensible and 45 W latent per office worker.',['person','lamp','equip']],
        ['<b>Infiltration</b> adds sensible and latent heat, and the <b>supply air</b> must remove the total load.',['infil','ac']]],
 fact:['q_s = 1.23 × Q × Δt','Sensible air load in W, with Q in L/s and Δt in K.'],
 end:'Heating vs cooling load, sensible and latent gains, ASHRAE methods and a worked office example.',
 caption:'Where does the heat in a room come from? Every gain an HVAC load calculation adds up, in one picture.',
 tags:['#HVAC','#CoolingLoad','#MechanicalEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
