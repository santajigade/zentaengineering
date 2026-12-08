// Video spec for /types-of-welding-processes/. Facts from the article only.
// Side cutaway of arc welding (GMAW gun shown): torch travels right; wire feeds down into the arc; shielding gas flows down round it;
// weld pool under the arc, solidified bead behind (left), HAZ as a band in the base metal under and beside the bead.
(()=>{
const txt=(x,y,t,s=28,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
BLUE['types-of-welding-processes'] = {
 pill:'MATERIALS', title:'How <em>Arc Welding</em> Processes Work',
 svg:`<g class="part" id="base"><rect x="30" y="520" width="940" height="200" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>${txt(830,690,'Base metal',30,'#cfe8ff')}</g>
 <g class="part" id="haz"><path d="M40 520H700C700 600 640 640 560 640H40Z" fill="#c98a3a" opacity=".45"/><path d="M40 640H560C640 640 700 600 700 520" fill="none" stroke="#F5B800" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="bead"><path d="M40 520H560C575 490 585 476 590 470H40Z" fill="#8fa9bf" stroke="${LB}" stroke-width="3"/>
  ${[120,200,280,360,440,520].map(x=>`<path d="M${x} 471C${x+20} 492 ${x+20} 506 ${x} 520" fill="none" stroke="#0e3a5c" stroke-width="3" opacity=".6"/>`).join('')}
  <path d="M40 520H600C600 560 570 585 520 590H40Z" fill="#8fa9bf" opacity=".9"/></g>
 <g class="part" id="pool"><path d="M560 520C570 480 600 466 640 466C680 466 700 490 705 520C700 575 660 600 630 600C595 600 565 575 560 520Z" fill="#ff8a3d" stroke="#F5B800" stroke-width="3"/>
  <g class="pulse"><ellipse cx="635" cy="525" rx="38" ry="30" fill="#ffd37a"/></g></g>
 <g class="part" id="arc"><g class="pulse"><path d="M620 380L645 410L618 430L648 462" fill="none" stroke="#fff" stroke-width="6"/><path d="M640 382L620 412L650 432L628 462" fill="none" stroke="#7fd3ff" stroke-width="4"/></g></g>
 <g class="part" id="torch"><path d="M560 40H720V250L690 330H590L560 250Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M615 60H665V330H615Z" fill="#c98a3a" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M640 40V380" stroke="#fff" stroke-width="8" style="--p:1.4s"/></g>
 <g class="part" id="gas">${[[592,250,560,450],[604,250,585,445],[688,250,720,450],[676,250,697,445]].map(([x1,y1,x2,y2])=>`<path class="flow" d="M${x1} ${y1}L${x2} ${y2}" stroke="#bfe9ff" stroke-width="4" style="--p:.8s" marker-end="url(#ah)"/>`).join('')}</g>
 <g class="part" id="travel"><path d="M760 150H930" stroke="#F5B800" stroke-width="8" marker-end="url(#ah)"/>${txt(845,120,'Travel',30,'#F5B800')}</g>`,
 labels:[[400,60,'Wire electrode',632,150,'end'],[400,240,'Shielding gas',582,300,'end'],[975,330,'Arc',652,420,'end'],[975,450,'Weld pool',700,500,'end'],
         [250,420,'Weld bead',250,482,'middle'],[250,730,'HAZ',250,622,'middle']],
 steps:[['An electric <b>arc</b> melts the base metal and filler wire to form a <b>weld pool</b>.',['arc','pool','torch']],
        ['<b>Shielding</b> by flux, gas or both keeps out air, which causes porosity and brittleness.',['gas']],
        ['As the arc moves on, the pool solidifies into the <b>weld bead</b>. The heated metal beside it is the <b>HAZ</b>.',['bead','haz','travel']]],
 fact:['Q = η × V × I × 60 / (1000 v)','Heat input in kJ/mm. Example GMAW pass, 28 V, 250 A, 350 mm/min: 0.96 kJ/mm.'],
 end:'SMAW, GMAW, FCAW, GTAW and SAW compared, heat input and how to choose a process.',
 caption:'How does arc welding join metal? Arc, shielding, weld pool and HAZ, plus SMAW, GMAW, GTAW and SAW, in 20 seconds.',
 tags:['#Welding','#ArcWelding','#MIGWelding','#MaterialsEngineering','#ZentaEngineering']};
})();
